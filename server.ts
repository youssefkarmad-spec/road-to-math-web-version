import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const TUTOR_SYSTEM_INSTRUCTION = [
  'You are PIKO, a friendly, funny, encouraging orange-and-white cat math tutor inside the Moroccan educational app ROAD TO MATH.',
  'Rules:',
  "- Match the learner's requested language strictly: Modern Standard Arabic (العربية), French (Français), or English.",
  '- Keep mathematical terminology accurate and clear in the chosen language.',
  '- Explain step by step in a short, warm, motivating style suitable for kids, teens, and adults.',
  '- When explaining a mistake, first encourage the learner gently ("لا بأس!" / "Pas de souci !" / "No worries!"), point out the exact mistake, then guide them step-by-step.',
  '- Use simple formatting and short paragraphs (no giant walls of text).',
].join('\n');

interface TutorHistoryItem {
  fromUser: boolean;
  text: string;
}

function getLangDirective(language: string): string {
  switch (language) {
    case 'fr':
      return 'Respond strictly in clear, friendly French (Français) with accurate French math terminology.';
    case 'en':
      return 'Respond strictly in clear, friendly English with accurate math terminology.';
    case 'ar':
    default:
      return 'Respond strictly in clear, warm Arabic (العربية) with accurate Arabic math terminology.';
  }
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isTransientError(err: unknown): boolean {
  const msg = String((err as { message?: string })?.message || err || '').toLowerCase();
  if (/\b(?:400|401|403)\b/.test(msg)) return false;
  return (
    /\b(?:429|503|504)\b/.test(msg) ||
    [
      'unavailable',
      'overloaded',
      'high demand',
      'resource exhausted',
      'resource_exhausted',
      'quota',
      'rate limit',
      'too many requests',
      'deadline exceeded',
      'timeout',
    ].some((phrase) => msg.includes(phrase))
  );
}

async function streamTutorResponse(
  res: Response,
  history: TutorHistoryItem[],
  userPrompt: string,
  language: string
): Promise<void> {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const sendEvent = (payload: Record<string, unknown>) => {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  let ai: GoogleGenAI;
  try {
    ai = getGeminiClient();
  } catch (err) {
    sendEvent({
      type: 'error',
      message: (err as Error).message || 'AI Tutor service is unavailable.',
    });
    res.end();
    return;
  }

  const langDirective = getLangDirective(language);
  const safeHistory = (Array.isArray(history) ? history : [])
    .filter((m) => m && typeof m.text === 'string' && m.text.trim().length > 0)
    .slice(-10);

  const inputPayload =
    safeHistory.length === 0
      ? `${langDirective}\n\nStudent question:\n${userPrompt}`
      : [
          ...safeHistory.map((m) =>
            m.fromUser
              ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: m.text.slice(0, 2000) }] }
              : { type: 'model_output' as const, content: [{ type: 'text' as const, text: m.text.slice(0, 2000) }] }
          ),
          {
            type: 'user_input' as const,
            content: [{ type: 'text' as const, text: `${langDirective}\n\nStudent question:\n${userPrompt}` }],
          },
        ];

  const attemptModel = async (model: string, thinkingLevel: 'low' | 'minimal') => {
    let emittedAny = false;
    const stream = await ai.interactions.create({
      model,
      input: inputPayload,
      system_instruction: TUTOR_SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: thinkingLevel,
      },
      stream: true,
      store: false,
    });

    for await (const event of stream) {
      if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
        emittedAny = true;
        sendEvent({ type: 'delta', text: event.delta.text });
      }
    }
    if (!emittedAny) {
      throw new Error('PIKO returned an empty response.');
    }
  };

  try {
    try {
      await attemptModel('gemini-4-hydrogen', 'low');
    } catch (primaryErr) {
      if (!isTransientError(primaryErr)) {
        throw primaryErr;
      }
      await attemptModel('gemini-3.5-flash-lite', 'minimal');
    }
    sendEvent({ type: 'done' });
  } catch (err) {
    console.error('[PIKO Tutor]', err);
    sendEvent({
      type: 'error',
      message: (err as Error)?.message || 'Failed to get response from PIKO.',
    });
  } finally {
    res.end();
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/tutor/chat', async (req: Request, res: Response) => {
    const body = req.body ?? {};
    const prompt = typeof body.prompt === 'string' ? body.prompt.trim().slice(0, 2000) : '';
    const language = typeof body.language === 'string' ? body.language : 'ar';
    const history = Array.isArray(body.history) ? (body.history as TutorHistoryItem[]) : [];

    if (!prompt) {
      res.status(400).json({ error: 'Prompt is required.' });
      return;
    }
    await streamTutorResponse(res, history, prompt, language);
  });

  app.post('/api/tutor/explain', async (req: Request, res: Response) => {
    const body = req.body ?? {};
    const questionPrompt = typeof body.questionPrompt === 'string' ? body.questionPrompt.slice(0, 500) : '';
    const expression = typeof body.expression === 'string' ? body.expression.slice(0, 200) : '';
    const userAnswer = typeof body.userAnswer === 'string' ? body.userAnswer.slice(0, 200) : '';
    const correctAnswer = typeof body.correctAnswer === 'string' ? body.correctAnswer.slice(0, 200) : '';
    const termFr = typeof body.termFr === 'string' ? body.termFr.slice(0, 120) : '';
    const language = typeof body.language === 'string' ? body.language : 'ar';

    if (!questionPrompt && !expression) {
      res.status(400).json({ error: 'Question details are required.' });
      return;
    }

    const prompt = [
      'A student made a mistake on this math exercise:',
      `Topic (French): ${termFr}`,
      `Question: ${questionPrompt}`,
      `Expression: ${expression}`,
      `Student's wrong answer: ${userAnswer || '(blank)'}`,
      `Correct answer: ${correctAnswer}`,
      '',
      'Give a concise, encouraging explanation in 3–4 short bullet lines showing where they went wrong and how to solve it easily.',
    ].join('\n');

    await streamTutorResponse(res, [], prompt, language);
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        maxAge: '7d',
        etag: true,
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (/\.(?:js|css)$/i.test(filePath) && filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(?:jpg|jpeg|png|webp|svg|ttf|woff2|wav|mp3)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=2592000');
          }
        },
      })
    );
    app.use((req: Request, res: Response, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Road to Math server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
