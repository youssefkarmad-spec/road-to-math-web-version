const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require("@firebase/rules-unit-testing");
const { test, before, after, beforeEach } = require("node:test");
const fs = require("node:fs");

let testEnv;
const PROJECT_ID = process.env.GCP_PROJECT || "demo-no-project";
const ALICE_UID = "alice_123";
const BOB_UID = "bob_456";

const [emulatorHost, emulatorPortStr] = (
  process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8085"
).split(":");
const emulatorPort = parseInt(emulatorPortStr, 10);

function validProfile(uid, ts) {
  return {
    userId: uid,
    displayName: "Youssef",
    ageGroup: "teen",
    onboardingCompleted: true,
    placementCompleted: false,
    startingLevel: 1,
    currentLevel: 1,
    totalXp: 0,
    dailyGoalXp: 50,
    todayXp: 0,
    streakDays: 0,
    bestStreakDays: 0,
    lastActiveDate: "2026-12-28",
    hearts: 5,
    maxHearts: 5,
    totalCorrect: 0,
    totalAttempted: 0,
    createdAt: ts,
    updatedAt: ts,
  };
}

function validLevelProgress(levelNumber, worldNumber, ts) {
  return {
    levelNumber,
    worldNumber,
    unlocked: true,
    completed: false,
    mastered: false,
    bestScore: 0,
    attempts: 0,
    stars: 0,
    xpEarned: 0,
    currentStage: 0,
    createdAt: ts,
    updatedAt: ts,
  };
}

function validReviewItem(ts) {
  return {
    levelNumber: 1,
    questionId: "l1_q1",
    promptDarija: "Ch7al hiya 8 + 7 ?",
    termFr: "Addition",
    userAnswer: "14",
    correctAnswer: "15",
    explanationDarija: "8 + 2 = 10, w baqi 5, idan 10 + 5 = 15.",
    mistakeCount: 1,
    resolved: false,
    createdAt: ts,
    updatedAt: ts,
  };
}

before(async () => {
  const rules = fs.readFileSync("./firestore.rules", "utf8");
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules,
      host: emulatorHost,
      port: emulatorPort,
    },
  });
});

after(async () => {
  if (testEnv) {
    await testEnv.cleanup();
  }
});

beforeEach(async () => {
  if (testEnv) {
    await testEnv.clearFirestore();
  }
});

test("Unauthenticated users cannot read or write any profile or subcollection", async () => {
  const unauth = testEnv.unauthenticatedContext().firestore();
  const ts = new Date(Date.now() - 1000);
  await assertFails(unauth.collection("users").doc(ALICE_UID).get());
  await assertFails(
    unauth.collection("users").doc(ALICE_UID).set(validProfile(ALICE_UID, ts))
  );
  await assertFails(
    unauth.collection("users").doc(ALICE_UID).collection("level_progress").get()
  );
});

test("Owner can create, read, and partially update own profile", async () => {
  const alice = testEnv.authenticatedContext(ALICE_UID).firestore();
  const created = new Date(Date.now() - 10000);
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).set(validProfile(ALICE_UID, created))
  );
  await assertSucceeds(alice.collection("users").doc(ALICE_UID).get());
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).update({
      placementCompleted: true,
      startingLevel: 4,
      currentLevel: 4,
      totalXp: 30,
      todayXp: 30,
      streakDays: 3,
      bestStreakDays: 3,
      preferredLanguage: "ar",
      lastStreakBonusDate: "2026-12-28",
      streakBonusXpTotal: 25,
      updatedAt: new Date(Date.now() - 1000),
    })
  );
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).update({
      preferredLanguage: "fr",
      updatedAt: new Date(Date.now() - 800),
    })
  );
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).update({
      preferredLanguage: "en",
      updatedAt: new Date(Date.now() - 700),
    })
  );
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({
      preferredLanguage: "klingon",
      updatedAt: new Date(Date.now() - 500),
    })
  );
});

test("Rejects profile spoofing, extra fields, future timestamps, and immutable edits", async () => {
  const alice = testEnv.authenticatedContext(ALICE_UID).firestore();
  const created = new Date(Date.now() - 10000);
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).set(validProfile(ALICE_UID, created))
  );

  // Extra @DocumentId `id` field must fail
  const bobDoc = validProfile(ALICE_UID, created);
  bobDoc.id = ALICE_UID;
  await assertFails(alice.collection("users").doc(BOB_UID).set(bobDoc));

  // Cross-user read/write must fail
  const bob = testEnv.authenticatedContext(BOB_UID).firestore();
  await assertFails(bob.collection("users").doc(ALICE_UID).get());
  await assertFails(
    bob.collection("users").doc(ALICE_UID).update({
      totalXp: 9999,
      updatedAt: new Date(Date.now() - 1000),
    })
  );

  // Immutable createdAt mutation must fail
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({
      createdAt: new Date(Date.now() - 500),
      updatedAt: new Date(Date.now() - 500),
    })
  );

  // Ghost field must fail
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({
      isAdmin: true,
      updatedAt: new Date(Date.now() - 1000),
    })
  );

  // Future timestamp must fail
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({
      totalXp: 50,
      updatedAt: new Date(Date.now() + 60000),
    })
  );

  // Out-of-bounds hearts must fail
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({
      hearts: 99,
      updatedAt: new Date(Date.now() - 1000),
    })
  );
});

