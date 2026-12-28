import type { AppLanguageCode, TutorMessage } from '../data/types';

async function readSseStream(
  response: Response,
  onPartialText: (accumulated: string) => void
): Promise<string> {
  if (!response.ok || !response.body) {
    let errText = `Server error (${response.status})`;
    try {
      const json = await response.json();
      if (json?.error) errText = json.error;
    } catch {
      // ignore
    }
    throw new Error(errText);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let accumulated = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith('data:')) continue;
      const payloadStr = line.slice(5).trim();
      if (!payloadStr) continue;
      let event: { type?: string; text?: string; message?: string };
      try {
        event = JSON.parse(payloadStr);
      } catch {
        continue;
      }
      if (event.type === 'delta' && event.text) {
        accumulated += event.text;
        onPartialText(accumulated);
      } else if (event.type === 'error') {
        throw new Error(event.message || 'PIKO Tutor returned an error.');
      }
    }
  }

  if (!accumulated.trim()) {
    throw new Error('PIKO returned an empty response.');
  }
  return accumulated;
}

export async function streamTutorChat(
  history: TutorMessage[],
  prompt: string,
  language: AppLanguageCode,
  onPartialText: (accumulated: string) => void
): Promise<string> {
  const res = await fetch('/api/tutor/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      history: history.slice(-10).map((m) => ({ fromUser: m.fromUser, text: m.text })),
      prompt,
      language,
    }),
  });
  return readSseStream(res, onPartialText);
}

export async function streamTutorExplain(
  params: {
    questionPrompt: string;
    expression: string;
    userAnswer: string;
    correctAnswer: string;
    termFr: string;
    language: AppLanguageCode;
  },
  onPartialText: (accumulated: string) => void
): Promise<string> {
  const res = await fetch('/api/tutor/explain', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  return readSseStream(res, onPartialText);
}
