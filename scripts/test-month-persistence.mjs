/** Lightweight persistence checks for economy/language month data. */

const store = new Map();
const localStorage = {
  getItem(key) {
    return store.has(key) ? store.get(key) : null;
  },
  setItem(key, value) {
    store.set(key, String(value));
  },
};

function readStoredObject(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return parsed;
  } catch {
    return {};
  }
}

function readStoredArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  return true;
}

function monthMemoKey(year, monthIndex) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

function saveMonthMemo(storageKey, year, monthIndex, text) {
  const map = { ...readStoredObject(storageKey) };
  map[monthMemoKey(year, monthIndex)] = String(text || "");
  return writeJson(storageKey, map);
}

function getMonthMemo(storageKey, year, monthIndex) {
  const map = readStoredObject(storageKey);
  const value = map[monthMemoKey(year, monthIndex)];
  return typeof value === "string" ? value : "";
}

const MEMO_KEY = "test-economy-month-memos";
const ENTRIES_KEY = "test-language-entries";
const CAL_MEMOS_KEY = "test-economy-memos";

saveMonthMemo(MEMO_KEY, 2025, 10, "11월 메모");
saveMonthMemo(MEMO_KEY, 2025, 11, "12월 메모");

const nov = getMonthMemo(MEMO_KEY, 2025, 10);
const dec = getMonthMemo(MEMO_KEY, 2025, 11);
if (nov !== "11월 메모" || dec !== "12월 메모") {
  throw new Error(`month memo map wiped or mismatched: nov=${nov} dec=${dec}`);
}

writeJson(CAL_MEMOS_KEY, [
  { id: "memo-1", date: "2025-11-15", body: "nov entry", category: "finance" },
]);
writeJson(CAL_MEMOS_KEY, [
  ...readStoredArray(CAL_MEMOS_KEY),
  { id: "memo-2", date: "2025-12-01", body: "dec entry", category: "finance" },
]);

const memos = readStoredArray(CAL_MEMOS_KEY);
if (memos.length !== 2) {
  throw new Error(`calendar memos lost across months: ${memos.length}`);
}
if (!memos.some((item) => item.date.startsWith("2025-11-"))) {
  throw new Error("november calendar memo missing after december save");
}

writeJson(ENTRIES_KEY, [
  { id: "lang-1", date: "2025-11-20", body: "nov study", startTime: "10:00", endTime: "11:00" },
]);
writeJson(ENTRIES_KEY, [
  ...readStoredArray(ENTRIES_KEY),
  { id: "lang-2", date: "2025-12-02", body: "dec study", startTime: "10:00", endTime: "11:00" },
]);

const entries = readStoredArray(ENTRIES_KEY);
if (entries.length !== 2) {
  throw new Error(`language entries lost across months: ${entries.length}`);
}
if (!entries.some((item) => item.date.startsWith("2025-11-"))) {
  throw new Error("november language entry missing after december save");
}

console.log("ok: month memo + calendar + language records persist across months");

const ROUTINE_KEY = "test-routine-week";

function normalizeWeekBucket(bucket) {
  if (!bucket || typeof bucket !== "object" || Array.isArray(bucket)) {
    return { checks: {}, cleaning: {}, exercise: {}, memo: "", labels: { cleaning: {}, exercise: {}, routine: {} } };
  }
  return {
    checks: bucket.checks && typeof bucket.checks === "object" ? bucket.checks : {},
    cleaning: bucket.cleaning && typeof bucket.cleaning === "object" ? bucket.cleaning : {},
    exercise: bucket.exercise && typeof bucket.exercise === "object" ? bucket.exercise : {},
    memo: typeof bucket.memo === "string" ? bucket.memo : "",
    labels: bucket.labels && typeof bucket.labels === "object" ? bucket.labels : { cleaning: {}, exercise: {}, routine: {} },
  };
}

function saveRoutineWeekState(state) {
  let existing = null;
  try {
    const raw = localStorage.getItem(ROUTINE_KEY);
    existing = raw ? JSON.parse(raw) : null;
  } catch {
    existing = null;
  }
  const existingWeeks =
    existing?.weeks && typeof existing.weeks === "object" ? existing.weeks : {};
  const weeks = { ...existingWeeks };
  Object.entries(state.weeks || {}).forEach(([weekKey, bucket]) => {
    weeks[weekKey] = normalizeWeekBucket(bucket);
  });
  writeJson(ROUTINE_KEY, {
    activeWeekKey: state.activeWeekKey || "",
    weeks,
  });
}

saveRoutineWeekState({
  activeWeekKey: "2025-11-24",
  weeks: {
    "2025-11-24": {
      checks: { morning: { "2025-11-25": true } },
      cleaning: { laundry: true },
      exercise: {},
      memo: "11월 4주차 메모",
    },
  },
});

saveRoutineWeekState({
  activeWeekKey: "2025-12-01",
  weeks: {
    "2025-12-01": {
      checks: {},
      cleaning: {},
      exercise: {},
      memo: "",
    },
  },
});

const routineState = JSON.parse(localStorage.getItem(ROUTINE_KEY));
if (!routineState.weeks["2025-11-24"]?.checks?.morning?.["2025-11-25"]) {
  throw new Error("routine past-week checks were dropped on rollover");
}
if (routineState.weeks["2025-11-24"].memo !== "11월 4주차 메모") {
  throw new Error("routine past-week memo was dropped on rollover");
}
if (!routineState.weeks["2025-12-01"]) {
  throw new Error("routine current week bucket missing after rollover");
}

saveRoutineWeekState({
  activeWeekKey: "2025-12-01",
  weeks: {
    "2025-11-24": {
      checks: { morning: { "2025-11-25": true } },
      cleaning: { laundry: true },
      exercise: {},
      memo: "자동저장된 지난주 메모",
    },
  },
});

const flushed = JSON.parse(localStorage.getItem(ROUTINE_KEY));
if (flushed.weeks["2025-11-24"].memo !== "자동저장된 지난주 메모") {
  throw new Error("routine memo flush for past week failed");
}
if (!flushed.weeks["2025-12-01"]) {
  throw new Error("flushing past-week memo dropped the current week bucket");
}

console.log("ok: routine week checks + memos persist across week rollover");