test("Owner can list/create/update level_progress, review_items, and achievements; cross-user blocked", async () => {
  const alice = testEnv.authenticatedContext(ALICE_UID).firestore();
  const bob = testEnv.authenticatedContext(BOB_UID).firestore();
  const ts = new Date(Date.now() - 5000);

  // Empty subcollection list works
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).collection("level_progress").get()
  );

  // Create and update level progress
  await assertSucceeds(
    alice
      .collection("users")
      .doc(ALICE_UID)
      .collection("level_progress")
      .doc("level_1")
      .set(validLevelProgress(1, 1, ts))
  );
  await assertSucceeds(
    alice
      .collection("users")
      .doc(ALICE_UID)
      .collection("level_progress")
      .doc("level_1")
      .update({
        completed: true,
        mastered: true,
        bestScore: 90,
        stars: 3,
        attempts: 1,
        xpEarned: 60,
        currentStage: 4,
        updatedAt: new Date(Date.now() - 1000),
      })
  );

  // Review item lifecycle (including optional expression field)
  await assertSucceeds(
    alice
      .collection("users")
      .doc(ALICE_UID)
      .collection("review_items")
      .doc("l1_q1")
      .set({
        ...validReviewItem(ts),
        expression: "8 + 7 = ?",
      })
  );
  await assertSucceeds(
    alice
      .collection("users")
      .doc(ALICE_UID)
      .collection("review_items")
      .doc("l1_q1")
      .update({
        expression: "8 + 7 = 15",
        resolved: true,
        updatedAt: new Date(Date.now() - 1000),
      })
  );
  await assertFails(
    alice
      .collection("users")
      .doc(ALICE_UID)
      .collection("review_items")
      .doc("l1_q1")
      .update({
        expression: "x".repeat(161),
        updatedAt: new Date(Date.now() - 500),
      })
  );
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).collection("review_items").get()
  );

  // Achievements lifecycle
  await assertSucceeds(
    alice
      .collection("users")
      .doc(ALICE_UID)
      .collection("achievements")
      .doc("first_lesson")
      .set({
        code: "first_lesson",
        title: "First Step",
        xpBonus: 20,
        createdAt: ts,
        updatedAt: ts,
      })
  );

  // Cross-user access blocked
  await assertFails(
    bob.collection("users").doc(ALICE_UID).collection("level_progress").get()
  );
  await assertFails(
    bob
      .collection("users")
      .doc(ALICE_UID)
      .collection("review_items")
      .doc("l1_q1")
      .get()
  );
  await assertFails(
    bob.collection("users").doc(ALICE_UID).collection("achievements").get()
  );
});

test("V2.0 fields validate types, enums, and bounds cleanly", async () => {
  const alice = testEnv.authenticatedContext(ALICE_UID).firestore();
  const created = new Date(Date.now() - 10000);
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).set({
      ...validProfile(ALICE_UID, created),
      coins: 50,
      equippedHat: "none",
      equippedTheme: "emerald",
      ownedItemsCsv: "emerald,none",
      activeDaysCsv: "2026-12-28",
      bossesDefeatedCsv: "",
      speedRunBestScore: 0,
      speedRunBestStreak: 0,
      missionsDate: "2026-12-28",
      missionsLessonsDone: 0,
      missionsQuestionsSolved: 0,
      missionsReviewsDone: 0,
      missionsClaimedCsv: "",
    })
  );

  // Valid V2.0 update
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).update({
      coins: 120,
      equippedHat: "crown",
      equippedTheme: "galaxy",
      ownedItemsCsv: "crown,emerald,galaxy,none",
      activeDaysCsv: "2026-12-27,2026-12-28",
      bossesDefeatedCsv: "world_1",
      speedRunBestScore: 14,
      speedRunBestStreak: 6,
      missionsDate: "2026-12-28",
      missionsLessonsDone: 2,
      missionsQuestionsSolved: 10,
      missionsReviewsDone: 2,
      missionsClaimedCsv: "lessons_2,questions_10",
      updatedAt: new Date(Date.now() - 1000),
    })
  );

  // Reject negative coins
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({
      coins: -10,
      updatedAt: new Date(Date.now() - 500),
    })
  );

  // Reject invalid hat enum
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({
      equippedHat: "pirate_ship",
      updatedAt: new Date(Date.now() - 500),
    })
  );

  // Reject invalid theme enum
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({
      equippedTheme: "neon_invalid",
      updatedAt: new Date(Date.now() - 500),
    })
  );

  // Accept pink, midnight, desert_gold themes and equippedTitle
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).update({
      equippedTheme: "pink",
      equippedTitle: "beginner",
      updatedAt: new Date(Date.now() - 480),
    })
  );
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).update({
      equippedTheme: "midnight",
      equippedTitle: "boss_slayer",
      updatedAt: new Date(Date.now() - 470),
    })
  );
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).update({
      equippedTheme: "desert_gold",
      updatedAt: new Date(Date.now() - 460),
    })
  );
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({
      equippedTitle: "x".repeat(61),
      updatedAt: new Date(Date.now() - 450),
    })
  );

  // Reject out-of-range speed run score
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({
      speedRunBestScore: 99999,
      updatedAt: new Date(Date.now() - 500),
    })
  );

  // Accept valid weekKey and weeklyXp
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).update({
      weekKey: "2026-W53",
      weeklyXp: 240,
      updatedAt: new Date(Date.now() - 400),
    })
  );
});

function validLeaderboardEntry(uid, ts, overrides = {}) {
  return {
    userId: uid,
    displayName: "Youssef",
    equippedHat: "crown",
    currentLevel: 5,
    totalXp: 420,
    points: 120,
    levelScore: 500000420,
    streakDays: 4,
    createdAt: ts,
    updatedAt: ts,
    ...overrides,
  };
}

test("Leaderboards: authenticated read, owner-only write, strict schema & period keys", async () => {
  const unauth = testEnv.unauthenticatedContext().firestore();
  const alice = testEnv.authenticatedContext(ALICE_UID).firestore();
  const bob = testEnv.authenticatedContext(BOB_UID).firestore();
  const ts = new Date(Date.now() - 5000);
  const dateKey = "2026-12-28";
  const weekKey = "2026-W53";

  // Unauthenticated cannot read or write any leaderboard
  await assertFails(unauth.collection("leaderboard_all").get());
  await assertFails(
    unauth.collection("leaderboard_daily").doc(dateKey).collection("entries").get()
  );
  await assertFails(
    unauth.collection("leaderboard_weekly").doc(weekKey).collection("entries").get()
  );
  await assertFails(
    unauth.collection("leaderboard_all").doc(ALICE_UID).set(validLeaderboardEntry(ALICE_UID, ts))
  );

  // Owner creates entries in all 3 leaderboards
  await assertSucceeds(
    alice.collection("leaderboard_all").doc(ALICE_UID).set(validLeaderboardEntry(ALICE_UID, ts, { points: 420 }))
  );
  await assertSucceeds(
    alice
      .collection("leaderboard_daily")
      .doc(dateKey)
      .collection("entries")
      .doc(ALICE_UID)
      .set(validLeaderboardEntry(ALICE_UID, ts, { points: 120 }))
  );
  await assertSucceeds(
    alice
      .collection("leaderboard_weekly")
      .doc(weekKey)
      .collection("entries")
      .doc(ALICE_UID)
      .set(validLeaderboardEntry(ALICE_UID, ts, { points: 310 }))
  );

  // Another signed-in user can list & query all 3 leaderboards
  await assertSucceeds(
    bob.collection("leaderboard_all").orderBy("levelScore", "desc").limit(50).get()
  );
  await assertSucceeds(
    bob
      .collection("leaderboard_daily")
      .doc(dateKey)
      .collection("entries")
      .orderBy("points", "desc")
      .limit(50)
      .get()
  );
  await assertSucceeds(
    bob
      .collection("leaderboard_weekly")
      .doc(weekKey)
      .collection("entries")
      .orderBy("points", "desc")
      .limit(50)
      .get()
  );

  // Cross-user write / spoof rejected
  await assertFails(
    bob.collection("leaderboard_all").doc(ALICE_UID).update({
      points: 99999,
      updatedAt: new Date(Date.now() - 500),
    })
  );
  await assertFails(
    bob
      .collection("leaderboard_all")
      .doc(BOB_UID)
      .set(validLeaderboardEntry(ALICE_UID, ts))
  );

  // Invalid dateKey / weekKey rejected
  await assertFails(
    alice
      .collection("leaderboard_daily")
      .doc("not-a-date")
      .collection("entries")
      .doc(ALICE_UID)
      .set(validLeaderboardEntry(ALICE_UID, ts))
  );
  await assertFails(
    alice
      .collection("leaderboard_weekly")
      .doc("2026-99")
      .collection("entries")
      .doc(ALICE_UID)
      .set(validLeaderboardEntry(ALICE_UID, ts))
  );

  // Out-of-bounds levelScore / invalid hat rejected
  await assertFails(
    alice.collection("leaderboard_all").doc(ALICE_UID).update({
      levelScore: 99,
      updatedAt: new Date(Date.now() - 500),
    })
  );
  await assertFails(
    alice.collection("leaderboard_all").doc(ALICE_UID).update({
      equippedHat: "illegal_hat",
      updatedAt: new Date(Date.now() - 500),
    })
  );

  // Owner partial update succeeds and preserves createdAt
  await assertSucceeds(
    alice.collection("leaderboard_all").doc(ALICE_UID).update({
      displayName: "Youssef K",
      totalXp: 460,
      points: 460,
      levelScore: 500000460,
      updatedAt: new Date(Date.now() - 500),
    })
  );
});
