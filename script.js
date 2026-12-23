const SESSION_KEY = "kitegamemode-session";
const SECTION_KEY = "kitegamemode-section";
const SHARED_BOARD_KEY = "kitegamemode-shared-board";
const SHARED_PAGE_VIEW_KEY = "kitegamemode-shared-page-view";
const SHARED_MEMBER_VIEW_KEY = "kitegamemode-shared-member-view";
const SHARED_ADMIN_ID = "kite";
const SHARED_DEFAULT_TITLE = "제목을 입력하세요";
const SHARED_CALENDAR_ITEMS = [{ id: "cal1", label: "" }];
const SHARED_CALENDAR_DONE_MIN = 3;
const SHARED_PERIOD_MAX_DAYS = 62;
const SECTIONS = ["schedule", "ledger", "health", "workout", "dev", "economy", "language"];
const DRAFTS_KEY = "kitegamemode-drafts";
const MEMOS_KEY = "kitegamemode-memos";
const LANGUAGE_ENTRIES_KEY = "kitegamemode-language-entries";
const LANGUAGE_DRAFTS_KEY = "kitegamemode-language-drafts";
const SCHEDULE_ENTRIES_KEY = "kitegamemode-schedule-entries";
const SCHEDULE_TODOS_KEY = "kitegamemode-schedule-todos";
const SCHEDULE_DAY_TODOS_KEY = "kitegamemode-schedule-day-todos";
const SCHEDULE_WEEK_TODOS_KEY = "kitegamemode-schedule-week-todos";
const SCHEDULE_DAY_RECORDS_KEY = "kitegamemode-schedule-day-records";
const SCHEDULE_MEALS_KEY = "kitegamemode-schedule-meals";
const MEAL_TIME_SLOTS = [
  { id: "breakfast", emoji: "⛅", label: "아침" },
  { id: "lunch", emoji: "☀️", label: "점심" },
  { id: "dinner", emoji: "🌙", label: "저녁" },
];
const WATER_MEAL_SLOT = { id: "water", emoji: "💧", label: "물" };
const COOKIE_MEAL_SLOT = { id: "cookie", emoji: "🍪", label: "쿠키" };
const SCHEDULE_MEAL_SLOTS = [...MEAL_TIME_SLOTS, WATER_MEAL_SLOT, COOKIE_MEAL_SLOT];
const HEALTH_MEAL_SLOTS = [...MEAL_TIME_SLOTS, COOKIE_MEAL_SLOT, WATER_MEAL_SLOT];
const HEALTH_COOKIE_SLOTS = [...MEAL_TIME_SLOTS, COOKIE_MEAL_SLOT];
const BINGE_FOOD_SLOTS = [
  { id: "rice", emoji: "🍚", label: "밥" },
  { id: "snack", emoji: "🍪", label: "과자" },
  { id: "drink", emoji: "🥤", label: "음료" },
];
const HEALTH_BINGE_KEY = "kitegamemode-health-binge-items";
const HEALTH_MEMOS_KEY = "kitegamemode-health-memos";
const ROUTINE_WEEK_KEY = "kitegamemode-routine-week";
const ROUTINE_ITEMS_KEY = "kitegamemode-routine-items";
const ECONOMY_MONTH_MEMO_KEY = "kitegamemode-economy-month-memos";
const ECONOMY_MONTH_TODOS_KEY = "kitegamemode-economy-month-todos";
const LEDGER_CATEGORIES_KEY = "kitegamemode-ledger-categories";
const LEDGER_TITLES_KEY = "kitegamemode-ledger-titles";
const LEDGER_ENTRIES_KEY = "kitegamemode-ledger-entries";
const HEALTH_ROUTINE_ITEMS_KEY = "kitegamemode-health-routine-items";
const HEALTH_ROUTINE_CHECKS_KEY = "kitegamemode-health-routine-checks";
const HEALTH_SUPPLEMENT_ITEMS_KEY = "kitegamemode-health-supplement-items";
const HEALTH_SUPPLEMENT_CHECKS_KEY = "kitegamemode-health-supplement-checks";
const HEALTH_HABIT_ITEMS_KEY = "kitegamemode-health-habit-items";
const HEALTH_HABIT_CHECKS_KEY = "kitegamemode-health-habit-checks";
const LEDGER_TITLE_LIMIT = 10;
const ECONOMY_ACHIEVE_GOALS_KEY = "kitegamemode-economy-achieve-goals";
const LANGUAGE_MONTH_MEMO_KEY = "kitegamemode-language-month-memos";
const LANGUAGE_DAY_TODOS_KEY = "kitegamemode-language-day-todos";
const DEV_ENTRIES_KEY = "kitegamemode-dev-entries";
const DEV_DAY_TODOS_KEY = "kitegamemode-dev-day-todos";
const DEV_GOALS_KEY = "kitegamemode-dev-goals";
const WORKOUT_ENTRIES_KEY = "kitegamemode-workout-entries";
const WORKOUT_GOALS_KEY = "kitegamemode-workout-goals";
const WORKOUT_PLANS_KEY = "kitegamemode-workout-plans";
const WORKOUT_FIGHTING_MEMO_KEY = "kitegamemode-workout-fighting-memo";
const ROUTINE_DAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"];
const ROUTINE_MATRIX_GROUPS = [
  [
    { id: "morning", label: "오전루틴" },
    { id: "lang-study", label: "외국어공부" },
    { id: "econ-study", label: "경제공부" },
    { id: "podcast", label: "팟캐스트" },
  ],
  [
    { id: "supplements", label: "영양제" },
    { id: "water", label: "물2리터" },
    { id: "no-dessert", label: "디저트X" },
  ],
  [
    { id: "afternoon", label: "오후루틴" },
    { id: "tidy", label: "짐정리" },
    { id: "skincare", label: "피부관리" },
    { id: "night", label: "나이트루틴" },
  ],
];
const CLEANING_ITEMS = [
  { id: "laundry", label: "빨래" },
  { id: "floor", label: "바닥" },
  { id: "bathroom", label: "화장실" },
  { id: "bathroom-extra", label: "화장실" },
  { id: "shoes", label: "신발장" },
  { id: "diffuser", label: "디퓨저" },
  { id: "trash", label: "쓰레기통" },
  { id: "closet", label: "옷장" },
  { id: "bedding", label: "침구•침대" },
  { id: "car", label: "자동차" },
];
const EXERCISE_MATRIX_GROUPS = [
  [{ id: "cardio", label: "유산소" }],
  [
    { id: "stretch", label: "스트레칭" },
    { id: "swelling", label: "붓기" },
  ],
  [
    { id: "upper", label: "상체" },
    { id: "abs", label: "복부" },
    { id: "diet", label: "다이어트" },
  ],
];
const EXERCISE_DONE_MIN = 3;

const LANG_CALENDAR_COLOR = "#d97706";
const DEV_CATEGORIES = [
  { id: "coding", label: "코딩", color: "#ef4444", soft: "#c47b6f" },
  { id: "cs", label: "CS", color: "#f97316", soft: "#c98a4e" },
  { id: "cert", label: "자격증", color: "#eab308", soft: "#c4ae5a" },
  { id: "interview", label: "면접", color: "#22c55e", soft: "#7a9e72" },
  { id: "project", label: "프로젝트", color: "#3b82f6", soft: "#6f8fb5" },
  { id: "cs2", label: "CS-2", color: "#4338ca", soft: "#8d8ad4" },
  { id: "math", label: "수학", color: "#a855f7", soft: "#9a78ad" },
  { id: "etc", label: "기타", color: "#ec4899", soft: "#e7a0c4" },
];
const DEV_DEFAULT_GOAL_MINUTES = 120;
const LANG_CATEGORIES = [
  { id: "study", label: "문법", color: "#ef4444", soft: "#c47b6f" },
  { id: "vocab", label: "단어", color: "#eab308", soft: "#c4ae5a" },
  { id: "listening", label: "청해", color: "#a855f7", soft: "#9a78ad" },
  { id: "extra", label: "대학", color: "#3b82f6", soft: "#6f8fb5" },
  { id: "reading", label: "독해", color: "#f97316", soft: "#c98a4e" },
  { id: "review", label: "복습", color: "#22c55e", soft: "#7a9e72" },
];

const CATEGORIES = [
  { id: "finance", label: "금융", color: "#ef4444", soft: "#c47b6f" },
  { id: "invest", label: "투자", color: "#f97316", soft: "#c98a4e" },
  { id: "estate", label: "부동산", color: "#eab308", soft: "#c4ae5a" },
  { id: "industry", label: "산업", color: "#22c55e", soft: "#7a9e72" },
  { id: "global", label: "국제", color: "#3b82f6", soft: "#6f8fb5" },
  { id: "policy", label: "정책", color: "#6366f1", soft: "#7a7eaf" },
  { id: "trend", label: "동향", color: "#a855f7", soft: "#9a78ad" },
];

const WORKOUT_CATEGORIES = [
  { id: "cardio", label: "유산소", color: "#e53935", soft: "#e7a3a0" },
  { id: "stretch", label: "스트레칭", color: "#fb8c00", soft: "#e7c08a" },
  { id: "upper", label: "상체", color: "#fdd835", soft: "#e6d98a" },
  { id: "lower", label: "하체", color: "#43a047", soft: "#9dc49a" },
  { id: "abs", label: "복부", color: "#1e88e5", soft: "#8eb6dd" },
  { id: "diet", label: "다이어트", color: "#8e24aa", soft: "#c49ac8" },
];
const WORKOUT_STRIPE_IDLE = "#f6f4ef";

const SCHEDULE_CATEGORIES = [
  { id: "event", label: "일정", color: "#f97316", soft: "#d0a06f", ink: "#a56b2f" },
  { id: "check", label: "확인", color: "#22c55e", soft: "#7fad7d", ink: "#3f7a45" },
  { id: "deadline", label: "마감기한", color: "#3b82f6", soft: "#7f9cc4", ink: "#3f5f8f" },
];

const loginPage = document.getElementById("loginPage");
const homePage = document.getElementById("homePage");
const sharedPage = document.getElementById("sharedPage");
const loginForm = document.getElementById("loginForm");
const loginId = document.getElementById("loginId");
const loginPassword = document.getElementById("loginPassword");
const loginError = document.getElementById("loginError");
const logoutBtn = document.getElementById("logoutBtn");
const sharedLogoutBtn = document.getElementById("sharedLogoutBtn");
const sharedSyncStatus = document.getElementById("sharedSyncStatus");
const sharedSetupHint = document.getElementById("sharedSetupHint");
const sharedTodoPanels = Array.from(document.querySelectorAll(".shared-todo"));
const sharedCalPanels = Array.from(document.querySelectorAll(".shared-cal"));
const sharedQuotePanels = Array.from(document.querySelectorAll(".shared-quote"));
const sharedRequestPanels = Array.from(document.querySelectorAll(".shared-request"));
const sharedTitleText = document.getElementById("sharedTitleText");
const sharedTitleEditBtn = document.getElementById("sharedTitleEditBtn");
const sharedTitleDisplay = document.getElementById("sharedTitleDisplay");
const sharedTitleEditForm = document.getElementById("sharedTitleEditForm");
const sharedTitleInput = document.getElementById("sharedTitleInput");
const sharedTitleCancelBtn = document.getElementById("sharedTitleCancelBtn");
const sharedAddPageBtn = document.getElementById("sharedAddPageBtn");
const sharedPagePrev = document.getElementById("sharedPagePrev");
const sharedPageNext = document.getElementById("sharedPageNext");
const sharedMemberPrev = document.getElementById("sharedMemberPrev");
const sharedMemberNext = document.getElementById("sharedMemberNext");
const sharedMemberTitle = document.getElementById("sharedMemberTitle");
const sharedPeriodText = document.getElementById("sharedPeriodText");
const sharedPeriodEdit = document.getElementById("sharedPeriodEdit");
const sharedPeriodStartInput = document.getElementById("sharedPeriodStartInput");
const sharedPeriodEndInput = document.getElementById("sharedPeriodEndInput");
const sharedMeetDateText = document.getElementById("sharedMeetDateText");
const sharedMeetDateInput = document.getElementById("sharedMeetDateInput");
const addMemoBtn = document.getElementById("addMemoBtn");
const pdfBtn = document.getElementById("pdfBtn");
const langPdfBtn = document.getElementById("langPdfBtn");
const workoutPdfBtn = document.getElementById("workoutPdfBtn");
const schedulePdfBtn = document.getElementById("schedulePdfBtn");
const homeHeader = document.getElementById("homeHeader");
const calendarView = document.getElementById("calendarView");
const memoView = document.getElementById("memoView");
const sectionSchedule = document.getElementById("sectionSchedule");
const sectionRoutine = document.getElementById("sectionRoutine");
const sectionLedger = document.getElementById("sectionLedger");
const sectionHealth = document.getElementById("sectionHealth");
const sectionWorkout = document.getElementById("sectionWorkout");
const sectionEconomy = document.getElementById("sectionEconomy");
const sectionLanguage = document.getElementById("sectionLanguage");
const sectionDev = document.getElementById("sectionDev");
const devActions = document.getElementById("devActions");
const ledgerActions = document.getElementById("ledgerActions");
const addLedgerBtn = document.getElementById("addLedgerBtn");
const ledgerDefaultsBtn = document.getElementById("ledgerDefaultsBtn");
const ledgerFormView = document.getElementById("ledgerFormView");
const ledgerFormBackBtn = document.getElementById("ledgerFormBackBtn");
const ledgerYearPickerBtn = document.getElementById("ledgerYearPickerBtn");
const ledgerMonthPickerBtn = document.getElementById("ledgerMonthPickerBtn");
const ledgerDayPickerBtn = document.getElementById("ledgerDayPickerBtn");
const ledgerYearPickerPanel = document.getElementById("ledgerYearPickerPanel");
const ledgerMonthPickerPanel = document.getElementById("ledgerMonthPickerPanel");
const ledgerDayPickerPanel = document.getElementById("ledgerDayPickerPanel");
const ledgerMajorBtn = document.getElementById("ledgerMajorBtn");
const ledgerMajorLabel = document.getElementById("ledgerMajorLabel");
const ledgerMajorPanel = document.getElementById("ledgerMajorPanel");
const ledgerMinorBtn = document.getElementById("ledgerMinorBtn");
const ledgerMinorLabel = document.getElementById("ledgerMinorLabel");
const ledgerMinorPanel = document.getElementById("ledgerMinorPanel");
const ledgerMenuSheet = document.getElementById("ledgerMenuSheet");
const ledgerMenuSheetBackdrop = document.getElementById("ledgerMenuSheetBackdrop");
const ledgerMenuSheetClose = document.getElementById("ledgerMenuSheetClose");
const ledgerIncomeBtn = document.getElementById("ledgerIncomeBtn");
const ledgerCategoryEditBtn = document.getElementById("ledgerCategoryEditBtn");
const ledgerCategorySheet = document.getElementById("ledgerCategorySheet");
const ledgerCategorySheetBackdrop = document.getElementById("ledgerCategorySheetBackdrop");
const ledgerCategorySheetClose = document.getElementById("ledgerCategorySheetClose");
const ledgerCategoryBody = document.getElementById("ledgerCategoryBody");
const ledgerCategorySaveBtn = document.getElementById("ledgerCategorySaveBtn");
const ledgerTitleEditBtn = document.getElementById("ledgerTitleEditBtn");
const ledgerTitleSheet = document.getElementById("ledgerTitleSheet");
const ledgerTitleSheetBackdrop = document.getElementById("ledgerTitleSheetBackdrop");
const ledgerTitleSheetClose = document.getElementById("ledgerTitleSheetClose");
const ledgerTitleBody = document.getElementById("ledgerTitleBody");
const ledgerTitleSaveBtn = document.getElementById("ledgerTitleSaveBtn");
const ledgerEntryFields = document.getElementById("ledgerEntryFields");
const ledgerTitleInput = document.getElementById("ledgerTitleInput");
const ledgerTitleSuggest = document.getElementById("ledgerTitleSuggest");
const ledgerTitleSuggestList = document.getElementById("ledgerTitleSuggestList");
const ledgerAmountInput = document.getElementById("ledgerAmountInput");
const ledgerMemoInput = document.getElementById("ledgerMemoInput");
const ledgerForm = document.getElementById("ledgerForm");
const ledgerFormSaveBtn = document.getElementById("ledgerFormSaveBtn");
const ledgerView = document.getElementById("ledgerView");
const ledgerCalendarTitle = document.getElementById("ledgerCalendarTitle");
const ledgerCalendarGrid = document.getElementById("ledgerCalendarGrid");
const ledgerCalendarPrev = document.getElementById("ledgerCalendarPrev");
const ledgerCalendarNext = document.getElementById("ledgerCalendarNext");
const ledgerLivingTitle = document.getElementById("ledgerLivingTitle");
const ledgerLivingTotal = document.getElementById("ledgerLivingTotal");
const ledgerLivingEditBtn = document.getElementById("ledgerLivingEditBtn");
const ledgerFixedEditBtn = document.getElementById("ledgerFixedEditBtn");
const ledgerFlexEditBtn = document.getElementById("ledgerFlexEditBtn");
const ledgerLivingBox = document.getElementById("ledgerLivingBox");
const ledgerFixedBox = document.getElementById("ledgerFixedBox");
const ledgerFlexBox = document.getElementById("ledgerFlexBox");
const ledgerLivingHint = document.getElementById("ledgerLivingHint");
const ledgerLivingContent = document.getElementById("ledgerLivingContent");
const ledgerLivingList = document.getElementById("ledgerLivingList");
const ledgerStatsTab = document.getElementById("ledgerStatsTab");
const ledgerIncomeSplitTab = document.getElementById("ledgerIncomeSplitTab");
const ledgerMonthAnalysisTab = document.getElementById("ledgerMonthAnalysisTab");
const ledgerPlanTab = document.getElementById("ledgerPlanTab");
const ledgerSpendPanel = document.getElementById("ledgerSpendPanel");
const ledgerStatsPanel = document.getElementById("ledgerStatsPanel");
const ledgerIncomeSplitPanel = document.getElementById("ledgerIncomeSplitPanel");
const ledgerAnalysisPanel = document.getElementById("ledgerAnalysisPanel");
const ledgerPlanPanel = document.getElementById("ledgerPlanPanel");
const ledgerFixedBody = document.getElementById("ledgerFixedBody");
const ledgerFlexBody = document.getElementById("ledgerFlexBody");
const devPdfBtn = document.getElementById("devPdfBtn");
const devAchievePercent = document.getElementById("devAchievePercent");
const devAchieveCount = document.getElementById("devAchieveCount");
const devAchieveBarFill = document.getElementById("devAchieveBarFill");
const devMonthStudyTotal = document.getElementById("devMonthStudyTotal");
const devDayStudyTitle = document.getElementById("devDayStudyTitle");
const devDayStudyTotal = document.getElementById("devDayStudyTotal");
const devDayStudyRatio = document.getElementById("devDayStudyRatio");
const devGoalEditBtn = document.getElementById("devGoalEditBtn");
const devGoalPopup = document.getElementById("devGoalPopup");
const devGoalHour = document.getElementById("devGoalHour");
const devGoalMinute = document.getElementById("devGoalMinute");
const devGoalCancel = document.getElementById("devGoalCancel");
const devGoalSave = document.getElementById("devGoalSave");
const devCategoryList = document.getElementById("devCategoryList");
const devDayTodoTitle = document.getElementById("devDayTodoTitle");
const devDayTodoCount = document.getElementById("devDayTodoCount");
const devDayTodoList = document.getElementById("devDayTodoList");
const devDayTodoAddBtn = document.getElementById("devDayTodoAddBtn");
const devDayTodoEditBtn = document.getElementById("devDayTodoEditBtn");
const devDayTodoSaveBtn = document.getElementById("devDayTodoSaveBtn");
const devDayTodoMove = document.getElementById("devDayTodoMove");
const devDayTodoMoveLabel = document.getElementById("devDayTodoMoveLabel");
const devDayTodoMoveGrid = document.getElementById("devDayTodoMoveGrid");
const devDayTodoMovePrev = document.getElementById("devDayTodoMovePrev");
const devDayTodoMoveNext = document.getElementById("devDayTodoMoveNext");
const devDayTodoMoveCancel = document.getElementById("devDayTodoMoveCancel");
const devDayTodoMoveConfirm = document.getElementById("devDayTodoMoveConfirm");
const devCalendarTitle = document.getElementById("devCalendarTitle");
const devCalendarGrid = document.getElementById("devCalendarGrid");
const devCalendarPrev = document.getElementById("devCalendarPrev");
const devCalendarNext = document.getElementById("devCalendarNext");
const devDayDetailTitle = document.getElementById("devDayDetailTitle");
const devDayDetailList = document.getElementById("devDayDetailList");
const devDayAddBtn = document.getElementById("devDayAddBtn");
const devDayEditBtn = document.getElementById("devDayEditBtn");
const headerActions = document.getElementById("headerActions");
const scheduleActions = document.getElementById("scheduleActions");
const scheduleCalendarTitle = document.getElementById("scheduleCalendarTitle");
const scheduleCalendarGrid = document.getElementById("scheduleCalendarGrid");
const scheduleCalendarPrev = document.getElementById("scheduleCalendarPrev");
const scheduleCalendarNext = document.getElementById("scheduleCalendarNext");
const workoutCalendarTitle = document.getElementById("workoutCalendarTitle");
const workoutCalendarGrid = document.getElementById("workoutCalendarGrid");
const workoutCalendarPrev = document.getElementById("workoutCalendarPrev");
const workoutCalendarNext = document.getElementById("workoutCalendarNext");
const workoutActions = document.getElementById("workoutActions");
const workoutView = document.getElementById("workoutView");
const workoutFormView = document.getElementById("workoutFormView");
const workoutFormBackBtn = document.getElementById("workoutFormBackBtn");
const workoutFormSaveBtn = document.getElementById("workoutFormSaveBtn");
const workoutYearPickerBtn = document.getElementById("workoutYearPickerBtn");
const workoutMonthPickerBtn = document.getElementById("workoutMonthPickerBtn");
const workoutDayPickerBtn = document.getElementById("workoutDayPickerBtn");
const workoutYearPickerPanel = document.getElementById("workoutYearPickerPanel");
const workoutMonthPickerPanel = document.getElementById("workoutMonthPickerPanel");
const workoutDayPickerPanel = document.getElementById("workoutDayPickerPanel");
const workoutChartPrev = document.getElementById("workoutChartPrev");
const workoutChartNext = document.getElementById("workoutChartNext");
const workoutChartTitle = document.getElementById("workoutChartTitle");
const workoutChartBody = document.getElementById("workoutChartBody");
const scheduleDayDetailHint = document.getElementById("scheduleDayDetailHint");
const scheduleDayDetailContent = document.getElementById(
  "scheduleDayDetailContent",
);
const scheduleDayDetailList = document.getElementById("scheduleDayDetailList");
const scheduleSelectedDayTitle = document.getElementById(
  "scheduleSelectedDayTitle",
);
const scheduleSelectedDayHint = document.getElementById(
  "scheduleSelectedDayHint",
);
const scheduleSelectedDayContent = document.getElementById(
  "scheduleSelectedDayContent",
);
const scheduleSelectedDayList = document.getElementById(
  "scheduleSelectedDayList",
);
const scheduleView = document.getElementById("scheduleView");
const scheduleFormView = document.getElementById("scheduleFormView");
const addScheduleBtn = document.getElementById("addScheduleBtn");
const scheduleFormBackBtn = document.getElementById("scheduleFormBackBtn");
const scheduleFormEditBtn = document.getElementById("scheduleFormEditBtn");
const scheduleFormSaveBtn = document.getElementById("scheduleFormSaveBtn");
const scheduleTitleInput = document.getElementById("scheduleTitleInput");
const scheduleDetailInput = document.getElementById("scheduleDetailInput");
const scheduleEditSheet = document.getElementById("scheduleEditSheet");
const scheduleEditSheetBackdrop = document.getElementById(
  "scheduleEditSheetBackdrop",
);
const scheduleEditSheetClose = document.getElementById("scheduleEditSheetClose");
const scheduleEditSheetTitle = document.getElementById("scheduleEditSheetTitle");
const scheduleEditList = document.getElementById("scheduleEditList");
const scheduleTodoCount = document.getElementById("scheduleTodoCount");
const scheduleTodoList = document.getElementById("scheduleTodoList");
const scheduleTodoEmpty = document.getElementById("scheduleTodoEmpty");
const scheduleTodoAddBtn = document.getElementById("scheduleTodoAddBtn");
const scheduleTodoEditBtn = document.getElementById("scheduleTodoEditBtn");
const scheduleTodoSaveBtn = document.getElementById("scheduleTodoSaveBtn");
const scheduleDayTodoTitle = document.getElementById("scheduleDayTodoTitle");
const scheduleDayTodoCount = document.getElementById("scheduleDayTodoCount");
const scheduleDayTodoList = document.getElementById("scheduleDayTodoList");
const scheduleDayTodoAddBtn = document.getElementById("scheduleDayTodoAddBtn");
const scheduleDayTodoEditBtn = document.getElementById("scheduleDayTodoEditBtn");
const scheduleDayTodoSaveBtn = document.getElementById("scheduleDayTodoSaveBtn");
const scheduleDayRecordTitle = document.getElementById("scheduleDayRecordTitle");
const scheduleDayRecordText = document.getElementById("scheduleDayRecordText");
const scheduleDayRecordEmpty = document.getElementById("scheduleDayRecordEmpty");
const scheduleDayRecordInput = document.getElementById("scheduleDayRecordInput");
const scheduleDayRecordEditBtn = document.getElementById("scheduleDayRecordEditBtn");
const scheduleDayRecordSaveBtn = document.getElementById("scheduleDayRecordSaveBtn");
const scheduleMealTitle = document.getElementById("scheduleMealTitle");
const scheduleMealList = document.getElementById("scheduleMealList");
const scheduleMealAddBtn = document.getElementById("scheduleMealAddBtn");
const scheduleDayTodoMove = document.getElementById("scheduleDayTodoMove");
const scheduleDayTodoMoveLabel = document.getElementById("scheduleDayTodoMoveLabel");
const scheduleDayTodoMoveGrid = document.getElementById("scheduleDayTodoMoveGrid");
const scheduleDayTodoMovePrev = document.getElementById("scheduleDayTodoMovePrev");
const scheduleDayTodoMoveNext = document.getElementById("scheduleDayTodoMoveNext");
const scheduleDayTodoMoveCancel = document.getElementById("scheduleDayTodoMoveCancel");
const scheduleDayTodoMoveConfirm = document.getElementById("scheduleDayTodoMoveConfirm");
const scheduleWeekTodoTitle = document.getElementById("scheduleWeekTodoTitle");
const scheduleWeekTodoCount = document.getElementById("scheduleWeekTodoCount");
const scheduleWeekTodoList = document.getElementById("scheduleWeekTodoList");
const scheduleWeekTodoAddBtn = document.getElementById("scheduleWeekTodoAddBtn");
const scheduleWeekTodoEditBtn = document.getElementById("scheduleWeekTodoEditBtn");
const scheduleWeekTodoSaveBtn = document.getElementById("scheduleWeekTodoSaveBtn");
const scheduleWeekTodoMove = document.getElementById("scheduleWeekTodoMove");
const scheduleWeekTodoMoveLabel = document.getElementById("scheduleWeekTodoMoveLabel");
const scheduleWeekTodoMoveGrid = document.getElementById("scheduleWeekTodoMoveGrid");
const scheduleWeekTodoMovePrev = document.getElementById("scheduleWeekTodoMovePrev");
const scheduleWeekTodoMoveNext = document.getElementById("scheduleWeekTodoMoveNext");
const scheduleWeekTodoMoveCancel = document.getElementById("scheduleWeekTodoMoveCancel");
const scheduleWeekTodoMoveConfirm = document.getElementById("scheduleWeekTodoMoveConfirm");
const routineWeekTodoTitle = document.getElementById("routineWeekTodoTitle");
const routineWeekTodoCount = document.getElementById("routineWeekTodoCount");
const routineWeekTodoList = document.getElementById("routineWeekTodoList");
const routineWeekTodoAddBtn = document.getElementById("routineWeekTodoAddBtn");
const routineWeekTodoEditBtn = document.getElementById("routineWeekTodoEditBtn");
const routineWeekTodoSaveBtn = document.getElementById("routineWeekTodoSaveBtn");
const routineWeekTodoMove = document.getElementById("routineWeekTodoMove");
const routineWeekTodoMoveLabel = document.getElementById("routineWeekTodoMoveLabel");
const routineWeekTodoMoveGrid = document.getElementById("routineWeekTodoMoveGrid");
const routineWeekTodoMovePrev = document.getElementById("routineWeekTodoMovePrev");
const routineWeekTodoMoveNext = document.getElementById("routineWeekTodoMoveNext");
const routineWeekTodoMoveCancel = document.getElementById("routineWeekTodoMoveCancel");
const routineWeekTodoMoveConfirm = document.getElementById("routineWeekTodoMoveConfirm");
const scheduleYearPickerBtn = document.getElementById("scheduleYearPickerBtn");
const scheduleMonthPickerBtn = document.getElementById("scheduleMonthPickerBtn");
const scheduleDayPickerBtn = document.getElementById("scheduleDayPickerBtn");
const scheduleYearPickerPanel = document.getElementById(
  "scheduleYearPickerPanel",
);
const scheduleMonthPickerPanel = document.getElementById(
  "scheduleMonthPickerPanel",
);
const scheduleDayPickerPanel = document.getElementById("scheduleDayPickerPanel");
const scheduleCategoryBtn = document.getElementById("scheduleCategoryBtn");
const scheduleCategoryDot = document.getElementById("scheduleCategoryDot");
const scheduleCategoryLabel = document.getElementById("scheduleCategoryLabel");
const scheduleCategoryPanel = document.getElementById("scheduleCategoryPanel");
const economyActions = document.getElementById("economyActions");
const languageActions = document.getElementById("languageActions");
const scheduleRoutineActions = document.getElementById("scheduleRoutineActions");
const routineWeekTitle = document.getElementById("routineWeekTitle");
const routineWeekPrev = document.getElementById("routineWeekPrev");
const routineWeekNext = document.getElementById("routineWeekNext");
const cleaningList = document.getElementById("cleaningList");
const cleaningCount = document.getElementById("cleaningCount");
const exerciseList = document.getElementById("exerciseList");
const exerciseEditBtn = document.getElementById("exerciseEditBtn");
const exerciseSaveBtn = document.getElementById("exerciseSaveBtn");
const routineMatrix = document.getElementById("routineMatrix");
const routineDefaultsBtn = document.getElementById("routineDefaultsBtn");
const routineDefaultsSheet = document.getElementById("routineDefaultsSheet");
const routineDefaultsSheetBackdrop = document.getElementById(
  "routineDefaultsSheetBackdrop",
);
const routineDefaultsSheetClose = document.getElementById("routineDefaultsSheetClose");
const routineDefaultsBody = document.getElementById("routineDefaultsBody");
const routineDefaultsSaveBtn = document.getElementById("routineDefaultsSaveBtn");
const routineDayMemoInputs = Array.from(
  document.querySelectorAll("#routineDayMemos textarea"),
);
const economyMonthMemoInput = document.getElementById("economyMonthMemoInput");
const economyMonthMemoEditBtn = document.getElementById("economyMonthMemoEditBtn");
const economyMonthTodoCount = document.getElementById("economyMonthTodoCount");
const economyMonthTodoList = document.getElementById("economyMonthTodoList");
const economyMonthTodoEmpty = document.getElementById("economyMonthTodoEmpty");
const economyMonthTodoAddBtn = document.getElementById("economyMonthTodoAddBtn");
const economyMonthTodoEditBtn = document.getElementById("economyMonthTodoEditBtn");
const economyMonthTodoSaveBtn = document.getElementById("economyMonthTodoSaveBtn");
const langMonthMemoInput = document.getElementById("langMonthMemoInput");
const langDayTodoTitle = document.getElementById("langDayTodoTitle");
const langDayTodoCount = document.getElementById("langDayTodoCount");
const langDayTodoList = document.getElementById("langDayTodoList");
const langDayTodoAddBtn = document.getElementById("langDayTodoAddBtn");
const langDayTodoEditBtn = document.getElementById("langDayTodoEditBtn");
const langDayTodoSaveBtn = document.getElementById("langDayTodoSaveBtn");
const langDayTodoMove = document.getElementById("langDayTodoMove");
const langDayTodoMoveLabel = document.getElementById("langDayTodoMoveLabel");
const langDayTodoMoveGrid = document.getElementById("langDayTodoMoveGrid");
const langDayTodoMovePrev = document.getElementById("langDayTodoMovePrev");
const langDayTodoMoveNext = document.getElementById("langDayTodoMoveNext");
const langDayTodoMoveCancel = document.getElementById("langDayTodoMoveCancel");
const langDayTodoMoveConfirm = document.getElementById("langDayTodoMoveConfirm");
const langDayTodoRoutine = document.getElementById("langDayTodoRoutine");
const langDayTodoRoutineLabel = document.getElementById("langDayTodoRoutineLabel");
const langDayTodoRoutineGrid = document.getElementById("langDayTodoRoutineGrid");
const langDayTodoRoutinePrev = document.getElementById("langDayTodoRoutinePrev");
const langDayTodoRoutineNext = document.getElementById("langDayTodoRoutineNext");
const langDayTodoRoutineCancel = document.getElementById("langDayTodoRoutineCancel");
const langDayTodoRoutineSave = document.getElementById("langDayTodoRoutineSave");
const langDayTodoDelete = document.getElementById("langDayTodoDelete");
const langDayTodoDeleteToday = document.getElementById("langDayTodoDeleteToday");
const langDayTodoDeleteForward = document.getElementById("langDayTodoDeleteForward");
const langDayTodoDeleteCancel = document.getElementById("langDayTodoDeleteCancel");
const langDayTodoDeleteConfirm = document.getElementById("langDayTodoDeleteConfirm");
const languageView = document.getElementById("languageView");
const langFormView = document.getElementById("langFormView");
const langFormBackBtn = document.getElementById("langFormBackBtn");
const langFormSaveBtn = document.getElementById("langFormSaveBtn");
const langDraftListBtn = document.getElementById("langDraftListBtn");
const langDraftSaveBtn = document.getElementById("langDraftSaveBtn");
const langDraftSheet = document.getElementById("langDraftSheet");
const langDraftSheetBackdrop = document.getElementById("langDraftSheetBackdrop");
const langDraftSheetClose = document.getElementById("langDraftSheetClose");
const langDraftList = document.getElementById("langDraftList");
const langYearPickerBtn = document.getElementById("langYearPickerBtn");
const langMonthPickerBtn = document.getElementById("langMonthPickerBtn");
const langDayPickerBtn = document.getElementById("langDayPickerBtn");
const langYearPickerPanel = document.getElementById("langYearPickerPanel");
const langMonthPickerPanel = document.getElementById("langMonthPickerPanel");
const langDayPickerPanel = document.getElementById("langDayPickerPanel");
const langStartTime = document.getElementById("langStartTime");
const langEndTime = document.getElementById("langEndTime");
const langCategoryBtn = document.getElementById("langCategoryBtn");
const langCategoryDot = document.getElementById("langCategoryDot");
const langCategoryLabel = document.getElementById("langCategoryLabel");
const langCategoryPanel = document.getElementById("langCategoryPanel");
const langBody = document.getElementById("langBody");
const pageTabs = Array.from(document.querySelectorAll(".page-tab"));
const calendarTitle = document.getElementById("calendarTitle");
const calendarGrid = document.getElementById("calendarGrid");
const calendarPrev = document.getElementById("calendarPrev");
const calendarNext = document.getElementById("calendarNext");
const langStudyTotal = document.getElementById("langStudyTotal");
const langStudyCategoryList = document.getElementById("langStudyCategoryList");
const langCalendarTitle = document.getElementById("langCalendarTitle");
const langCalendarGrid = document.getElementById("langCalendarGrid");
const langCalendarPrev = document.getElementById("langCalendarPrev");
const langCalendarNext = document.getElementById("langCalendarNext");
const langDayDetailHint = document.getElementById("langDayDetailHint");
const langDayDetailContent = document.getElementById("langDayDetailContent");
const langDayDetailTitle = document.getElementById("langDayDetailTitle");
const langDayDetailList = document.getElementById("langDayDetailList");
const langDayAddBtn = document.getElementById("langDayAddBtn");
const langDayEditBtn = document.getElementById("langDayEditBtn");
const dayDetailHint = document.getElementById("dayDetailHint");
const dayDetailContent = document.getElementById("dayDetailContent");
const dayDetailTitle = document.getElementById("dayDetailTitle");
const dayDetailList = document.getElementById("dayDetailList");
const achievePercent = document.getElementById("achievePercent");
const achieveCount = document.getElementById("achieveCount");
const achieveBarFill = document.getElementById("achieveBarFill");
const economyAchieveEditBtn = document.getElementById("economyAchieveEditBtn");
const chartBody = document.getElementById("chartBody");
const memoBackBtn = document.getElementById("memoBackBtn");
const draftListBtn = document.getElementById("draftListBtn");
const draftSaveBtn = document.getElementById("draftSaveBtn");
const memoSaveBtn = document.getElementById("memoSaveBtn");
const yearPickerBtn = document.getElementById("yearPickerBtn");
const monthPickerBtn = document.getElementById("monthPickerBtn");
const dayPickerBtn = document.getElementById("dayPickerBtn");
const yearPickerPanel = document.getElementById("yearPickerPanel");
const monthPickerPanel = document.getElementById("monthPickerPanel");
const dayPickerPanel = document.getElementById("dayPickerPanel");
const categoryBtn = document.getElementById("categoryBtn");
const categoryDot = document.getElementById("categoryDot");
const categoryLabel = document.getElementById("categoryLabel");
const categoryPanel = document.getElementById("categoryPanel");
const memoBody = document.getElementById("memoBody");
const draftSheet = document.getElementById("draftSheet");
const draftSheetBackdrop = document.getElementById("draftSheetBackdrop");
const draftSheetClose = document.getElementById("draftSheetClose");
const draftList = document.getElementById("draftList");
const toast = document.getElementById("toast");

let currentAccount = null;
let activeSection = "schedule";
let viewYear = new Date().getFullYear();
let viewMonth = new Date().getMonth();
let langViewYear = new Date().getFullYear();
let devViewYear = new Date().getFullYear();
let devViewMonth = new Date().getMonth();
let langViewMonth = new Date().getMonth();
let scheduleViewYear = new Date().getFullYear();
let scheduleViewMonth = new Date().getMonth();
let workoutViewYear = new Date().getFullYear();
let workoutViewMonth = new Date().getMonth();
let selectedScheduleDateKey = null;
let selectedWorkoutDateKey = null;
let workoutChartIndex = 0;
let workoutGoalEdit = false;
let workoutPlanEdit = false;
let workoutFightingMemoDirty = false;
let workoutDayEditing = false;
let workoutFormDate = todayDate();
let editingWorkoutId = null;
let scheduleFormDate = todayDate();
let editingScheduleEntryId = null;
let selectedScheduleCategory = "";
let scheduleTodoEditMode = false;
let scheduleTodoDraft = null;
let scheduleTodoLoadedMonth = "";
let scheduleDayTodoEditMode = false;
let scheduleDayTodoDraft = null;
let scheduleDayTodoLoadedDate = "";
let scheduleDayRecordEditMode = false;
let scheduleDayRecordDraft = "";
let scheduleDayRecordLoadedDate = "";
let scheduleCleaningEditMode = false;
let scheduleCleaningDraft = null;
let scheduleCleaningLoadedWeek = "";
let scheduleDayTodoMoveItemId = "";
let scheduleDayTodoMoveYear = 0;
let scheduleDayTodoMoveMonth = 0;
let scheduleDayTodoMoveKey = "";
let scheduleWeekTodoEditMode = false;
let scheduleWeekTodoDraft = null;
let scheduleWeekTodoLoadedKey = "";
let scheduleWeekTodoMoveItemId = "";
let scheduleWeekTodoMoveYear = 0;
let scheduleWeekTodoMoveMonth = 0;
let scheduleWeekTodoMoveKey = "";
let scheduleMealEditMode = false;
let healthBingeEditMode = false;
let healthBingeDraft = null;
let healthMemoEditMode = false;
let healthMemoDraft = "";
let healthMemoLoadedWeek = "";
let scheduleMealDraft = null;
let scheduleMealLoadedDate = "";
let selectedDateKey = null;
let economyAchieveEdit = false;
let editingDraftId = null;
let editingMemoId = null;
let formDate = todayDate();
let selectedCategory = "";
let langFormDate = new Date();
let selectedLangCategory = "";
let selectedLangDateKey = null;
let langDayEditing = false;
let selectedDevDateKey = null;
let devDayEditing = false;
let devDayNewDrafts = [];
let devDayTodoEditMode = false;
let devDayTodoDraft = null;
let devDayTodoLoadedDate = "";
let devDayTodoMoveItemId = "";
let devDayTodoMoveYear = 0;
let devDayTodoMoveMonth = 0;
let devDayTodoMoveKey = "";
let langDayNewDrafts = [];
let editingLangDraftId = null;
let editingLangEntryId = null;
let toastTimer = 0;
let routineWeekTimer = 0;
let routineViewMonday = null;
let routineMemoLoadedWeek = "";
let economyMemoLoadedMonth = "";
let economyMonthTodoEditMode = false;
let economyMonthTodoDraft = null;
let economyMonthTodoLoadedMonth = "";
let ledgerFormDate = null;
let ledgerFormKind = "expense";
let ledgerMajorId = "";
let ledgerMinorId = "";
let ledgerCategoryDraft = null;
let ledgerTitleDraft = null;
let ledgerViewYear = new Date().getFullYear();
let ledgerViewMonth = new Date().getMonth();
let selectedLedgerDateKey = null;
let ledgerSideView = "stats";
let healthViewMonday = null;
let healthRoutineEditMode = false;
let healthRoutineDraft = null;
let healthSupplementEditMode = false;
let healthSupplementDeleteMode = false;
let healthSupplementDraft = null;
let healthMealDateKey = "";
let ledgerStatsSelection = null;
let ledgerStatsWeek = 0;
const ledgerStatsOpen = new Set();
let ledgerEditingId = "";
let ledgerPickEdit = "";
let langMemoLoadedMonth = "";
let langDayTodoEditMode = false;
let langDayTodoDraft = null;
let langDayTodoLoadedDate = "";
let langDayTodoMoveItemId = "";
let langDayTodoMoveYear = 0;
let langDayTodoMoveMonth = 0;
let langDayTodoMoveKey = "";
let langDayTodoRoutineItemId = "";
let langDayTodoRoutineYear = 0;
let langDayTodoRoutineMonth = 0;
let langDayTodoRoutineKey = "";
let langDayTodoDeleteItemId = "";
let langDayTodoDeleteChoice = "";
let routineItemsConfig = null;
let exerciseEditMode = false;
let sharedDbRef = null;
let sharedSyncReady = false;
let sharedBoard = { pages: [] };
let sharedActivePageId = "";
let sharedViewMemberId = "";
let sharedBoardApplyingRemote = false;
let personalDbRef = null;
let personalSyncReady = false;
let personalApplyingRemote = false;
let personalPushTimer = 0;
let personalLastPushedAt = 0;
let personalLastPushedBy = "";
let personalPendingLocalKeys = new Set();
const PERSONAL_HOME_SYNC_VERSION = 2;
let memoAutosaveTimer = 0;
let sharedTitleEditing = false;
const sharedQuoteViewIndex = {};
const sharedQuoteFormMode = {};

function pad2(value) {
  return String(value).padStart(2, "0");
}

function timeToMinutes(value) {
  if (typeof value !== "string" || !value.includes(":")) {
    return null;
  }
  const [hours, minutes] = value.split(":").map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return null;
  }
  return hours * 60 + minutes;
}

function formatMinutesLabel(totalMinutes) {
  const total = Math.max(0, Math.floor(totalMinutes));
  const hours = Math.floor(total / 60);
  const minutes = total % 60;

  if (hours && minutes) {
    return `${hours}시간 ${minutes}분`;
  }
  if (hours) {
    return `${hours}시간`;
  }
  return `${minutes}분`;
}

function studyTimeParts(value) {
  const parts = typeof value === "string" ? value.split(":") : [];
  const hour = /^\d{1,2}$/.test(parts[0] || "") ? pad2(Number(parts[0])) : "";
  const minute = /^\d{1,2}$/.test(parts[1] || "") ? Number(parts[1]) : null;
  return {
    hour: hour && Number(hour) >= 0 && Number(hour) <= 23 ? hour : "",
    minute: minute !== null && minute >= 0 && minute <= 59 ? minute : null,
  };
}

function studyMinuteChoices() {
  const minutes = [];
  for (let minute = 0; minute < 60; minute += 5) {
    minutes.push(minute);
  }
  return minutes;
}

function fillStudyMinuteSelect(select, currentMinute) {
  select.replaceChildren();
  const blank = document.createElement("option");
  blank.value = "";
  blank.textContent = "분";
  select.appendChild(blank);
  studyMinuteChoices().forEach((minute) => {
    const option = document.createElement("option");
    option.value = pad2(minute);
    option.textContent = pad2(minute);
    select.appendChild(option);
  });
  const next = Number.isInteger(currentMinute) ? pad2(currentMinute) : "";
  select.value = select.querySelector(`option[value="${next}"]`) ? next : "";
}

function createStudyTimeField(value, datasetName, label) {
  const field = document.createElement("span");
  field.className = "study-time";
  const hour = document.createElement("select");
  hour.className = "study-time__part";
  hour.setAttribute("aria-label", `${label} 시`);
  const minute = document.createElement("select");
  minute.className = "study-time__part";
  minute.setAttribute("aria-label", `${label} 분`);
  const colon = document.createElement("span");
  colon.className = "study-time__colon";
  colon.textContent = ":";
  const hidden = document.createElement("input");
  hidden.type = "hidden";
  hidden.dataset[datasetName] = "1";

  const blankHour = document.createElement("option");
  blankHour.value = "";
  blankHour.textContent = "시";
  hour.appendChild(blankHour);
  for (let index = 0; index < 24; index += 1) {
    const option = document.createElement("option");
    option.value = pad2(index);
    option.textContent = pad2(index);
    hour.appendChild(option);
  }

  const parsed = studyTimeParts(value);
  fillStudyMinuteSelect(minute, parsed.minute);
  if (parsed.hour) {
    hour.value = parsed.hour;
  }
  const sync = () => {
    hidden.value = hour.value && minute.value ? `${hour.value}:${minute.value}` : "";
  };
  const notify = () => {
    sync();
    hidden.dispatchEvent(new Event("input"));
  };
  hour.addEventListener("change", notify);
  minute.addEventListener("change", notify);
  sync();
  field.append(hour, colon, minute, hidden);
  return field;
}

function mountStudyTimeControl(input, label) {
  if (!input || input.dataset.studyTimeMounted) {
    return;
  }
  input.dataset.studyTimeMounted = "1";
  input.type = "hidden";
  const field = createStudyTimeField(input.value, "studyTimeMirror", label);
  const mirror = field.querySelector("input[type='hidden']");
  const [hour, minute] = field.querySelectorAll("select");
  mirror.remove();
  input.before(field);
  const push = () => {
    input.value = hour.value && minute.value ? `${hour.value}:${minute.value}` : "";
  };
  hour.addEventListener("change", push);
  minute.addEventListener("change", push);
  input.reflectStudyTime = () => {
    const parsed = studyTimeParts(input.value);
    hour.value = parsed.hour;
    fillStudyMinuteSelect(minute, parsed.minute);
    push();
  };
  push();
}

mountStudyTimeControl(langStartTime, "시작");
mountStudyTimeControl(langEndTime, "종료");

function formatStudyDuration(startTime, endTime) {
  const start = timeToMinutes(startTime);
  const end = timeToMinutes(endTime);
  if (start === null || end === null || end <= start) {
    return "";
  }
  return formatMinutesLabel(end - start);
}

function dateKey(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function parseDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function findAccount(id, password) {
  return ACCOUNTS.find(
    (account) =>
      account.id.toUpperCase() === id.trim().toUpperCase() &&
      account.password === password,
  );
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

const PERSONAL_SYNC_STORAGE_KEYS = new Set([
  DRAFTS_KEY,
  MEMOS_KEY,
  LANGUAGE_ENTRIES_KEY,
  LANGUAGE_DRAFTS_KEY,
  SCHEDULE_ENTRIES_KEY,
  SCHEDULE_TODOS_KEY,
  SCHEDULE_DAY_TODOS_KEY,
  SCHEDULE_WEEK_TODOS_KEY,
  SCHEDULE_DAY_RECORDS_KEY,
  SCHEDULE_MEALS_KEY,
  ROUTINE_WEEK_KEY,
  ROUTINE_ITEMS_KEY,
  ECONOMY_MONTH_MEMO_KEY,
  ECONOMY_MONTH_TODOS_KEY,
  LEDGER_CATEGORIES_KEY,
  LEDGER_TITLES_KEY,
  LEDGER_ENTRIES_KEY,
  HEALTH_ROUTINE_ITEMS_KEY,
  HEALTH_ROUTINE_CHECKS_KEY,
  HEALTH_SUPPLEMENT_ITEMS_KEY,
  HEALTH_SUPPLEMENT_CHECKS_KEY,
  HEALTH_HABIT_ITEMS_KEY,
  HEALTH_HABIT_CHECKS_KEY,
  HEALTH_BINGE_KEY,
  HEALTH_MEMOS_KEY,
  ECONOMY_ACHIEVE_GOALS_KEY,
  LANGUAGE_MONTH_MEMO_KEY,
  LANGUAGE_DAY_TODOS_KEY,
  DEV_ENTRIES_KEY,
  DEV_DAY_TODOS_KEY,
  DEV_GOALS_KEY,
  WORKOUT_ENTRIES_KEY,
  WORKOUT_GOALS_KEY,
  WORKOUT_PLANS_KEY,
  WORKOUT_FIGHTING_MEMO_KEY,
]);

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    if (!personalApplyingRemote && PERSONAL_SYNC_STORAGE_KEYS.has(key)) {
      if (!personalSyncReady) {
        personalPendingLocalKeys.add(key);
      }
      queuePersonalHomePush();
    }
    return true;
  } catch {
    showToast("저장 공간이 부족하거나 저장에 실패했습니다");
    return false;
  }
}

function readStoredObject(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed;
  } catch {
    return {};
  }
}

function readStoredArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadDrafts() {
  return readJson(DRAFTS_KEY, []);
}

function saveDrafts(drafts) {
  writeJson(DRAFTS_KEY, drafts);
}

function loadMemos() {
  return readStoredArray(MEMOS_KEY).filter(
    (memo) => memo && typeof memo === "object" && typeof memo.id === "string",
  );
}

function saveMemos(memos) {
  if (!Array.isArray(memos)) {
    return false;
  }
  // Always rewrite from the latest full list, but never replace stored history
  // with a non-array / invalid payload if something went wrong upstream.
  const sanitized = memos.filter(
    (memo) => memo && typeof memo === "object" && typeof memo.id === "string",
  );
  return writeJson(MEMOS_KEY, sanitized);
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 1600);
}

function memoPlainText(value) {
  const raw = String(value || "");
  if (!/<[a-z/]/i.test(raw)) {
    return raw;
  }
  return raw
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(div|p)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/\n{3,}/g, "\n\n");
}

function showPage(page) {
  loginPage.hidden = page !== "login";
  homePage.hidden = page !== "home";
  sharedPage.hidden = page !== "shared";
}

function isSharedAccount(account) {
  return account?.role === "shared";
}

function sharedMemberIds() {
  return typeof SHARED_MEMBER_IDS !== "undefined" && Array.isArray(SHARED_MEMBER_IDS)
    ? SHARED_MEMBER_IDS.slice()
    : ["kite", "jinee", "heeya"];
}

function emptySharedTodos() {
  return sharedMemberIds().reduce((acc, memberId) => {
    acc[memberId] = [];
    return acc;
  }, {});
}

function isSharedAdmin(account = currentAccount) {
  return (
    account?.role === "shared" &&
    String(account.id || "").toUpperCase() === SHARED_ADMIN_ID.toUpperCase()
  );
}

function canEditSharedMemberTodos(memberId, account = currentAccount) {
  if (!account || account.role !== "shared") {
    return false;
  }
  if (isSharedAdmin(account)) {
    return true;
  }
  return String(account.id || "").toUpperCase() === String(memberId || "").toUpperCase();
}

function canEditSharedMemberOwn(memberId, account = currentAccount) {
  if (!account || account.role !== "shared") {
    return false;
  }
  return String(account.id || "").toUpperCase() === String(memberId || "").toUpperCase();
}

function canEditSharedMemberQuotes(memberId, account = currentAccount) {
  return canEditSharedMemberOwn(memberId, account);
}

function canEditSharedMemberCalendar(memberId, account = currentAccount) {
  return canEditSharedMemberOwn(memberId, account);
}

function canAddSharedRequest(memberId, account = currentAccount) {
  if (!account || account.role !== "shared") {
    return false;
  }
  return String(account.id || "").toUpperCase() !== String(memberId || "").toUpperCase();
}

function createSharedRequestId() {
  return `req-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createSharedTodoId() {
  return `todo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createSharedQuoteId() {
  return `quote-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function todaySharedDateKey() {
  return dateKey(new Date());
}

function createSharedPageId() {
  return `page-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeSharedDateValue(value) {
  if (typeof value !== "string") {
    return "";
  }
  const trimmed = value.trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : "";
}

function formatSharedMeetDate(value) {
  const normalized = normalizeSharedDateValue(value);
  if (!normalized) {
    return "";
  }
  const [year, month, day] = normalized.split("-").map(Number);
  if (!year || !month || !day) {
    return "";
  }
  return `${year}. ${month}. ${day}.`;
}

function formatSharedPeriodRange(startValue, endValue) {
  const startLabel = formatSharedMeetDate(startValue);
  const endLabel = formatSharedMeetDate(endValue);
  if (startLabel && endLabel) {
    return `${startLabel} ~ ${endLabel}`;
  }
  if (startLabel) {
    return `${startLabel} ~`;
  }
  if (endLabel) {
    return `~ ${endLabel}`;
  }
  return "";
}

function emptySharedCalendars() {
  return sharedMemberIds().reduce((acc, memberId) => {
    acc[memberId] = SHARED_CALENDAR_ITEMS.reduce((itemAcc, item) => {
      itemAcc[item.id] = {};
      return itemAcc;
    }, {});
    return acc;
  }, {});
}

function normalizeSharedCalendarDays(rawDays) {
  if (!rawDays || typeof rawDays !== "object" || Array.isArray(rawDays)) {
    return {};
  }
  return Object.keys(rawDays).reduce((acc, key) => {
    if (normalizeSharedDateValue(key) && rawDays[key]) {
      acc[key] = true;
    }
    return acc;
  }, {});
}

function normalizeSharedCalendarsMap(rawCalendars) {
  const next = emptySharedCalendars();
  sharedMemberIds().forEach((memberId) => {
    const memberSource =
      rawCalendars && typeof rawCalendars === "object" ? rawCalendars[memberId] : null;
    SHARED_CALENDAR_ITEMS.forEach((item) => {
      next[memberId][item.id] = normalizeSharedCalendarDays(memberSource?.[item.id]);
    });
  });
  return next;
}

function createEmptySharedPage(overrides = {}) {
  return {
    id: overrides.id || createSharedPageId(),
    title: typeof overrides.title === "string" ? overrides.title.trim() : "",
    periodStart: normalizeSharedDateValue(overrides.periodStart),
    periodEnd: normalizeSharedDateValue(overrides.periodEnd),
    meetDate: normalizeSharedDateValue(overrides.meetDate),
    todos: normalizeSharedTodosMap(overrides.todos),
    calendars: normalizeSharedCalendarsMap(overrides.calendars),
    quotes: normalizeSharedQuotesMap(overrides.quotes),
    requests: normalizeSharedRequestsMap(overrides.requests),
    createdAt: Number(overrides.createdAt) || Date.now(),
  };
}

function sharedPeriodDateList(page = getActiveSharedPage()) {
  const startKey = normalizeSharedDateValue(page?.periodStart);
  const endKey = normalizeSharedDateValue(page?.periodEnd);
  if (!startKey || !endKey) {
    return [];
  }
  let start = parseDateKey(startKey);
  let end = parseDateKey(endKey);
  if (!start || !end) {
    return [];
  }
  if (start.getTime() > end.getTime()) {
    const swap = start;
    start = end;
    end = swap;
  }
  const dates = [];
  const cursor = new Date(start);
  cursor.setHours(12, 0, 0, 0);
  const last = new Date(end);
  last.setHours(12, 0, 0, 0);
  while (cursor.getTime() <= last.getTime() && dates.length < SHARED_PERIOD_MAX_DAYS) {
    dates.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

function sharedCalendarDayLabel(date) {
  return String(date.getDate());
}

function mondayIndexFromDate(date) {
  return (date.getDay() + 6) % 7;
}

function sharedCalendarGridCells(dates) {
  if (!dates.length) {
    return [];
  }
  const dateMap = new Map(dates.map((date) => [dateKey(date), date]));
  const first = dates[0];
  const last = dates[dates.length - 1];
  const gridStart = new Date(first);
  gridStart.setDate(first.getDate() - mondayIndexFromDate(first));
  gridStart.setHours(12, 0, 0, 0);

  const gridEnd = new Date(last);
  gridEnd.setDate(last.getDate() + (6 - mondayIndexFromDate(last)));
  gridEnd.setHours(12, 0, 0, 0);

  const cells = [];
  const cursor = new Date(gridStart);
  while (cursor.getTime() <= gridEnd.getTime()) {
    const key = dateKey(cursor);
    const inPeriod = dateMap.has(key);
    cells.push(
      inPeriod
        ? { date: new Date(cursor), key, empty: false }
        : { date: null, key: "", empty: true },
    );
    cursor.setDate(cursor.getDate() + 1);
  }
  return cells;
}

function normalizeSharedTodo(raw, fallbackMember) {
  if (!raw || typeof raw !== "object") {
    return null;
  }
  const text = typeof raw.text === "string" ? raw.text.trim() : "";
  if (!text) {
    return null;
  }
  const createdBy =
    typeof raw.createdBy === "string" && raw.createdBy
      ? raw.createdBy
      : fallbackMember;
  return {
    id: typeof raw.id === "string" && raw.id ? raw.id : createSharedTodoId(),
    text,
    done: Boolean(raw.done),
    createdBy,
    createdAt: Number(raw.createdAt) || Date.now(),
    byAdmin: Boolean(
      raw.byAdmin ||
        (String(createdBy).toUpperCase() === SHARED_ADMIN_ID.toUpperCase() &&
          String(fallbackMember).toUpperCase() !== SHARED_ADMIN_ID.toUpperCase()),
    ),
  };
}

function normalizeSharedTodosMap(rawTodos) {
  const next = emptySharedTodos();
  sharedMemberIds().forEach((memberId) => {
    const source = rawTodos && typeof rawTodos === "object" ? rawTodos[memberId] : null;
    let list = [];
    if (Array.isArray(source)) {
      list = source;
    } else if (source && typeof source === "object") {
      list = Object.values(source);
    }
    next[memberId] = list
      .map((item) => normalizeSharedTodo(item, memberId))
      .filter(Boolean)
      .sort((a, b) => a.createdAt - b.createdAt);
  });
  return next;
}

function emptySharedQuotes() {
  return sharedMemberIds().reduce((acc, memberId) => {
    acc[memberId] = [];
    return acc;
  }, {});
}

function normalizeSharedQuote(raw, fallbackMember) {
  if (!raw || typeof raw !== "object") {
    return null;
  }
  const text = typeof raw.text === "string" ? raw.text.trim() : "";
  if (!text) {
    return null;
  }
  const date = normalizeSharedDateValue(raw.date) || todaySharedDateKey();
  return {
    id: typeof raw.id === "string" && raw.id ? raw.id : createSharedQuoteId(),
    date,
    text,
    createdBy:
      typeof raw.createdBy === "string" && raw.createdBy
        ? raw.createdBy
        : fallbackMember,
    createdAt: Number(raw.createdAt) || Date.now(),
  };
}

function normalizeSharedQuotesMap(rawQuotes) {
  const next = emptySharedQuotes();
  sharedMemberIds().forEach((memberId) => {
    const source = rawQuotes && typeof rawQuotes === "object" ? rawQuotes[memberId] : null;
    let list = [];
    if (Array.isArray(source)) {
      list = source;
    } else if (source && typeof source === "object") {
      list = Object.values(source);
    }
    next[memberId] = list
      .map((item) => normalizeSharedQuote(item, memberId))
      .filter(Boolean)
      .sort((a, b) => {
        if (a.date === b.date) {
          return b.createdAt - a.createdAt;
        }
        return a.date < b.date ? 1 : -1;
      });
  });
  return next;
}

function emptySharedRequests() {
  return sharedMemberIds().reduce((acc, memberId) => {
    acc[memberId] = [];
    return acc;
  }, {});
}

function normalizeSharedRequest(raw, fallbackMember) {
  if (!raw || typeof raw !== "object") {
    return null;
  }
  const text = typeof raw.text === "string" ? raw.text.trim() : "";
  if (!text) {
    return null;
  }
  return {
    id: typeof raw.id === "string" && raw.id ? raw.id : createSharedRequestId(),
    text,
    createdBy:
      typeof raw.createdBy === "string" && raw.createdBy
        ? raw.createdBy
        : fallbackMember,
    createdAt: Number(raw.createdAt) || Date.now(),
  };
}

function normalizeSharedRequestsMap(rawRequests) {
  const next = emptySharedRequests();
  sharedMemberIds().forEach((memberId) => {
    const source =
      rawRequests && typeof rawRequests === "object" ? rawRequests[memberId] : null;
    let list = [];
    if (Array.isArray(source)) {
      list = source;
    } else if (source && typeof source === "object") {
      list = Object.values(source);
    }
    next[memberId] = list
      .map((item) => normalizeSharedRequest(item, memberId))
      .filter(Boolean)
      .sort((a, b) => b.createdAt - a.createdAt);
  });
  return next;
}

function normalizeSharedPage(raw) {
  if (!raw || typeof raw !== "object") {
    return createEmptySharedPage();
  }
  return createEmptySharedPage(raw);
}

function normalizeSharedBoard(raw) {
  if (!raw || typeof raw !== "object") {
    return { pages: [createEmptySharedPage()] };
  }

  let pages = [];
  if (Array.isArray(raw.pages)) {
    pages = raw.pages.map((page) => normalizeSharedPage(page));
  } else if (raw.pages && typeof raw.pages === "object") {
    pages = Object.values(raw.pages).map((page) => normalizeSharedPage(page));
  } else if (raw.title != null || raw.todos != null || raw.periodStart != null) {
    pages = [
      createEmptySharedPage({
        id: raw.id,
        title: raw.title,
        periodStart: raw.periodStart,
        periodEnd: raw.periodEnd,
        meetDate: raw.meetDate,
        todos: raw.todos,
        calendars: raw.calendars,
        createdAt: raw.createdAt,
      }),
    ];
  }

  pages = pages.filter(Boolean);
  if (!pages.length) {
    pages = [createEmptySharedPage()];
  }
  pages.sort((a, b) => a.createdAt - b.createdAt);
  return { pages };
}

function cloneSharedBoard(board = sharedBoard) {
  return {
    pages: (board.pages || []).map((page) => ({
      id: page.id,
      title: page.title || "",
      periodStart: page.periodStart || "",
      periodEnd: page.periodEnd || "",
      meetDate: page.meetDate || "",
      createdAt: page.createdAt || Date.now(),
      todos: sharedMemberIds().reduce((acc, memberId) => {
        acc[memberId] = (page.todos?.[memberId] || []).map((item) => ({ ...item }));
        return acc;
      }, {}),
      calendars: sharedMemberIds().reduce((acc, memberId) => {
        acc[memberId] = SHARED_CALENDAR_ITEMS.reduce((itemAcc, item) => {
          itemAcc[item.id] = { ...(page.calendars?.[memberId]?.[item.id] || {}) };
          return itemAcc;
        }, {});
        return acc;
      }, {}),
      quotes: sharedMemberIds().reduce((acc, memberId) => {
        acc[memberId] = (page.quotes?.[memberId] || []).map((item) => ({ ...item }));
        return acc;
      }, {}),
      requests: sharedMemberIds().reduce((acc, memberId) => {
        acc[memberId] = (page.requests?.[memberId] || []).map((item) => ({ ...item }));
        return acc;
      }, {}),
    })),
  };
}

function saveSharedBoardLocal(board = sharedBoard) {
  localStorage.setItem(SHARED_BOARD_KEY, JSON.stringify(cloneSharedBoard(board)));
}

function loadSharedBoardLocal() {
  try {
    const raw = localStorage.getItem(SHARED_BOARD_KEY);
    if (!raw) {
      return { pages: [createEmptySharedPage()] };
    }
    return normalizeSharedBoard(JSON.parse(raw));
  } catch (error) {
    return { pages: [createEmptySharedPage()] };
  }
}

function getSharedPageIndex(pageId = sharedActivePageId) {
  const pages = sharedBoard.pages || [];
  const index = pages.findIndex((page) => page.id === pageId);
  return index >= 0 ? index : 0;
}

function getActiveSharedPage() {
  const pages = sharedBoard.pages || [];
  if (!pages.length) {
    const page = createEmptySharedPage();
    sharedBoard.pages = [page];
    sharedActivePageId = page.id;
    return page;
  }
  let page = pages.find((item) => item.id === sharedActivePageId);
  if (!page) {
    page = pages[0];
    sharedActivePageId = page.id;
  }
  return page;
}

function rememberSharedPageView(pageId) {
  sharedActivePageId = pageId;
  sessionStorage.setItem(SHARED_PAGE_VIEW_KEY, pageId);
}

function ensureSharedActivePage() {
  const saved = sessionStorage.getItem(SHARED_PAGE_VIEW_KEY);
  if (saved && (sharedBoard.pages || []).some((page) => page.id === saved)) {
    sharedActivePageId = saved;
  } else {
    rememberSharedPageView(getActiveSharedPage().id);
  }
}

function normalizeSharedMemberId(memberId) {
  const members = sharedMemberIds();
  const matched = members.find(
    (id) => id.toUpperCase() === String(memberId || "").toUpperCase(),
  );
  return matched || members[0] || "kite";
}

function rememberSharedMemberView(memberId) {
  sharedViewMemberId = normalizeSharedMemberId(memberId);
  sessionStorage.setItem(SHARED_MEMBER_VIEW_KEY, sharedViewMemberId);
}

function ensureSharedMemberView(preferredId = "") {
  const members = sharedMemberIds();
  if (!members.length) {
    sharedViewMemberId = "";
    return;
  }
  if (preferredId) {
    rememberSharedMemberView(preferredId);
    return;
  }
  const saved = sessionStorage.getItem(SHARED_MEMBER_VIEW_KEY);
  if (saved && members.some((id) => id.toUpperCase() === saved.toUpperCase())) {
    sharedViewMemberId = normalizeSharedMemberId(saved);
    return;
  }
  rememberSharedMemberView(currentAccount?.id || members[0]);
}

function getSharedMemberIndex(memberId = sharedViewMemberId) {
  const members = sharedMemberIds();
  const index = members.findIndex(
    (id) => id.toUpperCase() === String(memberId || "").toUpperCase(),
  );
  return index >= 0 ? index : 0;
}

function renderSharedMemberNav() {
  const members = sharedMemberIds();
  ensureSharedMemberView(sharedViewMemberId || currentAccount?.id || members[0]);
  const index = getSharedMemberIndex(sharedViewMemberId);
  const currentId = members[index] || members[0] || "";

  if (sharedMemberTitle) {
    sharedMemberTitle.textContent = currentId;
    sharedMemberTitle.dataset.member = currentId;
  }
  if (sharedMemberPrev) {
    sharedMemberPrev.disabled = index <= 0;
  }
  if (sharedMemberNext) {
    sharedMemberNext.disabled = index >= members.length - 1;
  }

  document.querySelectorAll(".shared-section").forEach((section) => {
    const isCurrent =
      section.dataset.member?.toUpperCase() === String(currentId).toUpperCase();
    section.hidden = !isCurrent;
    section.classList.toggle("is-active", isCurrent);
  });
}

function shiftSharedMember(delta) {
  const members = sharedMemberIds();
  if (members.length <= 1) {
    return;
  }
  const nextIndex = Math.min(
    members.length - 1,
    Math.max(0, getSharedMemberIndex() + delta),
  );
  rememberSharedMemberView(members[nextIndex]);
  renderSharedMemberNav();
}

function setSharedTitleEditing(editing) {
  sharedTitleEditing = Boolean(editing);
  sharedTitleDisplay.hidden = sharedTitleEditing;
  sharedTitleEditForm.hidden = !sharedTitleEditing;
  if (sharedTitleEditing) {
    sharedTitleInput.value = getActiveSharedPage().title || "";
    sharedTitleInput.focus();
    const length = sharedTitleInput.value.length;
    sharedTitleInput.setSelectionRange(length, length);
  }
}

function renderSharedMeta() {
  const page = getActiveSharedPage();
  const admin = isSharedAdmin();
  const periodStart = normalizeSharedDateValue(page.periodStart);
  const periodEnd = normalizeSharedDateValue(page.periodEnd);
  const periodLabel = formatSharedPeriodRange(periodStart, periodEnd);
  const meetDate = normalizeSharedDateValue(page.meetDate);
  const meetLabel = formatSharedMeetDate(meetDate);

  sharedPeriodEdit.hidden = !admin;
  sharedPeriodText.hidden = admin;
  sharedMeetDateInput.hidden = !admin;
  sharedMeetDateText.hidden = admin;

  if (admin) {
    if (document.activeElement !== sharedPeriodStartInput) {
      sharedPeriodStartInput.value = periodStart;
    }
    if (document.activeElement !== sharedPeriodEndInput) {
      sharedPeriodEndInput.value = periodEnd;
    }
    if (document.activeElement !== sharedMeetDateInput) {
      sharedMeetDateInput.value = meetDate;
    }
    if (periodStart) {
      sharedPeriodEndInput.min = periodStart;
    } else {
      sharedPeriodEndInput.removeAttribute("min");
    }
    if (periodEnd) {
      sharedPeriodStartInput.max = periodEnd;
    } else {
      sharedPeriodStartInput.removeAttribute("max");
    }
  } else {
    sharedPeriodText.textContent = periodLabel || "미설정";
    sharedPeriodText.classList.toggle("is-empty", !periodLabel);
    sharedMeetDateText.textContent = meetLabel || "미정";
    sharedMeetDateText.classList.toggle("is-empty", !meetLabel);
  }
}

function renderSharedTitle() {
  const page = getActiveSharedPage();
  const pages = sharedBoard.pages || [];
  const index = getSharedPageIndex(page.id);
  const title = (page.title || "").trim();
  const hasTitle = Boolean(title);

  sharedTitleText.textContent = hasTitle ? title : SHARED_DEFAULT_TITLE;
  sharedTitleText.classList.toggle("is-placeholder", !hasTitle);
  sharedTitleEditBtn.hidden = !isSharedAdmin() || sharedTitleEditing;
  sharedAddPageBtn.hidden = !isSharedAdmin();
  sharedPagePrev.disabled = index <= 0;
  sharedPageNext.disabled = index >= pages.length - 1;
  renderSharedMeta();

  if (!isSharedAdmin()) {
    setSharedTitleEditing(false);
  }
}

function saveSharedPeriodRange({ silent = true } = {}) {
  if (!isSharedAdmin()) {
    return;
  }
  const page = getActiveSharedPage();
  let periodStart = normalizeSharedDateValue(sharedPeriodStartInput.value);
  let periodEnd = normalizeSharedDateValue(sharedPeriodEndInput.value);
  if (periodStart && periodEnd && periodStart > periodEnd) {
    const swap = periodStart;
    periodStart = periodEnd;
    periodEnd = swap;
    sharedPeriodStartInput.value = periodStart;
    sharedPeriodEndInput.value = periodEnd;
  }
  if (page.periodStart === periodStart && page.periodEnd === periodEnd) {
    return;
  }
  page.periodStart = periodStart;
  page.periodEnd = periodEnd;
  renderSharedBoard();
  pushSharedBoard({ silent });
}

function saveSharedMeetDate(nextDate, { silent = true } = {}) {
  if (!isSharedAdmin()) {
    return;
  }
  const page = getActiveSharedPage();
  const cleaned = normalizeSharedDateValue(nextDate);
  if (page.meetDate === cleaned) {
    return;
  }
  page.meetDate = cleaned;
  renderSharedMeta();
  pushSharedBoard({ silent });
}

function sharedCalendarChecks(memberId, calendarId, page = getActiveSharedPage()) {
  const days = page.calendars?.[memberId]?.[calendarId];
  return days && typeof days === "object" && !Array.isArray(days) ? days : {};
}

function isSharedCalendarChecked(memberId, calendarId, dayKey, page = getActiveSharedPage()) {
  return Boolean(sharedCalendarChecks(memberId, calendarId, page)[dayKey]);
}

function sharedCalendarPeriodProgress(memberId, page = getActiveSharedPage()) {
  const dates = sharedPeriodDateList(page);
  const calendarId = SHARED_CALENDAR_ITEMS[0].id;
  const checks = sharedCalendarChecks(memberId, calendarId, page);
  const checked = dates.reduce(
    (count, date) => count + (checks[dateKey(date)] ? 1 : 0),
    0,
  );
  return { checked, total: dates.length };
}

function setSharedCalendarChecked(memberId, calendarId, dayKey, checked) {
  if (!canEditSharedMemberCalendar(memberId)) {
    showToast("본인 캘린더만 체크할 수 있습니다");
    return;
  }
  const page = getActiveSharedPage();
  if (!page.calendars) {
    page.calendars = emptySharedCalendars();
  }
  if (!page.calendars[memberId]) {
    page.calendars[memberId] = {};
  }
  const itemDays = { ...(page.calendars[memberId][calendarId] || {}) };
  if (checked) {
    itemDays[dayKey] = true;
  } else {
    delete itemDays[dayKey];
  }
  page.calendars[memberId] = {
    ...page.calendars[memberId],
    [calendarId]: itemDays,
  };
  renderSharedBoard();
  pushSharedBoard({ silent: true });
}

function renderSharedCalPanel(panel) {
  const memberId = panel.dataset.member;
  const listEl = panel.querySelector("[data-cal-list]");
  const progressEl = panel.querySelector("[data-cal-progress]");
  const page = getActiveSharedPage();
  const dates = sharedPeriodDateList(page);
  const canEdit = canEditSharedMemberCalendar(memberId);
  const calendarId = SHARED_CALENDAR_ITEMS[0].id;
  const cells = sharedCalendarGridCells(dates);
  const progress = sharedCalendarPeriodProgress(memberId, page);

  if (progressEl) {
    progressEl.textContent = `${progress.checked}/${progress.total}`;
  }

  listEl.replaceChildren();

  if (!dates.length) {
    const empty = document.createElement("p");
    empty.className = "shared-cal__empty";
    empty.textContent = "기간을 설정하면 캘린더가 생성됩니다";
    listEl.appendChild(empty);
    return;
  }

  const board = document.createElement("div");
  board.className = "shared-cal-board";

  const head = document.createElement("div");
  head.className = "shared-cal-board__weekdays";
  ROUTINE_DAY_LABELS.forEach((label) => {
    const cell = document.createElement("span");
    cell.className = "shared-cal-weekday";
    cell.textContent = label;
    head.appendChild(cell);
  });
  board.appendChild(head);

  const days = document.createElement("div");
  days.className = "shared-cal-board__days";

  cells.forEach((cell) => {
    if (cell.empty) {
      const spacer = document.createElement("span");
      spacer.className = "shared-cal-check shared-cal-check--empty";
      spacer.setAttribute("aria-hidden", "true");
      days.appendChild(spacer);
      return;
    }

    const checked = isSharedCalendarChecked(memberId, calendarId, cell.key, page);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "shared-cal-check";
    button.textContent = checked ? "✓" : sharedCalendarDayLabel(cell.date);
    button.disabled = !canEdit;
    button.setAttribute(
      "aria-label",
      `${ROUTINE_DAY_LABELS[mondayIndexFromDate(cell.date)]} ${sharedCalendarDayLabel(cell.date)}일`,
    );
    button.setAttribute("aria-pressed", checked ? "true" : "false");
    if (checked) {
      button.classList.add("is-checked");
    }
    button.addEventListener("click", () => {
      if (!canEdit) {
        return;
      }
      setSharedCalendarChecked(memberId, calendarId, cell.key, !checked);
    });
    days.appendChild(button);
  });

  board.appendChild(days);
  listEl.appendChild(board);
}

function sortSharedQuotes(list) {
  return [...list].sort((a, b) => {
    if (a.date === b.date) {
      return b.createdAt - a.createdAt;
    }
    return a.date < b.date ? 1 : -1;
  });
}

function getSharedQuoteItems(memberId, page = getActiveSharedPage()) {
  return sortSharedQuotes(page.quotes?.[memberId] || []);
}

function ensureSharedQuoteViewIndex(memberId, itemCount) {
  if (!itemCount) {
    sharedQuoteViewIndex[memberId] = 0;
    return 0;
  }
  const current = Number(sharedQuoteViewIndex[memberId]) || 0;
  const next = Math.min(itemCount - 1, Math.max(0, current));
  sharedQuoteViewIndex[memberId] = next;
  return next;
}

function getActiveSharedQuote(memberId) {
  const items = getSharedQuoteItems(memberId);
  if (!items.length) {
    return null;
  }
  const index = ensureSharedQuoteViewIndex(memberId, items.length);
  return items[index] || items[0];
}

function setSharedQuoteFormOpen(panel, { open, mode = "create", quote = null } = {}) {
  const memberId = panel.dataset.member;
  const form = panel.querySelector("[data-quote-form]");
  const dateInput = panel.querySelector("[data-quote-date]");
  const textInput = panel.querySelector("[data-quote-text]");
  const editIdInput = panel.querySelector("[data-quote-edit-id]");
  const addBtn = panel.querySelector("[data-quote-add]");
  const editBtn = panel.querySelector("[data-quote-edit]");
  const deleteBtn = panel.querySelector("[data-quote-delete]");
  const viewer = panel.querySelector("[data-quote-viewer]");

  if (!open) {
    form.hidden = true;
    viewer.hidden = false;
    editIdInput.value = "";
    sharedQuoteFormMode[memberId] = "";
    deleteBtn.hidden = true;
    addBtn.setAttribute("aria-expanded", "false");
    editBtn.setAttribute("aria-expanded", "false");
    return;
  }

  sharedQuoteFormMode[memberId] = mode;
  form.hidden = false;
  viewer.hidden = true;
  if (mode === "edit" && quote) {
    editIdInput.value = quote.id;
    dateInput.value = quote.date || todaySharedDateKey();
    textInput.value = clampSharedQuoteText(quote.text || "");
    deleteBtn.hidden = false;
    editBtn.setAttribute("aria-expanded", "true");
    addBtn.setAttribute("aria-expanded", "false");
  } else {
    editIdInput.value = "";
    dateInput.value = todaySharedDateKey();
    textInput.value = "";
    deleteBtn.hidden = true;
    addBtn.setAttribute("aria-expanded", "true");
    editBtn.setAttribute("aria-expanded", "false");
  }
  dateInput.focus();
}

function renderSharedQuotePanel(panel) {
  const memberId = panel.dataset.member;
  const addBtn = panel.querySelector("[data-quote-add]");
  const editBtn = panel.querySelector("[data-quote-edit]");
  const form = panel.querySelector("[data-quote-form]");
  const viewer = panel.querySelector("[data-quote-viewer]");
  const dateEl = panel.querySelector("[data-quote-view-date]");
  const textEl = panel.querySelector("[data-quote-view-text]");
  const prevBtn = panel.querySelector("[data-quote-prev]");
  const nextBtn = panel.querySelector("[data-quote-next]");
  const items = getSharedQuoteItems(memberId);
  const canEdit = canEditSharedMemberQuotes(memberId);
  const index = ensureSharedQuoteViewIndex(memberId, items.length);
  const current = items[index] || null;
  const formOpen = !form.hidden;

  addBtn.hidden = !canEdit;
  editBtn.hidden = !canEdit || !current;
  if (!canEdit && !form.hidden) {
    setSharedQuoteFormOpen(panel, { open: false });
  }

  viewer.hidden = formOpen;
  if (!items.length) {
    dateEl.textContent = "날짜 없음";
    dateEl.classList.add("is-empty");
    textEl.textContent = "아직 한마디가 없습니다";
    textEl.classList.add("is-empty");
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return;
  }

  dateEl.textContent = formatSharedMeetDate(current.date) || current.date;
  dateEl.classList.remove("is-empty");
  textEl.textContent = current.text;
  textEl.classList.remove("is-empty");
  prevBtn.disabled = index <= 0;
  nextBtn.disabled = index >= items.length - 1;
}

function shiftSharedQuote(memberId, delta) {
  const items = getSharedQuoteItems(memberId);
  if (items.length <= 1) {
    return;
  }
  const index = ensureSharedQuoteViewIndex(memberId, items.length);
  sharedQuoteViewIndex[memberId] = Math.min(
    items.length - 1,
    Math.max(0, index + delta),
  );
  const panel = sharedQuotePanels.find((item) => item.dataset.member === memberId);
  if (panel) {
    setSharedQuoteFormOpen(panel, { open: false });
    renderSharedQuotePanel(panel);
  }
}

function removeSharedQuote(memberId, quoteId) {
  if (!canEditSharedMemberQuotes(memberId)) {
    showToast("본인 한마디만 삭제할 수 있습니다");
    return false;
  }
  if (!quoteId) {
    return false;
  }
  const page = getActiveSharedPage();
  const list = page.quotes?.[memberId] || [];
  if (!list.some((item) => item.id === quoteId)) {
    showToast("삭제할 메모를 찾지 못했습니다");
    return false;
  }
  page.quotes[memberId] = list.filter((item) => item.id !== quoteId);
  const nextItems = getSharedQuoteItems(memberId);
  sharedQuoteViewIndex[memberId] = nextItems.length
    ? Math.min(sharedQuoteViewIndex[memberId] || 0, nextItems.length - 1)
    : 0;
  renderSharedBoard();
  pushSharedBoard({ silent: true });
  showToast("한마디를 삭제했습니다");
  return true;
}

const SHARED_QUOTE_MAX_LINES = 5;

function countSharedQuoteLines(value) {
  return String(value || "").replace(/\r\n/g, "\n").split("\n").length;
}

function clampSharedQuoteText(value) {
  const normalized = String(value || "").replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  if (lines.length <= SHARED_QUOTE_MAX_LINES) {
    return normalized;
  }
  return lines.slice(0, SHARED_QUOTE_MAX_LINES).join("\n");
}

function saveSharedQuote(memberId, dateValue, textValue, editId = "") {
  if (!canEditSharedMemberQuotes(memberId)) {
    showToast("본인 한마디만 작성할 수 있습니다");
    return false;
  }
  const text = clampSharedQuoteText(textValue).trim();
  if (!text) {
    showToast("메모를 입력해 주세요");
    return false;
  }
  const date = normalizeSharedDateValue(dateValue) || todaySharedDateKey();
  const page = getActiveSharedPage();
  if (!page.quotes) {
    page.quotes = emptySharedQuotes();
  }
  const list = page.quotes[memberId] || [];

  if (editId) {
    const target = list.find((item) => item.id === editId);
    if (!target) {
      showToast("수정할 메모를 찾지 못했습니다");
      return false;
    }
    target.date = date;
    target.text = text;
    page.quotes[memberId] = sortSharedQuotes(list);
    sharedQuoteViewIndex[memberId] = getSharedQuoteItems(memberId).findIndex(
      (item) => item.id === editId,
    );
    renderSharedBoard();
    pushSharedBoard({ silent: true });
    showToast("한마디를 수정했습니다");
    return true;
  }

  const nextItem = {
    id: createSharedQuoteId(),
    date,
    text,
    createdBy: currentAccount?.id || memberId,
    createdAt: Date.now(),
  };
  page.quotes[memberId] = sortSharedQuotes([nextItem, ...list]);
  sharedQuoteViewIndex[memberId] = getSharedQuoteItems(memberId).findIndex(
    (item) => item.id === nextItem.id,
  );
  renderSharedBoard();
  pushSharedBoard({ silent: true });
  showToast("한마디를 저장했습니다");
  return true;
}

function renderSharedTodoPanel(panel) {
  const memberId = panel.dataset.member;
  const listEl = panel.querySelector("[data-todo-list]");
  const countEl = panel.querySelector("[data-todo-count]");
  const formEl = panel.querySelector("[data-todo-form]");
  const page = getActiveSharedPage();
  const items = page.todos?.[memberId] || [];
  const canAdd = canEditSharedMemberTodos(memberId);
  const doneCount = items.filter((item) => item.done).length;

  countEl.textContent = items.length ? `${doneCount}/${items.length}` : "0";
  formEl.hidden = !canAdd;
  listEl.replaceChildren();

  if (!items.length) {
    const empty = document.createElement("li");
    empty.className = "shared-todo__empty";
    empty.textContent = "할 일이 없습니다";
    listEl.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const row = document.createElement("li");
    row.className = "shared-todo-item";
    if (item.done) {
      row.classList.add("is-done");
    }
    if (item.byAdmin) {
      row.classList.add("is-admin");
    }

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "shared-todo-item__main";
    toggleBtn.dataset.action = "toggle";
    toggleBtn.dataset.member = memberId;
    toggleBtn.dataset.id = item.id;

    const box = document.createElement("span");
    box.className = "shared-todo-item__box";
    box.textContent = "✓";

    const body = document.createElement("span");
    body.className = "shared-todo-item__body";

    const text = document.createElement("p");
    text.className = "shared-todo-item__text";
    text.textContent = item.text;

    body.appendChild(text);
    toggleBtn.append(box, body);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "shared-todo-item__remove";
    removeBtn.dataset.action = "remove";
    removeBtn.dataset.member = memberId;
    removeBtn.dataset.id = item.id;
    removeBtn.setAttribute("aria-label", "삭제");
    removeBtn.textContent = "×";
    removeBtn.hidden = !(canAdd || isSharedAdmin());

    row.append(toggleBtn, removeBtn);
    listEl.appendChild(row);
  });
}

function canRemoveSharedRequest(memberId, item, account = currentAccount) {
  if (!account || account.role !== "shared") {
    return false;
  }
  const me = String(account.id || "").toUpperCase();
  return (
    me === String(memberId || "").toUpperCase() ||
    me === String(item.createdBy || "").toUpperCase()
  );
}

function renderSharedRequestPanel(panel) {
  const memberId = panel.dataset.member;
  const listEl = panel.querySelector("[data-request-list]");
  const countEl = panel.querySelector("[data-request-count]");
  const formEl = panel.querySelector("[data-request-form]");
  const page = getActiveSharedPage();
  const items = page.requests?.[memberId] || [];
  const canAdd = canAddSharedRequest(memberId);

  countEl.textContent = String(items.length);
  formEl.hidden = !canAdd;
  listEl.replaceChildren();

  if (!items.length) {
    const empty = document.createElement("li");
    empty.className = "shared-request__empty";
    empty.textContent = canAdd ? "요청을 남겨보세요" : "받은 요청이 없습니다";
    listEl.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const authorId = normalizeSharedMemberId(item.createdBy || "");
    const row = document.createElement("li");
    row.className = "shared-request-item";
    row.dataset.member = authorId;

    const body = document.createElement("div");
    body.className = "shared-request-item__body";

    const from = document.createElement("p");
    from.className = "shared-request-item__from";
    from.dataset.member = authorId;
    from.textContent = authorId;

    const text = document.createElement("p");
    text.className = "shared-request-item__text";
    text.textContent = item.text;

    body.append(from, text);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "shared-request-item__remove";
    removeBtn.dataset.action = "remove-request";
    removeBtn.dataset.member = memberId;
    removeBtn.dataset.id = item.id;
    removeBtn.setAttribute("aria-label", "삭제");
    removeBtn.textContent = "×";
    removeBtn.hidden = !canRemoveSharedRequest(memberId, item);

    row.append(body, removeBtn);
    listEl.appendChild(row);
  });
}

function addSharedRequest(memberId, textValue) {
  if (!canAddSharedRequest(memberId)) {
    showToast("다른 사람에게만 요청할 수 있습니다");
    return false;
  }
  const text = String(textValue || "").trim();
  if (!text) {
    showToast("요청 내용을 입력해 주세요");
    return false;
  }
  const page = getActiveSharedPage();
  if (!page.requests) {
    page.requests = emptySharedRequests();
  }
  const nextItem = {
    id: createSharedRequestId(),
    text,
    createdBy: currentAccount?.id || "",
    createdAt: Date.now(),
  };
  page.requests[memberId] = [nextItem, ...(page.requests[memberId] || [])];
  renderSharedBoard();
  pushSharedBoard({ silent: true });
  showToast("요청을 남겼습니다");
  return true;
}

function removeSharedRequest(memberId, requestId) {
  const page = getActiveSharedPage();
  const list = page.requests?.[memberId] || [];
  const target = list.find((item) => item.id === requestId);
  if (!target || !canRemoveSharedRequest(memberId, target)) {
    showToast("삭제 권한이 없습니다");
    return;
  }
  page.requests[memberId] = list.filter((item) => item.id !== requestId);
  renderSharedBoard();
  pushSharedBoard({ silent: true });
}

function renderSharedBoard() {
  ensureSharedActivePage();
  ensureSharedMemberView(sharedViewMemberId || currentAccount?.id);
  renderSharedMemberNav();
  renderSharedTitle();
  sharedCalPanels.forEach((panel) => renderSharedCalPanel(panel));
  sharedQuotePanels.forEach((panel) => renderSharedQuotePanel(panel));
  sharedTodoPanels.forEach((panel) => renderSharedTodoPanel(panel));
  sharedRequestPanels.forEach((panel) => renderSharedRequestPanel(panel));
}

function isFirebaseConfigured() {
  return Boolean(
    typeof FIREBASE_CONFIG !== "undefined" &&
      FIREBASE_CONFIG &&
      FIREBASE_CONFIG.apiKey &&
      FIREBASE_CONFIG.databaseURL &&
      typeof firebase !== "undefined",
  );
}

function updateSharedSyncStatus(mode) {
  if (!sharedSyncStatus) {
    return;
  }
  if (mode === "live") {
    sharedSyncStatus.textContent = "실시간 동기화";
    sharedSyncStatus.className = "shared-sync is-live";
    sharedSetupHint.hidden = true;
    return;
  }
  if (mode === "error") {
    sharedSyncStatus.textContent = "동기화 오류";
    sharedSyncStatus.className = "shared-sync is-error";
    sharedSetupHint.hidden = false;
    return;
  }
  sharedSyncStatus.textContent = "로컬 전용";
  sharedSyncStatus.className = "shared-sync is-local";
  sharedSetupHint.hidden = false;
}

function stopSharedBoardSync() {
  if (sharedDbRef) {
    sharedDbRef.off();
  }
  sharedDbRef = null;
  sharedSyncReady = false;
}

function initSharedDatabase() {
  if (!isFirebaseConfigured()) {
    return false;
  }
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    sharedDbRef = firebase.database().ref("kitegamemode/shared/board");
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

function applySharedBoardFromRemote(payload) {
  sharedBoardApplyingRemote = true;
  sharedBoard = normalizeSharedBoard(payload);
  saveSharedBoardLocal(sharedBoard);
  ensureSharedActivePage();
  renderSharedBoard();
  sharedBoardApplyingRemote = false;
}

function startSharedBoardSync() {
  stopSharedBoardSync();
  sharedBoard = loadSharedBoardLocal();
  ensureSharedActivePage();
  renderSharedBoard();

  if (!initSharedDatabase()) {
    updateSharedSyncStatus("local");
    return;
  }

  updateSharedSyncStatus("live");
  sharedSyncReady = true;
  sharedDbRef.on(
    "value",
    (snapshot) => {
      const value = snapshot.val();
      if (value == null) {
        pushSharedBoard({ silent: true });
        return;
      }
      applySharedBoardFromRemote(value);
    },
    () => {
      updateSharedSyncStatus("error");
      sharedBoard = loadSharedBoardLocal();
      ensureSharedActivePage();
      renderSharedBoard();
    },
  );
}

function pushSharedBoard({ silent = false } = {}) {
  const payload = {
    ...cloneSharedBoard(sharedBoard),
    updatedBy: currentAccount?.id || "",
    updatedAt: Date.now(),
  };
  saveSharedBoardLocal(sharedBoard);

  if (!sharedDbRef || !sharedSyncReady) {
    if (!silent) {
      showToast("로컬에 저장했습니다");
    }
    return Promise.resolve();
  }

  return sharedDbRef
    .set(payload)
    .then(() => {
      if (!silent) {
        showToast("저장했습니다");
      }
    })
    .catch(() => {
      updateSharedSyncStatus("error");
      if (!silent) {
        showToast("공유 저장에 실패했습니다");
      }
    });
}

function shiftSharedPage(delta) {
  const pages = sharedBoard.pages || [];
  if (pages.length <= 1) {
    return;
  }
  const nextIndex = Math.min(
    pages.length - 1,
    Math.max(0, getSharedPageIndex() + delta),
  );
  rememberSharedPageView(pages[nextIndex].id);
  setSharedTitleEditing(false);
  renderSharedBoard();
}

function addSharedPage() {
  if (!isSharedAdmin()) {
    showToast("관리자만 새 페이지를 만들 수 있습니다");
    return;
  }
  const page = createEmptySharedPage();
  sharedBoard.pages = [...(sharedBoard.pages || []), page];
  rememberSharedPageView(page.id);
  setSharedTitleEditing(false);
  renderSharedBoard();
  pushSharedBoard();
  showToast("새 페이지를 만들었습니다");
}

function saveSharedTitle(nextTitle) {
  if (!isSharedAdmin()) {
    showToast("관리자만 제목을 수정할 수 있습니다");
    return;
  }
  getActiveSharedPage().title = String(nextTitle || "").trim();
  setSharedTitleEditing(false);
  renderSharedBoard();
  pushSharedBoard();
}

function addSharedTodo(memberId, text) {
  if (!canEditSharedMemberTodos(memberId)) {
    showToast("본인 할 일만 추가할 수 있습니다");
    return false;
  }
  const cleaned = String(text || "").trim();
  if (!cleaned) {
    return false;
  }
  const createdBy = currentAccount?.id || memberId;
  const byAdmin =
    isSharedAdmin() &&
    String(memberId).toUpperCase() !== SHARED_ADMIN_ID.toUpperCase();
  const nextItem = {
    id: createSharedTodoId(),
    text: cleaned,
    done: false,
    createdBy,
    createdAt: Date.now(),
    byAdmin,
  };
  const page = getActiveSharedPage();
  page.todos[memberId] = [...(page.todos[memberId] || []), nextItem];
  renderSharedBoard();
  pushSharedBoard({ silent: true });
  return true;
}

function toggleSharedTodo(memberId, todoId) {
  const list = getActiveSharedPage().todos[memberId] || [];
  const target = list.find((item) => item.id === todoId);
  if (!target) {
    return;
  }
  target.done = !target.done;
  renderSharedBoard();
  pushSharedBoard({ silent: true });
}

function removeSharedTodo(memberId, todoId) {
  if (!(canEditSharedMemberTodos(memberId) || isSharedAdmin())) {
    showToast("삭제 권한이 없습니다");
    return;
  }
  const page = getActiveSharedPage();
  page.todos[memberId] = (page.todos[memberId] || []).filter(
    (item) => item.id !== todoId,
  );
  renderSharedBoard();
  pushSharedBoard({ silent: true });
}

function enterShared(account) {
  currentAccount = account;
  sessionStorage.setItem(SESSION_KEY, account.key);
  loginError.hidden = true;
  loginForm.reset();
  setSharedTitleEditing(false);
  rememberSharedMemberView(account.id);
  showPage("shared");
  startSharedBoardSync();
}

function normalizeSection(section) {
  return SECTIONS.includes(section) ? section : "schedule";
}

function setActiveSection(section) {
  const previousSection = activeSection;
  activeSection = normalizeSection(section);
  sessionStorage.setItem(SECTION_KEY, activeSection);

  sectionSchedule.hidden = activeSection !== "schedule";
  if (sectionRoutine) {
    sectionRoutine.hidden = activeSection !== "routine";
  }
  if (sectionLedger) {
    sectionLedger.hidden = activeSection !== "ledger";
  }
  if (sectionHealth) {
    sectionHealth.hidden = activeSection !== "health";
  }
  sectionWorkout.hidden = activeSection !== "workout";
  sectionDev.hidden = activeSection !== "dev";
  sectionEconomy.hidden = activeSection !== "economy";
  sectionLanguage.hidden = activeSection !== "language";
  scheduleActions.classList.toggle("is-hidden", activeSection !== "schedule");
  scheduleRoutineActions?.classList.toggle("is-hidden", activeSection !== "schedule");
  ledgerActions?.classList.toggle("is-hidden", activeSection !== "ledger");
  economyActions.classList.toggle("is-hidden", activeSection !== "economy");
  languageActions.classList.toggle("is-hidden", activeSection !== "language");
  workoutActions?.classList.toggle("is-hidden", activeSection !== "workout");
  devActions?.classList.toggle("is-hidden", activeSection !== "dev");
  headerActions.classList.toggle(
    "is-empty",
    activeSection !== "schedule" &&
      activeSection !== "ledger" &&
      activeSection !== "economy" &&
      activeSection !== "language" &&
      activeSection !== "workout" &&
      activeSection !== "dev",
  );

  pageTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.section === activeSection);
  });

  flushMemoAutosaveNow();

  if (activeSection !== "economy") {
    flushEconomyMonthMemo();
    flushEconomyMonthTodos();
    economyAchieveEdit = false;
    if (!memoView.hidden) {
      closeMemoForm();
    }
  }

  if (activeSection !== "language") {
    flushLanguageMonthMemo();
    flushLanguageDayTodos();
    closeLanguageDayTodoMove();
    closeLanguageDayTodoRoutine();
    closeLanguageDayTodoDelete();
    if (langFormView && !langFormView.hidden) {
      closeLangForm();
    }
  }

  if (activeSection !== "routine") {
    flushRoutineMemo();
    flushRoutineWeekTodos();
    closeRoutineWeekTodoMove();
  }

  if (activeSection !== "schedule") {
    flushScheduleTodos();
    flushScheduleDayTodos();
    flushScheduleWeekTodos();
    closeScheduleDayTodoMove();
    closeScheduleWeekTodoMove();
    if (scheduleFormView && !scheduleFormView.hidden) {
      closeScheduleForm();
    }
  }

  if (activeSection !== "ledger") {
    closeLedgerForm();
    closeLedgerMenuSheet();
    closeLedgerCategorySheet();
    closeLedgerTitleSheet();
    ledgerEditingId = "";
    ledgerPickEdit = "";
  }

  if (activeSection !== "health") {
    saveHealthListsEdit({ silent: true });
    saveHealthSideEdit({ silent: true });
  }

  if (activeSection !== "workout" && workoutFormView && !workoutFormView.hidden) {
    closeWorkoutForm();
  }

  if (activeSection !== "dev") {
    flushDevDayTodos();
    closeDevDayTodoMove();
    closeDevGoalPopup();
  }

  if (activeSection !== "schedule") {
    flushScheduleDayRecordDraft();
  }

  if (activeSection === "schedule") {
    if (previousSection !== "schedule") {
      const today = todayDate();
      scheduleViewYear = today.getFullYear();
      scheduleViewMonth = today.getMonth();
      selectedScheduleDateKey = dateKey(today);
      scheduleDayTodoLoadedDate = "";
      scheduleDayRecordLoadedDate = "";
    }
    renderScheduleCalendar();
    renderScheduleTodoList();
    renderScheduleWeekTodoList();
    renderScheduleDayTodoList();
    renderScheduleDayRecord();
  }

  if (activeSection === "economy") {
    renderCalendar();
  }

  if (activeSection === "language") {
    renderLanguageCalendar();
  }

  if (activeSection === "routine") {
    ensureRoutineWeek({ notify: true });
    renderRoutineBoard();
  }

  if (activeSection === "workout") {
    renderWorkoutCalendar();
  }

  if (activeSection === "dev") {
    renderDevCalendar();
  }

  if (activeSection === "ledger") {
    if (previousSection !== "ledger") {
      const today = todayDate();
      ledgerViewYear = today.getFullYear();
      ledgerViewMonth = today.getMonth();
      selectedLedgerDateKey = dateKey(today);
    }
    renderLedgerCalendar();
  }

  if (activeSection === "health") {
    if (previousSection !== "health") {
      healthViewMonday = startOfWeekMonday(todayDate());
      healthMealDateKey = dateKey(todayDate());
    }
    renderHealthPage();
  }
}

function todayDate() {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  return date;
}

function startOfWeekMonday(date = new Date()) {
  const monday = new Date(date);
  monday.setHours(12, 0, 0, 0);
  const weekday = monday.getDay();
  const offset = weekday === 0 ? -6 : 1 - weekday;
  monday.setDate(monday.getDate() + offset);
  return monday;
}

function currentRoutineWeekKey(date = new Date()) {
  return dateKey(startOfWeekMonday(date));
}

function weekDateList(monday) {
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + index);
    day.setHours(12, 0, 0, 0);
    return day;
  });
}

function majorityMonthOfWeek(monday) {
  const counts = new Map();
  weekDateList(monday).forEach((day) => {
    const key = `${day.getFullYear()}-${day.getMonth()}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  });

  let bestKey = "";
  let bestCount = -1;
  counts.forEach((count, key) => {
    if (count > bestCount) {
      bestKey = key;
      bestCount = count;
    }
  });

  const [yearText, monthText] = bestKey.split("-");
  return {
    year: Number(yearText),
    monthIndex: Number(monthText),
  };
}

function firstMajorityWeekMonday(year, monthIndex) {
  let monday = startOfWeekMonday(new Date(year, monthIndex, 1));
  const majority = majorityMonthOfWeek(monday);
  if (majority.year !== year || majority.monthIndex !== monthIndex) {
    monday = new Date(monday);
    monday.setDate(monday.getDate() + 7);
  }
  return monday;
}

function weekNumberInMajorityMonth(monday) {
  const { year, monthIndex } = majorityMonthOfWeek(monday);
  const first = firstMajorityWeekMonday(year, monthIndex);
  const diffDays = Math.round((monday - first) / (24 * 60 * 60 * 1000));
  return {
    year,
    monthIndex,
    week: Math.floor(diffDays / 7) + 1,
  };
}

function formatRoutineWeekTitle(monday) {
  const { year, monthIndex, week } = weekNumberInMajorityMonth(monday);
  const shortYear = String(year).slice(-2);
  return `${shortYear}년 ${monthIndex + 1}월 ${week}주차`;
}

function mondaysInMajorityMonth(monday) {
  const { year, monthIndex } = majorityMonthOfWeek(monday);
  const cursor = new Date(firstMajorityWeekMonday(year, monthIndex));
  const mondays = [];
  for (let guard = 0; guard < 6; guard += 1) {
    const majority = majorityMonthOfWeek(cursor);
    if (majority.year !== year || majority.monthIndex !== monthIndex) {
      break;
    }
    mondays.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 7);
  }
  return mondays;
}

function normalizeWeekLabelMap(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {};
  }
  const next = {};
  Object.entries(raw).forEach(([id, label]) => {
    if (typeof id !== "string" || !id) {
      return;
    }
    if (typeof label !== "string" || !label.trim()) {
      return;
    }
    next[id] = label.trim();
  });
  return next;
}

function normalizeWeekLabels(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { cleaning: {}, exercise: {}, routine: {} };
  }
  return {
    cleaning: normalizeWeekLabelMap(raw.cleaning),
    exercise: normalizeWeekLabelMap(raw.exercise),
    routine: normalizeWeekLabelMap(raw.routine),
  };
}

function normalizeDayMemos(raw) {
  const next = ["", "", "", "", "", "", ""];
  if (!Array.isArray(raw)) {
    return next;
  }
  for (let index = 0; index < next.length; index += 1) {
    next[index] = typeof raw[index] === "string" ? memoPlainText(raw[index]) : "";
  }
  return next;
}

function normalizeWeekBucket(bucket) {
  if (!bucket || typeof bucket !== "object" || Array.isArray(bucket)) {
    return {
      checks: {},
      cleaning: {},
      exercise: {},
      memo: "",
      dayMemos: null,
      labels: normalizeWeekLabels(null),
    };
  }

  if (
    "checks" in bucket ||
    "cleaning" in bucket ||
    "exercise" in bucket ||
    "memo" in bucket ||
    "dayMemos" in bucket ||
    "labels" in bucket
  ) {
    return {
      checks:
        bucket.checks && typeof bucket.checks === "object" && !Array.isArray(bucket.checks)
          ? bucket.checks
          : {},
      cleaning:
        bucket.cleaning &&
        typeof bucket.cleaning === "object" &&
        !Array.isArray(bucket.cleaning)
          ? bucket.cleaning
          : {},
      exercise:
        bucket.exercise &&
        typeof bucket.exercise === "object" &&
        !Array.isArray(bucket.exercise)
          ? bucket.exercise
          : {},
      memo: typeof bucket.memo === "string" ? bucket.memo : "",
      dayMemos: Array.isArray(bucket.dayMemos) ? normalizeDayMemos(bucket.dayMemos) : null,
      labels: normalizeWeekLabels(bucket.labels),
    };
  }

  // Older shape stored routine day checks directly on the week object.
  return {
    checks: bucket,
    cleaning: {},
    exercise: {},
    memo: "",
    dayMemos: null,
    labels: normalizeWeekLabels(null),
  };
}

function normalizeRoutineWeekMap(map) {
  const weeks = {};
  if (!map || typeof map !== "object" || Array.isArray(map)) {
    return weeks;
  }
  Object.entries(map).forEach(([weekKey, bucket]) => {
    if (typeof weekKey !== "string" || !weekKey) {
      return;
    }
    weeks[weekKey] = normalizeWeekBucket(bucket);
  });
  return weeks;
}

function legacyRoutineWeekMap(state) {
  const weeks = {};
  if (!state || typeof state !== "object" || Array.isArray(state)) {
    return weeks;
  }
  if (
    state.checks &&
    typeof state.checks === "object" &&
    !Array.isArray(state.checks)
  ) {
    const legacyKey =
      typeof state.weekKey === "string" && state.weekKey
        ? state.weekKey
        : typeof state.activeWeekKey === "string" && state.activeWeekKey
          ? state.activeWeekKey
          : "";
    if (legacyKey) {
      weeks[legacyKey] = normalizeWeekBucket({ checks: state.checks });
    }
  }
  return weeks;
}

function loadRoutineWeekState() {
  const state = readJson(ROUTINE_WEEK_KEY, null);
  if (!state || typeof state !== "object" || Array.isArray(state)) {
    return { activeWeekKey: "", weeks: {} };
  }

  const weeks = {
    ...legacyRoutineWeekMap(state),
    ...normalizeRoutineWeekMap(state.weeks),
  };
  const activeWeekKey =
    typeof state.activeWeekKey === "string" && state.activeWeekKey
      ? state.activeWeekKey
      : typeof state.weekKey === "string"
        ? state.weekKey
        : "";

  return { activeWeekKey, weeks };
}

function saveRoutineWeekState(state) {
  // Read the latest disk snapshot directly so a partial in-memory write
  // can never drop older week buckets.
  let existing = null;
  try {
    const raw = localStorage.getItem(ROUTINE_WEEK_KEY);
    existing = raw ? JSON.parse(raw) : null;
  } catch {
    existing = null;
  }
  const existingWeeks = {
    ...legacyRoutineWeekMap(existing),
    ...normalizeRoutineWeekMap(existing?.weeks),
  };
  const incomingWeeks = normalizeRoutineWeekMap(state?.weeks);
  const weeks = { ...existingWeeks };

  // Keep every previously stored week. Only overwrite keys included in this write.
  Object.entries(incomingWeeks).forEach(([weekKey, bucket]) => {
    weeks[weekKey] = bucket;
  });

  return writeJson(ROUTINE_WEEK_KEY, {
    activeWeekKey:
      typeof state?.activeWeekKey === "string" ? state.activeWeekKey : "",
    weeks,
  });
}

function emptyRoutineWeekBucket() {
  return normalizeWeekBucket({
    checks: {},
    cleaning: {},
    exercise: {},
    memo: "",
    labels: { cleaning: {}, exercise: {}, routine: {} },
  });
}

function ensureRoutineWeek({ notify = false, followCurrentWeek = notify } = {}) {
  const weekKey = currentRoutineWeekKey();
  const state = loadRoutineWeekState();
  const weeks = { ...state.weeks };
  let rolled = false;

  // Never delete previous week buckets. Only create a blank bucket for the new week.
  if (!weeks[weekKey]) {
    weeks[weekKey] = emptyRoutineWeekBucket();
    rolled = state.activeWeekKey !== "" && state.activeWeekKey !== weekKey;
  } else {
    weeks[weekKey] = normalizeWeekBucket(weeks[weekKey]);
  }

  if (state.activeWeekKey !== weekKey) {
    rolled = Boolean(state.activeWeekKey) || rolled;
    saveRoutineWeekState({ activeWeekKey: weekKey, weeks });
  } else if (!state.weeks?.[weekKey]) {
    saveRoutineWeekState({ activeWeekKey: weekKey, weeks });
  }

  if (followCurrentWeek || !routineViewMonday) {
    flushRoutineMemo();
    clearRoutineItemEditModes();
    routineViewMonday = startOfWeekMonday();
    routineMemoLoadedWeek = "";
  }

  if (rolled && notify && activeSection === "routine") {
    showToast("새 주로 이동했습니다. 이전 주차 체크는 그대로 남아 있습니다");
  }
  return rolled;
}

function viewedRoutineWeekKey() {
  if (!routineViewMonday) {
    routineViewMonday = startOfWeekMonday();
  }
  return dateKey(routineViewMonday);
}

function weekBucket(weekKey) {
  const state = loadRoutineWeekState();
  return normalizeWeekBucket(state.weeks?.[weekKey]);
}

function isRoutineChecked(itemId, dayKey, weekKey = viewedRoutineWeekKey()) {
  return Boolean(weekBucket(weekKey).checks?.[itemId]?.[dayKey]);
}

function setRoutineChecked(itemId, dayKey, checked, weekKey = viewedRoutineWeekKey()) {
  ensureRoutineWeek();
  const state = loadRoutineWeekState();
  const bucket = normalizeWeekBucket(state.weeks[weekKey]);
  const itemChecks = { ...(bucket.checks[itemId] || {}) };
  if (checked) {
    itemChecks[dayKey] = true;
  } else {
    delete itemChecks[dayKey];
  }
  bucket.checks = { ...bucket.checks, [itemId]: itemChecks };
  state.weeks = { ...state.weeks, [weekKey]: bucket };
  saveRoutineWeekState(state);
}

function isCleaningChecked(itemId, weekKey = viewedRoutineWeekKey()) {
  return Boolean(weekBucket(weekKey).cleaning?.[itemId]);
}

function setCleaningChecked(itemId, checked, weekKey = viewedRoutineWeekKey()) {
  ensureRoutineWeek();
  const state = loadRoutineWeekState();
  const bucket = normalizeWeekBucket(state.weeks[weekKey]);
  const cleaning = { ...bucket.cleaning };
  if (checked) {
    cleaning[itemId] = true;
  } else {
    delete cleaning[itemId];
  }
  bucket.cleaning = cleaning;
  state.weeks = { ...state.weeks, [weekKey]: bucket };
  saveRoutineWeekState(state);
}

function exerciseDaysFor(itemId, weekKey = viewedRoutineWeekKey()) {
  const days = weekBucket(weekKey).exercise?.[itemId];
  return days && typeof days === "object" && !Array.isArray(days) ? days : {};
}

function isExerciseDayChecked(itemId, dayKey, weekKey = viewedRoutineWeekKey()) {
  return Boolean(exerciseDaysFor(itemId, weekKey)[dayKey]);
}

function exerciseCheckedCount(itemId, weekKey = viewedRoutineWeekKey()) {
  return Object.keys(exerciseDaysFor(itemId, weekKey)).length;
}

function setExerciseDayChecked(itemId, dayKey, checked) {
  ensureRoutineWeek();
  const weekKey = viewedRoutineWeekKey();
  const state = loadRoutineWeekState();
  const bucket = normalizeWeekBucket(state.weeks[weekKey]);
  const itemDays = { ...(bucket.exercise[itemId] || {}) };
  if (checked) {
    itemDays[dayKey] = true;
  } else {
    delete itemDays[dayKey];
  }
  bucket.exercise = { ...bucket.exercise, [itemId]: itemDays };
  state.weeks = { ...state.weeks, [weekKey]: bucket };
  saveRoutineWeekState(state);
}

function shiftRoutineWeek(delta) {
  if (!routineViewMonday) {
    routineViewMonday = startOfWeekMonday();
  }
  flushRoutineMemo();
  const next = new Date(routineViewMonday);
  next.setDate(routineViewMonday.getDate() + delta * 7);
  routineViewMonday = next;
  routineMemoLoadedWeek = "";
  clearRoutineItemEditModes();
  renderRoutineBoard();
}

function cloneRoutineItem(item) {
  return {
    id: String(item.id),
    label: String(item.label || "").trim() || String(item.id),
  };
}

function cloneRoutineItemGroups(groups) {
  return (Array.isArray(groups) ? groups : []).map((group) =>
    (Array.isArray(group) ? group : []).map((item) => cloneRoutineItem(item)),
  );
}

function defaultRoutineItemsConfig() {
  return {
    cleaning: CLEANING_ITEMS.map((item) => cloneRoutineItem(item)),
    exercise: cloneRoutineItemGroups(EXERCISE_MATRIX_GROUPS),
    routine: cloneRoutineItemGroups(ROUTINE_MATRIX_GROUPS),
  };
}

function normalizeRoutineItemsList(list, fallback) {
  const source = Array.isArray(list) && list.length ? list : fallback;
  return source
    .map((item, index) => {
      const base = fallback[index] || fallback[0] || { id: `item-${index}`, label: "" };
      if (!item || typeof item !== "object") {
        return cloneRoutineItem(base);
      }
      return {
        id:
          typeof item.id === "string" && item.id
            ? item.id
            : String(base.id || `item-${index}`),
        label:
          typeof item.label === "string" && item.label.trim()
            ? item.label.trim()
            : String(base.label || base.id || `항목 ${index + 1}`),
      };
    })
    .filter((item) => item.id);
}

function normalizeRoutineItemGroups(groups, fallback) {
  const source = Array.isArray(groups) && groups.length ? groups : fallback;
  return source.map((group, groupIndex) =>
    normalizeRoutineItemsList(group, fallback[groupIndex] || fallback[0] || []),
  );
}

const ROUTINE_ITEMS_BASELINE = "1970-01-05";

function normalizeRoutineItemsVersion(raw, fallback, from) {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  return {
    from: typeof source.from === "string" && source.from ? source.from : from,
    cleaning: normalizeRoutineItemsList(source.cleaning, fallback.cleaning),
    exercise: normalizeRoutineItemGroups(source.exercise, fallback.exercise),
    routine: normalizeRoutineItemGroups(source.routine, fallback.routine),
  };
}

function loadRoutineItemsConfig() {
  const defaults = defaultRoutineItemsConfig();
  const raw = readJson(ROUTINE_ITEMS_KEY, null);
  let versions = [];
  if (raw && Array.isArray(raw.versions)) {
    versions = raw.versions.map((version) =>
      normalizeRoutineItemsVersion(version, defaults, ROUTINE_ITEMS_BASELINE),
    );
  } else if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    versions = [normalizeRoutineItemsVersion(raw, defaults, ROUTINE_ITEMS_BASELINE)];
  }
  if (!versions.length) {
    versions = [normalizeRoutineItemsVersion(defaults, defaults, ROUTINE_ITEMS_BASELINE)];
  }
  versions.sort((a, b) => a.from.localeCompare(b.from));
  routineItemsConfig = { versions };
  return routineItemsConfig;
}

function ensureRoutineItemsConfig() {
  if (!routineItemsConfig) {
    loadRoutineItemsConfig();
  }
  return routineItemsConfig;
}

function saveRoutineItemsConfig() {
  const config = ensureRoutineItemsConfig();
  return writeJson(ROUTINE_ITEMS_KEY, {
    versions: config.versions.map((version) => ({
      from: version.from,
      cleaning: version.cleaning.map((item) => cloneRoutineItem(item)),
      exercise: cloneRoutineItemGroups(version.exercise),
      routine: cloneRoutineItemGroups(version.routine),
    })),
  });
}

function routineItemsForWeek(weekKey = viewedRoutineWeekKey()) {
  const versions = ensureRoutineItemsConfig().versions;
  let chosen = versions[0];
  versions.forEach((version) => {
    if (version.from <= weekKey) {
      chosen = version;
    }
  });
  return chosen;
}

function applyLabelOverrides(items, overrides) {
  return items.map((item) => ({
    id: item.id,
    label:
      overrides && typeof overrides[item.id] === "string" && overrides[item.id].trim()
        ? overrides[item.id].trim()
        : item.label,
  }));
}

function applyGroupLabelOverrides(groups, overrides) {
  return groups.map((group) => applyLabelOverrides(group, overrides));
}

function getWeekItemLabels(weekKey = viewedRoutineWeekKey()) {
  return normalizeWeekLabels(weekBucket(weekKey).labels);
}

function getCleaningItems(weekKey = viewedRoutineWeekKey()) {
  return applyLabelOverrides(
    routineItemsForWeek(weekKey).cleaning,
    getWeekItemLabels(weekKey).cleaning,
  );
}

function getExerciseGroups(weekKey = viewedRoutineWeekKey()) {
  return applyGroupLabelOverrides(
    routineItemsForWeek(weekKey).exercise,
    getWeekItemLabels(weekKey).exercise,
  );
}

function getRoutineGroups(weekKey = viewedRoutineWeekKey()) {
  return applyGroupLabelOverrides(
    routineItemsForWeek(weekKey).routine,
    getWeekItemLabels(weekKey).routine,
  );
}

function saveWeekSectionLabels(section, labelMap, weekKey = viewedRoutineWeekKey()) {
  ensureRoutineWeek();
  const state = loadRoutineWeekState();
  const bucket = normalizeWeekBucket(state.weeks[weekKey]);
  const labels = normalizeWeekLabels(bucket.labels);
  const nextSection = { ...labels[section] };
  labelMap.forEach((label, id) => {
    nextSection[id] = label;
  });
  labels[section] = nextSection;
  bucket.labels = labels;
  state.weeks = { ...state.weeks, [weekKey]: bucket };
  saveRoutineWeekState(state);
}

function updateRoutineItemEditButtons() {
  exerciseEditBtn?.classList.toggle("is-active", exerciseEditMode);
}

function clearRoutineItemEditModes() {
  exerciseEditMode = false;
  updateRoutineItemEditButtons();
}

function collectEditableLabels(container, selector) {
  const next = new Map();
  container.querySelectorAll(selector).forEach((input) => {
    const id = input.dataset.itemId;
    if (!id) {
      return;
    }
    const label = String(input.value || "").trim();
    if (label) {
      next.set(id, label);
    }
  });
  return next;
}

function enterExerciseEditMode() {
  exerciseEditMode = true;
  updateRoutineItemEditButtons();
  renderExerciseList();
  const first = exerciseList?.querySelector(".exercise-row__input");
  first?.focus();
  first?.select();
}

function saveExerciseItemsFromEditor() {
  saveWeekSectionLabels(
    "exercise",
    collectEditableLabels(exerciseList, ".exercise-row__input"),
  );
  exerciseEditMode = false;
  updateRoutineItemEditButtons();
  renderExerciseList();
  showToast("이번 주 운동 항목을 저장했습니다");
}

function closeRoutineDefaultsSheet() {
  if (!routineDefaultsSheet) {
    return;
  }
  routineDefaultsSheet.hidden = true;
}

function appendDefaultsSection(title, items, sectionKey) {
  const section = document.createElement("section");
  section.className = "routine-defaults-section";
  const heading = document.createElement("h3");
  heading.className = "routine-defaults-section__title";
  heading.textContent = title;
  const list = document.createElement("div");
  list.className = "routine-defaults-list";
  items.forEach((item) => {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "routine-defaults-row";
    input.dataset.section = sectionKey;
    input.dataset.itemId = item.id;
    input.value = item.label;
    input.maxLength = 20;
    input.setAttribute("aria-label", `${title} 항목 이름`);
    list.appendChild(input);
  });
  section.append(heading, list);
  routineDefaultsBody.appendChild(section);
}

function renderRoutineDefaultsEditor() {
  const version = routineItemsForWeek(currentRoutineWeekKey(todayDate()));
  routineDefaultsBody.replaceChildren();
  appendDefaultsSection("청소", version.cleaning, "cleaning");
  appendDefaultsSection("루틴", version.routine.flat(), "routine");
}

function openRoutineDefaultsSheet() {
  renderRoutineDefaultsEditor();
  routineDefaultsSheet.hidden = false;
}

function labelsFromDefaultsEditor(section, items) {
  const entered = new Map();
  routineDefaultsBody.querySelectorAll(`input[data-section="${section}"]`).forEach((input) => {
    const label = String(input.value || "").trim();
    if (input.dataset.itemId && label) {
      entered.set(input.dataset.itemId, label);
    }
  });
  return items.map((item) => ({
    id: item.id,
    label: entered.get(item.id) || item.label,
  }));
}

function clearRoutineLabelOverridesFrom(fromKey) {
  const state = loadRoutineWeekState();
  let changed = false;
  Object.keys(state.weeks || {}).forEach((weekKey) => {
    if (weekKey < fromKey) {
      return;
    }
    const bucket = normalizeWeekBucket(state.weeks[weekKey]);
    const labels = normalizeWeekLabels(bucket.labels);
    if (!Object.keys(labels.cleaning).length && !Object.keys(labels.routine).length) {
      return;
    }
    labels.cleaning = {};
    labels.routine = {};
    bucket.labels = labels;
    state.weeks[weekKey] = bucket;
    changed = true;
  });
  if (changed) {
    saveRoutineWeekState(state);
  }
}

function saveRoutineDefaultsFromEditor() {
  const from = currentRoutineWeekKey(todayDate());
  const config = ensureRoutineItemsConfig();
  const current = routineItemsForWeek(from);
  const nextVersion = {
    from,
    cleaning: labelsFromDefaultsEditor("cleaning", current.cleaning),
    exercise: cloneRoutineItemGroups(current.exercise),
    routine: current.routine.map((group) =>
      labelsFromDefaultsEditor("routine", group),
    ),
  };
  config.versions = config.versions.filter((version) => version.from < from);
  config.versions.push(nextVersion);
  config.versions.sort((a, b) => a.from.localeCompare(b.from));
  if (!saveRoutineItemsConfig()) {
    return;
  }
  clearRoutineLabelOverridesFrom(from);
  closeRoutineDefaultsSheet();
  renderScheduleWeekRoutine();
  if (routineWeekTitle) {
    renderRoutineBoard();
  }
  showToast("오늘이 포함된 주부터 기본 항목을 저장했습니다");
}

function getRoutineDayMemos(weekKey = viewedRoutineWeekKey()) {
  const bucket = weekBucket(weekKey);
  if (Array.isArray(bucket.dayMemos)) {
    return normalizeDayMemos(bucket.dayMemos);
  }
  const memos = normalizeDayMemos(null);
  if (bucket.memo) {
    memos[0] = memoPlainText(bucket.memo);
  }
  return memos;
}

function readRoutineDayMemosFromDom() {
  return normalizeDayMemos(routineDayMemoInputs.map((input) => input.value));
}

function saveRoutineDayMemosForWeek(weekKey, texts) {
  if (!weekKey) {
    return false;
  }
  const state = loadRoutineWeekState();
  const weeks = { ...state.weeks };
  const bucket = normalizeWeekBucket(weeks[weekKey]);
  bucket.dayMemos = normalizeDayMemos(texts);
  bucket.memo = "";
  weeks[weekKey] = bucket;
  return saveRoutineWeekState({
    activeWeekKey: state.activeWeekKey || weekKey,
    weeks,
  });
}

const ROUTINE_MEMO_MAX_LINES = 45;

function routineMemoMetrics(input) {
  const style = getComputedStyle(input);
  return {
    line: parseFloat(style.lineHeight) || 21,
    pad: (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0),
    border:
      (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0),
  };
}

function routineMemoMirror() {
  let mirror = document.getElementById("routineMemoMirror");
  if (mirror) {
    return mirror;
  }
  mirror = document.createElement("div");
  mirror.id = "routineMemoMirror";
  mirror.style.position = "fixed";
  mirror.style.left = "0";
  mirror.style.top = "0";
  mirror.style.visibility = "hidden";
  mirror.style.pointerEvents = "none";
  mirror.style.boxSizing = "border-box";
  mirror.style.whiteSpace = "pre-wrap";
  mirror.style.wordBreak = "break-word";
  mirror.style.overflowWrap = "break-word";
  document.body.appendChild(mirror);
  return mirror;
}

function routinePdfMemoMeasure() {
  let body = document.getElementById("routinePdfMemoMeasure");
  if (body) {
    return body;
  }
  body = document.createElement("div");
  body.id = "routinePdfMemoMeasure";
  body.className = "pdf-day-memo__body";
  body.style.position = "fixed";
  body.style.left = "0";
  body.style.top = "0";
  body.style.width = "384px";
  body.style.height = "auto";
  body.style.minHeight = "0";
  body.style.visibility = "hidden";
  body.style.pointerEvents = "none";
  body.style.whiteSpace = "pre-wrap";
  body.style.overflowWrap = "anywhere";
  document.body.appendChild(body);
  return body;
}

function routineMemoLineCount(input) {
  const body = routinePdfMemoMeasure();
  body.textContent = String(input.value || "") || "\u00a0";
  const style = getComputedStyle(body);
  const line = parseFloat(style.lineHeight) || 16;
  const pad = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
  const border =
    (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
  return Math.max(1, Math.round((body.scrollHeight - pad - border) / line));
}

function fitRoutinePdfSides(root) {
  root.querySelectorAll(".pdf-routine-side").forEach((side) => {
    const labels = side.querySelectorAll(
      ".pdf-clean-item span, .pdf-health-matrix__label, .pdf-gym-log__line, .pdf-meal-log__line, .pdf-binge-log__line",
    );
    const emojis = side.querySelectorAll(".pdf-health-matrix__emoji");
    const checks = [...side.querySelectorAll(".pdf-check")].map((check) => ({
      check,
      size: check.closest(".pdf-health-matrix") ? 16 : 14,
    }));
    const matrices = side.querySelectorAll(".pdf-health-matrix");
    let size = 11;
    const apply = (px) => {
      const scale = px / 11;
      labels.forEach((label) => {
        label.style.fontSize = `${px}px`;
        label.style.lineHeight = "1.15";
      });
      emojis.forEach((emoji) => {
        emoji.style.fontSize = `${Math.max(8, 12 * scale)}px`;
      });
      checks.forEach(({ check, size: base }) => {
        const box = Math.max(9, Math.round(base * scale));
        check.style.width = `${box}px`;
        check.style.height = `${box}px`;
        check.style.fontSize = `${Math.max(8, box - 4)}px`;
      });
      matrices.forEach((matrix) => {
        matrix.style.rowGap = `${Math.max(1, 4 * scale)}px`;
      });
      side.style.gap = px < 9 ? "4px" : "10px";
    };
    apply(size);
    let guard = 0;
    while (side.scrollHeight > side.clientHeight + 1 && size > 6 && guard < 20) {
      size -= 0.5;
      apply(size);
      guard += 1;
    }
  });
}

function routineMemoLineTotal() {
  return routineDayMemoInputs.reduce((sum, input) => sum + routineMemoLineCount(input), 0);
}

function fitRoutineDayMemoInput(input) {
  if (!input || input.offsetWidth === 0) {
    return;
  }
  const style = getComputedStyle(input);
  const mirror = routineMemoMirror();
  mirror.style.width = `${input.offsetWidth}px`;
  mirror.style.font = style.font;
  mirror.style.fontSize = style.fontSize;
  mirror.style.fontWeight = style.fontWeight;
  mirror.style.lineHeight = style.lineHeight;
  mirror.style.letterSpacing = style.letterSpacing;
  mirror.style.padding = style.padding;
  mirror.style.borderStyle = "solid";
  mirror.style.borderColor = "transparent";
  mirror.style.borderWidth = `${style.borderTopWidth} ${style.borderRightWidth} ${style.borderBottomWidth} ${style.borderLeftWidth}`;
  const text = String(input.value || "");
  mirror.textContent = text.endsWith("\n") ? `${text}\u00a0` : text || "\u00a0";
  const { line, pad, border } = routineMemoMetrics(input);
  const min = Math.ceil(line + pad + border);
  input.style.overflow = "hidden";
  input.style.height = `${Math.max(min, mirror.offsetHeight)}px`;
}

function enforceRoutineMemoLimit(input) {
  if (routineMemoLineTotal() <= ROUTINE_MEMO_MAX_LINES) {
    input.dataset.acceptedValue = input.value;
    fitRoutineDayMemoInput(input);
    return;
  }
  const attempted = input.value;
  const previous = input.dataset.acceptedValue ?? "";
  input.value = previous;
  if (routineMemoLineTotal() > ROUTINE_MEMO_MAX_LINES) {
    input.dataset.acceptedValue = previous;
    fitRoutineDayMemoInput(input);
    showToast("한 주 기록은 45줄까지 적을 수 있습니다");
    return;
  }
  let low = 0;
  let high = attempted.length;
  let best = previous;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    input.value = attempted.slice(0, mid);
    if (routineMemoLineTotal() <= ROUTINE_MEMO_MAX_LINES) {
      best = input.value;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  input.value = best;
  input.dataset.acceptedValue = best;
  const end = best.length;
  input.setSelectionRange(end, end);
  fitRoutineDayMemoInput(input);
  showToast("한 주 기록은 45줄까지 적을 수 있습니다");
}

function flushRoutineMemo() {
  if (!routineDayMemoInputs.length || !routineMemoLoadedWeek) {
    return;
  }
  saveRoutineDayMemosForWeek(routineMemoLoadedWeek, readRoutineDayMemosFromDom());
}

function renderRoutineMemoLabels() {
  if (!routineViewMonday) {
    return;
  }
  const days = weekDateList(routineViewMonday);
  const today = todayDate();
  document.querySelectorAll("#routineDayMemos .routine-day-memo__label").forEach((label, index) => {
    const day = days[index];
    const dateEl = label.querySelector(".routine-day-memo__date");
    if (!day || !dateEl) {
      return;
    }
    dateEl.textContent = String(day.getDate());
    label.classList.toggle("is-sat", index === 5);
    label.classList.toggle("is-sun", index === 6);
    label.classList.toggle("is-today", sameDay(day, today));
  });
}

function renderRoutineMemo() {
  renderRoutineMemoLabels();
  if (!routineDayMemoInputs.length) {
    return;
  }
  const weekKey = viewedRoutineWeekKey();
  if (routineMemoLoadedWeek === weekKey) {
    routineDayMemoInputs.forEach((input) => fitRoutineDayMemoInput(input));
    return;
  }
  if (routineMemoLoadedWeek) {
    flushRoutineMemo();
  }
  const memos = getRoutineDayMemos(weekKey);
  routineDayMemoInputs.forEach((input, index) => {
    input.value = memos[index] || "";
    input.dataset.acceptedValue = input.value;
    fitRoutineDayMemoInput(input);
  });
  routineMemoLoadedWeek = weekKey;
}


function personalAccountSlug(accountId = currentAccount?.id) {
  const id = String(accountId || "kite")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-");
  return id || "kite";
}

function personalHomeRemotePath(accountId = currentAccount?.id) {
  // Keep under shared/* so existing Firebase rules already allow sync.
  return `kitegamemode/shared/personal/${personalAccountSlug(accountId)}/home`;
}

function collectPersonalHomeState() {
  const routineWeek = loadRoutineWeekState();
  if (routineDayMemoInputs.length && routineMemoLoadedWeek) {
    const weeks = { ...routineWeek.weeks };
    const bucket = normalizeWeekBucket(weeks[routineMemoLoadedWeek]);
    bucket.dayMemos = readRoutineDayMemosFromDom();
    bucket.memo = "";
    weeks[routineMemoLoadedWeek] = bucket;
    routineWeek.weeks = weeks;
  }

  const economyMonthMemos = { ...readStoredObject(ECONOMY_MONTH_MEMO_KEY) };
  if (economyMonthMemoInput && economyMemoLoadedMonth) {
    economyMonthMemos[economyMemoLoadedMonth] = memoPlainText(
      economyMonthMemoInput.value,
    );
  }

  const languageMonthMemos = { ...readStoredObject(LANGUAGE_MONTH_MEMO_KEY) };
  if (langMonthMemoInput && langMemoLoadedMonth) {
    languageMonthMemos[langMemoLoadedMonth] = memoPlainText(
      langMonthMemoInput.value,
    );
  }

  const devDayTodos = { ...loadDevDayTodoMap() };
  if (devDayTodoLoadedDate && devDayTodoEditMode && devDayTodoDraft) {
    syncDevDayTodoDraftFromDom();
    devDayTodos[devDayTodoLoadedDate] = normalizeScheduleTodoBucket(devDayTodoDraft);
  }

  const languageDayTodos = { ...loadLanguageDayTodoMap() };
  if (langDayTodoLoadedDate && langDayTodoEditMode && langDayTodoDraft) {
    syncLanguageDayTodoDraftFromDom();
    languageDayTodos[langDayTodoLoadedDate] = normalizeScheduleTodoBucket(
      langDayTodoDraft,
    );
  }

  const scheduleTodos = { ...loadScheduleTodoMap() };
  if (scheduleTodoLoadedMonth && scheduleTodoEditMode && scheduleTodoDraft) {
    syncScheduleTodoDraftFromDom();
    scheduleTodos[scheduleTodoLoadedMonth] = normalizeScheduleTodoBucket(
      scheduleTodoDraft,
    );
  }

  const scheduleDayTodos = { ...loadScheduleDayTodoMap() };
  if (scheduleDayTodoLoadedDate && scheduleDayTodoEditMode && scheduleDayTodoDraft?.basic) {
    syncScheduleDayTodoDraftFromDom();
    const editedDate = scheduleDayTodoLoadedDate;
    scheduleDayTodos[editedDate] = normalizeScheduleTodoBucket(scheduleDayTodoDraft.basic);
    devDayTodos[editedDate] = normalizeScheduleTodoBucket(scheduleDayTodoDraft.dev);
    languageDayTodos[editedDate] = normalizeScheduleTodoBucket(scheduleDayTodoDraft.language);
  }

  const scheduleDayRecords = collectScheduleDayRecordsForSync();

  const scheduleWeekTodos = { ...loadScheduleWeekTodoMap() };
  captureWeekTodoDraft(scheduleWeekTodos, scheduleWeekTodoView);
  captureWeekTodoDraft(scheduleWeekTodos, routineWeekTodoView);

  return {
    scheduleEntries: loadScheduleEntries(),
    scheduleTodos,
    scheduleDayTodos,
    scheduleWeekTodos,
    scheduleDayRecords,
    scheduleMeals: collectScheduleMealsForSync(),
    routineWeek,
    routineItems: readStoredObject(ROUTINE_ITEMS_KEY),
    economyMemos: loadMemos(),
    economyDrafts: loadDrafts(),
    economyMonthMemos,
    economyMonthTodos: collectEconomyMonthTodosForSync(),
    ledgerCategories: loadLedgerBook(),
    ledgerTitles: loadLedgerTitles(),
    ledgerEntries: loadLedgerEntries(),
    healthRoutineItems: loadHealthRoutineItems(),
    healthRoutineChecks: loadHealthRoutineChecks(),
    healthSupplementItems: loadHealthSupplementItems(),
    healthSupplementChecks: loadHealthSupplementChecks(),
    healthHabitItems: loadHealthHabitItems(),
    healthHabitChecks: loadHealthHabitChecks(),
    healthBingeItems: loadHealthBingeItems(),
    healthMemos: collectHealthMemosForSync(),
    languageEntries: loadLanguageEntries(),
    languageDrafts: readJson(LANGUAGE_DRAFTS_KEY, []),
    languageMonthMemos,
    languageDayTodos,
    workoutEntries: loadWorkoutEntries(),
    workoutGoals: loadWorkoutGoals(),
    workoutPlans: loadWorkoutPlans(),
    workoutFightingMemo: readWorkoutFightingMemoForSync(),
    economyAchieveGoals: loadEconomyAchieveGoals(),
    devEntries: loadDevEntries(),
    devDayTodos,
    devGoals: loadDevGoals(),
  };
}

function personalHomeDataFingerprint(state) {
  try {
    return JSON.stringify(state || {});
  } catch {
    return "";
  }
}

function writePersonalStorageKey(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function applyPersonalHomeState(payload) {
  const next = normalizePersonalHomePayload(payload);
  personalApplyingRemote = true;
  try {
    writePersonalStorageKey(SCHEDULE_ENTRIES_KEY, next.scheduleEntries);
    writePersonalStorageKey(SCHEDULE_TODOS_KEY, next.scheduleTodos);
    writePersonalStorageKey(SCHEDULE_DAY_TODOS_KEY, next.scheduleDayTodos);
    writePersonalStorageKey(SCHEDULE_WEEK_TODOS_KEY, next.scheduleWeekTodos);
    writePersonalStorageKey(SCHEDULE_DAY_RECORDS_KEY, next.scheduleDayRecords);
    writePersonalStorageKey(SCHEDULE_MEALS_KEY, next.scheduleMeals);
    writePersonalStorageKey(ROUTINE_WEEK_KEY, next.routineWeek);
    writePersonalStorageKey(ROUTINE_ITEMS_KEY, next.routineItems);
    writePersonalStorageKey(MEMOS_KEY, next.economyMemos);
    writePersonalStorageKey(DRAFTS_KEY, next.economyDrafts);
    writePersonalStorageKey(ECONOMY_MONTH_MEMO_KEY, next.economyMonthMemos);
    writePersonalStorageKey(ECONOMY_MONTH_TODOS_KEY, next.economyMonthTodos);
    writePersonalStorageKey(LEDGER_CATEGORIES_KEY, next.ledgerCategories);
    writePersonalStorageKey(LEDGER_TITLES_KEY, next.ledgerTitles);
    writePersonalStorageKey(LEDGER_ENTRIES_KEY, next.ledgerEntries);
    writePersonalStorageKey(HEALTH_ROUTINE_ITEMS_KEY, next.healthRoutineItems);
    writePersonalStorageKey(HEALTH_ROUTINE_CHECKS_KEY, next.healthRoutineChecks);
    writePersonalStorageKey(HEALTH_SUPPLEMENT_ITEMS_KEY, next.healthSupplementItems);
    writePersonalStorageKey(HEALTH_SUPPLEMENT_CHECKS_KEY, next.healthSupplementChecks);
    writePersonalStorageKey(HEALTH_HABIT_ITEMS_KEY, next.healthHabitItems);
    writePersonalStorageKey(HEALTH_HABIT_CHECKS_KEY, next.healthHabitChecks);
    writePersonalStorageKey(HEALTH_BINGE_KEY, next.healthBingeItems);
    writePersonalStorageKey(HEALTH_MEMOS_KEY, next.healthMemos);
    writePersonalStorageKey(LANGUAGE_ENTRIES_KEY, next.languageEntries);
    writePersonalStorageKey(LANGUAGE_DRAFTS_KEY, next.languageDrafts);
    writePersonalStorageKey(LANGUAGE_MONTH_MEMO_KEY, next.languageMonthMemos);
    writePersonalStorageKey(LANGUAGE_DAY_TODOS_KEY, next.languageDayTodos);
    writePersonalStorageKey(WORKOUT_ENTRIES_KEY, next.workoutEntries);
    writePersonalStorageKey(WORKOUT_GOALS_KEY, next.workoutGoals);
    writePersonalStorageKey(WORKOUT_PLANS_KEY, next.workoutPlans);
    writePersonalStorageKey(WORKOUT_FIGHTING_MEMO_KEY, next.workoutFightingMemo);
    writePersonalStorageKey(ECONOMY_ACHIEVE_GOALS_KEY, next.economyAchieveGoals);
    writePersonalStorageKey(DEV_ENTRIES_KEY, next.devEntries);
    writePersonalStorageKey(DEV_DAY_TODOS_KEY, next.devDayTodos);
    writePersonalStorageKey(DEV_GOALS_KEY, next.devGoals);
    workoutGoalEdit = false;
    workoutPlanEdit = false;
    economyAchieveEdit = false;
    devDayEditing = false;
    devDayNewDrafts = [];
    devDayTodoLoadedDate = "";
    devDayTodoEditMode = false;
    devDayTodoDraft = null;
    closeDevDayTodoMove();
    closeDevGoalPopup();

    routineMemoLoadedWeek = "";
    economyMemoLoadedMonth = "";
    economyMonthTodoLoadedMonth = "";
    economyMonthTodoEditMode = false;
    economyMonthTodoDraft = null;
    langMemoLoadedMonth = "";
    langDayTodoLoadedDate = "";
    langDayTodoEditMode = false;
    langDayTodoDraft = null;
    closeLanguageDayTodoMove();
    scheduleTodoLoadedMonth = "";
    scheduleDayTodoLoadedDate = "";
    scheduleDayTodoEditMode = false;
    scheduleDayTodoDraft = null;
    closeScheduleDayTodoMove();
    scheduleDayRecordLoadedDate = "";
    scheduleDayRecordEditMode = false;
    scheduleDayRecordDraft = "";
    scheduleWeekTodoLoadedKey = "";
    scheduleWeekTodoEditMode = false;
    scheduleWeekTodoDraft = null;
    closeScheduleWeekTodoMove();
    scheduleMealLoadedDate = "";
    scheduleMealEditMode = false;
    scheduleMealDraft = null;
    healthMemoEditMode = false;
    healthMemoDraft = "";
    healthMemoLoadedWeek = "";
    healthBingeEditMode = false;
    healthBingeDraft = null;
    scheduleMealEditMode = false;
    scheduleMealDraft = null;
    healthSupplementEditMode = false;
    healthSupplementDraft = null;
    healthSupplementDeleteMode = false;
    healthMealList.abandonEdit();
    healthHabitList.abandonEdit();
    resetRoutineWeekTodoEditor();
    routineItemsConfig = null;
    loadRoutineItemsConfig();
    refreshPersonalUiFromStorage();
  } finally {
    personalApplyingRemote = false;
  }
}

function personalHomeArray(value) {
  if (Array.isArray(value)) {
    return value;
  }
  if (value && typeof value === "object") {
    return Object.keys(value)
      .sort((a, b) => Number(a) - Number(b))
      .map((key) => value[key]);
  }
  return [];
}

function personalHomeObject(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function personalValueHasData(value) {
  if (value == null) {
    return false;
  }
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  if (typeof value === "object") {
    return Object.keys(value).length > 0;
  }
  return true;
}

function personalLegacyMissingLocalData(remote, local) {
  if (!remote || Number(remote.homeSyncVersion) >= PERSONAL_HOME_SYNC_VERSION) {
    return false;
  }
  const storeHasItems = (store) => {
    const weeks = store?.weeks && typeof store.weeks === "object" ? store.weeks : {};
    return (
      personalValueHasData(store?.baseline) ||
      Object.values(weeks).some((items) => personalValueHasData(items))
    );
  };
  return [
    "scheduleDayTodos",
    "scheduleWeekTodos",
    "scheduleDayRecords",
    "scheduleMeals",
    "economyMonthTodos",
    "ledgerCategories",
    "ledgerTitles",
    "ledgerEntries",
    "healthRoutineChecks",
    "healthSupplementChecks",
    "healthHabitChecks",
    "healthBingeItems",
    "healthMemos",
    "languageDayTodos",
    "workoutGoals",
    "workoutPlans",
    "economyAchieveGoals",
    "devDayTodos",
    "devGoals",
  ].some((key) => remote[key] == null && personalValueHasData(local[key]))
    || ["healthRoutineItems", "healthSupplementItems", "healthHabitItems"].some(
      (key) => remote[key] == null && storeHasItems(local[key]),
    );
}

function personalRemoteField(source, key, localValue, normalize) {
  if (source[key] == null) {
    if (Number(source.homeSyncVersion) >= PERSONAL_HOME_SYNC_VERSION) {
      return normalize(null);
    }
    return localValue;
  }
  return normalize(source[key]);
}

function normalizePersonalHomePayload(raw) {
  const source = raw && typeof raw === "object" ? raw : {};

  return {
    scheduleEntries: personalHomeArray(source.scheduleEntries).filter(
      (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
    ),
    scheduleTodos: personalHomeObject(source.scheduleTodos),
    scheduleDayTodos: personalRemoteField(
      source,
      "scheduleDayTodos",
      normalizeScheduleDayTodoMap(readStoredObject(SCHEDULE_DAY_TODOS_KEY)),
      normalizeScheduleDayTodoMap,
    ),
    scheduleWeekTodos: personalRemoteField(
      source,
      "scheduleWeekTodos",
      normalizeScheduleDayTodoMap(readStoredObject(SCHEDULE_WEEK_TODOS_KEY)),
      normalizeScheduleDayTodoMap,
    ),
    scheduleDayRecords: personalRemoteField(
      source,
      "scheduleDayRecords",
      normalizeScheduleDayRecordMap(readStoredObject(SCHEDULE_DAY_RECORDS_KEY)),
      normalizeScheduleDayRecordMap,
    ),
    scheduleMeals: personalRemoteField(
      source,
      "scheduleMeals",
      normalizeScheduleMealMap(readStoredObject(SCHEDULE_MEALS_KEY)),
      normalizeScheduleMealMap,
    ),
    routineWeek: {
      activeWeekKey:
        typeof source.routineWeek?.activeWeekKey === "string"
          ? source.routineWeek.activeWeekKey
          : "",
      weeks: normalizeRoutineWeekMap(source.routineWeek?.weeks),
    },
    routineItems: personalHomeObject(source.routineItems),
    economyMemos: personalHomeArray(source.economyMemos).filter(
      (memo) => memo && typeof memo === "object" && typeof memo.id === "string",
    ),
    economyDrafts: personalHomeArray(source.economyDrafts),
    economyMonthMemos: personalHomeObject(source.economyMonthMemos),
    economyMonthTodos: personalRemoteField(
      source,
      "economyMonthTodos",
      normalizeEconomyMonthTodoMap(readStoredObject(ECONOMY_MONTH_TODOS_KEY)),
      normalizeEconomyMonthTodoMap,
    ),
    ledgerCategories: personalRemoteField(
      source,
      "ledgerCategories",
      loadLedgerBook(),
      normalizeLedgerBook,
    ),
    ledgerTitles: personalRemoteField(
      source,
      "ledgerTitles",
      loadLedgerTitles(),
      normalizeLedgerTitles,
    ),
    ledgerEntries: personalRemoteField(
      source,
      "ledgerEntries",
      loadLedgerEntries(),
      normalizeLedgerEntries,
    ),
    healthRoutineItems: personalRemoteField(
      source,
      "healthRoutineItems",
      loadHealthRoutineItems(),
      normalizeHealthRoutineItemStore,
    ),
    healthRoutineChecks: personalRemoteField(
      source,
      "healthRoutineChecks",
      loadHealthRoutineChecks(),
      normalizeHealthRoutineChecks,
    ),
    healthSupplementItems: personalRemoteField(
      source,
      "healthSupplementItems",
      loadHealthSupplementItems(),
      normalizeHealthSupplementItemStore,
    ),
    healthSupplementChecks: personalRemoteField(
      source,
      "healthSupplementChecks",
      loadHealthSupplementChecks(),
      normalizeHealthRoutineChecks,
    ),
    healthHabitItems: personalRemoteField(
      source,
      "healthHabitItems",
      loadHealthHabitItems(),
      normalizeHealthEmojiItemStore,
    ),
    healthHabitChecks: personalRemoteField(
      source,
      "healthHabitChecks",
      loadHealthHabitChecks(),
      normalizeHealthRoutineChecks,
    ),
    healthBingeItems: personalRemoteField(
      source,
      "healthBingeItems",
      loadHealthBingeItems(),
      normalizeHealthBingeItems,
    ),
    healthMemos: personalRemoteField(
      source,
      "healthMemos",
      loadHealthMemoMap(),
      normalizeHealthMemoMap,
    ),
    languageEntries: personalHomeArray(source.languageEntries).filter(
      (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
    ),
    languageDrafts: personalHomeArray(source.languageDrafts),
    languageMonthMemos: personalHomeObject(source.languageMonthMemos),
    languageDayTodos: personalRemoteField(
      source,
      "languageDayTodos",
      normalizeScheduleDayTodoMap(readStoredObject(LANGUAGE_DAY_TODOS_KEY)),
      normalizeScheduleDayTodoMap,
    ),
    workoutEntries: personalHomeArray(source.workoutEntries).filter(
      (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
    ),
    workoutGoals: personalRemoteField(
      source,
      "workoutGoals",
      loadWorkoutGoals(),
      normalizeWorkoutGoals,
    ),
    workoutPlans: personalRemoteField(
      source,
      "workoutPlans",
      loadWorkoutPlans(),
      normalizeWorkoutPlans,
    ),
    workoutFightingMemo:
      typeof source.workoutFightingMemo === "string"
        ? memoPlainText(source.workoutFightingMemo)
        : loadWorkoutFightingMemo(),
    economyAchieveGoals: personalRemoteField(
      source,
      "economyAchieveGoals",
      loadEconomyAchieveGoals(),
      normalizeEconomyAchieveGoals,
    ),
    devEntries: personalHomeArray(source.devEntries).filter(
      (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
    ),
    devDayTodos: personalRemoteField(
      source,
      "devDayTodos",
      normalizeScheduleDayTodoMap(readStoredObject(DEV_DAY_TODOS_KEY)),
      normalizeScheduleDayTodoMap,
    ),
    devGoals: personalRemoteField(source, "devGoals", loadDevGoals(), normalizeDevGoals),
  };
}

function refreshPersonalUiFromStorage() {
  if (!currentAccount || currentAccount.role !== "personal") {
    return;
  }
  if (activeSection === "schedule") {
    renderScheduleCalendar();
    renderScheduleTodoList();
    renderScheduleDayTodoList();
    renderScheduleDayRecord();
    return;
  }
  if (activeSection === "routine") {
    renderRoutineBoard();
    return;
  }
  if (activeSection === "economy") {
    renderCalendar();
    return;
  }
  if (activeSection === "language") {
    renderLanguageCalendar();
    return;
  }
  if (activeSection === "dev") {
    renderDevCalendar();
    return;
  }
  if (activeSection === "workout") {
    renderWorkoutCalendar();
    return;
  }
  if (activeSection === "ledger") {
    renderLedgerCalendar();
    return;
  }
  if (activeSection === "health") {
    renderHealthPage();
    renderScheduleMealList();
  }
}

function stopPersonalHomeSync() {
  window.clearTimeout(personalPushTimer);
  personalPushTimer = 0;
  if (personalDbRef) {
    personalDbRef.off();
  }
  personalDbRef = null;
  personalSyncReady = false;
  personalPendingLocalKeys.clear();
}

function takePersonalPendingLocalWrites() {
  const pending = [];
  personalPendingLocalKeys.forEach((key) => {
    pending.push([key, localStorage.getItem(key)]);
  });
  personalPendingLocalKeys.clear();
  return pending;
}

function restorePersonalPendingLocalWrites(pending) {
  if (!pending.length) {
    return false;
  }
  personalApplyingRemote = true;
  try {
    pending.forEach(([key, value]) => {
      if (value == null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, value);
      }
    });
  } finally {
    personalApplyingRemote = false;
  }
  refreshPersonalUiFromStorage();
  return true;
}

function initPersonalHomeDatabase() {
  if (!isFirebaseConfigured() || !currentAccount?.id) {
    return false;
  }
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    personalDbRef = firebase.database().ref(personalHomeRemotePath());
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}


function queuePersonalHomePush() {
  if (!personalSyncReady || personalApplyingRemote || !personalDbRef) {
    return;
  }
  window.clearTimeout(personalPushTimer);
  personalPushTimer = window.setTimeout(() => {
    personalPushTimer = 0;
    pushPersonalHomeState({ silent: true });
  }, 350);
}

function flushPersonalHomePushNow() {
  window.clearTimeout(personalPushTimer);
  personalPushTimer = 0;
  return pushPersonalHomeState({ silent: true });
}

function pushPersonalHomeState({ silent = true } = {}) {
  const data = collectPersonalHomeState();
  if (!personalDbRef || !personalSyncReady || personalApplyingRemote) {
    return Promise.resolve(data);
  }

  const updatedAt = Date.now();
  const updatedBy = currentAccount?.id || "";
  personalLastPushedAt = updatedAt;
  personalLastPushedBy = updatedBy;

  return personalDbRef
    .set({
      ...data,
      homeSyncVersion: PERSONAL_HOME_SYNC_VERSION,
      updatedAt,
      updatedBy,
    })
    .then(() => {
      if (!silent) {
        showToast("동기화했습니다");
      }
      return data;
    })
    .catch((error) => {
      console.error(error);
      if (!silent) {
        showToast("동기화에 실패했습니다");
      }
      return data;
    });
}


function startPersonalHomeSync() {
  stopPersonalHomeSync();
  if (!initPersonalHomeDatabase()) {
    return;
  }

  // Wait for the first remote snapshot before pushing local edits.
  personalSyncReady = false;
  personalDbRef.on(
    "value",
    (snapshot) => {
      const value = snapshot.val();
      const pendingLocal = takePersonalPendingLocalWrites();
      if (value == null) {
        personalSyncReady = true;
        pushPersonalHomeState({ silent: true });
        return;
      }

      const remoteMetaAt = Number(value.updatedAt) || 0;
      if (
        remoteMetaAt &&
        remoteMetaAt === personalLastPushedAt &&
        String(value.updatedBy || "") === String(personalLastPushedBy || "")
      ) {
        personalSyncReady = true;
        if (pendingLocal.length) {
          pushPersonalHomeState({ silent: true });
        }
        return;
      }

      const looksLikeHome =
        Object.prototype.hasOwnProperty.call(value, "scheduleEntries") ||
        Object.prototype.hasOwnProperty.call(value, "routineWeek") ||
        Object.prototype.hasOwnProperty.call(value, "updatedAt");
      if (!looksLikeHome) {
        personalSyncReady = true;
        pushPersonalHomeState({ silent: true });
        return;
      }

      const remoteData = normalizePersonalHomePayload(value);
      const localData = collectPersonalHomeState();
      if (personalHomeDataFingerprint(remoteData) !== personalHomeDataFingerprint(localData)) {
        applyPersonalHomeState(remoteData);
      }
      if (restorePersonalPendingLocalWrites(pendingLocal)) {
        personalSyncReady = true;
        pushPersonalHomeState({ silent: true });
        return;
      }
      personalSyncReady = true;
      if (personalLegacyMissingLocalData(value, collectPersonalHomeState())) {
        pushPersonalHomeState({ silent: true });
      }
    },
    (error) => {
      console.error(error);
      personalSyncReady = false;
    },
  );
}


function autosavePersonalMemos() {
  if (personalApplyingRemote) {
    return;
  }
  if (routineDayMemoInputs.length && routineMemoLoadedWeek) {
    saveRoutineDayMemosForWeek(routineMemoLoadedWeek, readRoutineDayMemosFromDom());
  }
  if (economyMonthMemoInput && economyMemoLoadedMonth) {
    const loaded = parseMonthMemoLoadedKey(economyMemoLoadedMonth);
    if (loaded) {
      saveEconomyMonthMemo(
        memoPlainText(economyMonthMemoInput.value),
        loaded.year,
        loaded.monthIndex,
      );
    }
  }
  if (langMonthMemoInput && langMemoLoadedMonth) {
    const loaded = parseMonthMemoLoadedKey(langMemoLoadedMonth);
    if (loaded) {
      saveLanguageMonthMemo(
        memoPlainText(langMonthMemoInput.value),
        loaded.year,
        loaded.monthIndex,
      );
    }
  }
  if (workoutFightingMemoDirty) {
    const fighting = document.getElementById("workoutFightingInput");
    if (fighting) {
      saveWorkoutFightingMemo(fighting.value);
      workoutFightingMemoDirty = false;
    }
  }
}

function queueMemoAutosave() {
  if (personalApplyingRemote) {
    return;
  }
  window.clearTimeout(memoAutosaveTimer);
  memoAutosaveTimer = window.setTimeout(() => {
    memoAutosaveTimer = 0;
    autosavePersonalMemos();
  }, 400);
}

function flushMemoAutosaveNow() {
  window.clearTimeout(memoAutosaveTimer);
  memoAutosaveTimer = 0;
  autosavePersonalMemos();
}


function monthMemoKey(year, monthIndex) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

function loadMonthMemoMap(storageKey) {
  return readStoredObject(storageKey);
}

function getMonthMemo(storageKey, year, monthIndex) {
  const map = loadMonthMemoMap(storageKey);
  const value = map[monthMemoKey(year, monthIndex)];
  return typeof value === "string" ? value : "";
}

function saveMonthMemo(storageKey, year, monthIndex, text) {
  // Merge into the latest stored map so one month never wipes another.
  const map = { ...readStoredObject(storageKey) };
  map[monthMemoKey(year, monthIndex)] = String(text || "");
  return writeJson(storageKey, map);
}

function getEconomyMonthMemo(year = viewYear, monthIndex = viewMonth) {
  return getMonthMemo(ECONOMY_MONTH_MEMO_KEY, year, monthIndex);
}

function saveEconomyMonthMemo(text, year = viewYear, monthIndex = viewMonth) {
  return saveMonthMemo(ECONOMY_MONTH_MEMO_KEY, year, monthIndex, text);
}

function getLanguageMonthMemo(year = langViewYear, monthIndex = langViewMonth) {
  return getMonthMemo(LANGUAGE_MONTH_MEMO_KEY, year, monthIndex);
}

function saveLanguageMonthMemo(text, year = langViewYear, monthIndex = langViewMonth) {
  return saveMonthMemo(LANGUAGE_MONTH_MEMO_KEY, year, monthIndex, text);
}

function parseMonthMemoLoadedKey(loadedKey) {
  if (typeof loadedKey !== "string" || !loadedKey) {
    return null;
  }
  const [yearText, monthText] = loadedKey.split("-");
  const year = Number(yearText);
  const monthIndex = Number(monthText) - 1;
  if (!Number.isFinite(year) || !Number.isFinite(monthIndex)) {
    return null;
  }
  if (monthIndex < 0 || monthIndex > 11) {
    return null;
  }
  return { year, monthIndex };
}

function flushEconomyMonthMemo() {
  if (!economyMonthMemoInput || !economyMemoLoadedMonth) {
    return;
  }
  const loaded = parseMonthMemoLoadedKey(economyMemoLoadedMonth);
  if (!loaded) {
    return;
  }
  saveEconomyMonthMemo(
    memoPlainText(economyMonthMemoInput.value),
    loaded.year,
    loaded.monthIndex,
  );
}

function flushLanguageMonthMemo() {
  if (!langMemoLoadedMonth) {
    return;
  }
  const loaded = parseMonthMemoLoadedKey(langMemoLoadedMonth);
  if (!loaded) {
    return;
  }
  if (langMonthMemoInput) {
    saveLanguageMonthMemo(
      memoPlainText(langMonthMemoInput.value),
      loaded.year,
      loaded.monthIndex,
    );
  }
}

function renderEconomyMonthMemo() {
  if (!economyMonthMemoInput) {
    return;
  }
  const key = monthMemoKey(viewYear, viewMonth);
  if (economyMemoLoadedMonth === key) {
    return;
  }
  if (economyMemoLoadedMonth) {
    flushEconomyMonthMemo();
  }
  economyMonthMemoInput.value = memoPlainText(
    getEconomyMonthMemo(viewYear, viewMonth),
  );
  economyMemoLoadedMonth = key;
  economyMonthMemoInput.readOnly = false;
}

function renderLanguageMonthMemo() {
  if (!langMonthMemoInput) {
    return;
  }
  const key = monthMemoKey(langViewYear, langViewMonth);
  if (langMemoLoadedMonth !== key) {
    if (langMemoLoadedMonth) {
      flushLanguageMonthMemo();
    }
    langMonthMemoInput.value = memoPlainText(
      getLanguageMonthMemo(langViewYear, langViewMonth),
    );
    langMonthMemoInput.readOnly = false;
    langMemoLoadedMonth = key;
  }
  fitRoutineDayMemoInput(langMonthMemoInput);
}

function loadLanguageDayTodoMap() {
  return normalizeScheduleDayTodoMap(readStoredObject(LANGUAGE_DAY_TODOS_KEY));
}

function saveLanguageDayTodoMap(map) {
  return writeJson(LANGUAGE_DAY_TODOS_KEY, normalizeScheduleDayTodoMap(map));
}

function getLanguageDayTodoBucket(dateKeyValue) {
  return normalizeScheduleTodoBucket(loadLanguageDayTodoMap()[dateKeyValue]);
}

function saveLanguageDayTodoBucket(bucket, dateKeyValue) {
  const map = { ...loadLanguageDayTodoMap() };
  map[dateKeyValue] = normalizeScheduleTodoBucket(bucket);
  return saveLanguageDayTodoMap(map);
}

function viewedLanguageDayTodoKey() {
  if (!selectedLangDateKey) {
    selectedLangDateKey = dateKey(todayDate());
  }
  return selectedLangDateKey;
}

function currentLanguageDayTodoBucket() {
  if (langDayTodoEditMode && langDayTodoDraft) {
    return langDayTodoDraft;
  }
  return getLanguageDayTodoBucket(viewedLanguageDayTodoKey());
}

function updateLanguageDayTodoEditButtons() {
  langDayTodoEditBtn?.classList.toggle("is-active", langDayTodoEditMode);
}

function closeLanguageDayTodoMove() {
  langDayTodoMoveItemId = "";
  if (langDayTodoMove) {
    langDayTodoMove.hidden = true;
  }
}

function syncLanguageDayTodoDraftFromDom() {
  if (!langDayTodoEditMode || !langDayTodoDraft || !langDayTodoList) {
    return;
  }
  const labels = new Map();
  langDayTodoList.querySelectorAll(".clean-item__input").forEach((input) => {
    const id = input.dataset.itemId;
    if (!id) {
      return;
    }
    labels.set(id, String(input.value || ""));
  });
  langDayTodoDraft.items = langDayTodoDraft.items.map((item) => ({
    ...item,
    label: labels.has(item.id) ? labels.get(item.id) : item.label,
  }));
}

function flushLanguageDayTodos() {
  if (!langDayTodoLoadedDate) {
    return;
  }
  if (langDayTodoEditMode && langDayTodoDraft) {
    syncLanguageDayTodoDraftFromDom();
    saveLanguageDayTodoBucket(langDayTodoDraft, langDayTodoLoadedDate);
    langDayTodoEditMode = false;
    langDayTodoDraft = null;
    updateLanguageDayTodoEditButtons();
  }
}

function enterLanguageDayTodoEditMode({ focusLast = false } = {}) {
  if (!langDayTodoEditMode || !langDayTodoDraft) {
    langDayTodoDraft = cloneScheduleTodoBucket(
      getLanguageDayTodoBucket(viewedLanguageDayTodoKey()),
    );
  }
  langDayTodoEditMode = true;
  updateLanguageDayTodoEditButtons();
  renderLanguageDayTodoList();
  const inputs = langDayTodoList?.querySelectorAll(".clean-item__input");
  const target = focusLast ? inputs?.[inputs.length - 1] : inputs?.[0];
  target?.focus();
  target?.select();
}

function addLanguageDayTodoItem() {
  closeLanguageDayTodoMove();
  if (!langDayTodoEditMode || !langDayTodoDraft) {
    langDayTodoDraft = cloneScheduleTodoBucket(
      getLanguageDayTodoBucket(viewedLanguageDayTodoKey()),
    );
    langDayTodoEditMode = true;
  } else {
    syncLanguageDayTodoDraftFromDom();
  }
  langDayTodoDraft.items.push({
    id: createScheduleTodoId(),
    label: "새 할 일",
  });
  updateLanguageDayTodoEditButtons();
  renderLanguageDayTodoList();
  const inputs = langDayTodoList?.querySelectorAll(".clean-item__input");
  const last = inputs?.[inputs.length - 1];
  last?.focus();
  last?.select();
}

function saveLanguageDayTodosFromEditor() {
  if (!langDayTodoEditMode || !langDayTodoDraft) {
    showToast("수정을 누른 뒤 저장해 주세요");
    return;
  }
  syncLanguageDayTodoDraftFromDom();
  const nextItems = langDayTodoDraft.items
    .map((item) => copyTodoItem(item))
    .filter((item) => item.label);
  const nextChecked = {};
  nextItems.forEach((item) => {
    if (langDayTodoDraft.checked?.[item.id]) {
      nextChecked[item.id] = true;
    }
  });
  const key = langDayTodoLoadedDate || viewedLanguageDayTodoKey();
  saveLanguageDayTodoBucket({ items: nextItems, checked: nextChecked }, key);
  langDayTodoDraft = null;
  langDayTodoEditMode = false;
  langDayTodoLoadedDate = key;
  closeLanguageDayTodoMove();
  updateLanguageDayTodoEditButtons();
  renderLanguageDayTodoList();
  showToast(`${parseDateKey(key).getDate()}일 할 일을 저장했습니다`);
}

function setLanguageDayTodoChecked(itemId, done) {
  const key = langDayTodoLoadedDate || viewedLanguageDayTodoKey();
  const bucket = cloneScheduleTodoBucket(getLanguageDayTodoBucket(key));
  if (done) {
    bucket.checked[itemId] = true;
  } else {
    delete bucket.checked[itemId];
  }
  saveLanguageDayTodoBucket(bucket, key);
  langDayTodoLoadedDate = key;
}

function removeLanguageDayTodoDraftItem(itemId) {
  if (!langDayTodoDraft) {
    return;
  }
  syncLanguageDayTodoDraftFromDom();
  langDayTodoDraft.items = langDayTodoDraft.items.filter((item) => item.id !== itemId);
  delete langDayTodoDraft.checked[itemId];
  if (langDayTodoMoveItemId === itemId) {
    closeLanguageDayTodoMove();
  }
  renderLanguageDayTodoList();
}

function placeFloatingPanel(panel, anchor, boundsEl) {
  if (!panel || !anchor) {
    return;
  }
  const rect = anchor.getBoundingClientRect();
  panel.hidden = false;
  const bounds = boundsEl ? boundsEl.getBoundingClientRect() : null;
  const minLeft = bounds ? bounds.left : 12;
  const maxRight = bounds ? bounds.right : window.innerWidth - 12;
  const available = Math.max(0, maxRight - minLeft);
  if (boundsEl) {
    panel.style.width = `${Math.min(280, available)}px`;
  }
  const width = panel.offsetWidth || Math.min(280, window.innerWidth - 24);
  let left = rect.right - width;
  left = Math.max(minLeft, Math.min(left, maxRight - width));
  let top = rect.bottom + 8;
  const height = panel.offsetHeight || 340;
  if (top + height > window.innerHeight - 12) {
    top = Math.max(12, rect.top - height - 8);
  }
  panel.style.left = `${left}px`;
  panel.style.top = `${top}px`;
}

function languagePopupBounds() {
  return document.getElementById("languageView");
}

function placeLanguageDayTodoMove(anchor) {
  placeFloatingPanel(langDayTodoMove, anchor, languagePopupBounds());
}

function renderLanguageDayTodoMoveCalendar() {
  if (!langDayTodoMoveGrid || !langDayTodoMoveLabel) {
    return;
  }
  langDayTodoMoveLabel.textContent = `${langDayTodoMoveYear}년 ${langDayTodoMoveMonth + 1}월`;
  langDayTodoMoveGrid.replaceChildren();
  const today = todayDate();
  const startWeekday = new Date(langDayTodoMoveYear, langDayTodoMoveMonth, 1).getDay();
  const totalDays = daysInMonth(langDayTodoMoveYear, langDayTodoMoveMonth);
  for (let i = 0; i < startWeekday; i += 1) {
    langDayTodoMoveGrid.appendChild(document.createElement("span"));
  }
  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(langDayTodoMoveYear, langDayTodoMoveMonth, day, 12);
    const key = dateKey(date);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-todo-move__day";
    button.textContent = String(day);
    if (sameDay(date, today)) {
      button.classList.add("is-today");
    }
    if (key === langDayTodoMoveKey) {
      button.classList.add("is-selected");
    }
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      langDayTodoMoveKey = key;
      renderLanguageDayTodoMoveCalendar();
    });
    langDayTodoMoveGrid.appendChild(button);
  }
}

function openLanguageDayTodoMove(itemId, anchor) {
  closeLanguageDayTodoRoutine();
  closeLanguageDayTodoDelete();
  syncLanguageDayTodoDraftFromDom();
  const item = langDayTodoDraft?.items.find((entry) => entry.id === itemId);
  if (!item || !String(item.label || "").trim()) {
    showToast("할 일을 입력한 뒤 이동해 주세요");
    return;
  }
  langDayTodoMoveItemId = itemId;
  const viewed = parseDateKey(viewedLanguageDayTodoKey());
  langDayTodoMoveYear = viewed.getFullYear();
  langDayTodoMoveMonth = viewed.getMonth();
  langDayTodoMoveKey = viewedLanguageDayTodoKey();
  renderLanguageDayTodoMoveCalendar();
  placeLanguageDayTodoMove(anchor);
}

function shiftLanguageDayTodoMoveMonth(delta) {
  const next = new Date(langDayTodoMoveYear, langDayTodoMoveMonth + delta, 1);
  langDayTodoMoveYear = next.getFullYear();
  langDayTodoMoveMonth = next.getMonth();
  renderLanguageDayTodoMoveCalendar();
}

function confirmLanguageDayTodoMove() {
  if (!langDayTodoEditMode || !langDayTodoDraft || !langDayTodoMoveItemId) {
    closeLanguageDayTodoMove();
    return;
  }
  syncLanguageDayTodoDraftFromDom();
  const item = langDayTodoDraft.items.find((entry) => entry.id === langDayTodoMoveItemId);
  if (!item) {
    closeLanguageDayTodoMove();
    return;
  }
  const label = String(item.label || "").trim();
  if (!label) {
    showToast("할 일을 입력한 뒤 이동해 주세요");
    return;
  }
  const fromKey = langDayTodoLoadedDate || viewedLanguageDayTodoKey();
  if (langDayTodoMoveKey === fromKey) {
    closeLanguageDayTodoMove();
    showToast("이미 이 날짜의 할 일입니다");
    return;
  }
  const done = Boolean(langDayTodoDraft.checked?.[item.id]);
  langDayTodoDraft.items = langDayTodoDraft.items.filter((entry) => entry.id !== item.id);
  delete langDayTodoDraft.checked[item.id];

  const saved = cloneScheduleTodoBucket(getLanguageDayTodoBucket(fromKey));
  saved.items = saved.items.filter((entry) => entry.id !== item.id);
  delete saved.checked[item.id];
  saveLanguageDayTodoBucket(saved, fromKey);

  const target = cloneScheduleTodoBucket(getLanguageDayTodoBucket(langDayTodoMoveKey));
  target.items = target.items.filter((entry) => entry.id !== item.id);
  target.items.push(copyTodoItem(item, label));
  if (done) {
    target.checked[item.id] = true;
  } else {
    delete target.checked[item.id];
  }
  const movedKey = langDayTodoMoveKey;
  if (!saveLanguageDayTodoBucket(target, movedKey)) {
    return;
  }
  closeLanguageDayTodoMove();
  renderLanguageDayTodoList();
  const moved = parseDateKey(movedKey);
  showToast(`${moved.getMonth() + 1}월 ${moved.getDate()}일로 이동했습니다`);
}

function closeLanguageDayTodoRoutine() {
  langDayTodoRoutineItemId = "";
  if (langDayTodoRoutine) {
    langDayTodoRoutine.hidden = true;
  }
}

function closeLanguageDayTodoDelete() {
  langDayTodoDeleteItemId = "";
  langDayTodoDeleteChoice = "";
  langDayTodoDeleteToday?.classList.remove("is-selected");
  langDayTodoDeleteForward?.classList.remove("is-selected");
  if (langDayTodoDelete) {
    langDayTodoDelete.hidden = true;
  }
}

function renderLanguageDayTodoRoutineCalendar() {
  if (!langDayTodoRoutineGrid || !langDayTodoRoutineLabel) {
    return;
  }
  langDayTodoRoutineLabel.textContent = `${langDayTodoRoutineYear}년 ${langDayTodoRoutineMonth + 1}월`;
  langDayTodoRoutineGrid.replaceChildren();
  const today = todayDate();
  const startWeekday = new Date(langDayTodoRoutineYear, langDayTodoRoutineMonth, 1).getDay();
  const totalDays = daysInMonth(langDayTodoRoutineYear, langDayTodoRoutineMonth);
  for (let i = 0; i < startWeekday; i += 1) {
    langDayTodoRoutineGrid.appendChild(document.createElement("span"));
  }
  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(langDayTodoRoutineYear, langDayTodoRoutineMonth, day, 12);
    const key = dateKey(date);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-todo-move__day";
    button.textContent = String(day);
    if (sameDay(date, today)) {
      button.classList.add("is-today");
    }
    if (key === langDayTodoRoutineKey) {
      button.classList.add("is-selected");
    }
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      langDayTodoRoutineKey = key;
      renderLanguageDayTodoRoutineCalendar();
    });
    langDayTodoRoutineGrid.appendChild(button);
  }
}

function openLanguageDayTodoRoutine(itemId, anchor) {
  closeLanguageDayTodoMove();
  closeLanguageDayTodoDelete();
  syncLanguageDayTodoDraftFromDom();
  const item = langDayTodoDraft?.items.find((entry) => entry.id === itemId);
  if (!item || !String(item.label || "").trim()) {
    showToast("할 일을 입력한 뒤 루틴을 설정해 주세요");
    return;
  }
  langDayTodoRoutineItemId = itemId;
  const viewed = parseDateKey(viewedLanguageDayTodoKey());
  langDayTodoRoutineYear = viewed.getFullYear();
  langDayTodoRoutineMonth = viewed.getMonth();
  langDayTodoRoutineKey = viewedLanguageDayTodoKey();
  renderLanguageDayTodoRoutineCalendar();
  placeFloatingPanel(langDayTodoRoutine, anchor, languagePopupBounds());
}

function shiftLanguageDayTodoRoutineMonth(delta) {
  const next = new Date(langDayTodoRoutineYear, langDayTodoRoutineMonth + delta, 1);
  langDayTodoRoutineYear = next.getFullYear();
  langDayTodoRoutineMonth = next.getMonth();
  renderLanguageDayTodoRoutineCalendar();
}

function confirmLanguageDayTodoRoutine() {
  if (!langDayTodoEditMode || !langDayTodoDraft || !langDayTodoRoutineItemId) {
    closeLanguageDayTodoRoutine();
    return;
  }
  syncLanguageDayTodoDraftFromDom();
  const item = langDayTodoDraft.items.find((entry) => entry.id === langDayTodoRoutineItemId);
  if (!item) {
    closeLanguageDayTodoRoutine();
    return;
  }
  const label = String(item.label || "").trim();
  if (!label) {
    showToast("할 일을 입력한 뒤 루틴을 설정해 주세요");
    return;
  }
  const startKey = langDayTodoLoadedDate || viewedLanguageDayTodoKey();
  const endKey = langDayTodoRoutineKey;
  if (!endKey) {
    showToast("루틴 종료일을 선택해 주세요");
    return;
  }
  if (endKey < startKey) {
    showToast("종료일은 이 날짜부터 고를 수 있습니다");
    return;
  }
  const dayCount =
    Math.round((parseDateKey(endKey) - parseDateKey(startKey)) / (24 * 60 * 60 * 1000)) + 1;
  if (dayCount > 366) {
    showToast("루틴은 1년 안에서 설정해 주세요");
    return;
  }
  const seriesId =
    item.routineSeriesId ||
    `lang-routine-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  item.routineSeriesId = seriesId;
  item.label = label;
  const cursor = parseDateKey(startKey);
  cursor.setDate(cursor.getDate() + 1);
  while (dateKey(cursor) <= endKey) {
    const key = dateKey(cursor);
    const bucket = cloneScheduleTodoBucket(getLanguageDayTodoBucket(key));
    if (!bucket.items.some((entry) => entry.routineSeriesId === seriesId)) {
      bucket.items.push({
        id: createScheduleTodoId(),
        label,
        routineSeriesId: seriesId,
      });
      if (!saveLanguageDayTodoBucket(bucket, key)) {
        showToast("루틴 투두를 만들지 못했습니다");
        return;
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  closeLanguageDayTodoRoutine();
  renderLanguageDayTodoList();
  const end = parseDateKey(endKey);
  showToast(`${end.getMonth() + 1}월 ${end.getDate()}일까지 루틴 투두를 만들었습니다`);
}

function selectLanguageDayTodoDeleteChoice(choice) {
  langDayTodoDeleteChoice = choice;
  langDayTodoDeleteToday?.classList.toggle("is-selected", choice === "today");
  langDayTodoDeleteForward?.classList.toggle("is-selected", choice === "forward");
}

function openLanguageDayTodoDelete(itemId, anchor) {
  closeLanguageDayTodoMove();
  closeLanguageDayTodoRoutine();
  syncLanguageDayTodoDraftFromDom();
  const item = langDayTodoDraft?.items.find((entry) => entry.id === itemId);
  if (!item?.routineSeriesId) {
    removeLanguageDayTodoDraftItem(itemId);
    return;
  }
  langDayTodoDeleteItemId = itemId;
  selectLanguageDayTodoDeleteChoice("");
  if (langDayTodoDelete) {
    langDayTodoDelete.hidden = false;
  }
  placeFloatingPanel(langDayTodoDelete, anchor, languagePopupBounds());
}

function deleteLanguageRoutineFromDate(seriesId, fromKey) {
  const map = loadLanguageDayTodoMap();
  Object.keys(map).forEach((key) => {
    if (key < fromKey) {
      return;
    }
    if (key === fromKey && langDayTodoDraft && langDayTodoLoadedDate === fromKey) {
      return;
    }
    const bucket = cloneScheduleTodoBucket(map[key]);
    const nextItems = bucket.items.filter((entry) => entry.routineSeriesId !== seriesId);
    if (nextItems.length === bucket.items.length) {
      return;
    }
    const nextChecked = {};
    nextItems.forEach((entry) => {
      if (bucket.checked[entry.id]) {
        nextChecked[entry.id] = true;
      }
    });
    saveLanguageDayTodoBucket({ items: nextItems, checked: nextChecked }, key);
  });
}

function confirmLanguageDayTodoDelete() {
  if (!langDayTodoDeleteItemId || !langDayTodoDeleteChoice) {
    showToast("삭제 범위를 선택해 주세요");
    return;
  }
  const item = langDayTodoDraft?.items.find((entry) => entry.id === langDayTodoDeleteItemId);
  const seriesId = item?.routineSeriesId || "";
  const fromKey = langDayTodoLoadedDate || viewedLanguageDayTodoKey();
  const choice = langDayTodoDeleteChoice;
  const itemId = langDayTodoDeleteItemId;
  closeLanguageDayTodoDelete();
  removeLanguageDayTodoDraftItem(itemId);
  if (choice === "forward" && seriesId) {
    deleteLanguageRoutineFromDate(seriesId, fromKey);
  }
  showToast(choice === "forward" ? "앞으로의 루틴 투두를 삭제했습니다" : "이 날짜의 할 일을 삭제했습니다");
}

function renderLanguageDayTodoList() {
  if (!langDayTodoList || !langDayTodoCount || !langDayTodoTitle) {
    return;
  }
  const viewKey = viewedLanguageDayTodoKey();
  if (langDayTodoLoadedDate && langDayTodoLoadedDate !== viewKey) {
    flushLanguageDayTodos();
    closeLanguageDayTodoMove();
  }
  if (!langDayTodoEditMode) {
    langDayTodoLoadedDate = viewKey;
  } else if (!langDayTodoLoadedDate) {
    langDayTodoLoadedDate = viewKey;
  }
  const bucket = currentLanguageDayTodoBucket();
  const items = bucket.items;
  const doneCount = items.filter((item) => Boolean(bucket.checked[item.id])).length;
  const viewed = parseDateKey(viewKey);
  langDayTodoTitle.textContent = sameDay(viewed, todayDate())
    ? "오늘 할 일"
    : `${viewed.getDate()}일 할 일`;
  langDayTodoCount.textContent = `${doneCount}/${items.length}`;
  langDayTodoList.replaceChildren();

  items.forEach((item) => {
    const done = Boolean(bucket.checked[item.id]);
    if (langDayTodoEditMode) {
      const row = document.createElement("div");
      row.className = "clean-item is-editing has-routine-actions";
      if (done) {
        row.classList.add("is-done");
      }
      const input = document.createElement("input");
      input.type = "text";
      input.className = "clean-item__input";
      input.dataset.itemId = item.id;
      input.value = item.label;
      input.maxLength = 40;
      input.setAttribute("aria-label", "할 일 이름");

      const routine = document.createElement("button");
      routine.type = "button";
      routine.className = "day-todo-move-btn";
      routine.dataset.langDayTodoRoutine = item.id;
      routine.textContent = "루틴";
      routine.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        openLanguageDayTodoRoutine(item.id, routine);
      });

      const move = document.createElement("button");
      move.type = "button";
      move.className = "day-todo-move-btn";
      move.dataset.langDayTodoMove = item.id;
      move.textContent = "이동";
      move.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        openLanguageDayTodoMove(item.id, move);
      });

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "clean-item__remove";
      remove.setAttribute("aria-label", "할 일 삭제");
      remove.textContent = "×";
      remove.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (item.routineSeriesId) {
          openLanguageDayTodoDelete(item.id, remove);
          return;
        }
        removeLanguageDayTodoDraftItem(item.id);
      });

      row.append(input, routine, move, remove);
      langDayTodoList.appendChild(row);
      return;
    }

    const box = document.createElement("span");
    box.className = "clean-item__box";
    box.setAttribute("aria-hidden", "true");
    box.textContent = done ? "✓" : "";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "clean-item";
    if (done) {
      button.classList.add("is-done");
    }
    button.setAttribute("aria-pressed", done ? "true" : "false");
    const label = document.createElement("span");
    label.className = "clean-item__label";
    label.textContent = item.label;
    button.append(box, label);
    button.addEventListener("click", () => {
      setLanguageDayTodoChecked(item.id, !done);
      renderLanguageDayTodoList();
    });
    langDayTodoList.appendChild(button);
  });
}

function fillCleaningList(listEl, countEl, weekKey, options = {}) {
  if (!listEl) {
    return;
  }
  const editing = Boolean(options.editing);
  const items = editing && Array.isArray(options.items) ? options.items : getCleaningItems(weekKey);
  listEl.replaceChildren();
  const doneCount = items.filter((item) => isCleaningChecked(item.id, weekKey)).length;
  if (countEl) {
    countEl.textContent = `${doneCount}/${items.length}`;
  }

  items.forEach((item) => {
    const done = isCleaningChecked(item.id, weekKey);
    if (editing) {
      const row = document.createElement("div");
      row.className = "clean-item is-editing";
      const box = document.createElement("span");
      box.className = "clean-item__box";
      box.setAttribute("aria-hidden", "true");
      box.textContent = done ? "✓" : "";
      const input = document.createElement("input");
      input.type = "text";
      input.className = "clean-item__input";
      input.value = item.label;
      input.dataset.itemId = item.id;
      input.setAttribute("aria-label", "청소 항목 이름");
      row.append(box, input);
      listEl.appendChild(row);
      return;
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className = "clean-item";
    if (done) {
      button.classList.add("is-done");
    }
    button.setAttribute("aria-pressed", done ? "true" : "false");

    const box = document.createElement("span");
    box.className = "clean-item__box";
    box.setAttribute("aria-hidden", "true");
    box.textContent = done ? "✓" : "";
    const label = document.createElement("span");
    label.className = "clean-item__label";
    label.textContent = item.label;
    button.append(box, label);
    button.addEventListener("click", () => {
      setCleaningChecked(item.id, !done, weekKey);
      if (listEl === cleaningList) {
        renderCleaningList();
      } else {
        renderScheduleWeekRoutine();
      }
    });
    listEl.appendChild(button);
  });
}

function renderCleaningList() {
  fillCleaningList(cleaningList, cleaningCount, viewedRoutineWeekKey());
}

function renderExerciseList() {
  if (!exerciseList) {
    return;
  }
  if (!routineViewMonday) {
    routineViewMonday = startOfWeekMonday();
  }
  const weekKey = viewedRoutineWeekKey();
  const days = weekDateList(routineViewMonday);
  exerciseList.replaceChildren();

  getExerciseGroups().forEach((group, groupIndex) => {
    if (groupIndex > 0) {
      const divider = document.createElement("div");
      divider.className = "exercise-divider";
      divider.setAttribute("aria-hidden", "true");
      exerciseList.appendChild(divider);
    }

    group.forEach((item) => {
      const count = exerciseCheckedCount(item.id, weekKey);
      const done = count >= EXERCISE_DONE_MIN;
      const row = document.createElement("div");
      row.className = "exercise-row";
      if (done) {
        row.classList.add("is-done");
      }
      if (exerciseEditMode) {
        row.classList.add("is-editing");
      }

      if (exerciseEditMode) {
        const input = document.createElement("input");
        input.type = "text";
        input.className = "exercise-row__input";
        input.dataset.itemId = item.id;
        input.value = item.label;
        input.maxLength = 12;
        input.setAttribute("aria-label", "운동 항목 이름");
        row.appendChild(input);
      } else {
        const label = document.createElement("p");
        label.className = "exercise-row__label";
        label.textContent = item.label;
        row.appendChild(label);
      }

      const dayGroup = document.createElement("div");
      dayGroup.className = "exercise-row__days";

      days.forEach((day, index) => {
        const dayKey = dateKey(day);
        const checked = isExerciseDayChecked(item.id, dayKey, weekKey);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "exercise-check";
        button.textContent = checked ? "✓" : ROUTINE_DAY_LABELS[index];
        button.setAttribute(
          "aria-label",
          `${item.label} ${ROUTINE_DAY_LABELS[index]}`,
        );
        button.setAttribute("aria-pressed", checked ? "true" : "false");
        if (checked) {
          button.classList.add("is-checked");
        }
        if (!exerciseEditMode) {
          button.addEventListener("click", () => {
            setExerciseDayChecked(item.id, dayKey, !checked);
            renderExerciseList();
          });
        } else {
          button.disabled = true;
        }
        dayGroup.appendChild(button);
      });

      row.appendChild(dayGroup);
      exerciseList.appendChild(row);
    });
  });
}

function formatRoutineWeekRange(monday) {
  const days = weekDateList(monday);
  const first = days[0];
  const last = days[6];
  if (first.getMonth() === last.getMonth()) {
    return `${first.getMonth() + 1}월 ${first.getDate()}일 – ${last.getDate()}일`;
  }
  return `${first.getMonth() + 1}월 ${first.getDate()}일 – ${last.getMonth() + 1}월 ${last.getDate()}일`;
}

function renderRoutineWeekCalendar() {
  const daysEl = document.getElementById("routineWeekCalendarDays");
  const titleEl = document.getElementById("routineWeekCalendarTitle");
  if (!daysEl) {
    return;
  }
  if (!routineViewMonday) {
    routineViewMonday = startOfWeekMonday();
  }
  const days = weekDateList(routineViewMonday);
  const today = todayDate();
  if (titleEl) {
    titleEl.textContent = formatRoutineWeekRange(routineViewMonday);
  }
  daysEl.replaceChildren();

  days.forEach((day, index) => {
    const cell = document.createElement("div");
    cell.className = "calendar-cell routine-week-cal__day";
    const weekday = document.createElement("span");
    weekday.className = "routine-week-cal__weekday";
    weekday.textContent = ROUTINE_DAY_LABELS[index];
    const dateNum = document.createElement("span");
    dateNum.className = "routine-week-cal__date";
    dateNum.textContent = String(day.getDate());
    cell.append(weekday, dateNum);

    if (index === 5) {
      cell.classList.add("is-sat");
    } else if (index === 6) {
      cell.classList.add("is-sun");
    }
    if (sameDay(day, today)) {
      cell.classList.add("is-today");
    }
    daysEl.appendChild(cell);
  });
}

function renderRoutineBoard() {
  if (!routineWeekTitle) {
    return;
  }
  ensureRoutineWeek();
  if (!routineViewMonday) {
    routineViewMonday = startOfWeekMonday();
  }

  const monday = routineViewMonday;

  routineWeekTitle.textContent = formatRoutineWeekTitle(monday);
  renderRoutineWeekCalendar();
  renderCleaningList();
  renderExerciseList();
  renderRoutineMemo();
  renderBothWeekTodoLists();
  fillRoutineMatrix(routineMatrix, monday);
}

function fillRoutineMatrix(matrixEl, monday) {
  if (!matrixEl) {
    return;
  }
  const weekKey = dateKey(monday);
  const days = weekDateList(monday);
  const today = todayDate();
  matrixEl.replaceChildren();

  const matrix = document.createElement("div");
  matrix.className = "routine-matrix";

  const centered = matrixEl.id === "scheduleWeekRoutineMatrix";
  const gapCell = () => {
    const gap = document.createElement("span");
    gap.className = "routine-matrix__gap";
    gap.setAttribute("aria-hidden", "true");
    return gap;
  };

  const head = document.createElement("div");
  head.className = "routine-matrix__head";
  const headSpacer = document.createElement("span");
  headSpacer.className = "routine-matrix__spacer";
  head.appendChild(headSpacer);
  days.forEach((day, index) => {
    const label = document.createElement("span");
    label.className = "routine-matrix__day";
    if (sameDay(day, today)) {
      label.classList.add("is-today");
    }
    const dateNum = document.createElement("span");
    dateNum.className = "routine-matrix__date";
    dateNum.textContent = String(day.getDate());
    const weekday = document.createElement("span");
    weekday.className = "routine-matrix__weekday";
    weekday.textContent = ROUTINE_DAY_LABELS[index];
    label.append(dateNum, weekday);
    head.appendChild(label);
  });
  if (centered) {
    head.appendChild(gapCell());
  }
  matrix.appendChild(head);

  getRoutineGroups(weekKey).forEach((group, groupIndex) => {
    if (groupIndex > 0) {
      const divider = document.createElement("div");
      divider.className = "routine-matrix__divider";
      divider.setAttribute("aria-hidden", "true");
      matrix.appendChild(divider);
    }

    group.forEach((item) => {
      const row = document.createElement("div");
      row.className = "routine-matrix__row";
      const name = document.createElement("p");
      name.className = "routine-matrix__label";
      name.textContent = item.label;
      row.appendChild(name);

      days.forEach((day) => {
        const dayKey = dateKey(day);
        const checked = isRoutineChecked(item.id, dayKey, weekKey);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "routine-check";
        button.textContent = "✓";
        button.setAttribute(
          "aria-label",
          `${item.label} ${day.getMonth() + 1}/${day.getDate()}`,
        );
        button.setAttribute("aria-pressed", checked ? "true" : "false");
        if (checked) {
          button.classList.add("is-done");
        }
        if (sameDay(day, today)) {
          button.classList.add("is-today");
        }
        button.addEventListener("click", () => {
          setRoutineChecked(item.id, dayKey, !checked, weekKey);
          if (matrixEl === routineMatrix) {
            renderRoutineBoard();
          } else {
            renderScheduleWeekRoutine();
          }
        });
        row.appendChild(button);
      });
      if (centered) {
        row.appendChild(gapCell());
      }

      matrix.appendChild(row);
    });
  });

  matrixEl.appendChild(matrix);
}

function scheduleCleaningWeekKey() {
  const selected = parseDateKey(ensureScheduleSelectedDateKey());
  return dateKey(startOfWeekMonday(selected));
}

function syncScheduleCleaningDraftFromDom() {
  if (!scheduleCleaningEditMode || !Array.isArray(scheduleCleaningDraft)) {
    return;
  }
  const listEl = document.getElementById("scheduleWeekRoutineCleaning");
  if (!listEl) {
    return;
  }
  const labels = new Map();
  listEl.querySelectorAll(".clean-item__input").forEach((input) => {
    if (input.dataset.itemId) {
      labels.set(input.dataset.itemId, String(input.value || ""));
    }
  });
  scheduleCleaningDraft = scheduleCleaningDraft.map((item) => ({
    id: item.id,
    label: labels.has(item.id) ? labels.get(item.id) : item.label,
  }));
}

function updateScheduleCleaningEditButton() {
  const button = document.getElementById("scheduleCleaningEditBtn");
  if (!button) {
    return;
  }
  button.textContent = scheduleCleaningEditMode ? "저장" : "수정";
  button.classList.toggle("is-strong", scheduleCleaningEditMode);
}

function enterScheduleCleaningEditMode() {
  const weekKey = scheduleCleaningWeekKey();
  scheduleCleaningLoadedWeek = weekKey;
  scheduleCleaningDraft = getCleaningItems(weekKey).map((item) => ({
    id: item.id,
    label: item.label,
  }));
  scheduleCleaningEditMode = true;
  updateScheduleCleaningEditButton();
  renderScheduleWeekRoutine();
  document.querySelector("#scheduleWeekRoutineCleaning .clean-item__input")?.focus();
}

function saveScheduleCleaningFromEditor(options = {}) {
  if (!scheduleCleaningEditMode || !Array.isArray(scheduleCleaningDraft)) {
    return;
  }
  syncScheduleCleaningDraftFromDom();
  const weekKey = scheduleCleaningLoadedWeek || scheduleCleaningWeekKey();
  const current = getCleaningItems(weekKey);
  const labels = new Map();
  scheduleCleaningDraft.forEach((item, index) => {
    const label = String(item.label || "").trim() || current[index]?.label || "";
    if (item.id && label) {
      labels.set(item.id, label);
    }
  });
  saveWeekSectionLabels("cleaning", labels, weekKey);
  scheduleCleaningEditMode = false;
  scheduleCleaningDraft = null;
  scheduleCleaningLoadedWeek = weekKey;
  updateScheduleCleaningEditButton();
  renderScheduleWeekRoutine();
  if (!options.silent) {
    showToast("청소 항목을 저장했습니다");
  }
}

function renderScheduleWeekRoutine() {
  const cleaningEl = document.getElementById("scheduleWeekRoutineCleaning");
  const cleaningCountEl = document.getElementById("scheduleWeekRoutineCleaningCount");
  if (!cleaningEl) {
    return;
  }
  const weekKey = scheduleCleaningWeekKey();
  if (scheduleCleaningEditMode && scheduleCleaningLoadedWeek && scheduleCleaningLoadedWeek !== weekKey) {
    saveScheduleCleaningFromEditor({ silent: true });
  }
  if (scheduleCleaningEditMode) {
    syncScheduleCleaningDraftFromDom();
  }
  fillCleaningList(cleaningEl, cleaningCountEl, weekKey, {
    editing: scheduleCleaningEditMode,
    items: scheduleCleaningEditMode ? scheduleCleaningDraft : null,
  });
  updateScheduleCleaningEditButton();
}

function startRoutineWeekWatcher() {
  window.clearInterval(routineWeekTimer);
  routineWeekTimer = window.setInterval(() => {
    if (ensureRoutineWeek({ notify: true }) && activeSection === "routine") {
      renderRoutineBoard();
    }
  }, 60 * 1000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") {
      return;
    }
    if (ensureRoutineWeek({ notify: true }) && activeSection === "routine") {
      renderRoutineBoard();
    }
  });
}

function langCategoryById(id) {
  return LANG_CATEGORIES.find((item) => item.id === id) || null;
}

function closeLangPickers() {
  langYearPickerPanel.hidden = true;
  langMonthPickerPanel.hidden = true;
  langDayPickerPanel.hidden = true;
  langCategoryPanel.hidden = true;
}

function syncLangDateButtons() {
  langYearPickerBtn.textContent = `${langFormDate.getFullYear()}년`;
  langMonthPickerBtn.textContent = `${langFormDate.getMonth() + 1}월`;
  langDayPickerBtn.textContent = `${langFormDate.getDate()}일`;
}

function clampLangFormDay() {
  const maxDay = daysInMonth(langFormDate.getFullYear(), langFormDate.getMonth());
  if (langFormDate.getDate() > maxDay) {
    langFormDate = new Date(
      langFormDate.getFullYear(),
      langFormDate.getMonth(),
      maxDay,
      12,
    );
  }
}

function syncLangCategoryButton() {
  const category = langCategoryById(selectedLangCategory);
  if (!category) {
    langCategoryDot.classList.add("is-empty");
    langCategoryDot.style.background = "";
    langCategoryLabel.textContent = "분류 선택";
    return;
  }
  langCategoryDot.classList.remove("is-empty");
  langCategoryDot.style.background = category.color;
  langCategoryLabel.textContent = category.label;
}

function renderLangYearPanel() {
  const currentYear = new Date().getFullYear();
  langYearPickerPanel.replaceChildren();
  for (let year = currentYear + 1; year >= currentYear - 10; year -= 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${year}년`;
    if (year === langFormDate.getFullYear()) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      langFormDate = new Date(year, langFormDate.getMonth(), langFormDate.getDate(), 12);
      clampLangFormDay();
      syncLangDateButtons();
      closeLangPickers();
    });
    langYearPickerPanel.appendChild(option);
  }
}

function renderLangMonthPanel() {
  langMonthPickerPanel.replaceChildren();
  for (let month = 1; month <= 12; month += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${month}월`;
    if (month === langFormDate.getMonth() + 1) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      langFormDate = new Date(
        langFormDate.getFullYear(),
        month - 1,
        langFormDate.getDate(),
        12,
      );
      clampLangFormDay();
      syncLangDateButtons();
      closeLangPickers();
    });
    langMonthPickerPanel.appendChild(option);
  }
}

function renderLangDayPanel() {
  const total = daysInMonth(langFormDate.getFullYear(), langFormDate.getMonth());
  langDayPickerPanel.replaceChildren();
  for (let day = 1; day <= total; day += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${day}일`;
    if (day === langFormDate.getDate()) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      langFormDate = new Date(
        langFormDate.getFullYear(),
        langFormDate.getMonth(),
        day,
        12,
      );
      syncLangDateButtons();
      closeLangPickers();
    });
    langDayPickerPanel.appendChild(option);
  }
}

function renderLangCategoryPanel() {
  langCategoryPanel.replaceChildren();
  LANG_CATEGORIES.forEach((category) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "category-option";
    if (category.id === selectedLangCategory) {
      option.classList.add("is-selected");
    }

    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = category.color;

    const label = document.createElement("span");
    label.textContent = category.label;

    option.append(dot, label);
    option.addEventListener("click", () => {
      selectedLangCategory = category.id;
      syncLangCategoryButton();
      closeLangPickers();
    });
    langCategoryPanel.appendChild(option);
  });
}

function toggleLangPicker(panel, render) {
  const willOpen = panel.hidden;
  closeLangPickers();
  if (!willOpen) {
    return;
  }
  render();
  panel.hidden = false;
}

function fillLangForm(values = null) {
  langFormDate = values?.date ? parseDateKey(values.date) : todayDate();
  selectedLangCategory = values?.category || "";
  langStartTime.value = values?.startTime || "";
  langEndTime.value = values?.endTime || "";
  langStartTime.reflectStudyTime?.();
  langEndTime.reflectStudyTime?.();
  langBody.value = values?.body || "";
  syncLangDateButtons();
  syncLangCategoryButton();
  closeLangPickers();
}

function getLangFormValues() {
  return {
    date: dateKey(langFormDate),
    startTime: langStartTime.value,
    endTime: langEndTime.value,
    category: selectedLangCategory,
    body: langBody.value.trim(),
  };
}

function openLangForm(values = null, draftId = null, entryId = null) {
  editingLangDraftId = draftId;
  editingLangEntryId = entryId;
  fillLangForm(values);
  homeHeader.hidden = true;
  languageView.hidden = true;
  langFormView.hidden = false;
}

function closeLangForm() {
  editingLangDraftId = null;
  editingLangEntryId = null;
  closeLangPickers();
  langFormView.hidden = true;
  homeHeader.hidden = false;
  languageView.hidden = false;
  renderLanguageCalendar();
}

function loadLanguageDrafts() {
  const drafts = readJson(LANGUAGE_DRAFTS_KEY, []);
  return Array.isArray(drafts) ? drafts : [];
}

function saveLanguageDrafts(drafts) {
  writeJson(LANGUAGE_DRAFTS_KEY, drafts);
}

function saveLangDraft() {
  const values = getLangFormValues();
  if (!values.startTime && !values.endTime && !values.category && !values.body) {
    showToast("저장할 내용을 입력해 주세요");
    return;
  }

  const drafts = loadLanguageDrafts();
  const now = Date.now();

  if (editingLangDraftId) {
    const index = drafts.findIndex((item) => item.id === editingLangDraftId);
    if (index >= 0) {
      drafts[index] = { ...drafts[index], ...values, updatedAt: now };
      saveLanguageDrafts(drafts);
      showToast("임시저장했습니다");
      return;
    }
  }

  const draft = {
    id: `lang-draft-${now}`,
    ...values,
    updatedAt: now,
  };
  drafts.unshift(draft);
  editingLangDraftId = draft.id;
  saveLanguageDrafts(drafts);
  showToast("임시저장했습니다");
}

function openLangDraftSheet() {
  closeLangPickers();
  renderLangDraftList();
  langDraftSheet.hidden = false;
}

function closeLangDraftSheet() {
  langDraftSheet.hidden = true;
}

function renderLangDraftList() {
  const drafts = loadLanguageDrafts()
    .slice()
    .sort((a, b) => b.updatedAt - a.updatedAt);
  langDraftList.replaceChildren();

  if (!drafts.length) {
    const empty = document.createElement("p");
    empty.className = "draft-empty";
    empty.textContent = "임시저장된 내용이 없습니다.";
    langDraftList.appendChild(empty);
    return;
  }

  drafts.forEach((draft) => {
    const row = document.createElement("div");
    row.className = "draft-item";

    const loadBtn = document.createElement("button");
    loadBtn.type = "button";
    loadBtn.className = "draft-item__main";
    const category = langCategoryById(draft.category);
    const title = draft.body || `${draft.startTime || "--:--"}-${draft.endTime || "--:--"}`;
    const previewTitle = title.length > 40 ? `${title.slice(0, 40)}…` : title;
    const meta = `${draft.date || ""}${category ? ` · ${category.label}` : ""}`;
    loadBtn.innerHTML = `<strong>${previewTitle}</strong><span>${meta}</span>`;
    loadBtn.addEventListener("click", () => {
      closeLangDraftSheet();
      openLangForm(draft, draft.id, null);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "draft-item__delete";
    deleteBtn.textContent = "삭제";
    deleteBtn.addEventListener("click", () => {
      saveLanguageDrafts(loadLanguageDrafts().filter((item) => item.id !== draft.id));
      renderLangDraftList();
      showToast("임시저장을 삭제했습니다");
    });

    row.append(loadBtn, deleteBtn);
    langDraftList.appendChild(row);
  });
}

function saveLangEntry() {
  if (!selectedLangCategory) {
    showToast("분류를 선택해 주세요");
    return;
  }
  if (!langStartTime.value || !langEndTime.value) {
    showToast("시작·종료 시간을 입력해 주세요");
    return;
  }
  if (langStartTime.value >= langEndTime.value) {
    showToast("종료 시간은 시작 시간 이후여야 합니다");
    return;
  }
  if (!langBody.value.trim()) {
    showToast("메모를 작성해 주세요");
    return;
  }

  const values = getLangFormValues();
  const entries = loadLanguageEntries();
  const now = Date.now();

  if (editingLangEntryId) {
    const index = entries.findIndex((item) => item.id === editingLangEntryId);
    if (index >= 0) {
      entries[index] = {
        ...entries[index],
        ...values,
        updatedAt: now,
      };
      saveLanguageEntries(entries);
      editingLangEntryId = null;
    }
  } else {
    entries.push({
      id: `lang-${now}`,
      ...values,
      createdAt: now,
    });
    saveLanguageEntries(entries);
  }

  if (editingLangDraftId) {
    saveLanguageDrafts(
      loadLanguageDrafts().filter((item) => item.id !== editingLangDraftId),
    );
    editingLangDraftId = null;
  }

  const savedDate = parseDateKey(values.date);
  langViewYear = savedDate.getFullYear();
  langViewMonth = savedDate.getMonth();
  selectedLangDateKey = values.date;
  showToast("저장했습니다");
  closeLangForm();
}

function languageEntriesForSelectedDay() {
  if (!selectedLangDateKey) {
    return [];
  }
  return loadLanguageEntries()
    .filter((entry) => entry.date === selectedLangDateKey)
    .slice()
    .sort((a, b) => String(a.startTime).localeCompare(String(b.startTime)));
}

function langRecordCategory(entry, target) {
  const category = langCategoryById(entry?.category);
  const badge = document.createElement("span");
  badge.className = "lang-record__category";
  const dot = document.createElement("span");
  dot.className = "category-dot";
  dot.style.background = category?.color || "#8a8174";
  const label = document.createElement("span");
  label.textContent = category?.label || "미분류";
  badge.append(dot, label);
  target.appendChild(badge);
}

function langTimeLine(startTime, endTime) {
  const line = document.createElement("p");
  line.className = "lang-record__time";
  const durationText = formatStudyDuration(startTime, endTime);
  line.append("시간: ", `${startTime || "--:--"}~${endTime || "--:--"}`);
  if (durationText) {
    const duration = document.createElement("span");
    duration.className = "lang-record__duration";
    duration.textContent = ` (${durationText})`;
    line.appendChild(duration);
  }
  return line;
}

function renderLangRecordView(entry) {
  const block = document.createElement("div");
  block.className = "lang-record";
  langRecordCategory(entry, block);
  const box = document.createElement("article");
  box.className = "lang-record__box";
  box.appendChild(langTimeLine(entry.startTime, entry.endTime));
  if (entry.body) {
    const body = document.createElement("p");
    body.className = "lang-record__body";
    body.textContent = entry.body;
    box.appendChild(body);
  }
  block.appendChild(box);
  return block;
}

function renderLangRecordEditor(entry) {
  const block = document.createElement("div");
  block.className = "lang-record";
  block.dataset.entryId = entry.id;

  const select = document.createElement("select");
  select.className = "lang-record__select";
  select.setAttribute("aria-label", "분류");
  LANG_CATEGORIES.forEach((category) => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.label;
    select.appendChild(option);
  });
  select.value = langCategoryById(entry.category) ? entry.category : LANG_CATEGORIES[0].id;
  block.appendChild(select);

  const box = document.createElement("article");
  box.className = "lang-record__box";
  const times = document.createElement("div");
  times.className = "lang-record__times";
  const startField = createStudyTimeField(entry.startTime || "", "langStart", "시작");
  const endField = createStudyTimeField(entry.endTime || "", "langEnd", "종료");
  const start = startField.querySelector("[data-lang-start]");
  const end = endField.querySelector("[data-lang-end]");
  const duration = document.createElement("span");
  duration.className = "lang-record__duration";
  const syncDuration = () => {
    const text = formatStudyDuration(start.value, end.value);
    duration.textContent = text ? `(${text})` : "";
  };
  start.addEventListener("input", syncDuration);
  end.addEventListener("input", syncDuration);
  syncDuration();
  times.append("시간: ", startField, "~", endField, duration);

  const body = document.createElement("textarea");
  body.value = entry.body || "";
  body.rows = 3;
  body.placeholder = "기록을 작성하세요";
  body.setAttribute("aria-label", "기록");

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-text lang-record__delete";
  deleteBtn.textContent = "삭제";
  deleteBtn.addEventListener("click", () => {
    if (!window.confirm("이 내용을 삭제할까요?")) {
      return;
    }
    langDayNewDrafts = langDayNewDrafts.filter((item) => item.id !== entry.id);
    block.remove();
  });

  box.append(times, body, deleteBtn);
  block.appendChild(box);
  return block;
}

function readLangEditorRow(row) {
  return {
    id: row.dataset.entryId,
    category: row.querySelector("select")?.value || "",
    startTime: row.querySelector("[data-lang-start]")?.value || "",
    endTime: row.querySelector("[data-lang-end]")?.value || "",
    body: row.querySelector("textarea")?.value || "",
  };
}

function syncLangDayNewDraftsFromDom() {
  if (!langDayDetailList || !langDayNewDrafts.length) {
    return;
  }
  const byId = new Map(
    [...langDayDetailList.querySelectorAll(".lang-record")].map((row) => [
      row.dataset.entryId,
      readLangEditorRow(row),
    ]),
  );
  langDayNewDrafts = langDayNewDrafts.map((draft) => byId.get(draft.id) || draft);
}

function renderLanguageDayDetail() {
  if (!selectedLangDateKey) {
    selectedLangDateKey = dateKey(todayDate());
  }
  syncLangDayNewDraftsFromDom();
  const date = parseDateKey(selectedLangDateKey);
  const dayEntries = languageEntriesForSelectedDay();
  langDayDetailHint.hidden = true;
  langDayDetailContent.hidden = false;
  langDayDetailTitle.textContent = `${date.getMonth() + 1}월 ${date.getDate()}일`;
  if (langDayEditBtn) {
    langDayEditBtn.textContent = langDayEditing ? "저장" : "수정";
  }
  if (langDayAddBtn) {
    langDayAddBtn.hidden = !langDayEditing;
  }
  langDayDetailList.replaceChildren();
  dayEntries.forEach((entry) => {
    langDayDetailList.appendChild(
      langDayEditing ? renderLangRecordEditor(entry) : renderLangRecordView(entry),
    );
  });
  langDayNewDrafts.forEach((draft) => {
    langDayDetailList.appendChild(renderLangRecordEditor(draft));
  });
}

function openLangDayAdd() {
  if (!selectedLangDateKey) {
    selectedLangDateKey = dateKey(todayDate());
  }
  syncLangDayNewDraftsFromDom();
  const draft = {
    id: `lang-new-${Date.now()}`,
    category: LANG_CATEGORIES[0].id,
    startTime: "",
    endTime: "",
    body: "",
  };
  langDayNewDrafts.push(draft);
  renderLanguageDayDetail();
  const row = langDayDetailList.querySelector(`[data-entry-id="${draft.id}"]`);
  row?.scrollIntoView({ block: "nearest" });
  row?.querySelector("select")?.focus();
}

function beginLangDayEdit() {
  langDayEditing = true;
  renderLanguageDayDetail();
}

function saveLangDayEdits() {
  const rows = [...langDayDetailList.querySelectorAll(".lang-record")].filter((row) =>
    row.querySelector("select"),
  );
  if (!langDayEditing && !rows.length) {
    showToast("추가하거나 수정한 뒤 저장해 주세요");
    return;
  }
  const kept = [];
  for (const row of rows) {
    const category = row.querySelector("select")?.value || "";
    const startTime = row.querySelector("[data-lang-start]")?.value || "";
    const endTime = row.querySelector("[data-lang-end]")?.value || "";
    const body = row.querySelector("textarea")?.value.trim() || "";
    if (!category) {
      showToast("분류를 선택해 주세요");
      return;
    }
    if (!startTime || !endTime) {
      showToast("시작·종료 시간을 입력해 주세요");
      return;
    }
    if (startTime >= endTime) {
      showToast("종료 시간은 시작 시간 이후여야 합니다");
      return;
    }
    if (!body) {
      showToast("메모를 작성해 주세요");
      return;
    }
    kept.push({
      id: row.dataset.entryId,
      category,
      startTime,
      endTime,
      body,
    });
  }

  const entries = loadLanguageEntries();
  const now = Date.now();
  const updated = kept.map((item) => {
    const prev = entries.find((entry) => entry.id === item.id) || {
      id: item.id,
      createdAt: now,
    };
    return {
      ...prev,
      date: selectedLangDateKey,
      startTime: item.startTime,
      endTime: item.endTime,
      category: item.category,
      body: item.body,
      updatedAt: now,
    };
  });
  const others = langDayEditing
    ? entries.filter((entry) => entry.date !== selectedLangDateKey)
    : entries;
  if (!saveLanguageEntries([...others, ...updated])) {
    showToast("저장하지 못했습니다");
    return;
  }
  langDayEditing = false;
  langDayNewDrafts = [];
  showToast("저장했습니다");
  renderLanguageCalendar();
}

function selectLangDay(year, monthIndex, day) {
  langDayEditing = false;
  langDayNewDrafts = [];
  selectedLangDateKey = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
  renderLanguageCalendar();
}

function sameDay(left, right) {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  );
}

function memosForDay(year, monthIndex, day) {
  const key = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
  return loadMemos().filter((memo) => memo.date === key);
}

function categoryById(id) {
  return CATEGORIES.find((item) => item.id === id) || null;
}

function primaryMemoCategory(dayMemos) {
  const latest = dayMemos[dayMemos.length - 1];
  return categoryById(latest?.category) || null;
}

function monthPrefix(year, monthIndex) {
  return `${year}-${pad2(monthIndex + 1)}-`;
}

function achievedDaysInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  const days = new Set(
    loadMemos()
      .filter((memo) => typeof memo.date === "string" && memo.date.startsWith(prefix))
      .map((memo) => memo.date),
  );
  return days.size;
}

function normalizeEconomyAchieveGoals(raw) {
  const next = {};
  if (!raw || typeof raw !== "object") {
    return next;
  }
  Object.entries(raw).forEach(([key, value]) => {
    const match = /^(\d{4})-(\d{2})$/.exec(key);
    const days = Number(value);
    if (!match || !Number.isInteger(days)) {
      return;
    }
    const max = daysInMonth(Number(match[1]), Number(match[2]) - 1);
    if (days >= 1 && days < max) {
      next[key] = days;
    }
  });
  return next;
}

function loadEconomyAchieveGoals() {
  return normalizeEconomyAchieveGoals(readJson(ECONOMY_ACHIEVE_GOALS_KEY, {}));
}

function economyAchieveGoal(year = viewYear, monthIndex = viewMonth) {
  const max = daysInMonth(year, monthIndex);
  const stored = loadEconomyAchieveGoals()[monthMemoKey(year, monthIndex)];
  return stored || max;
}

function saveEconomyAchieveGoalDays(days, year = viewYear, monthIndex = viewMonth) {
  const max = daysInMonth(year, monthIndex);
  const all = loadEconomyAchieveGoals();
  const key = monthMemoKey(year, monthIndex);
  if (!Number.isInteger(days) || days < 1 || days >= max) {
    delete all[key];
  } else {
    all[key] = days;
  }
  return writeJson(ECONOMY_ACHIEVE_GOALS_KEY, all);
}

function saveEconomyAchieveGoalFromEditor() {
  const input = achieveCount?.querySelector(".workout-goal-input");
  const max = daysInMonth(viewYear, viewMonth);
  const next = Number(input?.value);
  if (!Number.isInteger(next) || next < 1 || next > max) {
    showToast(`목표는 1일부터 ${max}일까지 입력해 주세요`);
    return;
  }
  if (!saveEconomyAchieveGoalDays(next)) {
    return;
  }
  economyAchieveEdit = false;
  renderAchievePanel();
  showToast("달성률 목표를 저장했습니다");
}

function renderAchievePanel() {
  const totalDays = daysInMonth(viewYear, viewMonth);
  const goal = economyAchieveGoal(viewYear, viewMonth);
  const achieved = achievedDaysInMonth(viewYear, viewMonth);
  const percent = goal ? Math.round((achieved / goal) * 100) : 0;

  achievePercent.textContent = String(percent);
  achieveBarFill.style.width = `${Math.min(percent, 100)}%`;
  if (economyAchieveEditBtn) {
    economyAchieveEditBtn.textContent = economyAchieveEdit ? "저장" : "수정";
  }
  if (!achieveCount) {
    return;
  }
  if (!economyAchieveEdit) {
    achieveCount.textContent = `${achieved}일 / ${goal}일`;
    return;
  }
  achieveCount.replaceChildren();
  achieveCount.append(`${achieved}일 / `);
  const input = document.createElement("input");
  input.type = "number";
  input.className = "workout-goal-input";
  input.min = "1";
  input.max = String(totalDays);
  input.value = String(goal);
  input.setAttribute("aria-label", "목표 일수");
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      saveEconomyAchieveGoalFromEditor();
    } else if (event.key === "Escape") {
      economyAchieveEdit = false;
      renderAchievePanel();
    }
  });
  achieveCount.append(input, "일");
}

function loadLanguageEntries() {
  return readStoredArray(LANGUAGE_ENTRIES_KEY).filter(
    (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
  );
}

function saveLanguageEntries(entries) {
  if (!Array.isArray(entries)) {
    return false;
  }
  const sanitized = entries.filter(
    (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
  );
  return writeJson(LANGUAGE_ENTRIES_KEY, sanitized);
}

function languageEntriesForDay(year, monthIndex, day) {
  const key = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
  return loadLanguageEntries().filter((entry) => entry.date === key);
}

function languageMinutesInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  return loadLanguageEntries().reduce((sum, entry) => {
    if (typeof entry.date !== "string" || !entry.date.startsWith(prefix)) {
      return sum;
    }
    const start = timeToMinutes(entry.startTime);
    const end = timeToMinutes(entry.endTime);
    if (start === null || end === null || end <= start) {
      return sum;
    }
    return sum + (end - start);
  }, 0);
}

function languageMinutesByCategory(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  const totals = Object.fromEntries(LANG_CATEGORIES.map((item) => [item.id, 0]));
  loadLanguageEntries().forEach((entry) => {
    if (typeof entry.date !== "string" || !entry.date.startsWith(prefix)) {
      return;
    }
    if (!Object.prototype.hasOwnProperty.call(totals, entry.category)) {
      return;
    }
    const start = timeToMinutes(entry.startTime);
    const end = timeToMinutes(entry.endTime);
    if (start === null || end === null || end <= start) {
      return;
    }
    totals[entry.category] += end - start;
  });
  return totals;
}

function renderLanguageStudyTimePanel() {
  const totalMinutes = languageMinutesInMonth(langViewYear, langViewMonth);
  langStudyTotal.textContent = formatMinutesLabel(totalMinutes);
  if (!langStudyCategoryList) {
    return;
  }
  const totals = languageMinutesByCategory(langViewYear, langViewMonth);
  langStudyCategoryList.replaceChildren();
  LANG_CATEGORIES.forEach((category) => {
    const row = document.createElement("div");
    row.className = "lang-study-cat";
    const name = document.createElement("span");
    name.className = "lang-study-cat__name";
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = category.color;
    const label = document.createElement("span");
    label.textContent = category.label;
    name.append(dot, label);
    const time = document.createElement("span");
    time.className = "lang-study-cat__time";
    time.style.color = category.color;
    time.textContent = formatMinutesLabel(totals[category.id] || 0);
    row.append(name, time);
    langStudyCategoryList.appendChild(row);
  });
}

function renderLanguageCalendar() {
  if (!selectedLangDateKey) {
    selectedLangDateKey = dateKey(todayDate());
  }
  const today = todayDate();
  const firstDay = new Date(langViewYear, langViewMonth, 1);
  const totalDays = daysInMonth(langViewYear, langViewMonth);
  const startWeekday = firstDay.getDay();

  langCalendarTitle.textContent = `${langViewYear}년 ${langViewMonth + 1}월`;
  langCalendarGrid.replaceChildren();

  for (let i = 0; i < startWeekday; i += 1) {
    const cell = document.createElement("div");
    cell.className = "calendar-cell is-empty";
    langCalendarGrid.appendChild(cell);
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(langViewYear, langViewMonth, day);
    const key = dateKey(date);
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "calendar-cell";
    cell.setAttribute(
      "aria-label",
      `${langViewYear}년 ${langViewMonth + 1}월 ${day}일`,
    );

    const number = document.createElement("span");
    number.className = "calendar-day";
    number.textContent = String(day);
    cell.appendChild(number);

    const dayEntries = languageEntriesForDay(langViewYear, langViewMonth, day);

    if (dayEntries.length) {
      cell.classList.add("has-memo");
      cell.style.background = LANG_CALENDAR_COLOR;
    } else if (sameDay(date, today)) {
      cell.classList.add("is-today");
    }

    if (selectedLangDateKey === key) {
      cell.classList.add("is-selected");
    }

    cell.addEventListener("click", () =>
      selectLangDay(langViewYear, langViewMonth, day),
    );
    langCalendarGrid.appendChild(cell);
  }

  renderLanguageStudyTimePanel();
  renderLanguageMonthMemo();
  renderLanguageDayDetail();
  renderLanguageDayTodoList();
}

function shiftLanguageMonth(delta) {
  flushLanguageMonthMemo();
  const next = new Date(langViewYear, langViewMonth + delta, 1);
  langViewYear = next.getFullYear();
  langViewMonth = next.getMonth();
  langDayEditing = false;
  langDayNewDrafts = [];
  selectedLangDateKey = null;
  langMemoLoadedMonth = "";
  renderLanguageCalendar();
}

function devCategoryById(id) {
  return DEV_CATEGORIES.find((item) => item.id === id) || null;
}

function loadDevEntries() {
  return readStoredArray(DEV_ENTRIES_KEY).filter(
    (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
  );
}

function saveDevEntries(entries) {
  if (!Array.isArray(entries)) {
    return false;
  }
  return writeJson(
    DEV_ENTRIES_KEY,
    entries.filter((entry) => entry && typeof entry === "object" && typeof entry.id === "string"),
  );
}

function devEntryMinutes(entry) {
  const start = timeToMinutes(entry?.startTime);
  const end = timeToMinutes(entry?.endTime);
  if (start === null || end === null || end <= start) {
    return 0;
  }
  return end - start;
}

function devMinutesOnDate(dateKeyValue) {
  return loadDevEntries().reduce((sum, entry) => {
    if (entry.date !== dateKeyValue) {
      return sum;
    }
    return sum + devEntryMinutes(entry);
  }, 0);
}

function devMinutesInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  return loadDevEntries().reduce((sum, entry) => {
    if (typeof entry.date !== "string" || !entry.date.startsWith(prefix)) {
      return sum;
    }
    return sum + devEntryMinutes(entry);
  }, 0);
}

function devMinutesByCategory(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  const totals = Object.fromEntries(DEV_CATEGORIES.map((item) => [item.id, 0]));
  loadDevEntries().forEach((entry) => {
    if (typeof entry.date !== "string" || !entry.date.startsWith(prefix)) {
      return;
    }
    if (!Object.prototype.hasOwnProperty.call(totals, entry.category)) {
      return;
    }
    totals[entry.category] += devEntryMinutes(entry);
  });
  return totals;
}

function normalizeDevGoals(raw) {
  const next = {};
  if (!raw || typeof raw !== "object") {
    return next;
  }
  Object.entries(raw).forEach(([key, value]) => {
    const minutes = Number(value);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !Number.isInteger(minutes)) {
      return;
    }
    if (minutes >= 30 && minutes <= 12 * 60 + 30 && minutes % 30 === 0 && minutes !== DEV_DEFAULT_GOAL_MINUTES) {
      next[key] = minutes;
    }
  });
  return next;
}

function loadDevGoals() {
  return normalizeDevGoals(readJson(DEV_GOALS_KEY, {}));
}

function devGoalMinutes(dateKeyValue) {
  return loadDevGoals()[dateKeyValue] || DEV_DEFAULT_GOAL_MINUTES;
}

function saveDevGoalMinutes(dateKeyValue, minutes) {
  const all = loadDevGoals();
  if (minutes === DEV_DEFAULT_GOAL_MINUTES) {
    delete all[dateKeyValue];
  } else {
    all[dateKeyValue] = minutes;
  }
  return writeJson(DEV_GOALS_KEY, all);
}

function devDayReachedGoal(dateKeyValue) {
  const minutes = devMinutesOnDate(dateKeyValue);
  return minutes > 0 && minutes >= devGoalMinutes(dateKeyValue);
}

const DEV_CALENDAR_PARTIAL_COLOR = "#ecbb82";

function paintDevStudyCell(cell, dateKeyValue) {
  if (devDayReachedGoal(dateKeyValue)) {
    cell.classList.add("has-memo");
    cell.style.background = LANG_CALENDAR_COLOR;
    return true;
  }
  if (devMinutesOnDate(dateKeyValue) > 0) {
    cell.classList.add("has-memo", "is-partial");
    cell.style.background = DEV_CALENDAR_PARTIAL_COLOR;
    return true;
  }
  return false;
}

function devAchievedDaysInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  const days = new Set(
    loadDevEntries()
      .filter((entry) => typeof entry.date === "string" && entry.date.startsWith(prefix))
      .map((entry) => entry.date),
  );
  let count = 0;
  days.forEach((key) => {
    if (devDayReachedGoal(key)) {
      count += 1;
    }
  });
  return count;
}

function viewedDevDateKey() {
  if (!selectedDevDateKey) {
    selectedDevDateKey = dateKey(todayDate());
  }
  return selectedDevDateKey;
}

function renderDevSummary() {
  const key = viewedDevDateKey();
  const viewed = parseDateKey(key);
  const monthMinutes = devMinutesInMonth(devViewYear, devViewMonth);
  const dayMinutes = devMinutesOnDate(key);
  const goal = devGoalMinutes(key);
  const totalDays = daysInMonth(devViewYear, devViewMonth);
  const achieved = devAchievedDaysInMonth(devViewYear, devViewMonth);
  const percent = totalDays ? Math.round((achieved / totalDays) * 100) : 0;
  if (devAchievePercent) {
    devAchievePercent.textContent = String(percent);
  }
  if (devAchieveCount) {
    devAchieveCount.textContent = `${achieved}일 / ${totalDays}일`;
  }
  if (devAchieveBarFill) {
    devAchieveBarFill.style.width = `${Math.min(percent, 100)}%`;
  }
  if (devMonthStudyTotal) {
    const total = Math.max(0, Math.floor(monthMinutes));
    const hours = Math.floor(total / 60);
    const minutes = total % 60;
    devMonthStudyTotal.replaceChildren();
    if (hours && minutes) {
      const hour = document.createElement("span");
      hour.className = "study-time-hours";
      hour.textContent = `${hours}시간`;
      const minute = document.createElement("span");
      minute.className = "study-time-mins";
      minute.textContent = `${minutes}분`;
      devMonthStudyTotal.append(hour, minute);
    } else {
      devMonthStudyTotal.textContent = formatMinutesLabel(monthMinutes);
    }
  }
  if (devDayStudyTitle) {
    devDayStudyTitle.textContent = sameDay(viewed, todayDate())
      ? "오늘 총 공부시간"
      : `${viewed.getDate()}일 총 공부시간`;
  }
  if (devDayStudyTotal) {
    devDayStudyTotal.textContent = formatMinutesLabel(dayMinutes);
  }
  if (devDayStudyRatio) {
    devDayStudyRatio.textContent = `${formatMinutesLabel(dayMinutes)} / ${formatMinutesLabel(goal)}`;
  }
  if (!devCategoryList) {
    return;
  }
  const totals = devMinutesByCategory(devViewYear, devViewMonth);
  devCategoryList.replaceChildren();
  DEV_CATEGORIES.forEach((category) => {
    const row = document.createElement("div");
    row.className = "lang-study-cat";
    const name = document.createElement("span");
    name.className = "lang-study-cat__name";
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = category.color;
    const label = document.createElement("span");
    label.textContent = category.label;
    name.append(dot, label);
    const time = document.createElement("span");
    time.className = "lang-study-cat__time";
    time.style.color = category.color;
    time.textContent = formatMinutesLabel(totals[category.id] || 0);
    row.append(name, time);
    devCategoryList.appendChild(row);
  });
}

function devEntriesForSelectedDay() {
  const key = viewedDevDateKey();
  return loadDevEntries()
    .filter((entry) => entry.date === key)
    .slice()
    .sort((a, b) => String(a.startTime).localeCompare(String(b.startTime)));
}

function renderDevRecordView(entry) {
  const block = document.createElement("div");
  block.className = "lang-record";
  const category = devCategoryById(entry.category);
  const badge = document.createElement("span");
  badge.className = "lang-record__category";
  const dot = document.createElement("span");
  dot.className = "category-dot";
  dot.style.background = category?.color || "#8a8174";
  const label = document.createElement("span");
  label.textContent = category?.label || "미분류";
  badge.append(dot, label);
  block.appendChild(badge);
  const box = document.createElement("article");
  box.className = "lang-record__box";
  box.appendChild(langTimeLine(entry.startTime, entry.endTime));
  if (entry.body) {
    const body = document.createElement("p");
    body.className = "lang-record__body";
    body.textContent = entry.body;
    box.appendChild(body);
  }
  block.appendChild(box);
  return block;
}

function renderDevRecordEditor(entry) {
  const block = document.createElement("div");
  block.className = "lang-record";
  block.dataset.entryId = entry.id;
  const select = document.createElement("select");
  select.className = "lang-record__select";
  select.setAttribute("aria-label", "분류");
  DEV_CATEGORIES.forEach((category) => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.label;
    select.appendChild(option);
  });
  select.value = devCategoryById(entry.category) ? entry.category : DEV_CATEGORIES[0].id;
  block.appendChild(select);
  const box = document.createElement("article");
  box.className = "lang-record__box";
  const times = document.createElement("div");
  times.className = "lang-record__times";
  const startField = createStudyTimeField(entry.startTime || "", "devStart", "시작");
  const endField = createStudyTimeField(entry.endTime || "", "devEnd", "종료");
  const start = startField.querySelector("[data-dev-start]");
  const end = endField.querySelector("[data-dev-end]");
  const duration = document.createElement("span");
  duration.className = "lang-record__duration";
  const syncDuration = () => {
    const text = formatStudyDuration(start.value, end.value);
    duration.textContent = text ? `(${text})` : "";
  };
  start.addEventListener("input", syncDuration);
  end.addEventListener("input", syncDuration);
  syncDuration();
  times.append("시간: ", startField, "~", endField, duration);
  const body = document.createElement("textarea");
  body.value = entry.body || "";
  body.rows = 3;
  body.placeholder = "기록을 작성하세요";
  body.setAttribute("aria-label", "기록");
  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-text lang-record__delete";
  deleteBtn.textContent = "삭제";
  deleteBtn.addEventListener("click", () => {
    if (!window.confirm("이 내용을 삭제할까요?")) {
      return;
    }
    devDayNewDrafts = devDayNewDrafts.filter((item) => item.id !== entry.id);
    block.remove();
  });
  box.append(times, body, deleteBtn);
  block.appendChild(box);
  return block;
}

function syncDevDayNewDraftsFromDom() {
  if (!devDayDetailList || !devDayNewDrafts.length) {
    return;
  }
  const byId = new Map(
    [...devDayDetailList.querySelectorAll(".lang-record")].map((row) => [
      row.dataset.entryId,
      {
        id: row.dataset.entryId,
        category: row.querySelector("select")?.value || "",
        startTime: row.querySelector("[data-dev-start]")?.value || "",
        endTime: row.querySelector("[data-dev-end]")?.value || "",
        body: row.querySelector("textarea")?.value || "",
      },
    ]),
  );
  devDayNewDrafts = devDayNewDrafts.map((draft) => byId.get(draft.id) || draft);
}

function renderDevDayDetail() {
  viewedDevDateKey();
  syncDevDayNewDraftsFromDom();
  const date = parseDateKey(selectedDevDateKey);
  if (devDayDetailTitle) {
    devDayDetailTitle.textContent = `${date.getMonth() + 1}월 ${date.getDate()}일`;
  }
  if (devDayEditBtn) {
    devDayEditBtn.textContent = devDayEditing ? "저장" : "수정";
  }
  if (devDayAddBtn) {
    devDayAddBtn.hidden = !devDayEditing;
  }
  if (!devDayDetailList) {
    return;
  }
  devDayDetailList.replaceChildren();
  devEntriesForSelectedDay().forEach((entry) => {
    devDayDetailList.appendChild(
      devDayEditing ? renderDevRecordEditor(entry) : renderDevRecordView(entry),
    );
  });
  devDayNewDrafts.forEach((draft) => {
    devDayDetailList.appendChild(renderDevRecordEditor(draft));
  });
}

function openDevDayAdd() {
  viewedDevDateKey();
  syncDevDayNewDraftsFromDom();
  const draft = {
    id: `dev-new-${Date.now()}`,
    category: DEV_CATEGORIES[0].id,
    startTime: "",
    endTime: "",
    body: "",
  };
  devDayNewDrafts.push(draft);
  renderDevDayDetail();
  const row = devDayDetailList?.querySelector(`[data-entry-id="${draft.id}"]`);
  row?.scrollIntoView({ block: "nearest" });
  row?.querySelector("select")?.focus();
}

function saveDevDayEdits() {
  const rows = [...(devDayDetailList?.querySelectorAll(".lang-record") || [])].filter((row) =>
    row.querySelector("select"),
  );
  if (!devDayEditing && !rows.length) {
    showToast("추가하거나 수정한 뒤 저장해 주세요");
    return;
  }
  const kept = [];
  for (const row of rows) {
    const category = row.querySelector("select")?.value || "";
    const startTime = row.querySelector("[data-dev-start]")?.value || "";
    const endTime = row.querySelector("[data-dev-end]")?.value || "";
    const body = row.querySelector("textarea")?.value.trim() || "";
    if (!category) {
      showToast("분류를 선택해 주세요");
      return;
    }
    if (!startTime || !endTime) {
      showToast("시작·종료 시간을 입력해 주세요");
      return;
    }
    if (startTime >= endTime) {
      showToast("종료 시간은 시작 시간 이후여야 합니다");
      return;
    }
    if (!body) {
      showToast("메모를 작성해 주세요");
      return;
    }
    kept.push({ id: row.dataset.entryId, category, startTime, endTime, body });
  }
  const entries = loadDevEntries();
  const now = Date.now();
  const updated = kept.map((item) => {
    const prev = entries.find((entry) => entry.id === item.id) || {
      id: item.id.startsWith("dev-new-") ? `dev-${now}-${Math.random().toString(36).slice(2, 6)}` : item.id,
      createdAt: now,
    };
    return {
      ...prev,
      date: selectedDevDateKey,
      startTime: item.startTime,
      endTime: item.endTime,
      category: item.category,
      body: item.body,
      updatedAt: now,
    };
  });
  const others = devDayEditing
    ? entries.filter((entry) => entry.date !== selectedDevDateKey)
    : entries;
  if (!saveDevEntries([...others, ...updated])) {
    showToast("저장하지 못했습니다");
    return;
  }
  devDayEditing = false;
  devDayNewDrafts = [];
  showToast("저장했습니다");
  renderDevCalendar();
}

function selectDevDay(year, monthIndex, day) {
  devDayEditing = false;
  devDayNewDrafts = [];
  closeDevGoalPopup();
  selectedDevDateKey = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
  renderDevCalendar();
}

function closeDevGoalPopup() {
  if (devGoalPopup) {
    devGoalPopup.hidden = true;
  }
}

function ensureDevGoalOptions() {
  if (!devGoalHour || !devGoalMinute || devGoalHour.options.length) {
    return;
  }
  for (let hour = 0; hour <= 12; hour += 1) {
    const option = document.createElement("option");
    option.value = String(hour);
    option.textContent = String(hour);
    devGoalHour.appendChild(option);
  }
  [0, 30].forEach((minute) => {
    const option = document.createElement("option");
    option.value = String(minute);
    option.textContent = String(minute);
    devGoalMinute.appendChild(option);
  });
}

function openDevGoalPopup(anchor) {
  closeDevDayTodoMove();
  ensureDevGoalOptions();
  const minutes = devGoalMinutes(viewedDevDateKey());
  if (devGoalHour) {
    devGoalHour.value = String(Math.floor(minutes / 60));
  }
  if (devGoalMinute) {
    devGoalMinute.value = String(minutes % 60);
  }
  placeFloatingPanel(devGoalPopup, anchor);
}

function saveDevGoalFromPopup() {
  const hours = Number(devGoalHour?.value);
  const mins = Number(devGoalMinute?.value);
  const total = hours * 60 + mins;
  if (!Number.isInteger(total) || total < 30 || total % 30 !== 0 || hours > 12 || (mins !== 0 && mins !== 30)) {
    showToast("목표는 30분 단위로 설정해 주세요");
    return;
  }
  if (!saveDevGoalMinutes(viewedDevDateKey(), total)) {
    return;
  }
  closeDevGoalPopup();
  renderDevCalendar();
  showToast("오늘 목표 시간을 저장했습니다");
}

function loadDevDayTodoMap() {
  return normalizeScheduleDayTodoMap(readStoredObject(DEV_DAY_TODOS_KEY));
}

function saveDevDayTodoMap(map) {
  return writeJson(DEV_DAY_TODOS_KEY, normalizeScheduleDayTodoMap(map));
}

function getDevDayTodoBucket(dateKeyValue) {
  return normalizeScheduleTodoBucket(loadDevDayTodoMap()[dateKeyValue]);
}

function saveDevDayTodoBucket(bucket, dateKeyValue) {
  const map = { ...loadDevDayTodoMap() };
  map[dateKeyValue] = normalizeScheduleTodoBucket(bucket);
  return saveDevDayTodoMap(map);
}

function currentDevDayTodoBucket() {
  if (devDayTodoEditMode && devDayTodoDraft) {
    return devDayTodoDraft;
  }
  return getDevDayTodoBucket(viewedDevDateKey());
}

function closeDevDayTodoMove() {
  devDayTodoMoveItemId = "";
  if (devDayTodoMove) {
    devDayTodoMove.hidden = true;
  }
}

function syncDevDayTodoDraftFromDom() {
  if (!devDayTodoEditMode || !devDayTodoDraft || !devDayTodoList) {
    return;
  }
  const labels = new Map();
  devDayTodoList.querySelectorAll(".clean-item__input").forEach((input) => {
    if (input.dataset.itemId) {
      labels.set(input.dataset.itemId, String(input.value || ""));
    }
  });
  devDayTodoDraft.items = devDayTodoDraft.items.map((item) => ({
    ...item,
    label: labels.has(item.id) ? labels.get(item.id) : item.label,
  }));
}

function flushDevDayTodos() {
  if (!devDayTodoLoadedDate) {
    return;
  }
  if (devDayTodoEditMode && devDayTodoDraft) {
    syncDevDayTodoDraftFromDom();
    saveDevDayTodoBucket(devDayTodoDraft, devDayTodoLoadedDate);
    devDayTodoEditMode = false;
    devDayTodoDraft = null;
  }
}

function renderDevDayTodoMoveCalendar() {
  if (!devDayTodoMoveGrid || !devDayTodoMoveLabel) {
    return;
  }
  devDayTodoMoveLabel.textContent = `${devDayTodoMoveYear}년 ${devDayTodoMoveMonth + 1}월`;
  devDayTodoMoveGrid.replaceChildren();
  const today = todayDate();
  const startWeekday = new Date(devDayTodoMoveYear, devDayTodoMoveMonth, 1).getDay();
  const totalDays = daysInMonth(devDayTodoMoveYear, devDayTodoMoveMonth);
  for (let i = 0; i < startWeekday; i += 1) {
    devDayTodoMoveGrid.appendChild(document.createElement("span"));
  }
  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(devDayTodoMoveYear, devDayTodoMoveMonth, day, 12);
    const key = dateKey(date);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-todo-move__day";
    button.textContent = String(day);
    if (sameDay(date, today)) {
      button.classList.add("is-today");
    }
    if (key === devDayTodoMoveKey) {
      button.classList.add("is-selected");
    }
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      devDayTodoMoveKey = key;
      renderDevDayTodoMoveCalendar();
    });
    devDayTodoMoveGrid.appendChild(button);
  }
}

function openDevDayTodoMove(itemId, anchor) {
  closeDevGoalPopup();
  syncDevDayTodoDraftFromDom();
  const item = devDayTodoDraft?.items.find((entry) => entry.id === itemId);
  if (!item || !String(item.label || "").trim()) {
    showToast("할 일을 입력한 뒤 이동해 주세요");
    return;
  }
  devDayTodoMoveItemId = itemId;
  const viewed = parseDateKey(viewedDevDateKey());
  devDayTodoMoveYear = viewed.getFullYear();
  devDayTodoMoveMonth = viewed.getMonth();
  devDayTodoMoveKey = viewedDevDateKey();
  renderDevDayTodoMoveCalendar();
  placeFloatingPanel(devDayTodoMove, anchor);
}

function shiftDevDayTodoMoveMonth(delta) {
  const next = new Date(devDayTodoMoveYear, devDayTodoMoveMonth + delta, 1);
  devDayTodoMoveYear = next.getFullYear();
  devDayTodoMoveMonth = next.getMonth();
  renderDevDayTodoMoveCalendar();
}

function confirmDevDayTodoMove() {
  if (!devDayTodoEditMode || !devDayTodoDraft || !devDayTodoMoveItemId) {
    closeDevDayTodoMove();
    return;
  }
  syncDevDayTodoDraftFromDom();
  const item = devDayTodoDraft.items.find((entry) => entry.id === devDayTodoMoveItemId);
  if (!item) {
    closeDevDayTodoMove();
    return;
  }
  const label = String(item.label || "").trim();
  if (!label) {
    showToast("할 일을 입력한 뒤 이동해 주세요");
    return;
  }
  const fromKey = devDayTodoLoadedDate || viewedDevDateKey();
  if (devDayTodoMoveKey === fromKey) {
    closeDevDayTodoMove();
    showToast("이미 이 날짜의 할 일입니다");
    return;
  }
  const done = Boolean(devDayTodoDraft.checked?.[item.id]);
  devDayTodoDraft.items = devDayTodoDraft.items.filter((entry) => entry.id !== item.id);
  delete devDayTodoDraft.checked[item.id];
  const saved = cloneScheduleTodoBucket(getDevDayTodoBucket(fromKey));
  saved.items = saved.items.filter((entry) => entry.id !== item.id);
  delete saved.checked[item.id];
  saveDevDayTodoBucket(saved, fromKey);
  const target = cloneScheduleTodoBucket(getDevDayTodoBucket(devDayTodoMoveKey));
  target.items = target.items.filter((entry) => entry.id !== item.id);
  target.items.push(copyTodoItem(item, label));
  if (done) {
    target.checked[item.id] = true;
  } else {
    delete target.checked[item.id];
  }
  if (!saveDevDayTodoBucket(target, devDayTodoMoveKey)) {
    return;
  }
  closeDevDayTodoMove();
  renderDevDayTodoList();
  const moved = parseDateKey(devDayTodoMoveKey);
  showToast(`${moved.getMonth() + 1}월 ${moved.getDate()}일로 이동했습니다`);
}

function renderDevDayTodoList() {
  if (!devDayTodoList || !devDayTodoCount || !devDayTodoTitle) {
    return;
  }
  const viewKey = viewedDevDateKey();
  if (devDayTodoLoadedDate && devDayTodoLoadedDate !== viewKey) {
    flushDevDayTodos();
    closeDevDayTodoMove();
  }
  if (!devDayTodoEditMode) {
    devDayTodoLoadedDate = viewKey;
  } else if (!devDayTodoLoadedDate) {
    devDayTodoLoadedDate = viewKey;
  }
  const bucket = currentDevDayTodoBucket();
  const items = bucket.items;
  const doneCount = items.filter((item) => Boolean(bucket.checked[item.id])).length;
  const viewed = parseDateKey(viewKey);
  devDayTodoTitle.textContent = sameDay(viewed, todayDate())
    ? "오늘 할 일"
    : `${viewed.getDate()}일 할 일`;
  devDayTodoCount.textContent = `${doneCount}/${items.length}`;
  const devDayTodoToggleCount = document.getElementById("devDayTodoToggleCount");
  if (devDayTodoToggleCount) {
    devDayTodoToggleCount.textContent = `${doneCount}/${items.length}`;
  }
  devDayTodoList.replaceChildren();
  items.forEach((item) => {
    const done = Boolean(bucket.checked[item.id]);
    if (devDayTodoEditMode) {
      const row = document.createElement("div");
      row.className = "clean-item is-editing has-day-actions";
      if (done) {
        row.classList.add("is-done");
      }
      const input = document.createElement("input");
      input.type = "text";
      input.className = "clean-item__input";
      input.dataset.itemId = item.id;
      input.value = item.label;
      input.maxLength = 40;
      input.setAttribute("aria-label", "할 일 이름");
      const move = document.createElement("button");
      move.type = "button";
      move.className = "day-todo-move-btn";
      move.dataset.devDayTodoMove = item.id;
      move.textContent = "이동";
      move.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        openDevDayTodoMove(item.id, move);
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "clean-item__remove";
      remove.setAttribute("aria-label", "할 일 삭제");
      remove.textContent = "×";
      remove.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        syncDevDayTodoDraftFromDom();
        devDayTodoDraft.items = devDayTodoDraft.items.filter((entry) => entry.id !== item.id);
        delete devDayTodoDraft.checked[item.id];
        if (devDayTodoMoveItemId === item.id) {
          closeDevDayTodoMove();
        }
        renderDevDayTodoList();
      });
      row.append(input, move, remove);
      devDayTodoList.appendChild(row);
      return;
    }
    const box = document.createElement("span");
    box.className = "clean-item__box";
    box.setAttribute("aria-hidden", "true");
    box.textContent = done ? "✓" : "";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "clean-item";
    if (done) {
      button.classList.add("is-done");
    }
    button.setAttribute("aria-pressed", done ? "true" : "false");
    const label = document.createElement("span");
    label.className = "clean-item__label";
    label.textContent = item.label;
    button.append(box, label);
    button.addEventListener("click", () => {
      const dateKeyValue = devDayTodoLoadedDate || viewedDevDateKey();
      const next = cloneScheduleTodoBucket(getDevDayTodoBucket(dateKeyValue));
      if (done) {
        delete next.checked[item.id];
      } else {
        next.checked[item.id] = true;
      }
      saveDevDayTodoBucket(next, dateKeyValue);
      devDayTodoLoadedDate = dateKeyValue;
      renderDevDayTodoList();
    });
    devDayTodoList.appendChild(button);
  });
}

function addDevDayTodoItem() {
  closeDevDayTodoMove();
  if (!devDayTodoEditMode || !devDayTodoDraft) {
    devDayTodoDraft = cloneScheduleTodoBucket(getDevDayTodoBucket(viewedDevDateKey()));
    devDayTodoEditMode = true;
  } else {
    syncDevDayTodoDraftFromDom();
  }
  devDayTodoDraft.items.push({ id: createScheduleTodoId(), label: "새 할 일" });
  renderDevDayTodoList();
  const inputs = devDayTodoList?.querySelectorAll(".clean-item__input");
  const last = inputs?.[inputs.length - 1];
  last?.focus();
  last?.select();
}

function saveDevDayTodosFromEditor() {
  if (!devDayTodoEditMode || !devDayTodoDraft) {
    showToast("수정을 누른 뒤 저장해 주세요");
    return;
  }
  syncDevDayTodoDraftFromDom();
  const nextItems = devDayTodoDraft.items.map((item) => copyTodoItem(item)).filter((item) => item.label);
  const nextChecked = {};
  nextItems.forEach((item) => {
    if (devDayTodoDraft.checked?.[item.id]) {
      nextChecked[item.id] = true;
    }
  });
  const key = devDayTodoLoadedDate || viewedDevDateKey();
  saveDevDayTodoBucket({ items: nextItems, checked: nextChecked }, key);
  devDayTodoDraft = null;
  devDayTodoEditMode = false;
  devDayTodoLoadedDate = key;
  closeDevDayTodoMove();
  renderDevDayTodoList();
  showToast(`${parseDateKey(key).getDate()}일 할 일을 저장했습니다`);
}

function renderDevCalendar() {
  viewedDevDateKey();
  const today = todayDate();
  const totalDays = daysInMonth(devViewYear, devViewMonth);
  const startWeekday = new Date(devViewYear, devViewMonth, 1).getDay();
  if (devCalendarTitle) {
    devCalendarTitle.textContent = `${devViewYear}년 ${devViewMonth + 1}월`;
  }
  if (devCalendarGrid) {
    devCalendarGrid.replaceChildren();
    for (let i = 0; i < startWeekday; i += 1) {
      const empty = document.createElement("div");
      empty.className = "calendar-cell is-empty";
      devCalendarGrid.appendChild(empty);
    }
    for (let day = 1; day <= totalDays; day += 1) {
      const date = new Date(devViewYear, devViewMonth, day);
      const key = dateKey(date);
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "calendar-cell";
      cell.setAttribute("aria-label", `${devViewYear}년 ${devViewMonth + 1}월 ${day}일`);
      const number = document.createElement("span");
      number.className = "calendar-day";
      number.textContent = String(day);
      cell.appendChild(number);
      if (!paintDevStudyCell(cell, key) && sameDay(date, today)) {
        cell.classList.add("is-today");
      }
      if (selectedDevDateKey === key) {
        cell.classList.add("is-selected");
      }
      cell.addEventListener("click", () => selectDevDay(devViewYear, devViewMonth, day));
      devCalendarGrid.appendChild(cell);
    }
  }
  renderDevSummary();
  renderDevDayDetail();
  renderDevDayTodoList();
}

function shiftDevMonth(delta) {
  const next = new Date(devViewYear, devViewMonth + delta, 1);
  devViewYear = next.getFullYear();
  devViewMonth = next.getMonth();
  devDayEditing = false;
  devDayNewDrafts = [];
  selectedDevDateKey = null;
  closeDevGoalPopup();
  renderDevCalendar();
}

function devEntriesInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  return loadDevEntries()
    .filter((entry) => typeof entry.date === "string" && entry.date.startsWith(prefix))
    .slice()
    .sort((a, b) => {
      if (a.date === b.date) {
        return String(a.startTime || "").localeCompare(String(b.startTime || ""));
      }
      return a.date.localeCompare(b.date);
    });
}

function buildDevPdfSheet(year, monthIndex) {
  const host = document.createElement("div");
  host.className = "pdf-host";
  host.setAttribute("aria-hidden", "true");
  const root = document.createElement("div");
  root.className = "pdf-root";
  const title = document.createElement("h1");
  title.className = "pdf-title";
  title.textContent = `${year}년 ${monthIndex + 1}월`;
  root.appendChild(title);

  const row = document.createElement("div");
  row.className = "pdf-row pdf-row--dev";
  const stack = document.createElement("div");
  stack.className = "pdf-dev-stack";

  const achieveCard = document.createElement("section");
  achieveCard.className = "pdf-card pdf-card--achieve";
  const achieveTitle = document.createElement("h2");
  achieveTitle.className = "pdf-card__title";
  achieveTitle.textContent = "달성률";
  const totalDays = daysInMonth(year, monthIndex);
  const achieved = devAchievedDaysInMonth(year, monthIndex);
  const percent = totalDays ? Math.round((achieved / totalDays) * 100) : 0;
  const achieveValue = document.createElement("p");
  achieveValue.className = "pdf-achieve-value";
  achieveValue.textContent = `${percent}%`;
  const achieveCountText = document.createElement("p");
  achieveCountText.className = "pdf-achieve-count";
  achieveCountText.textContent = `${achieved}일 / ${totalDays}일`;
  const bar = document.createElement("div");
  bar.className = "pdf-achieve-bar";
  const fill = document.createElement("div");
  fill.className = "pdf-achieve-bar__fill";
  fill.style.width = `${Math.min(percent, 100)}%`;
  bar.appendChild(fill);
  achieveCard.append(achieveTitle, achieveValue, achieveCountText, bar);

  const studyCard = document.createElement("section");
  studyCard.className = "pdf-card pdf-card--study";
  const studyTitle = document.createElement("h2");
  studyTitle.className = "pdf-card__title";
  studyTitle.textContent = "이번 달 총 공부시간";
  const studyValue = document.createElement("p");
  studyValue.className = "pdf-achieve-value";
  studyValue.textContent = formatMinutesLabel(devMinutesInMonth(year, monthIndex));
  studyCard.append(studyTitle, studyValue);
  stack.append(achieveCard, studyCard);

  const categoryCard = document.createElement("section");
  categoryCard.className = "pdf-card pdf-card--lang-cats";
  const categoryTitle = document.createElement("h2");
  categoryTitle.className = "pdf-card__title";
  categoryTitle.textContent = "분류별 공부시간";
  const categoryList = document.createElement("div");
  categoryList.className = "pdf-lang-cats";
  const categoryTotals = devMinutesByCategory(year, monthIndex);
  DEV_CATEGORIES.forEach((category) => {
    const line = document.createElement("div");
    line.className = "pdf-lang-cat";
    const name = document.createElement("span");
    name.className = "pdf-lang-cat__name";
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = category.color;
    const label = document.createElement("span");
    label.textContent = category.label;
    name.append(dot, label);
    const time = document.createElement("span");
    time.className = "pdf-lang-cat__time";
    time.style.color = category.color;
    time.textContent = formatMinutesLabel(categoryTotals[category.id] || 0);
    line.append(name, time);
    categoryList.appendChild(line);
  });
  categoryCard.append(categoryTitle, categoryList);

  const calendarCard = document.createElement("section");
  calendarCard.className = "pdf-card pdf-card--calendar";
  const calendarTitleEl = document.createElement("h2");
  calendarTitleEl.className = "pdf-card__title";
  calendarTitleEl.textContent = "캘린더";
  calendarCard.append(calendarTitleEl, buildPdfCalendar(year, monthIndex, "dev"));

  row.append(stack, categoryCard, calendarCard);
  root.appendChild(row);

  const tableWrap = document.createElement("div");
  tableWrap.className = "pdf-table-wrap";
  const table = document.createElement("table");
  table.className = "pdf-table pdf-table--dev";
  const thead = document.createElement("thead");
  thead.innerHTML =
    "<tr><th>날짜</th><th>총 시간</th><th>분류</th><th>시작시간</th><th>끝난시간</th><th>공부시간</th><th>메모 상세</th></tr>";
  table.appendChild(thead);
  const monthEntries = devEntriesInMonth(year, monthIndex);
  if (!monthEntries.length) {
    const tbody = document.createElement("tbody");
    const emptyRow = document.createElement("tr");
    emptyRow.innerHTML =
      '<td colspan="7" style="text-align:center;color:#8a8174;font-weight:700;">이번 달 작성된 기록이 없습니다.</td>';
    tbody.appendChild(emptyRow);
    table.appendChild(tbody);
  } else {
    let index = 0;
    while (index < monthEntries.length) {
      const tbody = document.createElement("tbody");
      tbody.className = "pdf-record";
      const dateValue = monthEntries[index].date;
      let span = 0;
      let dayMinutes = 0;
      while (index + span < monthEntries.length && monthEntries[index + span].date === dateValue) {
        dayMinutes += devEntryMinutes(monthEntries[index + span]);
        span += 1;
      }
      for (let offset = 0; offset < span; offset += 1) {
        const entry = monthEntries[index + offset];
        const category = devCategoryById(entry.category);
        const tr = document.createElement("tr");
        if (offset === 0) {
          const dateCell = document.createElement("td");
          dateCell.className = "pdf-date-span";
          dateCell.rowSpan = span;
          dateCell.textContent = `${Number(entry.date.slice(-2))}일`;
          const totalCell = document.createElement("td");
          totalCell.className = "pdf-date-span";
          totalCell.rowSpan = span;
          totalCell.textContent = formatMinutesLabel(dayMinutes);
          tr.append(dateCell, totalCell);
        }
        const catCell = document.createElement("td");
        const cat = document.createElement("span");
        cat.className = "pdf-cat";
        const dot = document.createElement("span");
        dot.className = "category-dot";
        dot.style.background = category?.color || "#8a8174";
        const label = document.createElement("span");
        label.textContent = category?.label || "미분류";
        cat.append(dot, label);
        catCell.appendChild(cat);
        const startCell = document.createElement("td");
        startCell.textContent = entry.startTime || "-";
        const endCell = document.createElement("td");
        endCell.textContent = entry.endTime || "-";
        const durationCell = document.createElement("td");
        durationCell.textContent = formatStudyDuration(entry.startTime, entry.endTime) || "-";
        const detailCell = document.createElement("td");
        const detail = document.createElement("div");
        detail.className = "pdf-memo-detail";
        if (entry.body) {
          const body = document.createElement("div");
          body.className = "pdf-memo-body";
          body.textContent = entry.body;
          detail.appendChild(body);
        } else {
          detail.textContent = "-";
        }
        detailCell.appendChild(detail);
        tr.append(catCell, startCell, endCell, durationCell, detailCell);
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      index += span;
    }
  }
  tableWrap.appendChild(table);
  root.appendChild(tableWrap);
  host.appendChild(root);
  return { host, root };
}

async function downloadDevMonthPdf() {
  const { host, root } = buildDevPdfSheet(devViewYear, devViewMonth);
  document.body.appendChild(host);
  const filename = `개발 _ ${devViewYear}년 ${pad2(devViewMonth + 1)}월.pdf`;
  try {
    await waitForPaint();
    splitWrappedTable(root, ".pdf-table-wrap", "tbody.pdf-record");
    await savePdfFromRoot(root, filename, devPdfBtn);
  } finally {
    host.remove();
  }
}

function categoryCountsInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  const counts = Object.fromEntries(CATEGORIES.map((item) => [item.id, 0]));
  let total = 0;

  loadMemos().forEach((memo) => {
    if (typeof memo.date !== "string" || !memo.date.startsWith(prefix)) {
      return;
    }
    if (!counts.hasOwnProperty(memo.category)) {
      return;
    }
    counts[memo.category] += 1;
    total += 1;
  });

  return { counts, total };
}

function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeSlice(cx, cy, radius, startAngle, endAngle) {
  if (endAngle - startAngle >= 359.999) {
    const mid = startAngle + 180;
    const first = describeSlice(cx, cy, radius, startAngle, mid);
    const second = describeSlice(cx, cy, radius, mid, endAngle);
    return `${first} ${second}`;
  }

  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return [
    "M",
    start.x,
    start.y,
    "A",
    radius,
    radius,
    0,
    largeArc,
    0,
    end.x,
    end.y,
    "L",
    cx,
    cy,
    "Z",
  ].join(" ");
}

function renderChartPanel() {
  chartBody.replaceChildren();

  const { counts, total } = categoryCountsInMonth(viewYear, viewMonth);
  const slices = CATEGORIES.map((category) => ({
    ...category,
    count: counts[category.id] || 0,
  })).filter((item) => item.count > 0);

  if (!total) {
    const empty = document.createElement("p");
    empty.className = "chart-empty";
    empty.textContent = "이번 달 작성된 메모가 없습니다.";
    chartBody.appendChild(empty);
    return;
  }

  const layout = document.createElement("div");
  layout.className = "chart-layout";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 160 160");
  svg.setAttribute("class", "chart-svg");
  svg.setAttribute("aria-hidden", "true");

  const cx = 80;
  const cy = 80;
  const radius = 70;
  let angle = 0;

  slices.forEach((slice) => {
    const sweep = (slice.count / total) * 360;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", describeSlice(cx, cy, radius, angle, angle + sweep));
    path.setAttribute("fill", slice.soft || slice.color);
    svg.appendChild(path);
    angle += sweep;
  });

  const hole = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  hole.setAttribute("cx", String(cx));
  hole.setAttribute("cy", String(cy));
  hole.setAttribute("r", "38");
  hole.setAttribute("fill", "#fff");
  svg.appendChild(hole);

  const centerText = document.createElementNS("http://www.w3.org/2000/svg", "text");
  centerText.setAttribute("x", String(cx));
  centerText.setAttribute("y", String(cy - 4));
  centerText.setAttribute("text-anchor", "middle");
  centerText.setAttribute("class", "chart-center-value");
  centerText.textContent = String(total);

  const centerLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
  centerLabel.setAttribute("x", String(cx));
  centerLabel.setAttribute("y", String(cy + 14));
  centerLabel.setAttribute("text-anchor", "middle");
  centerLabel.setAttribute("class", "chart-center-label");
  centerLabel.textContent = "건";

  svg.append(centerText, centerLabel);

  const legend = document.createElement("div");
  legend.className = "chart-legend";

  slices.forEach((slice) => {
    const row = document.createElement("div");
    row.className = "chart-legend__row";

    const left = document.createElement("span");
    left.className = "chart-legend__name";
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = slice.color;
    const name = document.createElement("span");
    name.textContent = slice.label;
    left.append(dot, name);

    const right = document.createElement("span");
    right.className = "chart-legend__value";
    const percent = Math.round((slice.count / total) * 100);
    right.textContent = `${slice.count}건 · ${percent}%`;
    right.style.color = slice.color;

    row.append(left, right);
    legend.appendChild(row);
  });

  layout.append(svg, legend);
  chartBody.appendChild(layout);
}

function renderDayDetail() {
  if (!selectedDateKey) {
    dayDetailHint.hidden = false;
    dayDetailHint.textContent = "날짜를 선택하면 저장된 내용이 여기에 표시됩니다.";
    dayDetailContent.hidden = true;
    dayDetailList.replaceChildren();
    return;
  }

  const date = parseDateKey(selectedDateKey);
  const dayMemos = loadMemos().filter((memo) => memo.date === selectedDateKey);
  dayDetailTitle.textContent = `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;

  if (!dayMemos.length) {
    dayDetailHint.hidden = false;
    dayDetailHint.textContent = "이 날짜에 저장된 내용이 없습니다.";
    dayDetailContent.hidden = true;
    dayDetailList.replaceChildren();
    return;
  }

  dayDetailHint.hidden = true;
  dayDetailContent.hidden = false;
  dayDetailList.replaceChildren();

  dayMemos
    .slice()
    .sort((a, b) => a.createdAt - b.createdAt)
    .forEach((memo) => {
      const category = categoryById(memo.category);
      const block = document.createElement("div");
      block.className = "day-memo-block";

      const card = document.createElement("article");
      card.className = "day-memo";

      const head = document.createElement("div");
      head.className = "day-memo__head";

      const badge = document.createElement("span");
      badge.className = "day-memo__badge";
      const dot = document.createElement("span");
      dot.className = "category-dot";
      dot.style.background = category?.color || "#8a8174";
      const label = document.createElement("span");
      label.textContent = category?.label || "미분류";
      badge.append(dot, label);
      head.appendChild(badge);

      card.appendChild(head);

      if (memo.body) {
        const body = document.createElement("p");
        body.className = "day-memo__body";
        fillMemoBody(body, memo.body, category?.color || "#333");
        card.appendChild(body);
      }

      const actions = document.createElement("div");
      actions.className = "day-memo__actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "day-memo__action";
      editBtn.textContent = "수정";
      editBtn.addEventListener("click", () => {
        openMemoForm(memo, null, memo.id);
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "day-memo__action is-danger";
      deleteBtn.textContent = "삭제";
      deleteBtn.addEventListener("click", () => {
        deleteMemo(memo.id);
      });

      actions.append(editBtn, deleteBtn);
      block.append(card, actions);
      dayDetailList.appendChild(block);
    });
}

function deleteMemo(memoId) {
  if (!window.confirm("이 메모를 삭제할까요?")) {
    return;
  }

  const next = loadMemos().filter((item) => item.id !== memoId);
  saveMemos(next);
  showToast("삭제했습니다");
  renderCalendar();
  renderDayDetail();
}

function selectDay(year, monthIndex, day) {
  selectedDateKey = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
  renderCalendar();
  renderDayDetail();
}

function renderCalendar() {
  const today = todayDate();
  const firstDay = new Date(viewYear, viewMonth, 1);
  const totalDays = daysInMonth(viewYear, viewMonth);
  const startWeekday = firstDay.getDay();

  calendarTitle.textContent = `${viewYear}년 ${viewMonth + 1}월`;
  calendarGrid.replaceChildren();

  for (let i = 0; i < startWeekday; i += 1) {
    const cell = document.createElement("div");
    cell.className = "calendar-cell is-empty";
    calendarGrid.appendChild(cell);
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(viewYear, viewMonth, day);
    const key = dateKey(date);
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "calendar-cell";
    cell.setAttribute("aria-label", `${viewYear}년 ${viewMonth + 1}월 ${day}일`);

    const number = document.createElement("span");
    number.className = "calendar-day";
    number.textContent = String(day);
    cell.appendChild(number);

    const dayMemos = memosForDay(viewYear, viewMonth, day);
    const category = dayMemos.length ? primaryMemoCategory(dayMemos) : null;

    if (category) {
      cell.classList.add("has-memo");
      cell.style.background = category.soft;
    } else if (sameDay(date, today)) {
      cell.classList.add("is-today");
    }

    if (selectedDateKey === key) {
      cell.classList.add("is-selected");
    }

    cell.addEventListener("click", () => selectDay(viewYear, viewMonth, day));
    calendarGrid.appendChild(cell);
  }

  renderAchievePanel();
  renderChartPanel();
  renderEconomyMonthMemo();
  renderEconomyMonthTodoList();
  renderDayDetail();
}

function shiftMonth(delta) {
  flushEconomyMonthMemo();
  flushEconomyMonthTodos();
  const next = new Date(viewYear, viewMonth + delta, 1);
  viewYear = next.getFullYear();
  viewMonth = next.getMonth();
  selectedDateKey = null;
  economyMemoLoadedMonth = "";
  economyMonthTodoLoadedMonth = "";
  economyAchieveEdit = false;
  renderCalendar();
}

function snapHomeCalendarsToCurrentMonth() {
  const now = todayDate();
  viewYear = now.getFullYear();
  viewMonth = now.getMonth();
  langViewYear = now.getFullYear();
  langViewMonth = now.getMonth();
  devViewYear = now.getFullYear();
  devViewMonth = now.getMonth();
  scheduleViewYear = now.getFullYear();
  scheduleViewMonth = now.getMonth();
  workoutViewYear = now.getFullYear();
  workoutViewMonth = now.getMonth();
  selectedDateKey = null;
  economyAchieveEdit = false;
  selectedLangDateKey = null;
  selectedDevDateKey = null;
  devDayEditing = false;
  devDayNewDrafts = [];
  devDayTodoLoadedDate = "";
  devDayTodoEditMode = false;
  devDayTodoDraft = null;
  closeDevDayTodoMove();
  closeDevGoalPopup();
  selectedScheduleDateKey = dateKey(now);
  selectedWorkoutDateKey = dateKey(now);
  economyMemoLoadedMonth = "";
  economyMonthTodoLoadedMonth = "";
  economyMonthTodoEditMode = false;
  economyMonthTodoDraft = null;
  langMemoLoadedMonth = "";
  langDayTodoLoadedDate = "";
  langDayTodoEditMode = false;
  langDayTodoDraft = null;
  closeLanguageDayTodoMove();
  closeLanguageDayTodoRoutine();
  closeLanguageDayTodoDelete();
  scheduleTodoLoadedMonth = "";
  scheduleDayTodoLoadedDate = "";
  scheduleWeekTodoLoadedKey = "";
  scheduleWeekTodoEditMode = false;
  scheduleWeekTodoDraft = null;
  closeScheduleWeekTodoMove();
  resetRoutineWeekTodoEditor();
}

function normalizeEconomyMonthTodoMap(raw) {
  const source = personalHomeObject(raw);
  const next = {};
  Object.keys(source).forEach((key) => {
    if (!/^\d{4}-\d{2}$/.test(key)) {
      return;
    }
    next[key] = normalizeScheduleTodoBucket(source[key]);
  });
  return next;
}

function loadEconomyMonthTodoMap() {
  return normalizeEconomyMonthTodoMap(readStoredObject(ECONOMY_MONTH_TODOS_KEY));
}

function saveEconomyMonthTodoMap(map) {
  return writeJson(ECONOMY_MONTH_TODOS_KEY, normalizeEconomyMonthTodoMap(map));
}

function getEconomyMonthTodoBucket(year = viewYear, monthIndex = viewMonth) {
  return normalizeScheduleTodoBucket(loadEconomyMonthTodoMap()[monthMemoKey(year, monthIndex)]);
}

function saveEconomyMonthTodoBucket(bucket, year = viewYear, monthIndex = viewMonth) {
  const map = { ...loadEconomyMonthTodoMap() };
  map[monthMemoKey(year, monthIndex)] = normalizeScheduleTodoBucket(bucket);
  return saveEconomyMonthTodoMap(map);
}

function cloneEconomyMonthTodoBucket(bucket) {
  const normalized = normalizeScheduleTodoBucket(bucket);
  return {
    items: normalized.items.map((item) => ({ ...item })),
    checked: { ...normalized.checked },
  };
}

function collectEconomyMonthTodosForSync() {
  const map = { ...loadEconomyMonthTodoMap() };
  if (economyMonthTodoLoadedMonth && economyMonthTodoEditMode && economyMonthTodoDraft) {
    syncEconomyMonthTodoDraftFromDom();
    map[economyMonthTodoLoadedMonth] = normalizeScheduleTodoBucket(economyMonthTodoDraft);
  }
  return map;
}

function currentEconomyMonthTodoBucket() {
  if (economyMonthTodoEditMode && economyMonthTodoDraft) {
    return economyMonthTodoDraft;
  }
  return getEconomyMonthTodoBucket();
}

function updateEconomyMonthTodoEditButtons() {
  economyMonthTodoEditBtn?.classList.toggle("is-active", economyMonthTodoEditMode);
}

function flushEconomyMonthTodos() {
  if (!economyMonthTodoEditMode || !economyMonthTodoLoadedMonth || !economyMonthTodoDraft) {
    economyMonthTodoEditMode = false;
    economyMonthTodoDraft = null;
    updateEconomyMonthTodoEditButtons();
    return;
  }
  syncEconomyMonthTodoDraftFromDom();
  const loaded = parseMonthMemoLoadedKey(economyMonthTodoLoadedMonth);
  if (loaded) {
    saveEconomyMonthTodoBucket(economyMonthTodoDraft, loaded.year, loaded.monthIndex);
  }
  economyMonthTodoEditMode = false;
  economyMonthTodoDraft = null;
  updateEconomyMonthTodoEditButtons();
}

function syncEconomyMonthTodoDraftFromDom() {
  if (!economyMonthTodoEditMode || !economyMonthTodoDraft || !economyMonthTodoList) {
    return;
  }
  const labels = new Map();
  economyMonthTodoList.querySelectorAll(".clean-item__input").forEach((input) => {
    const id = input.dataset.itemId;
    if (!id) {
      return;
    }
    labels.set(id, String(input.value || ""));
  });
  economyMonthTodoDraft.items = economyMonthTodoDraft.items.map((item) => ({
    ...item,
    label: labels.has(item.id) ? labels.get(item.id) : item.label,
  }));
}

function addEconomyMonthTodoItem() {
  if (!economyMonthTodoEditMode || !economyMonthTodoDraft) {
    economyMonthTodoDraft = cloneEconomyMonthTodoBucket(getEconomyMonthTodoBucket());
    economyMonthTodoLoadedMonth = monthMemoKey(viewYear, viewMonth);
    economyMonthTodoEditMode = true;
  } else {
    syncEconomyMonthTodoDraftFromDom();
  }
  economyMonthTodoDraft.items.push({
    id: createScheduleTodoId(),
    label: "새 할 일",
  });
  updateEconomyMonthTodoEditButtons();
  renderEconomyMonthTodoList();
  const inputs = economyMonthTodoList?.querySelectorAll(".clean-item__input");
  const last = inputs?.[inputs.length - 1];
  last?.focus();
  last?.select();
}

function saveEconomyMonthTodosFromEditor() {
  if (!economyMonthTodoEditMode || !economyMonthTodoDraft) {
    showToast("수정을 누른 뒤 저장해 주세요");
    return;
  }
  syncEconomyMonthTodoDraftFromDom();
  const nextItems = economyMonthTodoDraft.items
    .map((item) => ({
      id: item.id,
      label: String(item.label || "").trim(),
    }))
    .filter((item) => item.label);
  const nextChecked = {};
  nextItems.forEach((item) => {
    if (economyMonthTodoDraft.checked?.[item.id]) {
      nextChecked[item.id] = true;
    }
  });
  const loaded = parseMonthMemoLoadedKey(economyMonthTodoLoadedMonth);
  const bucket = { items: nextItems, checked: nextChecked };
  if (loaded) {
    saveEconomyMonthTodoBucket(bucket, loaded.year, loaded.monthIndex);
  } else {
    saveEconomyMonthTodoBucket(bucket);
  }
  economyMonthTodoDraft = null;
  economyMonthTodoEditMode = false;
  economyMonthTodoLoadedMonth = monthMemoKey(viewYear, viewMonth);
  updateEconomyMonthTodoEditButtons();
  renderEconomyMonthTodoList();
  showToast("월별 할 일을 저장했습니다");
}

function setEconomyMonthTodoChecked(itemId, done) {
  const loaded = parseMonthMemoLoadedKey(economyMonthTodoLoadedMonth);
  const year = loaded?.year ?? viewYear;
  const monthIndex = loaded?.monthIndex ?? viewMonth;
  const bucket = cloneEconomyMonthTodoBucket(getEconomyMonthTodoBucket(year, monthIndex));
  if (done) {
    bucket.checked[itemId] = true;
  } else {
    delete bucket.checked[itemId];
  }
  saveEconomyMonthTodoBucket(bucket, year, monthIndex);
  economyMonthTodoLoadedMonth = monthMemoKey(year, monthIndex);
}

function removeEconomyMonthTodoDraftItem(itemId) {
  if (!economyMonthTodoDraft) {
    return;
  }
  syncEconomyMonthTodoDraftFromDom();
  economyMonthTodoDraft.items = economyMonthTodoDraft.items.filter((item) => item.id !== itemId);
  delete economyMonthTodoDraft.checked[itemId];
  renderEconomyMonthTodoList();
}

function reorderEconomyMonthTodoDraft(fromId, toId) {
  if (!economyMonthTodoEditMode || !economyMonthTodoDraft) {
    return;
  }
  if (!fromId || !toId || fromId === toId) {
    return;
  }
  syncEconomyMonthTodoDraftFromDom();
  const items = economyMonthTodoDraft.items.slice();
  const fromIndex = items.findIndex((item) => item.id === fromId);
  const toIndex = items.findIndex((item) => item.id === toId);
  if (fromIndex < 0 || toIndex < 0) {
    return;
  }
  const [moved] = items.splice(fromIndex, 1);
  items.splice(toIndex, 0, moved);
  economyMonthTodoDraft.items = items;
  renderEconomyMonthTodoList();
}

function bindEconomyMonthTodoDragRow(row, itemId) {
  const handle = row.querySelector(".clean-item__drag");
  if (!handle) {
    return;
  }
  const clearDragState = () => {
    row.draggable = false;
    row.classList.remove("is-dragging");
    economyMonthTodoList
      ?.querySelectorAll(".clean-item.is-drag-over")
      .forEach((item) => item.classList.remove("is-drag-over"));
  };
  handle.addEventListener("pointerdown", () => {
    row.draggable = true;
  });
  handle.addEventListener("pointerup", clearDragState);
  handle.addEventListener("pointercancel", clearDragState);
  row.addEventListener("dragstart", (event) => {
    if (!row.draggable) {
      event.preventDefault();
      return;
    }
    row.classList.add("is-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", itemId);
  });
  row.addEventListener("dragend", clearDragState);
  row.addEventListener("dragover", (event) => {
    if (!economyMonthTodoEditMode) {
      return;
    }
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    row.classList.add("is-drag-over");
  });
  row.addEventListener("dragleave", () => {
    row.classList.remove("is-drag-over");
  });
  row.addEventListener("drop", (event) => {
    event.preventDefault();
    event.stopPropagation();
    row.classList.remove("is-drag-over");
    reorderEconomyMonthTodoDraft(event.dataTransfer.getData("text/plain"), itemId);
  });
}

function renderEconomyMonthTodoList() {
  if (!economyMonthTodoList || !economyMonthTodoCount) {
    return;
  }
  const monthKey = monthMemoKey(viewYear, viewMonth);
  if (
    economyMonthTodoLoadedMonth &&
    economyMonthTodoLoadedMonth !== monthKey &&
    (economyMonthTodoEditMode || economyMonthTodoDraft)
  ) {
    flushEconomyMonthTodos();
  }
  if (!economyMonthTodoEditMode) {
    economyMonthTodoLoadedMonth = monthKey;
  } else if (!economyMonthTodoLoadedMonth) {
    economyMonthTodoLoadedMonth = monthKey;
  }
  const bucket = currentEconomyMonthTodoBucket();
  const items = bucket.items;
  const doneCount = items.filter((item) => Boolean(bucket.checked[item.id])).length;
  economyMonthTodoCount.textContent = `${doneCount}/${items.length}`;
  economyMonthTodoList.replaceChildren();
  if (economyMonthTodoEmpty) {
    economyMonthTodoEmpty.hidden = items.length > 0;
  }
  items.forEach((item) => {
    const done = Boolean(bucket.checked[item.id]);
    if (economyMonthTodoEditMode) {
      const row = document.createElement("div");
      row.className = "clean-item is-editing has-remove is-sortable";
      row.dataset.itemId = item.id;
      if (done) {
        row.classList.add("is-done");
      }
      const handle = document.createElement("button");
      handle.type = "button";
      handle.className = "clean-item__drag";
      handle.setAttribute("aria-label", "드래그해서 순서 변경");
      handle.innerHTML = '<span class="clean-item__drag-dots" aria-hidden="true"></span>';
      const input = document.createElement("input");
      input.type = "text";
      input.className = "clean-item__input";
      input.dataset.itemId = item.id;
      input.value = item.label;
      input.maxLength = 40;
      input.setAttribute("aria-label", "할 일 이름");
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "clean-item__remove";
      remove.setAttribute("aria-label", "할 일 삭제");
      remove.textContent = "×";
      remove.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        removeEconomyMonthTodoDraftItem(item.id);
      });
      row.append(handle, input, remove);
      bindEconomyMonthTodoDragRow(row, item.id);
      economyMonthTodoList.appendChild(row);
      return;
    }
    const box = document.createElement("span");
    box.className = "clean-item__box";
    box.setAttribute("aria-hidden", "true");
    box.textContent = done ? "✓" : "";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "clean-item";
    if (done) {
      button.classList.add("is-done");
    }
    button.setAttribute("aria-pressed", done ? "true" : "false");
    const label = document.createElement("span");
    label.className = "clean-item__label";
    label.textContent = item.label;
    button.append(box, label);
    button.addEventListener("click", () => {
      setEconomyMonthTodoChecked(item.id, !done);
      renderEconomyMonthTodoList();
    });
    economyMonthTodoList.appendChild(button);
  });
}

function createScheduleTodoId() {
  return `schedule-todo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function scheduleTodoMonthKey(year = scheduleViewYear, monthIndex = scheduleViewMonth) {
  return monthMemoKey(year, monthIndex);
}

function emptyScheduleTodoBucket() {
  return { items: [], checked: {} };
}

function copyTodoItem(item, label = String(item?.label || "").trim()) {
  const next = { id: item.id, label };
  if (typeof item?.routineSeriesId === "string" && item.routineSeriesId) {
    next.routineSeriesId = item.routineSeriesId;
  }
  return next;
}

function normalizeScheduleTodoBucket(raw) {
  const bucket = emptyScheduleTodoBucket();
  if (!raw || typeof raw !== "object") {
    return bucket;
  }
  const items = Array.isArray(raw.items) ? raw.items : [];
  bucket.items = items
    .filter((item) => item && typeof item === "object" && typeof item.id === "string")
    .map((item) => copyTodoItem(item))
    .filter((item) => item.label);
  const checked =
    raw.checked && typeof raw.checked === "object" && !Array.isArray(raw.checked)
      ? raw.checked
      : {};
  bucket.items.forEach((item) => {
    if (checked[item.id]) {
      bucket.checked[item.id] = true;
    }
  });
  return bucket;
}

function loadScheduleTodoMap() {
  return readStoredObject(SCHEDULE_TODOS_KEY);
}

function saveScheduleTodoMap(map) {
  return writeJson(SCHEDULE_TODOS_KEY, map && typeof map === "object" ? map : {});
}

function getScheduleTodoBucket(year = scheduleViewYear, monthIndex = scheduleViewMonth) {
  const map = loadScheduleTodoMap();
  return normalizeScheduleTodoBucket(map[scheduleTodoMonthKey(year, monthIndex)]);
}

function saveScheduleTodoBucket(
  bucket,
  year = scheduleViewYear,
  monthIndex = scheduleViewMonth,
) {
  const map = { ...loadScheduleTodoMap() };
  const key = scheduleTodoMonthKey(year, monthIndex);
  map[key] = normalizeScheduleTodoBucket(bucket);
  return saveScheduleTodoMap(map);
}

function flushScheduleTodos() {
  if (!scheduleTodoLoadedMonth) {
    return;
  }
  const loaded = parseMonthMemoLoadedKey(scheduleTodoLoadedMonth);
  if (!loaded) {
    return;
  }

  if (scheduleTodoEditMode && scheduleTodoDraft) {
    syncScheduleTodoDraftFromDom();
    saveScheduleTodoBucket(
      scheduleTodoDraft,
      loaded.year,
      loaded.monthIndex,
    );
    scheduleTodoEditMode = false;
    scheduleTodoDraft = null;
    updateScheduleTodoEditButtons();
    return;
  }

  // Non-edit toggles already write through; keep the loaded month bucket intact.
}

function cloneScheduleTodoBucket(bucket) {
  const normalized = normalizeScheduleTodoBucket(bucket);
  return {
    items: normalized.items.map((item) => ({ ...item })),
    checked: { ...normalized.checked },
  };
}

function currentScheduleTodoBucket() {
  if (scheduleTodoEditMode && scheduleTodoDraft) {
    return scheduleTodoDraft;
  }
  return getScheduleTodoBucket();
}

function syncScheduleTodoActionButtons(addBtn, editBtn, saveBtn, editMode) {
  if (addBtn) {
    addBtn.hidden = !editMode;
  }
  if (saveBtn) {
    saveBtn.hidden = true;
  }
  if (editBtn) {
    editBtn.textContent = editMode ? "저장" : "수정";
    editBtn.classList.toggle("is-strong", editMode);
    editBtn.classList.toggle("is-active", false);
  }
}

function updateScheduleTodoEditButtons() {
  syncScheduleTodoActionButtons(
    scheduleTodoAddBtn,
    scheduleTodoEditBtn,
    scheduleTodoSaveBtn,
    scheduleTodoEditMode,
  );
}

function exitScheduleTodoEditMode({ discard = true } = {}) {
  scheduleTodoEditMode = false;
  if (discard) {
    scheduleTodoDraft = null;
  }
  updateScheduleTodoEditButtons();
}

function enterScheduleTodoEditMode({ focusLast = false } = {}) {
  if (!scheduleTodoEditMode || !scheduleTodoDraft) {
    scheduleTodoDraft = cloneScheduleTodoBucket(getScheduleTodoBucket());
  }
  scheduleTodoEditMode = true;
  updateScheduleTodoEditButtons();
  renderScheduleTodoList();
  const inputs = scheduleTodoList?.querySelectorAll(".clean-item__input");
  const target = focusLast
    ? inputs?.[inputs.length - 1]
    : inputs?.[0];
  target?.focus();
  target?.select();
}

function syncScheduleTodoDraftFromDom() {
  if (!scheduleTodoEditMode || !scheduleTodoDraft || !scheduleTodoList) {
    return;
  }
  const labels = new Map();
  scheduleTodoList.querySelectorAll(".clean-item__input").forEach((input) => {
    const id = input.dataset.itemId;
    if (!id) {
      return;
    }
    labels.set(id, String(input.value || ""));
  });
  scheduleTodoDraft.items = scheduleTodoDraft.items.map((item) => ({
    ...item,
    label: labels.has(item.id) ? labels.get(item.id) : item.label,
  }));
}

function addScheduleTodoItem() {
  if (!scheduleTodoEditMode || !scheduleTodoDraft) {
    scheduleTodoDraft = cloneScheduleTodoBucket(getScheduleTodoBucket());
    scheduleTodoEditMode = true;
  } else {
    syncScheduleTodoDraftFromDom();
  }
  scheduleTodoDraft.items.push({
    id: createScheduleTodoId(),
    label: "새 할 일",
  });
  updateScheduleTodoEditButtons();
  renderScheduleTodoList();
  const inputs = scheduleTodoList?.querySelectorAll(".clean-item__input");
  const last = inputs?.[inputs.length - 1];
  last?.focus();
  last?.select();
}

function saveScheduleTodosFromEditor() {
  if (!scheduleTodoEditMode || !scheduleTodoDraft) {
    showToast("수정을 누른 뒤 저장해 주세요");
    return;
  }
  syncScheduleTodoDraftFromDom();
  const nextItems = scheduleTodoDraft.items
    .map((item) => ({
      id: item.id,
      label: String(item.label || "").trim(),
    }))
    .filter((item) => item.label);
  const nextChecked = {};
  nextItems.forEach((item) => {
    if (scheduleTodoDraft.checked?.[item.id]) {
      nextChecked[item.id] = true;
    }
  });
  const bucket = { items: nextItems, checked: nextChecked };
  const loaded = parseMonthMemoLoadedKey(scheduleTodoLoadedMonth);
  if (loaded) {
    saveScheduleTodoBucket(bucket, loaded.year, loaded.monthIndex);
  } else {
    saveScheduleTodoBucket(bucket);
  }
  scheduleTodoDraft = null;
  scheduleTodoEditMode = false;
  scheduleTodoLoadedMonth = scheduleTodoMonthKey();
  updateScheduleTodoEditButtons();
  renderScheduleTodoList();
  showToast("월별 할 일을 저장했습니다");
}

function setScheduleTodoChecked(itemId, done) {
  const loaded = parseMonthMemoLoadedKey(scheduleTodoLoadedMonth);
  const year = loaded?.year ?? scheduleViewYear;
  const monthIndex = loaded?.monthIndex ?? scheduleViewMonth;
  const bucket = cloneScheduleTodoBucket(getScheduleTodoBucket(year, monthIndex));
  if (done) {
    bucket.checked[itemId] = true;
  } else {
    delete bucket.checked[itemId];
  }
  saveScheduleTodoBucket(bucket, year, monthIndex);
  scheduleTodoLoadedMonth = scheduleTodoMonthKey(year, monthIndex);
}

function removeScheduleTodoDraftItem(itemId) {
  if (!scheduleTodoDraft) {
    return;
  }
  syncScheduleTodoDraftFromDom();
  scheduleTodoDraft.items = scheduleTodoDraft.items.filter((item) => item.id !== itemId);
  delete scheduleTodoDraft.checked[itemId];
  renderScheduleTodoList();
}

function reorderScheduleTodoDraft(fromId, toId) {
  if (!scheduleTodoEditMode || !scheduleTodoDraft) {
    return;
  }
  if (!fromId || !toId || fromId === toId) {
    return;
  }
  syncScheduleTodoDraftFromDom();
  const items = scheduleTodoDraft.items.slice();
  const fromIndex = items.findIndex((item) => item.id === fromId);
  const toIndex = items.findIndex((item) => item.id === toId);
  if (fromIndex < 0 || toIndex < 0) {
    return;
  }
  const [moved] = items.splice(fromIndex, 1);
  items.splice(toIndex, 0, moved);
  scheduleTodoDraft.items = items;
  renderScheduleTodoList();
}

function bindScheduleTodoDragRow(row, itemId) {
  const handle = row.querySelector(".clean-item__drag");
  if (!handle) {
    return;
  }

  const clearDragState = () => {
    row.draggable = false;
    row.classList.remove("is-dragging");
    scheduleTodoList
      ?.querySelectorAll(".clean-item.is-drag-over")
      .forEach((item) => item.classList.remove("is-drag-over"));
  };

  handle.addEventListener("pointerdown", () => {
    row.draggable = true;
  });
  handle.addEventListener("pointerup", clearDragState);
  handle.addEventListener("pointercancel", clearDragState);

  row.addEventListener("dragstart", (event) => {
    if (!row.draggable) {
      event.preventDefault();
      return;
    }
    row.classList.add("is-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", itemId);
    try {
      event.dataTransfer.setDragImage(row, 12, 12);
    } catch {
      // Some browsers reject custom drag images; default image is fine.
    }
  });

  row.addEventListener("dragend", clearDragState);

  row.addEventListener("dragover", (event) => {
    if (!scheduleTodoEditMode) {
      return;
    }
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    row.classList.add("is-drag-over");
  });

  row.addEventListener("dragleave", () => {
    row.classList.remove("is-drag-over");
  });

  row.addEventListener("drop", (event) => {
    event.preventDefault();
    event.stopPropagation();
    row.classList.remove("is-drag-over");
    const fromId = event.dataTransfer.getData("text/plain");
    reorderScheduleTodoDraft(fromId, itemId);
  });
}

function renderScheduleTodoList() {
  if (!scheduleTodoList || !scheduleTodoCount) {
    return;
  }
  const monthKey = scheduleTodoMonthKey();
  if (
    scheduleTodoLoadedMonth &&
    scheduleTodoLoadedMonth !== monthKey &&
    (scheduleTodoEditMode || scheduleTodoDraft)
  ) {
    flushScheduleTodos();
  }
  if (!scheduleTodoEditMode) {
    scheduleTodoLoadedMonth = monthKey;
  } else if (!scheduleTodoLoadedMonth) {
    scheduleTodoLoadedMonth = monthKey;
  }
  const bucket = currentScheduleTodoBucket();
  const items = bucket.items;
  const doneCount = items.filter((item) => Boolean(bucket.checked[item.id])).length;
  scheduleTodoCount.textContent = `${doneCount}/${items.length}`;
  const scheduleTodoToggleCount = document.getElementById("scheduleTodoToggleCount");
  if (scheduleTodoToggleCount) {
    scheduleTodoToggleCount.textContent = scheduleTodoCount.textContent;
  }
  scheduleTodoList.replaceChildren();
  if (scheduleTodoEmpty) {
    scheduleTodoEmpty.hidden = true;
  }

  items.forEach((item) => {
    const done = Boolean(bucket.checked[item.id]);

    if (scheduleTodoEditMode) {
      const row = document.createElement("div");
      row.className = "clean-item is-editing has-remove is-sortable";
      row.dataset.itemId = item.id;
      if (done) {
        row.classList.add("is-done");
      }

      const handle = document.createElement("button");
      handle.type = "button";
      handle.className = "clean-item__drag";
      handle.setAttribute("aria-label", "드래그해서 순서 변경");
      handle.title = "드래그해서 순서 변경";
      handle.innerHTML =
        '<span class="clean-item__drag-dots" aria-hidden="true"></span>';

      const input = document.createElement("input");
      input.type = "text";
      input.className = "clean-item__input";
      input.dataset.itemId = item.id;
      input.value = item.label;
      input.maxLength = 40;
      input.setAttribute("aria-label", "할 일 이름");
      input.addEventListener("mousedown", (event) => {
        event.stopPropagation();
      });

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "clean-item__remove";
      remove.setAttribute("aria-label", "할 일 삭제");
      remove.textContent = "×";
      remove.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        removeScheduleTodoDraftItem(item.id);
      });

      row.append(handle, input, remove);
      bindScheduleTodoDragRow(row, item.id);
      scheduleTodoList.appendChild(row);
      return;
    }

    const box = document.createElement("span");
    box.className = "clean-item__box";
    box.setAttribute("aria-hidden", "true");
    box.textContent = done ? "✓" : "";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "clean-item";
    if (done) {
      button.classList.add("is-done");
    }
    button.setAttribute("aria-pressed", done ? "true" : "false");

    const label = document.createElement("span");
    label.className = "clean-item__label";
    label.textContent = item.label;
    button.append(box, label);
    button.addEventListener("click", () => {
      setScheduleTodoChecked(item.id, !done);
      renderScheduleTodoList();
    });
    scheduleTodoList.appendChild(button);
  });
}

function normalizeScheduleDayTodoMap(raw) {
  const source = personalHomeObject(raw);
  const next = {};
  Object.keys(source).forEach((key) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) {
      return;
    }
    next[key] = normalizeScheduleTodoBucket(source[key]);
  });
  return next;
}

function loadScheduleDayTodoMap() {
  return normalizeScheduleDayTodoMap(readStoredObject(SCHEDULE_DAY_TODOS_KEY));
}

function saveScheduleDayTodoMap(map) {
  return writeJson(SCHEDULE_DAY_TODOS_KEY, normalizeScheduleDayTodoMap(map));
}

function normalizeScheduleDayRecordMap(source) {
  const next = {};
  if (!source || typeof source !== "object" || Array.isArray(source)) {
    return next;
  }
  Object.keys(source).forEach((key) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) {
      return;
    }
    const text = String(source[key] ?? "").replace(/\r\n/g, "\n");
    if (text.trim()) {
      next[key] = text;
    }
  });
  return next;
}

function loadScheduleDayRecordMap() {
  return normalizeScheduleDayRecordMap(readStoredObject(SCHEDULE_DAY_RECORDS_KEY));
}

function saveScheduleDayRecordMap(map) {
  return writeJson(SCHEDULE_DAY_RECORDS_KEY, normalizeScheduleDayRecordMap(map));
}

function scheduleDayRecordForDate(dateKeyValue) {
  return loadScheduleDayRecordMap()[dateKeyValue] || "";
}

function collectScheduleDayRecordsForSync() {
  const map = { ...loadScheduleDayRecordMap() };
  if (scheduleDayRecordEditMode && scheduleDayRecordLoadedDate) {
    const text = String(scheduleDayRecordInput?.value ?? scheduleDayRecordDraft ?? "");
    if (text.trim()) {
      map[scheduleDayRecordLoadedDate] = text.replace(/\r\n/g, "\n");
    } else {
      delete map[scheduleDayRecordLoadedDate];
    }
  }
  return normalizeScheduleDayRecordMap(map);
}

function flushScheduleDayRecordDraft() {
  if (!scheduleDayRecordEditMode || !scheduleDayRecordLoadedDate) {
    return;
  }
  const key = scheduleDayRecordLoadedDate;
  const text = String(scheduleDayRecordInput?.value ?? scheduleDayRecordDraft ?? "");
  const map = { ...loadScheduleDayRecordMap() };
  if (text.trim()) {
    map[key] = text.replace(/\r\n/g, "\n");
  } else {
    delete map[key];
  }
  saveScheduleDayRecordMap(map);
  scheduleDayRecordDraft = "";
  scheduleDayRecordEditMode = false;
}

function updateScheduleDayRecordEditButtons() {
  if (scheduleDayRecordSaveBtn) {
    scheduleDayRecordSaveBtn.hidden = true;
  }
  if (scheduleDayRecordEditBtn) {
    scheduleDayRecordEditBtn.textContent = scheduleDayRecordEditMode ? "저장" : "수정";
    scheduleDayRecordEditBtn.classList.toggle("is-strong", scheduleDayRecordEditMode);
    scheduleDayRecordEditBtn.classList.toggle("is-active", false);
  }
}

function renderScheduleDayRecord() {
  if (!scheduleDayRecordTitle || !scheduleDayRecordText || !scheduleDayRecordInput) {
    return;
  }
  const viewKey = viewedScheduleDayTodoKey();
  if (scheduleDayRecordLoadedDate && scheduleDayRecordLoadedDate !== viewKey) {
    flushScheduleDayRecordDraft();
  }
  if (!scheduleDayRecordEditMode) {
    scheduleDayRecordLoadedDate = viewKey;
  } else if (!scheduleDayRecordLoadedDate) {
    scheduleDayRecordLoadedDate = viewKey;
  }
  const viewed = parseDateKey(viewKey);
  scheduleDayRecordTitle.textContent = sameDay(viewed, todayDate())
    ? "오늘 기록"
    : `${viewed.getDate()}일 기록`;
  const text = scheduleDayRecordEditMode
    ? String(scheduleDayRecordDraft || "")
    : scheduleDayRecordForDate(viewKey);
  if (scheduleDayRecordEditMode) {
    scheduleDayRecordText.hidden = true;
    scheduleDayRecordEmpty.hidden = true;
    if (scheduleDayRecordInput.hidden) {
      scheduleDayRecordInput.value = text;
    }
    scheduleDayRecordInput.hidden = false;
  } else {
    scheduleDayRecordInput.hidden = true;
    scheduleDayRecordInput.value = text;
    scheduleDayRecordText.textContent = text;
    scheduleDayRecordText.hidden = !text;
    scheduleDayRecordEmpty.hidden = Boolean(text);
  }
  updateScheduleDayRecordEditButtons();
}

function enterScheduleDayRecordEditMode() {
  if (scheduleDayRecordEditMode) {
    scheduleDayRecordInput?.focus();
    return;
  }
  const key = scheduleDayRecordLoadedDate || viewedScheduleDayTodoKey();
  scheduleDayRecordLoadedDate = key;
  scheduleDayRecordDraft = scheduleDayRecordForDate(key);
  scheduleDayRecordEditMode = true;
  renderScheduleDayRecord();
  scheduleDayRecordInput?.focus();
}

function saveScheduleDayRecordFromEditor(options = {}) {
  const key = scheduleDayRecordLoadedDate || viewedScheduleDayTodoKey();
  const text = scheduleDayRecordEditMode
    ? String(scheduleDayRecordInput?.value ?? scheduleDayRecordDraft ?? "")
    : scheduleDayRecordForDate(key);
  const map = { ...loadScheduleDayRecordMap() };
  if (text.trim()) {
    map[key] = text.replace(/\r\n/g, "\n");
  } else {
    delete map[key];
  }
  if (!saveScheduleDayRecordMap(map)) {
    return;
  }
  scheduleDayRecordDraft = "";
  scheduleDayRecordEditMode = false;
  scheduleDayRecordLoadedDate = key;
  renderScheduleDayRecord();
  if (!options.silent) {
    showToast(`${parseDateKey(key).getDate()}일 기록을 저장했습니다`);
  }
}

function getScheduleDayTodoBucket(dateKeyValue) {
  return normalizeScheduleTodoBucket(loadScheduleDayTodoMap()[dateKeyValue]);
}

function saveScheduleDayTodoBucket(bucket, dateKeyValue) {
  const map = { ...loadScheduleDayTodoMap() };
  map[dateKeyValue] = normalizeScheduleTodoBucket(bucket);
  return saveScheduleDayTodoMap(map);
}

const SCHEDULE_DAY_TODO_LANES = ["basic", "dev", "language"];

function emptyScheduleDayLanes() {
  return {
    basic: emptyScheduleTodoBucket(),
    dev: emptyScheduleTodoBucket(),
    language: emptyScheduleTodoBucket(),
  };
}

function loadScheduleDayLanes(dateKeyValue) {
  return {
    basic: cloneScheduleTodoBucket(getScheduleDayTodoBucket(dateKeyValue)),
    dev: cloneScheduleTodoBucket(getDevDayTodoBucket(dateKeyValue)),
    language: cloneScheduleTodoBucket(getLanguageDayTodoBucket(dateKeyValue)),
  };
}

function scheduleDayLaneGetter(lane) {
  if (lane === "dev") {
    return getDevDayTodoBucket;
  }
  if (lane === "language") {
    return getLanguageDayTodoBucket;
  }
  return getScheduleDayTodoBucket;
}

function scheduleDayLaneSaver(lane) {
  if (lane === "dev") {
    return saveDevDayTodoBucket;
  }
  if (lane === "language") {
    return saveLanguageDayTodoBucket;
  }
  return saveScheduleDayTodoBucket;
}

function packScheduleDayLane(bucket) {
  const items = (bucket?.items || []).map((item) => copyTodoItem(item)).filter((item) => item.label);
  const checked = {};
  items.forEach((item) => {
    if (bucket?.checked?.[item.id]) {
      checked[item.id] = true;
    }
  });
  return { items, checked };
}

function saveScheduleDayLanes(lanes, dateKeyValue) {
  let saved = true;
  SCHEDULE_DAY_TODO_LANES.forEach((lane) => {
    const ok = scheduleDayLaneSaver(lane)(packScheduleDayLane(lanes[lane]), dateKeyValue);
    saved = saved && ok !== false;
  });
  return saved;
}

function scheduleDayLaneFlat(lanes) {
  return SCHEDULE_DAY_TODO_LANES.flatMap((lane) =>
    (lanes[lane]?.items || []).map((item) => ({
      lane,
      item,
      done: Boolean(lanes[lane].checked?.[item.id]),
    })),
  );
}

function applyScheduleDayLaneFlat(flat) {
  const next = emptyScheduleDayLanes();
  flat.forEach((entry) => {
    const lane = SCHEDULE_DAY_TODO_LANES.includes(entry.lane) ? entry.lane : "basic";
    next[lane].items.push(entry.item);
    if (entry.done) {
      next[lane].checked[entry.item.id] = true;
    }
  });
  return next;
}

function findScheduleDayDraftEntry(itemId) {
  if (!scheduleDayTodoDraft) {
    return null;
  }
  const flat = scheduleDayLaneFlat(scheduleDayTodoDraft);
  return flat.find((entry) => entry.item.id === itemId) || null;
}

function flushScheduleDayTodos() {
  if (!scheduleDayTodoLoadedDate) {
    return;
  }
  if (scheduleDayTodoEditMode && scheduleDayTodoDraft?.basic) {
    syncScheduleDayTodoDraftFromDom();
    saveScheduleDayLanes(scheduleDayTodoDraft, scheduleDayTodoLoadedDate);
    scheduleDayTodoEditMode = false;
    scheduleDayTodoDraft = null;
    updateScheduleDayTodoEditButtons();
  }
}

function viewedScheduleDayTodoKey() {
  return ensureScheduleSelectedDateKey();
}

function viewedHealthMealKey() {
  if (!healthMealDateKey) {
    healthMealDateKey = dateKey(todayDate());
  }
  return healthMealDateKey;
}

function currentScheduleDayLanes() {
  if (scheduleDayTodoEditMode && scheduleDayTodoDraft?.basic) {
    return scheduleDayTodoDraft;
  }
  return loadScheduleDayLanes(viewedScheduleDayTodoKey());
}

function updateScheduleDayTodoEditButtons() {
  syncScheduleTodoActionButtons(
    scheduleDayTodoAddBtn,
    scheduleDayTodoEditBtn,
    scheduleDayTodoSaveBtn,
    scheduleDayTodoEditMode,
  );
}

function closeScheduleDayTodoMove() {
  scheduleDayTodoMoveItemId = "";
  if (scheduleDayTodoMove) {
    scheduleDayTodoMove.hidden = true;
  }
}

function syncScheduleDayTodoDraftFromDom() {
  if (!scheduleDayTodoEditMode || !scheduleDayTodoDraft?.basic || !scheduleDayTodoList) {
    return;
  }
  const labels = new Map();
  scheduleDayTodoList.querySelectorAll(".clean-item__input").forEach((input) => {
    const id = input.dataset.itemId;
    if (!id) {
      return;
    }
    labels.set(id, String(input.value || ""));
  });
  SCHEDULE_DAY_TODO_LANES.forEach((lane) => {
    scheduleDayTodoDraft[lane].items = scheduleDayTodoDraft[lane].items.map((item) => ({
      ...item,
      label: labels.has(item.id) ? labels.get(item.id) : item.label,
    }));
  });
}

function focusScheduleDayTodoInput(lane = "basic", { last = false } = {}) {
  const inputs = scheduleDayTodoList?.querySelectorAll(
    `[data-lane="${lane}"] .clean-item__input`,
  );
  const target = last ? inputs?.[inputs.length - 1] : inputs?.[0];
  target?.focus();
  target?.select();
}

function enterScheduleDayTodoEditMode() {
  if (!scheduleDayTodoEditMode || !scheduleDayTodoDraft?.basic) {
    scheduleDayTodoDraft = loadScheduleDayLanes(viewedScheduleDayTodoKey());
  }
  scheduleDayTodoEditMode = true;
  updateScheduleDayTodoEditButtons();
  renderScheduleDayTodoList();
  focusScheduleDayTodoInput("basic");
}

function addScheduleDayTodoItem() {
  closeScheduleDayTodoMove();
  if (!scheduleDayTodoEditMode || !scheduleDayTodoDraft?.basic) {
    scheduleDayTodoDraft = loadScheduleDayLanes(viewedScheduleDayTodoKey());
    scheduleDayTodoEditMode = true;
  } else {
    syncScheduleDayTodoDraftFromDom();
  }
  scheduleDayTodoDraft.basic.items.push({
    id: createScheduleTodoId(),
    label: "새 할 일",
  });
  updateScheduleDayTodoEditButtons();
  renderScheduleDayTodoList();
  focusScheduleDayTodoInput("basic", { last: true });
}

function saveScheduleDayTodosFromEditor() {
  if (!scheduleDayTodoEditMode || !scheduleDayTodoDraft?.basic) {
    showToast("수정을 누른 뒤 저장해 주세요");
    return;
  }
  syncScheduleDayTodoDraftFromDom();
  const key = scheduleDayTodoLoadedDate || viewedScheduleDayTodoKey();
  if (!saveScheduleDayLanes(scheduleDayTodoDraft, key)) {
    return;
  }
  scheduleDayTodoDraft = null;
  scheduleDayTodoEditMode = false;
  scheduleDayTodoLoadedDate = key;
  closeScheduleDayTodoMove();
  updateScheduleDayTodoEditButtons();
  renderScheduleDayTodoList();
  showToast(`${parseDateKey(key).getDate()}일 할 일을 저장했습니다`);
}

function setScheduleDayTodoChecked(lane, itemId, done) {
  const key = scheduleDayTodoLoadedDate || viewedScheduleDayTodoKey();
  const bucket = cloneScheduleTodoBucket(scheduleDayLaneGetter(lane)(key));
  if (done) {
    bucket.checked[itemId] = true;
  } else {
    delete bucket.checked[itemId];
  }
  scheduleDayLaneSaver(lane)(bucket, key);
  scheduleDayTodoLoadedDate = key;
}

function removeScheduleDayTodoDraftItem(itemId) {
  if (!scheduleDayTodoDraft?.basic) {
    return;
  }
  syncScheduleDayTodoDraftFromDom();
  SCHEDULE_DAY_TODO_LANES.forEach((lane) => {
    scheduleDayTodoDraft[lane].items = scheduleDayTodoDraft[lane].items.filter(
      (item) => item.id !== itemId,
    );
    delete scheduleDayTodoDraft[lane].checked[itemId];
  });
  if (scheduleDayTodoMoveItemId === itemId) {
    closeScheduleDayTodoMove();
  }
  renderScheduleDayTodoList();
}

function reorderScheduleDayTodoDraft(fromId, toId) {
  if (!scheduleDayTodoEditMode || !scheduleDayTodoDraft?.basic) {
    return;
  }
  if (!fromId || !toId || fromId === toId) {
    return;
  }
  syncScheduleDayTodoDraftFromDom();
  const flat = scheduleDayLaneFlat(scheduleDayTodoDraft);
  const fromIndex = flat.findIndex((entry) => entry.item.id === fromId);
  const toIndex = flat.findIndex((entry) => entry.item.id === toId);
  if (fromIndex < 0 || toIndex < 0) {
    return;
  }
  const targetLane = flat[toIndex].lane;
  const [moved] = flat.splice(fromIndex, 1);
  moved.lane = targetLane;
  const nextIndex = flat.findIndex((entry) => entry.item.id === toId);
  flat.splice(nextIndex < 0 ? flat.length : nextIndex, 0, moved);
  scheduleDayTodoDraft = applyScheduleDayLaneFlat(flat);
  renderScheduleDayTodoList();
}

function moveScheduleDayTodoToLane(fromId, lane, { atStart = false } = {}) {
  if (!scheduleDayTodoEditMode || !scheduleDayTodoDraft?.basic || !fromId) {
    return;
  }
  if (!SCHEDULE_DAY_TODO_LANES.includes(lane)) {
    return;
  }
  syncScheduleDayTodoDraftFromDom();
  const flat = scheduleDayLaneFlat(scheduleDayTodoDraft);
  const fromIndex = flat.findIndex((entry) => entry.item.id === fromId);
  if (fromIndex < 0) {
    return;
  }
  const [moved] = flat.splice(fromIndex, 1);
  moved.lane = lane;
  let insertAt = flat.findIndex((entry) => entry.lane === lane);
  if (!atStart) {
    let last = -1;
    flat.forEach((entry, index) => {
      if (entry.lane === lane) {
        last = index;
      }
    });
    insertAt = last >= 0 ? last + 1 : insertAt;
  }
  if (insertAt < 0) {
    const laneIndex = SCHEDULE_DAY_TODO_LANES.indexOf(lane);
    insertAt = flat.findIndex(
      (entry) => SCHEDULE_DAY_TODO_LANES.indexOf(entry.lane) > laneIndex,
    );
  }
  if (insertAt < 0) {
    insertAt = flat.length;
  }
  flat.splice(insertAt, 0, moved);
  scheduleDayTodoDraft = applyScheduleDayLaneFlat(flat);
  renderScheduleDayTodoList();
}

function placeScheduleDayTodoMove(anchor) {
  if (!scheduleDayTodoMove || !anchor) {
    return;
  }
  const rect = anchor.getBoundingClientRect();
  const width = Math.min(280, window.innerWidth - 24);
  let left = rect.right - width;
  left = Math.max(12, Math.min(left, window.innerWidth - width - 12));
  let top = rect.bottom + 8;
  scheduleDayTodoMove.hidden = false;
  const height = scheduleDayTodoMove.offsetHeight || 340;
  if (top + height > window.innerHeight - 12) {
    top = Math.max(12, rect.top - height - 8);
  }
  scheduleDayTodoMove.style.left = `${left}px`;
  scheduleDayTodoMove.style.top = `${top}px`;
}

function renderScheduleDayTodoMoveCalendar() {
  if (!scheduleDayTodoMoveGrid || !scheduleDayTodoMoveLabel) {
    return;
  }
  scheduleDayTodoMoveLabel.textContent = `${scheduleDayTodoMoveYear}년 ${scheduleDayTodoMoveMonth + 1}월`;
  scheduleDayTodoMoveGrid.replaceChildren();
  const today = todayDate();
  const startWeekday = new Date(scheduleDayTodoMoveYear, scheduleDayTodoMoveMonth, 1).getDay();
  const totalDays = daysInMonth(scheduleDayTodoMoveYear, scheduleDayTodoMoveMonth);
  for (let i = 0; i < startWeekday; i += 1) {
    const pad = document.createElement("span");
    scheduleDayTodoMoveGrid.appendChild(pad);
  }
  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(scheduleDayTodoMoveYear, scheduleDayTodoMoveMonth, day, 12);
    const key = dateKey(date);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-todo-move__day";
    button.textContent = String(day);
    if (sameDay(date, today)) {
      button.classList.add("is-today");
    }
    if (key === scheduleDayTodoMoveKey) {
      button.classList.add("is-selected");
    }
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      scheduleDayTodoMoveKey = key;
      renderScheduleDayTodoMoveCalendar();
    });
    scheduleDayTodoMoveGrid.appendChild(button);
  }
}

function openScheduleDayTodoMove(itemId, anchor) {
  syncScheduleDayTodoDraftFromDom();
  const item = findScheduleDayDraftEntry(itemId)?.item;
  if (!item || !String(item.label || "").trim()) {
    showToast("할 일을 입력한 뒤 이동해 주세요");
    return;
  }
  scheduleDayTodoMoveItemId = itemId;
  const viewed = parseDateKey(viewedScheduleDayTodoKey());
  scheduleDayTodoMoveYear = viewed.getFullYear();
  scheduleDayTodoMoveMonth = viewed.getMonth();
  scheduleDayTodoMoveKey = viewedScheduleDayTodoKey();
  renderScheduleDayTodoMoveCalendar();
  placeScheduleDayTodoMove(anchor);
}

function shiftScheduleDayTodoMoveMonth(delta) {
  const next = new Date(scheduleDayTodoMoveYear, scheduleDayTodoMoveMonth + delta, 1);
  scheduleDayTodoMoveYear = next.getFullYear();
  scheduleDayTodoMoveMonth = next.getMonth();
  renderScheduleDayTodoMoveCalendar();
}

function confirmScheduleDayTodoMove() {
  if (!scheduleDayTodoEditMode || !scheduleDayTodoDraft?.basic || !scheduleDayTodoMoveItemId) {
    closeScheduleDayTodoMove();
    return;
  }
  syncScheduleDayTodoDraftFromDom();
  const entry = findScheduleDayDraftEntry(scheduleDayTodoMoveItemId);
  if (!entry) {
    closeScheduleDayTodoMove();
    return;
  }
  const label = String(entry.item.label || "").trim();
  if (!label) {
    showToast("할 일을 입력한 뒤 이동해 주세요");
    return;
  }
  const fromKey = scheduleDayTodoLoadedDate || viewedScheduleDayTodoKey();
  if (scheduleDayTodoMoveKey === fromKey) {
    closeScheduleDayTodoMove();
    showToast("이미 이 날짜의 할 일입니다");
    return;
  }
  const movedItem = copyTodoItem(entry.item, label);
  const done = entry.done;
  SCHEDULE_DAY_TODO_LANES.forEach((lane) => {
    scheduleDayTodoDraft[lane].items = scheduleDayTodoDraft[lane].items.filter(
      (item) => item.id !== movedItem.id,
    );
    delete scheduleDayTodoDraft[lane].checked[movedItem.id];
    const stored = cloneScheduleTodoBucket(scheduleDayLaneGetter(lane)(fromKey));
    if (!stored.items.some((item) => item.id === movedItem.id)) {
      return;
    }
    stored.items = stored.items.filter((item) => item.id !== movedItem.id);
    delete stored.checked[movedItem.id];
    scheduleDayLaneSaver(lane)(stored, fromKey);
  });

  const target = cloneScheduleTodoBucket(scheduleDayLaneGetter(entry.lane)(scheduleDayTodoMoveKey));
  target.items = target.items.filter((item) => item.id !== movedItem.id);
  target.items.push(movedItem);
  if (done) {
    target.checked[movedItem.id] = true;
  } else {
    delete target.checked[movedItem.id];
  }
  const movedKey = scheduleDayTodoMoveKey;
  if (scheduleDayLaneSaver(entry.lane)(target, movedKey) === false) {
    return;
  }
  closeScheduleDayTodoMove();
  renderScheduleDayTodoList();
  const moved = parseDateKey(movedKey);
  showToast(`${moved.getMonth() + 1}월 ${moved.getDate()}일로 이동했습니다`);
}

function bindScheduleDayTodoDrag(row, itemId) {
  const handle = row.querySelector(".clean-item__drag");
  if (!handle) {
    return;
  }
  const clearDragState = () => {
    row.draggable = false;
    row.classList.remove("is-dragging");
    scheduleDayTodoList
      ?.querySelectorAll(".is-drag-over")
      .forEach((item) => item.classList.remove("is-drag-over"));
  };
  handle.addEventListener("pointerdown", () => {
    row.draggable = true;
  });
  handle.addEventListener("pointerup", clearDragState);
  handle.addEventListener("pointercancel", clearDragState);
  row.addEventListener("dragstart", (event) => {
    if (!row.draggable) {
      event.preventDefault();
      return;
    }
    row.classList.add("is-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", itemId);
    try {
      event.dataTransfer.setDragImage(row, 12, 12);
    } catch {
      // Some browsers reject a custom drag image.
    }
  });
  row.addEventListener("dragend", clearDragState);
  row.addEventListener("dragover", (event) => {
    if (!scheduleDayTodoEditMode) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = "move";
    row.classList.add("is-drag-over");
  });
  row.addEventListener("dragleave", () => {
    row.classList.remove("is-drag-over");
  });
  row.addEventListener("drop", (event) => {
    event.preventDefault();
    event.stopPropagation();
    row.classList.remove("is-drag-over");
    reorderScheduleDayTodoDraft(event.dataTransfer.getData("text/plain"), itemId);
  });
}

function bindScheduleDayLaneDrop(zone, lane, { atStart = false } = {}) {
  zone.addEventListener("dragover", (event) => {
    if (!scheduleDayTodoEditMode) {
      return;
    }
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    zone.classList.add("is-drag-over");
  });
  zone.addEventListener("dragleave", () => {
    zone.classList.remove("is-drag-over");
  });
  zone.addEventListener("drop", (event) => {
    const element = event.target instanceof Element ? event.target : event.target?.parentElement;
    if (element && element !== zone && element.closest(".clean-item, .day-todo-divider")) {
      return;
    }
    event.preventDefault();
    zone.classList.remove("is-drag-over");
    moveScheduleDayTodoToLane(event.dataTransfer.getData("text/plain"), lane, { atStart });
  });
}

function renderScheduleDayTodoList() {
  if (!scheduleDayTodoList || !scheduleDayTodoCount || !scheduleDayTodoTitle) {
    return;
  }
  const viewKey = viewedScheduleDayTodoKey();
  if (scheduleDayTodoLoadedDate && scheduleDayTodoLoadedDate !== viewKey) {
    flushScheduleDayTodos();
    closeScheduleDayTodoMove();
  }
  if (!scheduleDayTodoEditMode) {
    scheduleDayTodoLoadedDate = viewKey;
  } else if (!scheduleDayTodoLoadedDate) {
    scheduleDayTodoLoadedDate = viewKey;
  }
  const lanes = currentScheduleDayLanes();
  const flat = scheduleDayLaneFlat(lanes);
  const doneCount = flat.filter((entry) => entry.done).length;
  const viewed = parseDateKey(viewKey);
  scheduleDayTodoTitle.textContent = sameDay(viewed, todayDate())
    ? "오늘 할 일"
    : `${viewed.getDate()}일 할 일`;
  scheduleDayTodoCount.textContent = `${doneCount}/${flat.length}`;
  scheduleDayTodoList.replaceChildren();

  const laneLabels = { dev: "개발", language: "언어" };
  SCHEDULE_DAY_TODO_LANES.forEach((lane) => {
    if (lane !== "basic") {
      const divider = document.createElement("div");
      divider.className = "day-todo-divider";
      divider.dataset.lane = lane;
      divider.textContent = laneLabels[lane];
      if (scheduleDayTodoEditMode) {
        bindScheduleDayLaneDrop(divider, lane, { atStart: true });
      }
      scheduleDayTodoList.appendChild(divider);
    }
    const zone = document.createElement("div");
    zone.className = "day-todo-lane";
    zone.dataset.lane = lane;
    if (scheduleDayTodoEditMode) {
      zone.classList.add("is-editing");
      bindScheduleDayLaneDrop(zone, lane);
    }
    lanes[lane].items.forEach((item) => {
      const done = Boolean(lanes[lane].checked?.[item.id]);
      if (scheduleDayTodoEditMode) {
        const row = document.createElement("div");
        row.className = "clean-item is-editing has-day-actions has-day-sort is-sortable";
        row.dataset.itemId = item.id;
        if (done) {
          row.classList.add("is-done");
        }
        const handle = document.createElement("button");
        handle.type = "button";
        handle.className = "clean-item__drag";
        handle.setAttribute("aria-label", "드래그해서 순서와 구분 변경");
        handle.title = "드래그해서 순서와 구분 변경";
        handle.innerHTML = '<span class="clean-item__drag-dots" aria-hidden="true"></span>';
        const input = document.createElement("input");
        input.type = "text";
        input.className = "clean-item__input";
        input.dataset.itemId = item.id;
        input.value = item.label;
        input.maxLength = 40;
        input.setAttribute("aria-label", "할 일 이름");
        input.addEventListener("mousedown", (event) => {
          event.stopPropagation();
        });
        const move = document.createElement("button");
        move.type = "button";
        move.className = "day-todo-move-btn";
        move.dataset.dayTodoMove = item.id;
        move.textContent = "이동";
        move.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          openScheduleDayTodoMove(item.id, move);
        });
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "clean-item__remove";
        remove.setAttribute("aria-label", "할 일 삭제");
        remove.textContent = "×";
        remove.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          removeScheduleDayTodoDraftItem(item.id);
        });
        row.append(handle, input, move, remove);
        bindScheduleDayTodoDrag(row, item.id);
        zone.appendChild(row);
        return;
      }
      const box = document.createElement("span");
      box.className = "clean-item__box";
      box.setAttribute("aria-hidden", "true");
      box.textContent = done ? "✓" : "";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "clean-item";
      if (done) {
        button.classList.add("is-done");
      }
      button.setAttribute("aria-pressed", done ? "true" : "false");
      const label = document.createElement("span");
      label.className = "clean-item__label";
      label.textContent = item.label;
      button.append(box, label);
      button.addEventListener("click", () => {
        setScheduleDayTodoChecked(lane, item.id, !done);
        renderScheduleDayTodoList();
      });
      zone.appendChild(button);
    });
    scheduleDayTodoList.appendChild(zone);
  });
}

function scheduleMealSlot(slotId) {
  return SCHEDULE_MEAL_SLOTS.find((slot) => slot.id === slotId) || null;
}

function normalizeScheduleMealItem(raw) {
  if (!raw || typeof raw !== "object" || typeof raw.id !== "string" || !raw.id) {
    return null;
  }
  const slot = scheduleMealSlot(raw.slot)?.id || "";
  const text = typeof raw.text === "string" ? raw.text.replace(/\s+/g, " ").trim() : "";
  return { id: raw.id, slot, text };
}

function normalizeScheduleMealList(raw) {
  return personalHomeArray(raw).map(normalizeScheduleMealItem).filter(Boolean);
}

function normalizeScheduleMealMap(raw) {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const next = {};
  Object.keys(source).forEach((key) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) {
      return;
    }
    next[key] = normalizeScheduleMealList(source[key]);
  });
  return next;
}

function loadScheduleMealMap() {
  return normalizeScheduleMealMap(readStoredObject(SCHEDULE_MEALS_KEY));
}

function saveScheduleMealMap(map) {
  return writeJson(SCHEDULE_MEALS_KEY, normalizeScheduleMealMap(map));
}

function mealsForDate(dateKeyValue) {
  return normalizeScheduleMealList(loadScheduleMealMap()[dateKeyValue]);
}

function collectScheduleMealsForSync() {
  const map = { ...loadScheduleMealMap() };
  if (scheduleMealEditMode && scheduleMealLoadedDate && Array.isArray(scheduleMealDraft)) {
    syncScheduleMealDraftFromDom();
    map[scheduleMealLoadedDate] = normalizeScheduleMealList(scheduleMealDraft);
  }
  return map;
}

function syncScheduleMealDraftFromDom() {
  if (!scheduleMealEditMode || !Array.isArray(scheduleMealDraft) || !scheduleMealList) {
    return;
  }
  scheduleMealList.querySelectorAll("[data-meal-id]").forEach((row) => {
    const item = scheduleMealDraft.find((entry) => entry.id === row.dataset.mealId);
    const input = row.querySelector("textarea");
    if (!item || !input) {
      return;
    }
    item.text = input.value;
  });
}

function persistScheduleMealDraft() {
  if (!scheduleMealEditMode || !scheduleMealLoadedDate || !Array.isArray(scheduleMealDraft)) {
    return true;
  }
  syncScheduleMealDraftFromDom();
  const map = { ...loadScheduleMealMap() };
  map[scheduleMealLoadedDate] = normalizeScheduleMealList(scheduleMealDraft).filter(
    (item) => item.slot && item.text,
  );
  return saveScheduleMealMap(map);
}

function flushScheduleMeals() {
  if (!scheduleMealEditMode || !scheduleMealLoadedDate || !Array.isArray(scheduleMealDraft)) {
    return;
  }
  persistScheduleMealDraft();
  scheduleMealEditMode = false;
  scheduleMealDraft = null;
}

function currentScheduleMeals() {
  if (scheduleMealEditMode && Array.isArray(scheduleMealDraft)) {
    return scheduleMealDraft;
  }
  return mealsForDate(viewedHealthMealKey());
}

function selectHealthMealDate(nextKey) {
  if (!nextKey) {
    return;
  }
  if (scheduleMealEditMode) {
    if (!persistScheduleMealDraft()) {
      showToast("식사 저장에 실패했습니다");
      return;
    }
    healthMealDateKey = nextKey;
    scheduleMealDraft = mealsForDate(nextKey).map((item) => ({ ...item }));
    scheduleMealLoadedDate = nextKey;
  } else {
    healthMealDateKey = nextKey;
  }
  renderScheduleMealWeek();
  renderScheduleMealList();
  document.querySelectorAll("#healthView .routine-matrix__day[data-date]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.date === nextKey);
  });
}

function renderScheduleMealWeek() {
  const weekEl = document.getElementById("scheduleMealWeek");
  if (!weekEl) {
    return;
  }
  if (!healthViewMonday) {
    healthViewMonday = startOfWeekMonday(todayDate());
  }
  const today = todayDate();
  const selected = viewedHealthMealKey();
  weekEl.replaceChildren();
  weekDateList(healthViewMonday).forEach((day, index) => {
    const key = dateKey(day);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "health-meal-week__day";
    button.dataset.date = key;
    button.setAttribute("aria-label", `${day.getMonth() + 1}월 ${day.getDate()}일 식사`);
    if (sameDay(day, today)) {
      button.classList.add("is-today");
    }
    if (key === selected) {
      button.classList.add("is-selected");
    }
    const dateNum = document.createElement("span");
    dateNum.className = "health-meal-week__date";
    dateNum.textContent = String(day.getDate());
    const weekday = document.createElement("span");
    weekday.className = "health-meal-week__weekday";
    weekday.textContent = ROUTINE_DAY_LABELS[index];
    button.append(dateNum, weekday);
    button.addEventListener("click", () => {
      selectHealthMealDate(key);
    });
    weekEl.appendChild(button);
  });
}

function renderScheduleMealList() {
  if (!scheduleMealList || !scheduleMealTitle) {
    return;
  }
  const viewKey = viewedHealthMealKey();
  if (scheduleMealLoadedDate && scheduleMealLoadedDate !== viewKey) {
    flushScheduleMeals();
  }
  if (!scheduleMealEditMode) {
    scheduleMealLoadedDate = viewKey;
  } else if (!scheduleMealLoadedDate) {
    scheduleMealLoadedDate = viewKey;
  }
  const viewed = parseDateKey(viewKey);
  scheduleMealTitle.textContent = sameDay(viewed, todayDate())
    ? "오늘 식사"
    : `${viewed.getDate()}일 식사`;
  if (scheduleMealAddBtn) {
    scheduleMealAddBtn.hidden = !scheduleMealEditMode;
  }
  setHealthSideEditButton();
  const items = currentScheduleMeals();
  scheduleMealList.replaceChildren();
  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "meal-item";
    row.dataset.mealId = item.id;
    if (scheduleMealEditMode) {
      row.classList.add("is-editing");
      const slots = document.createElement("div");
      slots.className = "meal-item__slots";
      SCHEDULE_MEAL_SLOTS.forEach((slot) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "meal-slot";
        if (item.slot === slot.id) {
          button.classList.add("is-selected");
        }
        button.textContent = slot.emoji;
        button.setAttribute("aria-label", slot.label);
        button.addEventListener("click", () => {
          syncScheduleMealDraftFromDom();
          item.slot = slot.id;
          renderScheduleMealList();
          const input = scheduleMealList.querySelector(
            `[data-meal-id="${item.id}"] textarea`,
          );
          input?.focus();
        });
        slots.appendChild(button);
      });
      const input = document.createElement("textarea");
      input.className = "meal-item__input";
      input.rows = 2;
      input.maxLength = 300;
      input.placeholder = item.slot ? "내용을 입력하세요" : "이모지를 고른 뒤 입력하세요";
      input.value = item.text;
      input.setAttribute("aria-label", "식사 내용");
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "clean-item__remove";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "식사 삭제");
      remove.addEventListener("click", () => {
        syncScheduleMealDraftFromDom();
        scheduleMealDraft = scheduleMealDraft.filter((entry) => entry.id !== item.id);
        renderScheduleMealList();
      });
      row.append(slots, input, remove);
      scheduleMealList.appendChild(row);
      return;
    }
    if (!item.slot || !item.text) {
      return;
    }
    const emoji = document.createElement("span");
    emoji.className = "meal-item__emoji";
    emoji.textContent = scheduleMealSlot(item.slot).emoji;
    const text = document.createElement("span");
    text.className = "meal-item__text";
    text.textContent = item.text;
    row.append(emoji, text);
    scheduleMealList.appendChild(row);
  });
}

function enterScheduleMealEdit() {
  const viewKey = viewedHealthMealKey();
  scheduleMealDraft = mealsForDate(viewKey).map((item) => ({ ...item }));
  scheduleMealLoadedDate = viewKey;
  scheduleMealEditMode = true;
  renderScheduleMealList();
}

function addScheduleMealItem() {
  if (!scheduleMealEditMode) {
    return;
  }
  syncScheduleMealDraftFromDom();
  scheduleMealDraft.push({
    id: createScheduleTodoId(),
    slot: "",
    text: "",
  });
  renderScheduleMealList();
}

function saveScheduleMealsFromEditor({ silent = false } = {}) {
  if (!scheduleMealEditMode || !Array.isArray(scheduleMealDraft)) {
    return true;
  }
  if (!persistScheduleMealDraft()) {
    if (!silent) {
      showToast("식사 저장에 실패했습니다");
    }
    return false;
  }
  const key = scheduleMealLoadedDate || viewedHealthMealKey();
  scheduleMealDraft = null;
  scheduleMealEditMode = false;
  scheduleMealLoadedDate = key;
  renderScheduleMealList();
  return true;
}

function bingeFoodSlot(slotId) {
  return BINGE_FOOD_SLOTS.find((slot) => slot.id === slotId) || null;
}

function bingeTimeSlot(slotId) {
  return MEAL_TIME_SLOTS.find((slot) => slot.id === slotId) || null;
}

function normalizeHealthBingeItems(raw) {
  return personalHomeArray(raw)
    .filter((item) => item && typeof item === "object" && typeof item.id === "string")
    .map((item) => ({
      id: item.id,
      date: typeof item.date === "string" ? item.date : "",
      food: bingeFoodSlot(item.food) ? item.food : "",
      time: bingeTimeSlot(item.time) ? item.time : "",
      text: typeof item.text === "string" ? item.text.replace(/\s+/g, " ").trim() : "",
    }));
}

function fitHealthMemoInput() {
  const input = document.getElementById("healthMemoInput");
  if (!input || input.hidden) {
    return;
  }
  input.style.height = "auto";
  input.style.height = `${Math.max(input.scrollHeight + 2, 96)}px`;
}

function loadHealthBingeItems() {
  return normalizeHealthBingeItems(readJson(HEALTH_BINGE_KEY, []));
}

function saveHealthBingeItems(items) {
  return writeJson(HEALTH_BINGE_KEY, normalizeHealthBingeItems(items));
}

function healthBingeWeekKeys() {
  if (!healthViewMonday) {
    healthViewMonday = startOfWeekMonday(todayDate());
  }
  return weekDateList(healthViewMonday).map((day) => dateKey(day));
}

function healthBingeItemsForView() {
  if (healthBingeEditMode && healthBingeDraft) {
    return healthBingeDraft;
  }
  const weekKeys = new Set(healthBingeWeekKeys());
  return loadHealthBingeItems().filter((item) => weekKeys.has(item.date));
}

function defaultHealthBingeDate() {
  const weekKeys = healthBingeWeekKeys();
  const selected = viewedHealthMealKey();
  if (weekKeys.includes(selected)) {
    return selected;
  }
  const todayKey = dateKey(todayDate());
  return weekKeys.includes(todayKey) ? todayKey : weekKeys[0];
}

function syncHealthBingeDraftFromDom() {
  if (!healthBingeEditMode || !healthBingeDraft) {
    return;
  }
  const list = document.getElementById("healthBingeList");
  if (!list) {
    return;
  }
  const texts = new Map();
  list.querySelectorAll(".meal-item__input").forEach((input) => {
    if (input.dataset.itemId) {
      texts.set(input.dataset.itemId, String(input.value || ""));
    }
  });
  healthBingeDraft = healthBingeDraft.map((item) => ({
    ...item,
    text: texts.has(item.id) ? texts.get(item.id) : item.text,
  }));
}

function normalizeHealthMemoMap(source) {
  const next = {};
  if (!source || typeof source !== "object" || Array.isArray(source)) {
    return next;
  }
  Object.keys(source).forEach((key) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) {
      return;
    }
    const text = String(source[key] ?? "").replace(/\r\n/g, "\n");
    if (text.trim()) {
      next[key] = text;
    }
  });
  return next;
}

function loadHealthMemoMap() {
  return normalizeHealthMemoMap(readStoredObject(HEALTH_MEMOS_KEY));
}

function saveHealthMemoMap(map) {
  return writeJson(HEALTH_MEMOS_KEY, normalizeHealthMemoMap(map));
}

function collectHealthMemosForSync() {
  const map = { ...loadHealthMemoMap() };
  if (healthMemoEditMode && healthMemoLoadedWeek) {
    const input = document.getElementById("healthMemoInput");
    const text = input ? input.value : healthMemoDraft;
    if (String(text || "").trim()) {
      map[healthMemoLoadedWeek] = String(text || "").replace(/\r\n/g, "\n");
    } else {
      delete map[healthMemoLoadedWeek];
    }
  }
  return normalizeHealthMemoMap(map);
}

function persistHealthMemoDraft() {
  if (!healthMemoEditMode || !healthMemoLoadedWeek) {
    return true;
  }
  const input = document.getElementById("healthMemoInput");
  healthMemoDraft = input ? input.value : healthMemoDraft;
  const map = { ...loadHealthMemoMap() };
  const text = String(healthMemoDraft || "").replace(/\r\n/g, "\n");
  if (text.trim()) {
    map[healthMemoLoadedWeek] = text;
  } else {
    delete map[healthMemoLoadedWeek];
  }
  return saveHealthMemoMap(map);
}

function renderHealthMemo() {
  const textEl = document.getElementById("healthMemoText");
  const emptyEl = document.getElementById("healthMemoEmpty");
  const input = document.getElementById("healthMemoInput");
  if (!textEl || !emptyEl || !input) {
    return;
  }
  const weekKey = viewedHealthWeekKey();
  const stored = loadHealthMemoMap()[weekKey] || "";
  const text = healthMemoEditMode && healthMemoLoadedWeek === weekKey ? healthMemoDraft : stored;
  if (healthMemoEditMode) {
    if (healthMemoLoadedWeek !== weekKey) {
      healthMemoDraft = stored;
      healthMemoLoadedWeek = weekKey;
    }
    input.hidden = false;
    input.value = healthMemoDraft;
    textEl.hidden = true;
    emptyEl.hidden = true;
    fitHealthMemoInput();
    return;
  }
  input.hidden = true;
  const hasText = Boolean(String(text || "").trim());
  textEl.hidden = !hasText;
  textEl.textContent = text;
  emptyEl.hidden = hasText;
}

function enterHealthMemoEdit() {
  const weekKey = viewedHealthWeekKey();
  healthMemoDraft = loadHealthMemoMap()[weekKey] || "";
  healthMemoLoadedWeek = weekKey;
  healthMemoEditMode = true;
  renderHealthMemo();
}

function saveHealthMemoEdit() {
  if (!healthMemoEditMode) {
    return true;
  }
  if (!persistHealthMemoDraft()) {
    return false;
  }
  healthMemoEditMode = false;
  healthMemoDraft = "";
  healthMemoLoadedWeek = "";
  renderHealthMemo();
  return true;
}

function healthSideEditing() {
  return scheduleMealEditMode || healthBingeEditMode || healthMemoEditMode;
}

function setHealthSideEditButton() {
  const button = document.getElementById("healthSideEditBtn");
  if (!button) {
    return;
  }
  const editing = healthSideEditing();
  button.textContent = editing ? "저장" : "수정";
  button.classList.toggle("is-strong", editing);
}

function setHealthBingeButtons() {
  const addBtn = document.getElementById("healthBingeAddBtn");
  if (addBtn) {
    addBtn.hidden = !healthBingeEditMode;
  }
  setHealthSideEditButton();
}

function enterHealthBingeEdit() {
  healthBingeDraft = healthBingeItemsForView().map((item) => ({ ...item }));
  healthBingeEditMode = true;
  setHealthBingeButtons();
  renderHealthBingeList();
}

function addHealthBingeItem() {
  if (!healthBingeEditMode) {
    return;
  }
  syncHealthBingeDraftFromDom();
  healthBingeDraft.push({
    id: `health-binge-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date: defaultHealthBingeDate(),
    food: "",
    time: "",
    text: "",
  });
  renderHealthBingeList();
  const inputs = document.querySelectorAll("#healthBingeList .meal-item__input");
  inputs[inputs.length - 1]?.focus();
}

function persistHealthBingeWeekDraft() {
  if (!healthBingeEditMode) {
    return;
  }
  syncHealthBingeDraftFromDom();
  const weekKeys = new Set(healthBingeWeekKeys());
  const kept = loadHealthBingeItems().filter((item) => !weekKeys.has(item.date));
  const edited = (healthBingeDraft || [])
    .map((item) => ({
      id: item.id,
      date: item.date,
      food: bingeFoodSlot(item.food) ? item.food : "",
      time: bingeTimeSlot(item.time) ? item.time : "",
      text: String(item.text || "").replace(/\s+/g, " ").trim(),
    }))
    .filter((item) => weekKeys.has(item.date) && item.food && item.time && item.text);
  saveHealthBingeItems([...kept, ...edited]);
}

function loadHealthBingeDraftForView() {
  healthBingeDraft = null;
  healthBingeDraft = healthBingeItemsForView().map((item) => ({ ...item }));
}

function saveHealthBingeEdit({ silent = false } = {}) {
  if (!healthBingeEditMode) {
    return;
  }
  persistHealthBingeWeekDraft();
  healthBingeDraft = null;
  healthBingeEditMode = false;
  setHealthBingeButtons();
  if (activeSection === "health") {
    renderHealthBingeList();
  }
  if (!silent) {
    showToast("허용 폭식을 저장했습니다");
  }
}

function enterHealthSideEdit() {
  enterScheduleMealEdit();
  enterHealthBingeEdit();
  enterHealthMemoEdit();
  setHealthSideEditButton();
}

function saveHealthSideEdit({ silent = false } = {}) {
  if (!healthSideEditing()) {
    return;
  }
  if (scheduleMealEditMode && !saveScheduleMealsFromEditor({ silent: true })) {
    return;
  }
  saveHealthBingeEdit({ silent: true });
  if (!saveHealthMemoEdit()) {
    showToast("메모 저장에 실패했습니다");
    return;
  }
  setHealthSideEditButton();
  if (!silent) {
    showToast("저장했습니다");
  }
}

function toggleHealthSideEdit() {
  if (healthSideEditing()) {
    saveHealthSideEdit();
    return;
  }
  enterHealthSideEdit();
}

function healthBingeLine(item) {
  const date = parseDateKey(item.date);
  const weekday = ROUTINE_DAY_LABELS[(date.getDay() + 6) % 7];
  const time = bingeTimeSlot(item.time)?.emoji || "";
  const food = bingeFoodSlot(item.food)?.emoji || "";
  return `${weekday}(${date.getDate()}) ${time} - ${food} ${item.text}`;
}

function renderHealthBingeList() {
  const list = document.getElementById("healthBingeList");
  if (!list) {
    return;
  }
  setHealthBingeButtons();
  const items = healthBingeItemsForView();
  list.replaceChildren();
  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "meal-item";
    row.dataset.itemId = item.id;
    if (!healthBingeEditMode) {
      if (!item.date || !item.food || !item.time || !item.text) {
        return;
      }
      const line = document.createElement("p");
      line.className = "health-binge-line";
      line.textContent = healthBingeLine(item);
      row.appendChild(line);
      list.appendChild(row);
      return;
    }

    row.classList.add("is-editing");
    const days = document.createElement("div");
    days.className = "health-binge-days";
    weekDateList(healthViewMonday || startOfWeekMonday(todayDate())).forEach((day, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "health-binge-day";
      button.textContent = ROUTINE_DAY_LABELS[index];
      button.setAttribute("aria-label", `${day.getMonth() + 1}월 ${day.getDate()}일`);
      if (dateKey(day) === item.date) {
        button.classList.add("is-selected");
      }
      if (sameDay(day, todayDate())) {
        button.classList.add("is-today");
      }
      button.addEventListener("click", () => {
        syncHealthBingeDraftFromDom();
        const current = healthBingeDraft?.find((entry) => entry.id === item.id);
        if (current) {
          current.date = dateKey(day);
        }
        renderHealthBingeList();
      });
      days.appendChild(button);
    });

    const foods = document.createElement("div");
    foods.className = "health-binge-slots";
    BINGE_FOOD_SLOTS.forEach((slot) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "meal-slot";
      button.textContent = slot.emoji;
      button.setAttribute("aria-label", slot.label);
      if (item.food === slot.id) {
        button.classList.add("is-selected");
      }
      button.addEventListener("click", () => {
        syncHealthBingeDraftFromDom();
        const current = healthBingeDraft?.find((entry) => entry.id === item.id);
        if (current) {
          current.food = slot.id;
        }
        renderHealthBingeList();
      });
      foods.appendChild(button);
    });

    const times = document.createElement("div");
    times.className = "health-binge-slots";
    MEAL_TIME_SLOTS.forEach((slot) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "meal-slot";
      button.textContent = slot.emoji;
      button.setAttribute("aria-label", slot.label);
      if (item.time === slot.id) {
        button.classList.add("is-selected");
      }
      button.addEventListener("click", () => {
        syncHealthBingeDraftFromDom();
        const current = healthBingeDraft?.find((entry) => entry.id === item.id);
        if (current) {
          current.time = slot.id;
        }
        renderHealthBingeList();
      });
      times.appendChild(button);
    });

    const input = document.createElement("input");
    input.type = "text";
    input.className = "meal-item__input";
    input.dataset.itemId = item.id;
    input.value = item.text;
    input.maxLength = 40;
    input.placeholder = "항목명";
    input.setAttribute("aria-label", "허용 폭식 항목명");

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "clean-item__remove";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "허용 폭식 삭제");
    remove.addEventListener("click", () => {
      syncHealthBingeDraftFromDom();
      healthBingeDraft = healthBingeDraft.filter((entry) => entry.id !== item.id);
      renderHealthBingeList();
    });

    const divider = document.createElement("span");
    divider.className = "health-binge-divider";
    divider.textContent = "|";
    divider.setAttribute("aria-hidden", "true");

    const picks = document.createElement("div");
    picks.className = "health-binge-picks";
    picks.append(foods, divider, times);

    const nameRow = document.createElement("div");
    nameRow.className = "health-binge-name";
    nameRow.append(input, remove);

    row.append(days, picks, nameRow);
    list.appendChild(row);
  });
}

function scheduleWeekTodoKeyFromDate(dateKeyValue) {
  return dateKey(startOfWeekMonday(parseDateKey(dateKeyValue)));
}

function formatScheduleWeekTodoTitle(weekKey) {
  const week = weekNumberInMajorityMonth(parseDateKey(weekKey)).week;
  return `${week}주차 할 일`;
}

function viewedScheduleWeekTodoKey() {
  return scheduleWeekTodoKeyFromDate(ensureScheduleSelectedDateKey());
}

function loadScheduleWeekTodoMap() {
  return normalizeScheduleDayTodoMap(readStoredObject(SCHEDULE_WEEK_TODOS_KEY));
}

function saveScheduleWeekTodoMap(map) {
  return writeJson(SCHEDULE_WEEK_TODOS_KEY, normalizeScheduleDayTodoMap(map));
}

function getScheduleWeekTodoBucket(weekKey) {
  return normalizeScheduleTodoBucket(loadScheduleWeekTodoMap()[weekKey]);
}

function saveScheduleWeekTodoBucket(bucket, weekKey) {
  const map = { ...loadScheduleWeekTodoMap() };
  map[weekKey] = normalizeScheduleTodoBucket(bucket);
  return saveScheduleWeekTodoMap(map);
}

const scheduleWeekTodoView = {
  get editMode() {
    return scheduleWeekTodoEditMode;
  },
  set editMode(value) {
    scheduleWeekTodoEditMode = value;
  },
  get draft() {
    return scheduleWeekTodoDraft;
  },
  set draft(value) {
    scheduleWeekTodoDraft = value;
  },
  get loadedKey() {
    return scheduleWeekTodoLoadedKey;
  },
  set loadedKey(value) {
    scheduleWeekTodoLoadedKey = value;
  },
  get moveItemId() {
    return scheduleWeekTodoMoveItemId;
  },
  set moveItemId(value) {
    scheduleWeekTodoMoveItemId = value;
  },
  get moveYear() {
    return scheduleWeekTodoMoveYear;
  },
  set moveYear(value) {
    scheduleWeekTodoMoveYear = value;
  },
  get moveMonth() {
    return scheduleWeekTodoMoveMonth;
  },
  set moveMonth(value) {
    scheduleWeekTodoMoveMonth = value;
  },
  get moveKey() {
    return scheduleWeekTodoMoveKey;
  },
  set moveKey(value) {
    scheduleWeekTodoMoveKey = value;
  },
  titleEl: scheduleWeekTodoTitle,
  countEl: scheduleWeekTodoCount,
  listEl: scheduleWeekTodoList,
  addBtn: scheduleWeekTodoAddBtn,
  editBtn: scheduleWeekTodoEditBtn,
  saveBtn: scheduleWeekTodoSaveBtn,
  moveEl: scheduleWeekTodoMove,
  moveLabelEl: scheduleWeekTodoMoveLabel,
  moveGridEl: scheduleWeekTodoMoveGrid,
  viewKey() {
    return viewedScheduleWeekTodoKey();
  },
  anchorDate() {
    return parseDateKey(ensureScheduleSelectedDateKey());
  },
};

const routineWeekTodoView = {
  editMode: false,
  draft: null,
  loadedKey: "",
  moveItemId: "",
  moveYear: 0,
  moveMonth: 0,
  moveKey: "",
  titleEl: routineWeekTodoTitle,
  countEl: routineWeekTodoCount,
  listEl: routineWeekTodoList,
  editBtn: routineWeekTodoEditBtn,
  moveEl: routineWeekTodoMove,
  moveLabelEl: routineWeekTodoMoveLabel,
  moveGridEl: routineWeekTodoMoveGrid,
  viewKey() {
    if (!routineViewMonday) {
      routineViewMonday = startOfWeekMonday();
    }
    return dateKey(routineViewMonday);
  },
  anchorDate() {
    if (!routineViewMonday) {
      routineViewMonday = startOfWeekMonday();
    }
    return routineViewMonday;
  },
};

function peerWeekTodoView(view) {
  return view === routineWeekTodoView ? scheduleWeekTodoView : routineWeekTodoView;
}

function resetRoutineWeekTodoEditor() {
  routineWeekTodoView.editMode = false;
  routineWeekTodoView.draft = null;
  routineWeekTodoView.loadedKey = "";
  routineWeekTodoView.moveItemId = "";
  if (routineWeekTodoView.moveEl) {
    routineWeekTodoView.moveEl.hidden = true;
  }
  routineWeekTodoView.editBtn?.classList.remove("is-active");
}

function captureWeekTodoDraft(map, view) {
  if (!view?.loadedKey || !view.editMode || !view.draft) {
    return;
  }
  syncWeekTodoEditors(view);
  map[view.loadedKey] = normalizeScheduleTodoBucket(view.draft);
}

function updateWeekTodoEditButtons(view) {
  if (view.addBtn || view.saveBtn) {
    syncScheduleTodoActionButtons(view.addBtn, view.editBtn, view.saveBtn, view.editMode);
    return;
  }
  view.editBtn?.classList.toggle("is-active", view.editMode);
}

function closeWeekTodoMove(view) {
  view.moveItemId = "";
  if (view.moveEl) {
    view.moveEl.hidden = true;
  }
}

function syncWeekTodoDraftFromDom(view) {
  if (!view.editMode || !view.draft || !view.listEl) {
    return;
  }
  const labels = new Map();
  view.listEl.querySelectorAll(".clean-item__input").forEach((input) => {
    const id = input.dataset.itemId;
    if (id) {
      labels.set(id, String(input.value || ""));
    }
  });
  view.draft.items = view.draft.items.map((item) => ({
    ...item,
    label: labels.has(item.id) ? labels.get(item.id) : item.label,
  }));
}

function syncWeekTodoEditors(view) {
  const peer = peerWeekTodoView(view);
  const shared = Boolean(
    view.editMode &&
      view.draft &&
      peer.editMode &&
      peer.loadedKey === view.loadedKey &&
      peer.draft === view.draft,
  );
  const activeList = document.activeElement?.closest?.(".clean-list");
  if (shared && activeList === view.listEl) {
    syncWeekTodoDraftFromDom(peer);
    syncWeekTodoDraftFromDom(view);
    return;
  }
  if (shared && activeList === peer.listEl) {
    syncWeekTodoDraftFromDom(view);
    syncWeekTodoDraftFromDom(peer);
    return;
  }
  syncWeekTodoDraftFromDom(view);
  if (shared) {
    syncWeekTodoDraftFromDom(peer);
  }
}

function mirrorWeekTodoInputs(view) {
  const peer = peerWeekTodoView(view);
  if (!view.listEl || !peer.listEl || !view.draft || peer.draft !== view.draft) {
    return;
  }
  const values = new Map();
  view.listEl.querySelectorAll(".clean-item__input").forEach((input) => {
    if (input.dataset.itemId) {
      values.set(input.dataset.itemId, input.value);
    }
  });
  peer.listEl.querySelectorAll(".clean-item__input").forEach((input) => {
    if (input === document.activeElement || !values.has(input.dataset.itemId)) {
      return;
    }
    input.value = values.get(input.dataset.itemId);
  });
}

function flushWeekTodo(view) {
  if (!view.loadedKey) {
    view.editMode = false;
    view.draft = null;
    updateWeekTodoEditButtons(view);
    return;
  }
  const peer = peerWeekTodoView(view);
  const shared = Boolean(
    view.editMode &&
      view.draft &&
      peer.editMode &&
      peer.loadedKey === view.loadedKey &&
      peer.draft === view.draft,
  );
  if (view.editMode && view.draft) {
    syncWeekTodoEditors(view);
    saveScheduleWeekTodoBucket(view.draft, view.loadedKey);
  }
  view.editMode = false;
  view.draft = null;
  updateWeekTodoEditButtons(view);
  if (shared) {
    peer.editMode = false;
    peer.draft = null;
    updateWeekTodoEditButtons(peer);
  }
}

function renderBothWeekTodoLists() {
  renderWeekTodoList(scheduleWeekTodoView);
  renderWeekTodoList(routineWeekTodoView);
}

function updateScheduleWeekTodoEditButtons() {
  updateWeekTodoEditButtons(scheduleWeekTodoView);
}

function closeScheduleWeekTodoMove() {
  closeWeekTodoMove(scheduleWeekTodoView);
}

function closeRoutineWeekTodoMove() {
  closeWeekTodoMove(routineWeekTodoView);
}

function syncScheduleWeekTodoDraftFromDom() {
  syncWeekTodoDraftFromDom(scheduleWeekTodoView);
}

function flushScheduleWeekTodos() {
  flushWeekTodo(scheduleWeekTodoView);
}

function flushRoutineWeekTodos() {
  flushWeekTodo(routineWeekTodoView);
}

function renderWeekTodoMoveCalendar(view) {
  if (!view.moveGridEl || !view.moveLabelEl) {
    return;
  }
  view.moveLabelEl.textContent = `${view.moveYear}년 ${view.moveMonth + 1}월`;
  view.moveGridEl.replaceChildren();
  const today = todayDate();
  const startWeekday = new Date(view.moveYear, view.moveMonth, 1).getDay();
  const totalDays = daysInMonth(view.moveYear, view.moveMonth);
  for (let i = 0; i < startWeekday; i += 1) {
    view.moveGridEl.appendChild(document.createElement("span"));
  }
  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(view.moveYear, view.moveMonth, day, 12);
    const key = dateKey(date);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-todo-move__day";
    button.textContent = String(day);
    if (sameDay(date, today)) {
      button.classList.add("is-today");
    }
    if (key === view.moveKey) {
      button.classList.add("is-selected");
    }
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      view.moveKey = key;
      renderWeekTodoMoveCalendar(view);
    });
    view.moveGridEl.appendChild(button);
  }
}

function renderScheduleWeekTodoMoveCalendar() {
  renderWeekTodoMoveCalendar(scheduleWeekTodoView);
}

function openWeekTodoMove(view, itemId, anchor) {
  syncWeekTodoEditors(view);
  const item = view.draft?.items.find((entry) => entry.id === itemId);
  if (!item || !String(item.label || "").trim()) {
    showToast("할 일을 입력한 뒤 이동해 주세요");
    return;
  }
  closeWeekTodoMove(peerWeekTodoView(view));
  view.moveItemId = itemId;
  const viewed = view.anchorDate();
  view.moveYear = viewed.getFullYear();
  view.moveMonth = viewed.getMonth();
  view.moveKey = dateKey(viewed);
  renderWeekTodoMoveCalendar(view);
  placeFloatingPanel(view.moveEl, anchor);
}

function openScheduleWeekTodoMove(itemId, anchor) {
  openWeekTodoMove(scheduleWeekTodoView, itemId, anchor);
}

function shiftWeekTodoMoveMonth(view, delta) {
  const next = new Date(view.moveYear, view.moveMonth + delta, 1);
  view.moveYear = next.getFullYear();
  view.moveMonth = next.getMonth();
  renderWeekTodoMoveCalendar(view);
}

function shiftScheduleWeekTodoMoveMonth(delta) {
  shiftWeekTodoMoveMonth(scheduleWeekTodoView, delta);
}

function confirmWeekTodoMove(view) {
  if (!view.editMode || !view.draft || !view.moveItemId) {
    closeWeekTodoMove(view);
    return;
  }
  syncWeekTodoEditors(view);
  const item = view.draft.items.find((entry) => entry.id === view.moveItemId);
  if (!item) {
    closeWeekTodoMove(view);
    return;
  }
  const label = String(item.label || "").trim();
  if (!label) {
    showToast("할 일을 입력한 뒤 이동해 주세요");
    return;
  }
  const fromKey = view.loadedKey || view.viewKey();
  const targetKey = scheduleWeekTodoKeyFromDate(view.moveKey);
  if (targetKey === fromKey) {
    closeWeekTodoMove(view);
    showToast("이미 이 주의 할 일입니다");
    return;
  }
  const done = Boolean(view.draft.checked?.[item.id]);
  view.draft.items = view.draft.items.filter((entry) => entry.id !== item.id);
  delete view.draft.checked[item.id];
  const saved = cloneScheduleTodoBucket(getScheduleWeekTodoBucket(fromKey));
  saved.items = saved.items.filter((entry) => entry.id !== item.id);
  delete saved.checked[item.id];
  saveScheduleWeekTodoBucket(saved, fromKey);
  const target = cloneScheduleTodoBucket(getScheduleWeekTodoBucket(targetKey));
  target.items = target.items.filter((entry) => entry.id !== item.id);
  target.items.push(copyTodoItem(item, label));
  if (done) {
    target.checked[item.id] = true;
  } else {
    delete target.checked[item.id];
  }
  if (!saveScheduleWeekTodoBucket(target, targetKey)) {
    return;
  }
  closeWeekTodoMove(view);
  renderBothWeekTodoLists();
  showToast(`${formatScheduleWeekTodoTitle(targetKey)}로 이동했습니다`);
}

function confirmScheduleWeekTodoMove() {
  confirmWeekTodoMove(scheduleWeekTodoView);
}

function joinWeekTodoDraft(view) {
  const key = view.viewKey();
  const peer = peerWeekTodoView(view);
  if (peer.editMode && peer.loadedKey === key && peer.draft) {
    view.draft = peer.draft;
    view.loadedKey = key;
    return;
  }
  if (!view.editMode || !view.draft || view.loadedKey !== key) {
    view.draft = cloneScheduleTodoBucket(getScheduleWeekTodoBucket(key));
    view.loadedKey = key;
  }
}

function focusWeekTodoInput(view, { focusLast = false } = {}) {
  const inputs = view.listEl?.querySelectorAll(".clean-item__input");
  const target = focusLast ? inputs?.[inputs.length - 1] : inputs?.[0];
  target?.focus();
  target?.select();
}

function enterWeekTodoEditMode(view, { focusLast = false } = {}) {
  joinWeekTodoDraft(view);
  view.editMode = true;
  updateWeekTodoEditButtons(view);
  renderBothWeekTodoLists();
  focusWeekTodoInput(view, { focusLast });
}

function enterScheduleWeekTodoEditMode(options) {
  enterWeekTodoEditMode(scheduleWeekTodoView, options);
}

function addWeekTodoItem(view) {
  closeWeekTodoMove(view);
  joinWeekTodoDraft(view);
  view.editMode = true;
  if (view.draft) {
    syncWeekTodoEditors(view);
  }
  view.draft.items.push({
    id: createScheduleTodoId(),
    label: "새 할 일",
  });
  updateWeekTodoEditButtons(view);
  renderBothWeekTodoLists();
  focusWeekTodoInput(view, { focusLast: true });
}

function addScheduleWeekTodoItem() {
  addWeekTodoItem(scheduleWeekTodoView);
}

function saveWeekTodoFromEditor(view) {
  if (!view.editMode || !view.draft) {
    showToast("수정을 누른 뒤 저장해 주세요");
    return;
  }
  syncWeekTodoEditors(view);
  const nextItems = view.draft.items
    .map((item) => copyTodoItem(item))
    .filter((item) => item.label);
  const nextChecked = {};
  nextItems.forEach((item) => {
    if (view.draft.checked?.[item.id]) {
      nextChecked[item.id] = true;
    }
  });
  const key = view.loadedKey || view.viewKey();
  saveScheduleWeekTodoBucket({ items: nextItems, checked: nextChecked }, key);
  const peer = peerWeekTodoView(view);
  view.draft = null;
  view.editMode = false;
  view.loadedKey = key;
  if (peer.loadedKey === key || peer.draft) {
    if (peer.loadedKey === key || peer.viewKey() === key) {
      peer.draft = null;
      peer.editMode = false;
      peer.loadedKey = peer.viewKey();
    }
  }
  closeWeekTodoMove(view);
  closeWeekTodoMove(peer);
  updateWeekTodoEditButtons(view);
  updateWeekTodoEditButtons(peer);
  renderBothWeekTodoLists();
  showToast(`${formatScheduleWeekTodoTitle(key)}을 저장했습니다`);
}

function saveScheduleWeekTodosFromEditor() {
  saveWeekTodoFromEditor(scheduleWeekTodoView);
}

function setWeekTodoChecked(view, itemId, done) {
  const key = view.loadedKey || view.viewKey();
  const peer = peerWeekTodoView(view);
  const live = [view, peer].find((item) => item.editMode && item.loadedKey === key && item.draft);
  const bucket = cloneScheduleTodoBucket(live ? live.draft : getScheduleWeekTodoBucket(key));
  if (done) {
    bucket.checked[itemId] = true;
  } else {
    delete bucket.checked[itemId];
  }
  saveScheduleWeekTodoBucket(bucket, key);
  if (live) {
    live.draft.checked = { ...bucket.checked };
  }
  view.loadedKey = key;
  renderBothWeekTodoLists();
}

function setScheduleWeekTodoChecked(itemId, done) {
  setWeekTodoChecked(scheduleWeekTodoView, itemId, done);
}

function removeWeekTodoDraftItem(view, itemId) {
  if (!view.draft) {
    return;
  }
  syncWeekTodoEditors(view);
  view.draft.items = view.draft.items.filter((item) => item.id !== itemId);
  delete view.draft.checked[itemId];
  if (view.moveItemId === itemId) {
    closeWeekTodoMove(view);
  }
  const peer = peerWeekTodoView(view);
  if (peer.moveItemId === itemId && peer.draft === view.draft) {
    closeWeekTodoMove(peer);
  }
  renderBothWeekTodoLists();
}

function removeScheduleWeekTodoDraftItem(itemId) {
  removeWeekTodoDraftItem(scheduleWeekTodoView, itemId);
}

function renderWeekTodoList(view) {
  if (!view.listEl || !view.countEl || !view.titleEl) {
    return;
  }
  const viewKey = view.viewKey();
  if (view.loadedKey && view.loadedKey !== viewKey) {
    flushWeekTodo(view);
    closeWeekTodoMove(view);
  }
  const peer = peerWeekTodoView(view);
  if (peer.editMode && peer.loadedKey === viewKey && peer.draft) {
    view.editMode = true;
    view.draft = peer.draft;
    view.loadedKey = viewKey;
  } else if (!view.editMode) {
    view.loadedKey = viewKey;
    view.draft = null;
  } else if (!view.loadedKey) {
    view.loadedKey = viewKey;
  }
  updateWeekTodoEditButtons(view);
  const bucket = view.editMode && view.draft
    ? view.draft
    : getScheduleWeekTodoBucket(viewKey);
  const items = bucket.items;
  const doneCount = items.filter((item) => Boolean(bucket.checked[item.id])).length;
  view.titleEl.textContent = formatScheduleWeekTodoTitle(viewKey);
  view.countEl.textContent = `${doneCount}/${items.length}`;
  view.listEl.replaceChildren();
  items.forEach((item) => {
    const done = Boolean(bucket.checked[item.id]);
    if (view.editMode) {
      const row = document.createElement("div");
      row.className = "clean-item is-editing has-day-actions";
      if (done) {
        row.classList.add("is-done");
      }
      const input = document.createElement("input");
      input.type = "text";
      input.className = "clean-item__input";
      input.dataset.itemId = item.id;
      input.value = item.label;
      input.maxLength = 40;
      input.setAttribute("aria-label", "할 일 이름");
      input.addEventListener("input", () => {
        syncWeekTodoDraftFromDom(view);
        mirrorWeekTodoInputs(view);
      });
      const move = document.createElement("button");
      move.type = "button";
      move.className = "day-todo-move-btn";
      move.textContent = "이동";
      move.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        openWeekTodoMove(view, item.id, move);
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "clean-item__remove";
      remove.setAttribute("aria-label", "할 일 삭제");
      remove.textContent = "×";
      remove.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        removeWeekTodoDraftItem(view, item.id);
      });
      row.append(input, move, remove);
      view.listEl.appendChild(row);
      return;
    }
    const box = document.createElement("span");
    box.className = "clean-item__box";
    box.setAttribute("aria-hidden", "true");
    box.textContent = done ? "✓" : "";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "clean-item";
    if (done) {
      button.classList.add("is-done");
    }
    button.setAttribute("aria-pressed", done ? "true" : "false");
    const label = document.createElement("span");
    label.className = "clean-item__label";
    label.textContent = item.label;
    button.append(box, label);
    button.addEventListener("click", () => {
      setWeekTodoChecked(view, item.id, !done);
    });
    view.listEl.appendChild(button);
  });
}

function renderScheduleWeekTodoList() {
  renderBothWeekTodoLists();
}

function refreshScheduleDayTodoForClock() {
  const today = todayDate();
  const todayKey = dateKey(today);
  if (
    selectedScheduleDateKey &&
    scheduleDayTodoLoadedDate === selectedScheduleDateKey &&
    selectedScheduleDateKey !== todayKey
  ) {
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    if (sameDay(parseDateKey(selectedScheduleDateKey), yesterday)) {
      selectedScheduleDateKey = todayKey;
      scheduleViewYear = today.getFullYear();
      scheduleViewMonth = today.getMonth();
      renderScheduleCalendar();
      return;
    }
  }
  renderScheduleDayTodoList();
  renderScheduleDayRecord();
  renderScheduleWeekTodoList();
  if (activeSection === "health") {
    renderScheduleMealList();
  }
}

function startScheduleDayTodoWatcher() {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      refreshScheduleDayTodoForClock();
    }
  });
  const arm = () => {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
    window.setTimeout(() => {
      refreshScheduleDayTodoForClock();
      arm();
    }, Math.max(1000, next.getTime() - now.getTime()));
  };
  arm();
}

function loadScheduleEntries() {
  return readStoredArray(SCHEDULE_ENTRIES_KEY).filter(
    (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
  );
}

function saveScheduleEntries(entries) {
  if (!Array.isArray(entries)) {
    return false;
  }
  const sanitized = entries.filter(
    (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
  );
  return writeJson(SCHEDULE_ENTRIES_KEY, sanitized);
}

function scheduleEntriesForDay(year, monthIndex, day) {
  const key = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
  return loadScheduleEntries().filter((entry) => entry.date === key);
}

function scheduleCategoryById(id) {
  return SCHEDULE_CATEGORIES.find((item) => item.id === id) || null;
}

function primaryScheduleCategory(dayEntries) {
  const latest = dayEntries[dayEntries.length - 1];
  return (
    scheduleCategoryById(latest?.category) ||
    SCHEDULE_CATEGORIES[0]
  );
}

function closeSchedulePickers() {
  if (!scheduleYearPickerPanel) {
    return;
  }
  scheduleYearPickerPanel.hidden = true;
  scheduleMonthPickerPanel.hidden = true;
  scheduleDayPickerPanel.hidden = true;
  if (scheduleCategoryPanel) {
    scheduleCategoryPanel.hidden = true;
  }
}

function syncScheduleCategoryButton() {
  if (!scheduleCategoryDot || !scheduleCategoryLabel) {
    return;
  }
  const category = scheduleCategoryById(selectedScheduleCategory);
  if (!category) {
    scheduleCategoryDot.classList.add("is-empty");
    scheduleCategoryDot.style.background = "";
    scheduleCategoryLabel.textContent = "분류 선택";
    return;
  }
  scheduleCategoryDot.classList.remove("is-empty");
  scheduleCategoryDot.style.background = category.color;
  scheduleCategoryLabel.textContent = category.label;
}

function renderScheduleCategoryPanel() {
  if (!scheduleCategoryPanel) {
    return;
  }
  scheduleCategoryPanel.replaceChildren();
  SCHEDULE_CATEGORIES.forEach((category) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "category-option";
    if (category.id === selectedScheduleCategory) {
      option.classList.add("is-selected");
    }

    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = category.color;

    const label = document.createElement("span");
    label.textContent = category.label;

    option.append(dot, label);
    option.addEventListener("click", () => {
      selectedScheduleCategory = category.id;
      syncScheduleCategoryButton();
      closeSchedulePickers();
    });
    scheduleCategoryPanel.appendChild(option);
  });
}

function syncScheduleDateButtons() {
  if (!scheduleYearPickerBtn) {
    return;
  }
  scheduleYearPickerBtn.textContent = `${scheduleFormDate.getFullYear()}년`;
  scheduleMonthPickerBtn.textContent = `${scheduleFormDate.getMonth() + 1}월`;
  scheduleDayPickerBtn.textContent = `${scheduleFormDate.getDate()}일`;
}

function clampScheduleFormDay() {
  const maxDay = daysInMonth(
    scheduleFormDate.getFullYear(),
    scheduleFormDate.getMonth(),
  );
  if (scheduleFormDate.getDate() > maxDay) {
    scheduleFormDate = new Date(
      scheduleFormDate.getFullYear(),
      scheduleFormDate.getMonth(),
      maxDay,
      12,
    );
  }
}

function renderScheduleYearPanel() {
  const currentYear = new Date().getFullYear();
  scheduleYearPickerPanel.replaceChildren();
  for (let year = currentYear + 1; year >= currentYear - 10; year -= 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${year}년`;
    if (year === scheduleFormDate.getFullYear()) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      scheduleFormDate = new Date(
        year,
        scheduleFormDate.getMonth(),
        scheduleFormDate.getDate(),
        12,
      );
      clampScheduleFormDay();
      syncScheduleDateButtons();
      closeSchedulePickers();
    });
    scheduleYearPickerPanel.appendChild(option);
  }
}

function renderScheduleMonthPanel() {
  scheduleMonthPickerPanel.replaceChildren();
  for (let month = 1; month <= 12; month += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${month}월`;
    if (month === scheduleFormDate.getMonth() + 1) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      scheduleFormDate = new Date(
        scheduleFormDate.getFullYear(),
        month - 1,
        scheduleFormDate.getDate(),
        12,
      );
      clampScheduleFormDay();
      syncScheduleDateButtons();
      closeSchedulePickers();
    });
    scheduleMonthPickerPanel.appendChild(option);
  }
}

function renderScheduleDayPanel() {
  const total = daysInMonth(
    scheduleFormDate.getFullYear(),
    scheduleFormDate.getMonth(),
  );
  scheduleDayPickerPanel.replaceChildren();
  for (let day = 1; day <= total; day += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${day}일`;
    if (day === scheduleFormDate.getDate()) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      scheduleFormDate = new Date(
        scheduleFormDate.getFullYear(),
        scheduleFormDate.getMonth(),
        day,
        12,
      );
      syncScheduleDateButtons();
      closeSchedulePickers();
    });
    scheduleDayPickerPanel.appendChild(option);
  }
}

function toggleSchedulePicker(panel, render) {
  const willOpen = panel.hidden;
  closeSchedulePickers();
  if (!willOpen) {
    return;
  }
  render();
  panel.hidden = false;
}

function getScheduleFormValues() {
  return {
    date: dateKey(scheduleFormDate),
    category: selectedScheduleCategory,
    title: String(scheduleTitleInput?.value || "").trim(),
    detail: String(scheduleDetailInput?.value || "").trim(),
  };
}

function fillScheduleForm(values = null) {
  scheduleFormDate = values?.date ? parseDateKey(values.date) : todayDate();
  if (selectedScheduleDateKey && !values?.date) {
    scheduleFormDate = parseDateKey(selectedScheduleDateKey);
  }
  selectedScheduleCategory = values?.category || "";
  scheduleTitleInput.value = values?.title || "";
  scheduleDetailInput.value = values?.detail || "";
  syncScheduleDateButtons();
  syncScheduleCategoryButton();
  closeSchedulePickers();
}

function openScheduleForm(values = null, entryId = null) {
  editingScheduleEntryId = entryId;
  fillScheduleForm(values);
  homeHeader.hidden = true;
  scheduleView.hidden = true;
  scheduleFormView.hidden = false;
  scheduleActions.classList.add("is-hidden");
  headerActions.classList.add("is-empty");
  scheduleTitleInput.focus();
}

function closeScheduleEditSheet() {
  if (!scheduleEditSheet) {
    return;
  }
  scheduleEditSheet.hidden = true;
}

function renderScheduleEditList() {
  if (!scheduleEditList) {
    return;
  }
  const year = scheduleFormDate.getFullYear();
  const monthIndex = scheduleFormDate.getMonth();
  const monthEntries = scheduleEntriesInMonth(year, monthIndex);

  if (scheduleEditSheetTitle) {
    scheduleEditSheetTitle.textContent = `${year}년 ${monthIndex + 1}월 일정`;
  }

  scheduleEditList.replaceChildren();
  if (!monthEntries.length) {
    const empty = document.createElement("p");
    empty.className = "draft-empty";
    empty.textContent = "이 달에 저장된 일정이 없습니다";
    scheduleEditList.appendChild(empty);
    return;
  }

  monthEntries.forEach((entry) => {
    const dayNumber = Number(String(entry.date || "").slice(-2)) || 0;
    const row = document.createElement("div");
    row.className = "draft-item";

    const loadBtn = document.createElement("button");
    loadBtn.type = "button";
    loadBtn.className = "draft-item__main";
    const title = entry.title || "제목 없음";
    const preview =
      title.length > 28 ? `${title.slice(0, 28)}…` : title;
    const detail = entry.detail
      ? entry.detail.length > 36
        ? `${entry.detail.slice(0, 36)}…`
        : entry.detail
      : "상세 없음";
    loadBtn.innerHTML = `<strong>${dayNumber}일. ${preview}</strong><span>${detail}</span>`;
    loadBtn.addEventListener("click", () => {
      closeScheduleEditSheet();
      openScheduleForm(entry, entry.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "draft-item__delete";
    deleteBtn.textContent = "삭제";
    deleteBtn.addEventListener("click", () => {
      if (!window.confirm("이 일정을 삭제할까요?")) {
        return;
      }
      saveScheduleEntries(
        loadScheduleEntries().filter((item) => item.id !== entry.id),
      );
      showToast("일정을 삭제했습니다");
      if (editingScheduleEntryId === entry.id) {
        editingScheduleEntryId = null;
        fillScheduleForm(null);
      }
      renderScheduleEditList();
      renderScheduleCalendar();
    });

    row.append(loadBtn, deleteBtn);
    scheduleEditList.appendChild(row);
  });
}

function openScheduleEditSheet() {
  closeSchedulePickers();
  renderScheduleEditList();
  scheduleEditSheet.hidden = false;
}

function closeScheduleForm() {
  editingScheduleEntryId = null;
  closeSchedulePickers();
  closeScheduleEditSheet();
  scheduleFormView.hidden = true;
  homeHeader.hidden = false;
  scheduleView.hidden = false;
  if (activeSection === "schedule") {
    scheduleActions.classList.remove("is-hidden");
    headerActions.classList.remove("is-empty");
  }
  renderScheduleCalendar();
}

function saveScheduleEntry() {
  const values = getScheduleFormValues();
  if (!values.category || !scheduleCategoryById(values.category)) {
    showToast("분류를 선택해 주세요");
    scheduleCategoryBtn?.focus();
    return;
  }
  if (!values.title) {
    showToast("일정 제목을 입력해 주세요");
    scheduleTitleInput.focus();
    return;
  }

  const entries = loadScheduleEntries();
  const now = Date.now();

  if (editingScheduleEntryId) {
    const index = entries.findIndex((item) => item.id === editingScheduleEntryId);
    if (index >= 0) {
      entries[index] = {
        ...entries[index],
        ...values,
        updatedAt: now,
      };
      saveScheduleEntries(entries);
      editingScheduleEntryId = null;
      const savedDate = parseDateKey(values.date);
      scheduleViewYear = savedDate.getFullYear();
      scheduleViewMonth = savedDate.getMonth();
      selectedScheduleDateKey = values.date;
      showToast("일정을 수정했습니다");
      closeScheduleForm();
      return;
    }
  }

  entries.push({
    id: `schedule-${now}`,
    ...values,
    createdAt: now,
  });
  saveScheduleEntries(entries);

  const savedDate = parseDateKey(values.date);
  scheduleViewYear = savedDate.getFullYear();
  scheduleViewMonth = savedDate.getMonth();
  selectedScheduleDateKey = values.date;
  showToast("일정을 저장했습니다");
  closeScheduleForm();
}

function selectScheduleDay(year, monthIndex, day) {
  selectedScheduleDateKey = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
  renderScheduleCalendar();
}

function ensureScheduleSelectedDateKey() {
  if (selectedScheduleDateKey) {
    return selectedScheduleDateKey;
  }
  const today = todayDate();
  selectedScheduleDateKey = dateKey(today);
  return selectedScheduleDateKey;
}

function scheduleSelectedDayLabel(date) {
  const today = todayDate();
  if (sameDay(date, today)) {
    return "오늘 일정";
  }
  return `${date.getDate()}일 일정`;
}

function renderScheduleSelectedDayPanel() {
  if (
    !scheduleSelectedDayTitle ||
    !scheduleSelectedDayHint ||
    !scheduleSelectedDayContent ||
    !scheduleSelectedDayList
  ) {
    return;
  }

  const key = ensureScheduleSelectedDateKey();
  const selectedDate = parseDateKey(key);
  scheduleSelectedDayTitle.textContent = scheduleSelectedDayLabel(selectedDate);

  const dayEntries = scheduleEntriesForDay(
    selectedDate.getFullYear(),
    selectedDate.getMonth(),
    selectedDate.getDate(),
  );

  if (!dayEntries.length) {
    scheduleSelectedDayHint.hidden = false;
    scheduleSelectedDayHint.textContent = "이 날짜의 일정이 없습니다.";
    scheduleSelectedDayContent.hidden = true;
    scheduleSelectedDayList.replaceChildren();
    return;
  }

  scheduleSelectedDayHint.hidden = true;
  scheduleSelectedDayContent.hidden = false;
  scheduleSelectedDayList.replaceChildren();

  dayEntries.forEach((entry) => {
    const category =
      scheduleCategoryById(entry.category) || SCHEDULE_CATEGORIES[0];
    const item = document.createElement("article");
    item.className = "schedule-entry schedule-entry--selected";

    const body = document.createElement("div");
    body.className = "schedule-entry__body";

    const title = document.createElement("p");
    title.className = "schedule-entry__title";
    title.textContent = entry.title || "제목 없음";
    title.style.borderLeftColor = category.ink || category.soft || "#c4baa8";
    body.appendChild(title);

    if (entry.detail) {
      const detail = document.createElement("p");
      detail.className = "schedule-entry__detail";
      detail.textContent = entry.detail;
      body.appendChild(detail);
    }

    item.appendChild(body);
    scheduleSelectedDayList.appendChild(item);
  });
}

function scheduleEntriesInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  return loadScheduleEntries()
    .filter(
      (entry) => typeof entry.date === "string" && entry.date.startsWith(prefix),
    )
    .slice()
    .sort((a, b) => {
      const dateCompare = String(a.date).localeCompare(String(b.date));
      if (dateCompare !== 0) {
        return dateCompare;
      }
      return (a.createdAt || 0) - (b.createdAt || 0);
    });
}

function renderScheduleDayDetail() {
  if (!scheduleDayDetailHint || !scheduleDayDetailContent || !scheduleDayDetailList) {
    return;
  }

  const monthEntries = scheduleEntriesInMonth(
    scheduleViewYear,
    scheduleViewMonth,
  );

  if (!monthEntries.length) {
    scheduleDayDetailHint.hidden = false;
    scheduleDayDetailHint.textContent = "이번 달 일정이 없습니다.";
    scheduleDayDetailContent.hidden = true;
    scheduleDayDetailList.replaceChildren();
    return;
  }

  scheduleDayDetailHint.hidden = true;
  scheduleDayDetailContent.hidden = false;
  scheduleDayDetailList.replaceChildren();

  monthEntries.forEach((entry) => {
    const entryDate = parseDateKey(entry.date);
    const dayNumber = entryDate.getDate();
    const category =
      scheduleCategoryById(entry.category) || SCHEDULE_CATEGORIES[0];
    const item = document.createElement("article");
    item.className = "schedule-entry";

    const day = document.createElement("p");
    day.className = "schedule-entry__day";
    day.textContent = `${dayNumber}일`;
    day.style.color = category.ink || category.soft;

    const body = document.createElement("div");
    body.className = "schedule-entry__body";

    const title = document.createElement("p");
    title.className = "schedule-entry__title";
    title.textContent = entry.title || "제목 없음";
    body.appendChild(title);

    if (entry.detail) {
      const detail = document.createElement("p");
      detail.className = "schedule-entry__detail";
      detail.textContent = entry.detail;
      body.appendChild(detail);
    }

    item.append(day, body);
    scheduleDayDetailList.appendChild(item);
  });
}

function renderScheduleCalendar() {
  if (!scheduleCalendarGrid || !scheduleCalendarTitle) {
    return;
  }
  const today = new Date();
  const firstDay = new Date(scheduleViewYear, scheduleViewMonth, 1);
  const totalDays = daysInMonth(scheduleViewYear, scheduleViewMonth);
  const startWeekday = firstDay.getDay();

  scheduleCalendarTitle.textContent = `${scheduleViewYear}년 ${scheduleViewMonth + 1}월`;
  scheduleCalendarGrid.replaceChildren();

  for (let i = 0; i < startWeekday; i += 1) {
    const cell = document.createElement("div");
    cell.className = "calendar-cell is-empty";
    scheduleCalendarGrid.appendChild(cell);
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(scheduleViewYear, scheduleViewMonth, day);
    const key = dateKey(date);
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "calendar-cell";
    cell.setAttribute(
      "aria-label",
      `${scheduleViewYear}년 ${scheduleViewMonth + 1}월 ${day}일`,
    );

    const number = document.createElement("span");
    number.className = "calendar-day";
    number.textContent = String(day);
    cell.appendChild(number);

    const dayEntries = scheduleEntriesForDay(
      scheduleViewYear,
      scheduleViewMonth,
      day,
    );
    const category = dayEntries.length
      ? primaryScheduleCategory(dayEntries)
      : null;
    if (dayEntries.length >= 2) {
      cell.classList.add("has-memo", "has-schedule", "has-schedule-multi");
    } else if (category) {
      cell.classList.add("has-memo", "has-schedule");
      cell.style.background = category.soft;
    } else if (sameDay(date, today)) {
      cell.classList.add("is-today");
    }

    if (selectedScheduleDateKey === key) {
      cell.classList.add("is-selected");
    }

    cell.addEventListener("click", () =>
      selectScheduleDay(scheduleViewYear, scheduleViewMonth, day),
    );
    scheduleCalendarGrid.appendChild(cell);
  }

  renderScheduleDayDetail();
  renderScheduleSelectedDayPanel();
  renderScheduleTodoList();
  renderScheduleWeekTodoList();
  renderScheduleDayTodoList();
  renderScheduleDayRecord();
  renderScheduleWeekRoutine();
}

function loadWorkoutEntries() {
  return readStoredArray(WORKOUT_ENTRIES_KEY).filter(
    (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
  );
}

function saveWorkoutEntries(entries) {
  return writeJson(
    WORKOUT_ENTRIES_KEY,
    entries.filter(
      (entry) => entry && typeof entry === "object" && typeof entry.id === "string",
    ),
  );
}

function workoutEntryForDate(key) {
  return loadWorkoutEntries().find((entry) => entry.date === key) || null;
}

function workoutShownPlace(log) {
  if (log?.lastPlace === "home" && log.home?.enabled) {
    return "home";
  }
  if (log?.lastPlace === "gym" && log.gym?.enabled) {
    return "gym";
  }
  if (log?.home?.enabled && !log?.gym?.enabled) {
    return "home";
  }
  if (log?.gym?.enabled) {
    return "gym";
  }
  return "";
}

function prunePastWorkoutLogs() {
  if (prunePastWorkoutLogs.running) {
    return;
  }
  const today = dateKey(todayDate());
  const entries = loadWorkoutEntries();
  let changed = false;
  const next = entries.map((entry) => {
    const log = entry?.log;
    if (!log || typeof entry.date !== "string" || entry.date >= today) {
      return entry;
    }
    const shown = workoutShownPlace(log);
    const other = shown === "gym" ? "home" : shown === "home" ? "gym" : "";
    if (!other || !log[other]?.enabled) {
      return entry;
    }
    changed = true;
    return {
      ...entry,
      log: {
        ...log,
        lastPlace: shown,
        [other]: { enabled: false },
      },
    };
  });
  if (!changed) {
    return;
  }
  prunePastWorkoutLogs.running = true;
  try {
    saveWorkoutEntries(next);
  } finally {
    prunePastWorkoutLogs.running = false;
  }
}

function workoutCheckInput(id) {
  return document.querySelector(`#workoutForm input[data-workout="${id}"]`);
}

function workoutDetailInput(id) {
  return document.querySelector(`#workoutForm textarea[data-workout="${id}"]`);
}

function syncWorkoutDetailVisibility(id) {
  const box = workoutCheckInput(id);
  const detail = workoutDetailInput(id);
  if (!box || !detail) {
    return;
  }
  detail.hidden = !box.checked;
  if (box.checked) {
    detail.focus();
  }
}

function closeWorkoutPickers() {
  if (workoutYearPickerPanel) workoutYearPickerPanel.hidden = true;
  if (workoutMonthPickerPanel) workoutMonthPickerPanel.hidden = true;
  if (workoutDayPickerPanel) workoutDayPickerPanel.hidden = true;
}

function syncWorkoutDateButtons() {
  if (!workoutYearPickerBtn) {
    return;
  }
  workoutYearPickerBtn.textContent = `${workoutFormDate.getFullYear()}년`;
  workoutMonthPickerBtn.textContent = `${workoutFormDate.getMonth() + 1}월`;
  workoutDayPickerBtn.textContent = `${workoutFormDate.getDate()}일`;
}

function clampWorkoutFormDay() {
  const maxDay = daysInMonth(workoutFormDate.getFullYear(), workoutFormDate.getMonth());
  if (workoutFormDate.getDate() > maxDay) {
    workoutFormDate = new Date(
      workoutFormDate.getFullYear(),
      workoutFormDate.getMonth(),
      maxDay,
      12,
    );
  }
}

function renderWorkoutYearPanel() {
  const currentYear = new Date().getFullYear();
  workoutYearPickerPanel.replaceChildren();
  for (let year = currentYear + 1; year >= currentYear - 10; year -= 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${year}년`;
    if (year === workoutFormDate.getFullYear()) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      workoutFormDate = new Date(year, workoutFormDate.getMonth(), workoutFormDate.getDate(), 12);
      clampWorkoutFormDay();
      syncWorkoutDateButtons();
      closeWorkoutPickers();
    });
    workoutYearPickerPanel.appendChild(option);
  }
}

function renderWorkoutMonthPanel() {
  workoutMonthPickerPanel.replaceChildren();
  for (let month = 1; month <= 12; month += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${month}월`;
    if (month === workoutFormDate.getMonth() + 1) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      workoutFormDate = new Date(
        workoutFormDate.getFullYear(),
        month - 1,
        workoutFormDate.getDate(),
        12,
      );
      clampWorkoutFormDay();
      syncWorkoutDateButtons();
      closeWorkoutPickers();
    });
    workoutMonthPickerPanel.appendChild(option);
  }
}

function renderWorkoutDayPanel() {
  const maxDay = daysInMonth(workoutFormDate.getFullYear(), workoutFormDate.getMonth());
  workoutDayPickerPanel.replaceChildren();
  for (let day = 1; day <= maxDay; day += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${day}일`;
    if (day === workoutFormDate.getDate()) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      workoutFormDate = new Date(
        workoutFormDate.getFullYear(),
        workoutFormDate.getMonth(),
        day,
        12,
      );
      syncWorkoutDateButtons();
      closeWorkoutPickers();
    });
    workoutDayPickerPanel.appendChild(option);
  }
}

function toggleWorkoutPicker(panel, render) {
  const willOpen = panel.hidden;
  closeWorkoutPickers();
  if (!willOpen) {
    return;
  }
  render();
  panel.hidden = false;
}

function closeWorkoutForm() {
  editingWorkoutId = null;
  closeWorkoutPickers();
  if (workoutFormView) {
    workoutFormView.hidden = true;
  }
  if (workoutView) {
    workoutView.hidden = false;
  }
  homeHeader.hidden = false;
  if (activeSection === "workout") {
    workoutActions?.classList.remove("is-hidden");
    headerActions.classList.remove("is-empty");
    renderWorkoutCalendar();
  }
}

function loadWorkoutGoals() {
  return normalizeWorkoutGoals(readJson(WORKOUT_GOALS_KEY, {}));
}

function normalizeWorkoutGoals(raw) {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const next = {};
  Object.entries(source).forEach(([month, goals]) => {
    if (!goals || typeof goals !== "object" || Array.isArray(goals)) {
      return;
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(month)) {
      const weekGoals = {};
      ["gym", "home"].forEach((place) => {
        const value = Number(goals[place]);
        if (Number.isInteger(value) && value >= 1 && value <= 7) {
          weekGoals[place] = value;
        }
      });
      if (Object.keys(weekGoals).length) {
        next[month] = weekGoals;
      }
      return;
    }
    if (!/^\d{4}-\d{2}$/.test(month)) {
      return;
    }
    const monthGoals = {};
    WORKOUT_CATEGORIES.forEach((category) => {
      const value = Number(goals[category.id]);
      if (Number.isInteger(value) && value >= 1 && value <= 31) {
        monthGoals[category.id] = value;
      }
    });
    if (Object.keys(monthGoals).length) {
      next[month] = monthGoals;
    }
  });
  return next;
}

function workoutGoalMonthKey(year, monthIndex) {
  return `${year}-${pad2(monthIndex + 1)}`;
}

function workoutGoalFor(categoryId, year = workoutViewYear, monthIndex = workoutViewMonth) {
  const max = daysInMonth(year, monthIndex);
  const stored = loadWorkoutGoals()[workoutGoalMonthKey(year, monthIndex)]?.[categoryId];
  if (!Number.isInteger(stored) || stored < 1 || stored > max) {
    return max;
  }
  return stored;
}

function saveWorkoutGoal(categoryId, days) {
  const key = workoutGoalMonthKey(workoutViewYear, workoutViewMonth);
  const all = loadWorkoutGoals();
  const month = { ...(all[key] || {}) };
  const max = daysInMonth(workoutViewYear, workoutViewMonth);
  if (!Number.isInteger(days) || days < 1 || days > max || days === max) {
    delete month[categoryId];
  } else {
    month[categoryId] = days;
  }
  if (Object.keys(month).length) {
    all[key] = month;
  } else {
    delete all[key];
  }
  return writeJson(WORKOUT_GOALS_KEY, all);
}

const WORKOUT_WEEK_GOAL_DEFAULTS = { gym: 3, home: 4 };

function workoutWeekGoal(place, monday) {
  const stored = loadWorkoutGoals()[dateKey(monday)]?.[place];
  if (!Number.isInteger(stored) || stored < 1 || stored > 7) {
    return WORKOUT_WEEK_GOAL_DEFAULTS[place] ?? 3;
  }
  return stored;
}

function workoutPlaceCountsInWeek(monday) {
  const start = dateKey(monday);
  const endDate = new Date(monday);
  endDate.setDate(endDate.getDate() + 6);
  const end = dateKey(endDate);
  const counts = { gym: 0, home: 0 };
  loadWorkoutEntries().forEach((entry) => {
    if (typeof entry.date !== "string" || entry.date < start || entry.date > end) {
      return;
    }
    const place = workoutShownPlace(entry.log);
    if (place === "gym" || place === "home") {
      counts[place] += 1;
    }
  });
  return counts;
}

function saveWorkoutWeekGoals() {
  const inputs = [...document.querySelectorAll("#workoutAchieveRow .workout-goal-input")];
  const monday = startOfWeekMonday(parseDateKey(ensureWorkoutSelectedDateKey()));
  const key = dateKey(monday);
  const all = loadWorkoutGoals();
  const week = {};
  for (const input of inputs) {
    const next = Number(input.value);
    if (!Number.isInteger(next) || next < 1 || next > 7) {
      showToast("목표는 1일부터 7일까지 입력해 주세요");
      return;
    }
    if (next !== WORKOUT_WEEK_GOAL_DEFAULTS[input.dataset.place]) {
      week[input.dataset.place] = next;
    }
  }
  if (Object.keys(week).length) {
    all[key] = week;
  } else {
    delete all[key];
  }
  if (!writeJson(WORKOUT_GOALS_KEY, all)) {
    return;
  }
  workoutGoalEdit = false;
  renderWorkoutWeekAchieve();
  showToast("목표를 저장했습니다");
}

function renderWorkoutWeekAchieve() {
  const title = document.getElementById("workoutAchieveTitle");
  const row = document.getElementById("workoutAchieveRow");
  const editBtn = document.getElementById("workoutGoalEditBtn");
  if (!title || !row) {
    return;
  }
  const monday = startOfWeekMonday(parseDateKey(ensureWorkoutSelectedDateKey()));
  const { week } = weekNumberInMajorityMonth(monday);
  title.textContent = `${week}주차 달성률`;
  const counts = workoutPlaceCountsInWeek(monday);
  row.replaceChildren();
  WORKOUT_PLACES.forEach((place) => {
    const goal = workoutWeekGoal(place.id, monday);
    const achieved = counts[place.id] || 0;
    const percent = goal ? Math.round((achieved / goal) * 100) : 0;
    const col = document.createElement("div");
    col.className = "workout-achieve-col";
    const label = document.createElement("p");
    label.className = "workout-achieve-label";
    label.textContent = place.label;
    const countEl = document.createElement("p");
    countEl.className = "workout-achieve-days";
    const done = document.createElement("span");
    done.className = "workout-achieve-days__done";
    done.style.color = place.color;
    done.textContent = `${achieved}일`;
    const goalLine = document.createElement("span");
    goalLine.className = "workout-achieve-days__goal";
    if (workoutGoalEdit) {
      const input = document.createElement("input");
      input.type = "number";
      input.className = "workout-goal-input";
      input.min = "1";
      input.max = "7";
      input.inputMode = "numeric";
      input.value = String(goal);
      input.dataset.place = place.id;
      input.setAttribute("aria-label", `${place.label} 목표 일수`);
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          saveWorkoutWeekGoals();
        } else if (event.key === "Escape") {
          workoutGoalEdit = false;
          renderWorkoutWeekAchieve();
        }
      });
      goalLine.append("/", input, "일");
    } else {
      goalLine.textContent = `/${goal}일`;
    }
    countEl.append(done, goalLine);
    const bar = document.createElement("div");
    bar.className = "achieve-bar";
    bar.setAttribute("aria-hidden", "true");
    const fill = document.createElement("div");
    fill.className = "achieve-bar__fill";
    fill.style.width = `${Math.min(percent, 100)}%`;
    fill.style.background = place.color;
    bar.appendChild(fill);
    col.append(label, countEl, bar);
    row.appendChild(col);
  });
  if (editBtn) {
    editBtn.textContent = workoutGoalEdit ? "저장" : "수정";
  }
}

const WORKOUT_PLAN_OPTIONS = [
  { id: "gym", label: "헬스장", color: "#d97706" },
];

function loadWorkoutPlans() {
  return normalizeWorkoutPlans(readJson(WORKOUT_PLANS_KEY, {}));
}

function normalizeWorkoutPlans(raw) {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const next = {};
  Object.entries(source).forEach(([key, value]) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) {
      return;
    }
    if (value === "gym" || value === "home" || value === "focus") {
      next[key] = value === "focus" ? "home" : value;
    }
  });
  return next;
}

function workoutPlanOption(id) {
  return WORKOUT_PLAN_OPTIONS.find((item) => item.id === id) || null;
}

function saveWorkoutWeekPlan() {
  const monday = startOfWeekMonday(parseDateKey(ensureWorkoutSelectedDateKey()));
  const plans = loadWorkoutPlans();
  for (let index = 0; index < 7; index += 1) {
    const date = new Date(monday);
    date.setDate(date.getDate() + index);
    const key = dateKey(date);
    const checked = document.querySelector(
      `#workoutPlanList .workout-plan-pick[data-date="${key}"].is-checked`,
    );
    if (checked) {
      plans[key] = "gym";
    } else {
      delete plans[key];
    }
  }
  if (!writeJson(WORKOUT_PLANS_KEY, plans)) {
    return;
  }
  workoutPlanEdit = false;
  renderWorkoutWeekPlan();
  showToast("계획을 저장했습니다");
}

function renderWorkoutWeekPlan() {
  const title = document.getElementById("workoutPlanTitle");
  const list = document.getElementById("workoutPlanList");
  const editBtn = document.getElementById("workoutPlanEditBtn");
  if (!title || !list) {
    return;
  }
  const monday = startOfWeekMonday(parseDateKey(ensureWorkoutSelectedDateKey()));
  const { week } = weekNumberInMajorityMonth(monday);
  title.textContent = `${week}주차 계획`;
  const plans = loadWorkoutPlans();
  list.replaceChildren();
  ROUTINE_DAY_LABELS.forEach((label, index) => {
    const date = new Date(monday);
    date.setDate(date.getDate() + index);
    const key = dateKey(date);
    const isGym = plans[key] === "gym";
    const dayText = `${label} (${date.getDate()})`;
    if (workoutPlanEdit) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "workout-plan-pick";
      button.dataset.date = key;
      if (isGym) {
        button.classList.add("is-checked");
      }
      button.setAttribute("aria-pressed", isGym ? "true" : "false");
      button.setAttribute("aria-label", `${dayText} 헬스장`);
      const box = document.createElement("span");
      box.className = "workout-plan-pick__box";
      box.setAttribute("aria-hidden", "true");
      box.textContent = isGym ? "✓" : "";
      const name = document.createElement("span");
      name.className = "workout-plan-pick__label workout-plan-day";
      if (index === 5) {
        name.classList.add("is-sat");
      } else if (index === 6) {
        name.classList.add("is-sun");
      }
      name.textContent = dayText;
      button.append(box, name);
      button.addEventListener("click", () => {
        const on = !button.classList.contains("is-checked");
        button.classList.toggle("is-checked", on);
        button.setAttribute("aria-pressed", on ? "true" : "false");
        box.textContent = on ? "✓" : "";
      });
      list.appendChild(button);
      return;
    }
    if (!isGym) {
      return;
    }
    const day = document.createElement("p");
    day.className = "workout-plan-day";
    if (index === 5) {
      day.classList.add("is-sat");
    } else if (index === 6) {
      day.classList.add("is-sun");
    }
    day.textContent = dayText;
    list.appendChild(day);
  });
  if (editBtn) {
    editBtn.textContent = workoutPlanEdit ? "저장" : "수정";
  }
}

function workoutCountsInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  const counts = Object.fromEntries(WORKOUT_CATEGORIES.map((item) => [item.id, 0]));
  let total = 0;
  loadWorkoutEntries().forEach((entry) => {
    if (typeof entry.date !== "string" || !entry.date.startsWith(prefix)) {
      return;
    }
    const items = entry.items && typeof entry.items === "object" ? entry.items : {};
    WORKOUT_CATEGORIES.forEach((category) => {
      if (!Object.prototype.hasOwnProperty.call(items, category.id)) {
        return;
      }
      counts[category.id] += 1;
      total += 1;
    });
  });
  return { counts, total };
}

function renderWorkoutChart() {
  if (!workoutChartBody || !workoutChartTitle) {
    return;
  }
  const category = WORKOUT_CATEGORIES[workoutChartIndex] || WORKOUT_CATEGORIES[0];
  workoutChartTitle.textContent = `${category.label} 달성률`;
  workoutChartBody.replaceChildren();

  const monthDays = daysInMonth(workoutViewYear, workoutViewMonth);
  const goal = workoutGoalFor(category.id);
  const { counts } = workoutCountsInMonth(workoutViewYear, workoutViewMonth);
  const achieved = counts[category.id] || 0;
  const percent = goal ? Math.round((achieved / goal) * 100) : 0;

  const body = document.createElement("div");
  body.className = "achieve-body";
  const percentEl = document.createElement("p");
  percentEl.className = "achieve-percent";
  percentEl.style.color = category.color;
  const percentValue = document.createElement("span");
  percentValue.textContent = String(percent);
  percentEl.append(percentValue, "%");
  const countEl = document.createElement("p");
  countEl.className = "achieve-count";
  if (workoutGoalEdit) {
    countEl.append(`${achieved}일 / `);
    const input = document.createElement("input");
    input.type = "number";
    input.className = "workout-goal-input";
    input.min = "1";
    input.max = String(monthDays);
    input.value = String(goal);
    input.setAttribute("aria-label", `${category.label} 목표 일수`);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        saveWorkoutGoalFromEditor(category);
      } else if (event.key === "Escape") {
        workoutGoalEdit = false;
        renderWorkoutChart();
      }
    });
    countEl.append(input, "일");
  } else {
    countEl.textContent = `${achieved}일 / ${goal}일`;
  }
  const bar = document.createElement("div");
  bar.className = "achieve-bar";
  bar.setAttribute("aria-hidden", "true");
  const fill = document.createElement("div");
  fill.className = "achieve-bar__fill";
  fill.style.width = `${Math.min(percent, 100)}%`;
  bar.appendChild(fill);
  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "btn-text";
  editBtn.textContent = workoutGoalEdit ? "저장" : "수정";
  editBtn.addEventListener("click", () => {
    if (!workoutGoalEdit) {
      workoutGoalEdit = true;
      renderWorkoutChart();
      const field = workoutChartBody.querySelector(".workout-goal-input");
      field?.focus();
      field?.select();
      return;
    }
    saveWorkoutGoalFromEditor(category);
  });
  document.getElementById("workoutGoalActions")?.replaceChildren(editBtn);
  body.append(percentEl, countEl, bar);
  workoutChartBody.appendChild(body);
}

function saveWorkoutGoalFromEditor(category) {
  const input = workoutChartBody?.querySelector(".workout-goal-input");
  const monthDays = daysInMonth(workoutViewYear, workoutViewMonth);
  const next = Number(input?.value);
  if (!Number.isInteger(next) || next < 1 || next > monthDays) {
    showToast(`목표는 1일부터 ${monthDays}일까지 입력해 주세요`);
    return;
  }
  if (!saveWorkoutGoal(category.id, next)) {
    return;
  }
  workoutGoalEdit = false;
  renderWorkoutChart();
  showToast(`${category.label} 목표를 저장했습니다`);
}

function shiftWorkoutChart(delta) {
  const size = WORKOUT_CATEGORIES.length;
  workoutChartIndex = (workoutChartIndex + delta + size) % size;
  workoutGoalEdit = false;
  renderWorkoutChart();
}

const GYM_TIME_FIELDS = [
  ["arrival", "헬스장 도착"],
  ["stretchStart", "스트레칭 운동 시작"],
  ["strengthStart", "무산소 운동 시작"],
  ["cardioStart", "유산소 운동 시작"],
  ["finish", "헬스 마무리"],
  ["leave", "헬스장 출발"],
];

const WORKOUT_PLACES = [
  { id: "gym", label: "헬스장", color: "#d97706", labelColor: "#c46a05" },
  { id: "home", label: "집", color: "#43a047", labelColor: "#348a3a" },
];

const HOME_TIME_FIELDS = [
  ["arrival", "집 도착"],
  ["careStart", "관리 루틴 시작"],
  ["exerciseStart", "운동 시작"],
  ["finish", "운동 마무리"],
];

const HOME_DONE_FIELDS = [
  ["upper", "상체(승모근)"],
  ["lower", "하체(폼롤러)"],
];

const GYM_STRENGTH_GROUPS = [
  {
    id: "upper1",
    idle: "상체1",
    active: "상체1(등, 가슴+ 복부)",
    moves: [
      ["latpulldown", "렛풀다운"],
      ["pecdeck", "펙덱"],
      ["crunch", "크런치"],
    ],
  },
  {
    id: "upper2",
    idle: "상체2",
    active: "상체2 (팔,어깨)",
    moves: [
      ["shoulderpress", "숄더프레스"],
      ["lateral", "사레레"],
      ["overhead", "오버헤드익스텐션"],
    ],
  },
  {
    id: "lower",
    idle: "하체",
    active: "하체(하체+복부)",
    moves: [
      ["legpress", "레그프레스"],
      ["abduction", "힙어브덕션"],
      ["legraise", "레그레이즈"],
      ["seated", "시티드니업"],
    ],
  },
];

function formatWorkoutClockPart(value, max) {
  const text = String(value ?? "").trim();
  if (!text) {
    return "";
  }
  const number = Number(text);
  if (!Number.isFinite(number)) {
    return "";
  }
  return String(Math.min(Math.max(Math.trunc(number), 0), max)).padStart(2, "0");
}

function formatWorkoutClock(value) {
  const text = String(value ?? "").trim();
  if (!text) {
    return "";
  }
  const [hour = "", minute = ""] = text.split(":");
  if (!hour && !minute) {
    return "";
  }
  return `${formatWorkoutClockPart(hour || "0", 23)}:${formatWorkoutClockPart(minute || "0", 59)}`;
}

function bindWorkoutNumberInput(input, { decimal = false, maxLength = 4, max = null, pad = false } = {}) {
  input.type = "text";
  input.inputMode = decimal ? "decimal" : "numeric";
  input.autocomplete = "off";
  input.spellcheck = false;
  input.enterKeyHint = "done";
  input.className = "workout-num";
  input.addEventListener("beforeinput", (event) => {
    if (!event.data) {
      return;
    }
    if (decimal ? /[^0-9.]/.test(event.data) : /[^0-9]/.test(event.data)) {
      event.preventDefault();
    }
  });
  input.addEventListener("input", () => {
    let next = input.value.replace(decimal ? /[^0-9.]/g : /[^0-9]/g, "");
    if (decimal) {
      const parts = next.split(".");
      next = parts.length > 1 ? `${parts[0]}.${parts.slice(1).join("")}` : parts[0];
    }
    if (maxLength) {
      next = next.slice(0, maxLength);
    }
    if (next !== input.value) {
      input.value = next;
    }
  });
  input.addEventListener("blur", () => {
    if (!input.value || max === null) {
      return;
    }
    const number = Number(input.value);
    if (!Number.isFinite(number)) {
      input.value = "";
      return;
    }
    const clamped = Math.min(Math.max(Math.trunc(number), 0), max);
    input.value = pad ? String(clamped).padStart(2, "0") : String(clamped);
  });
}

function createWorkoutNumberInput(value, options) {
  const input = document.createElement("input");
  input.value = value || "";
  bindWorkoutNumberInput(input, options);
  if (options.log) {
    input.dataset.log = options.log;
  }
  if (options.label) {
    input.setAttribute("aria-label", options.label);
  }
  return input;
}

function workoutLogValue(log, path, fallback = "") {
  const found = path.reduce((current, key) => current?.[key], log);
  return found == null ? fallback : String(found);
}

function appendWorkoutTimeRow(parent, label, key, saved, prefix) {
  const row = document.createElement("div");
  row.className = "workout-log-row";
  const name = document.createElement("span");
  name.textContent = label;
  const clock = formatWorkoutClock(saved);
  const [hour = "", minute = ""] = clock ? clock.split(":") : ["", ""];
  const fields = document.createElement("span");
  fields.className = "workout-time";
  const hourInput = createWorkoutNumberInput(hour, {
    max: 23,
    maxLength: 2,
    pad: true,
    log: `${prefix}-time-${key}-hour`,
    label: `${label} 시`,
  });
  const minuteInput = createWorkoutNumberInput(minute, {
    max: 59,
    maxLength: 2,
    pad: true,
    log: `${prefix}-time-${key}-minute`,
    label: `${label} 분`,
  });
  const colon = document.createElement("span");
  colon.textContent = ":";
  fields.append(hourInput, colon, minuteInput);
  row.append(name, fields);
  parent.appendChild(row);
}

function appendWorkoutMeasure(parent, label, unit, logName, value, { decimal = false, maxLength = 6, max = null } = {}) {
  const row = document.createElement("div");
  row.className = "workout-log-row";
  const name = document.createElement("span");
  name.textContent = label;
  const fields = document.createElement("span");
  fields.className = "workout-unit";
  fields.append(
    createWorkoutNumberInput(value, {
      decimal,
      maxLength,
      max,
      log: logName,
      label,
    }),
    document.createTextNode(unit),
  );
  row.append(name, fields);
  parent.appendChild(row);
}

function workoutPlaceLabel(button) {
  const label = button.querySelector("[data-place-label]");
  const dots = button.querySelector("[data-place-dots]");
  const selected = WORKOUT_PLACES.filter((place) => button.dataset[place.id] === "1");
  dots.replaceChildren();
  if (!selected.length) {
    const dot = document.createElement("span");
    dot.className = "category-dot is-empty";
    dots.appendChild(dot);
    label.textContent = "분류 선택";
    return;
  }
  selected.forEach((place) => {
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = place.color;
    dots.appendChild(dot);
  });
  label.textContent = selected.map((place) => place.label).join(", ");
}

function renderWorkoutLogForm(entry) {
  const mount = document.getElementById("workoutLogMount");
  if (!mount) {
    return;
  }
  const log = entry?.log && typeof entry.log === "object" ? entry.log : {};
  const gym = log.gym && typeof log.gym === "object" ? log.gym : {};
  const home = log.home && typeof log.home === "object" ? log.home : {};
  const date = parseDateKey(ensureWorkoutSelectedDateKey());
  mount.replaceChildren();

  const dateField = document.createElement("div");
  dateField.className = "memo-field";
  const dateLabel = document.createElement("span");
  dateLabel.className = "memo-label";
  dateLabel.textContent = "날짜";
  const dateRow = document.createElement("div");
  dateRow.className = "date-pickers";
  [`${date.getFullYear()}년`, `${date.getMonth() + 1}월`, `${date.getDate()}일`].forEach((text) => {
    const cell = document.createElement("div");
    cell.className = "date-picker workout-date-lock";
    cell.textContent = text;
    dateRow.appendChild(cell);
  });
  dateField.append(dateLabel, dateRow);
  mount.appendChild(dateField);

  const shownPlace = workoutShownPlace(log);
  const showGym = shownPlace === "gym";
  const showHome = shownPlace === "home";
  const gymSheet = document.createElement("div");
  gymSheet.className = "workout-log-section";
  gymSheet.hidden = !showGym;
  const homeSheet = document.createElement("div");
  homeSheet.className = "workout-log-section";
  homeSheet.hidden = !showHome;

  const categoryField = document.createElement("div");
  categoryField.className = "memo-field";
  const categoryLabel = document.createElement("span");
  categoryLabel.className = "memo-label";
  categoryLabel.textContent = "분류";
  const placeButton = document.createElement("button");
  placeButton.type = "button";
  placeButton.className = "category-trigger";
  placeButton.dataset.workoutPlaces = "1";
  placeButton.dataset.gym = showGym ? "1" : "0";
  placeButton.dataset.home = showHome ? "1" : "0";
  const placeDots = document.createElement("span");
  placeDots.className = "category-dots";
  placeDots.dataset.placeDots = "1";
  const placeLabel = document.createElement("span");
  placeLabel.dataset.placeLabel = "1";
  placeButton.append(placeDots, placeLabel);
  const placePanel = document.createElement("div");
  placePanel.className = "category-panel";
  placePanel.hidden = true;
  const sheets = { gym: gymSheet, home: homeSheet };
  WORKOUT_PLACES.forEach((place) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "category-option";
    if (placeButton.dataset[place.id] === "1") {
      option.classList.add("is-selected");
    }
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = place.color;
    const name = document.createElement("span");
    name.textContent = place.label;
    option.append(dot, name);
    option.addEventListener("click", () => {
      WORKOUT_PLACES.forEach((item) => {
        const on = item.id === place.id;
        placeButton.dataset[item.id] = on ? "1" : "0";
        sheets[item.id].hidden = !on;
      });
      placePanel.querySelectorAll(".category-option").forEach((item, index) => {
        item.classList.toggle("is-selected", WORKOUT_PLACES[index].id === place.id);
      });
      workoutPlaceLabel(placeButton);
      placePanel.hidden = true;
    });
    placePanel.appendChild(option);
  });
  placeButton.addEventListener("click", () => {
    placePanel.hidden = !placePanel.hidden;
  });
  workoutPlaceLabel(placeButton);
  categoryField.append(categoryLabel, placeButton, placePanel);
  mount.appendChild(categoryField);

  const timeField = document.createElement("div");
  timeField.className = "memo-field";
  const timeLabel = document.createElement("span");
  timeLabel.className = "memo-label";
  timeLabel.textContent = "시간 기록";
  const timeBox = document.createElement("div");
  timeBox.className = "workout-log-box";
  GYM_TIME_FIELDS.forEach(([key, label]) => {
    appendWorkoutTimeRow(timeBox, label, key, gym.times?.[key] || "", "gym");
  });
  timeField.append(timeLabel, timeBox);

  const recordField = document.createElement("div");
  recordField.className = "memo-field";
  const recordLabel = document.createElement("span");
  recordLabel.className = "memo-label";
  recordLabel.textContent = "운동 기록";
  const recordBox = document.createElement("div");
  recordBox.className = "workout-log-box";

  const stretchCard = document.createElement("div");
  stretchCard.className = "workout-log-card";
  const stretchTitle = document.createElement("h3");
  stretchTitle.className = "workout-log-card__title";
  stretchTitle.textContent = "스트레칭";
  stretchCard.appendChild(stretchTitle);
  const stretchNote = document.createElement("textarea");
  stretchNote.className = "workout-detail";
  stretchNote.dataset.log = "stretch-note";
  stretchNote.rows = 3;
  stretchNote.placeholder = "스트레칭 기록을 작성하세요";
  stretchNote.value = gym.stretch?.note || "";
  stretchNote.hidden = !gym.stretch?.enabled;
  const stretchRow = document.createElement("label");
  stretchRow.className = "workout-check";
  const stretchBox = document.createElement("input");
  stretchBox.type = "checkbox";
  stretchBox.dataset.logToggle = "stretch";
  stretchBox.checked = Boolean(gym.stretch?.enabled);
  const stretchName = document.createElement("span");
  stretchName.textContent = "기록";
  stretchBox.addEventListener("change", () => {
    stretchNote.hidden = !stretchBox.checked;
    if (stretchBox.checked) {
      stretchNote.focus();
    }
  });
  stretchRow.append(stretchBox, stretchName);
  stretchCard.append(stretchRow, stretchNote);

  const strengthCard = document.createElement("div");
  strengthCard.className = "workout-log-card";
  const strengthTitle = document.createElement("h3");
  strengthTitle.className = "workout-log-card__title";
  strengthTitle.textContent = "무산소";
  strengthCard.appendChild(strengthTitle);
  let strengthChosen = false;
  GYM_STRENGTH_GROUPS.forEach((group) => {
    const savedGroup = gym.strength?.[group.id] || {};
    const enabled = Boolean(savedGroup.enabled) && !strengthChosen;
    if (enabled) {
      strengthChosen = true;
    }
    const list = document.createElement("div");
    list.className = "workout-log-block";
    list.hidden = !enabled;
    group.moves.forEach(([moveId, moveLabel]) => {
      const savedMove = savedGroup.moves?.[moveId] || {};
      const row = document.createElement("div");
      row.className = "workout-ex";
      const moveName = document.createElement("span");
      moveName.className = "workout-ex__name";
      moveName.textContent = moveLabel;
      const nums = document.createElement("div");
      nums.className = "workout-ex__nums";
      [
        ["sets", "세트", false],
        ["reps", "개", false],
        ["kg", "KG", true],
      ].forEach(([field, unit, decimal]) => {
        const wrap = document.createElement("span");
        wrap.className = "workout-unit";
        wrap.append(
          createWorkoutNumberInput(savedMove[field] || "", {
            decimal,
            maxLength: decimal ? 6 : 3,
            log: `move-${group.id}-${moveId}-${field}`,
            label: `${moveLabel} ${unit}`,
          }),
          document.createTextNode(unit),
        );
        nums.appendChild(wrap);
      });
      row.append(moveName, nums);
      list.appendChild(row);
    });
    const row = document.createElement("label");
    row.className = "workout-check";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.dataset.logToggle = group.id;
    box.checked = enabled;
    const name = document.createElement("span");
    name.textContent = box.checked ? group.active : group.idle;
    box.addEventListener("change", () => {
      if (box.checked) {
        strengthCard.querySelectorAll("[data-log-toggle]").forEach((other) => {
          if (other === box) {
            return;
          }
          other.checked = false;
          const otherGroup = GYM_STRENGTH_GROUPS.find((item) => item.id === other.dataset.logToggle);
          const otherName = other.parentElement?.querySelector("span");
          if (otherName && otherGroup) {
            otherName.textContent = otherGroup.idle;
          }
          const otherList = other.parentElement?.nextElementSibling;
          if (otherList) {
            otherList.hidden = true;
          }
        });
      }
      name.textContent = box.checked ? group.active : group.idle;
      list.hidden = !box.checked;
    });
    row.append(box, name);
    strengthCard.append(row, list);
  });

  const cardioCard = document.createElement("div");
  cardioCard.className = "workout-log-card";
  const cardioTitle = document.createElement("h3");
  cardioTitle.className = "workout-log-card__title";
  cardioTitle.textContent = "유산소";
  cardioCard.appendChild(cardioTitle);
  const cardioSheet = document.createElement("div");
  cardioSheet.className = "workout-log-block";
  cardioSheet.hidden = !gym.cardio?.enabled;
  const cardioTime = document.createElement("div");
  cardioTime.className = "workout-log-row";
  const cardioTimeName = document.createElement("span");
  cardioTimeName.textContent = "시간";
  const cardioTimeFields = document.createElement("span");
  cardioTimeFields.className = "workout-time";
  const cardioMinute = createWorkoutNumberInput(gym.cardio?.minute || "", {
    max: 999,
    maxLength: 3,
    log: "cardio-minute",
    label: "유산소 분",
  });
  const cardioSecond = createWorkoutNumberInput(gym.cardio?.second || "", {
    max: 59,
    maxLength: 2,
    log: "cardio-second",
    label: "유산소 초",
  });
  const cardioColon = document.createElement("span");
  cardioColon.textContent = ":";
  cardioTimeFields.append(cardioMinute, document.createTextNode("분"), cardioColon, cardioSecond, document.createTextNode("초"));
  cardioTime.append(cardioTimeName, cardioTimeFields);
  cardioSheet.appendChild(cardioTime);
  appendWorkoutMeasure(cardioSheet, "속도", "KM/H", "cardio-speed", gym.cardio?.speed || "", { decimal: true });
  appendWorkoutMeasure(cardioSheet, "거리", "KM", "cardio-distance", gym.cardio?.distance || "", { decimal: true });
  appendWorkoutMeasure(cardioSheet, "칼로리", "KCAL", "cardio-calorie", gym.cardio?.calorie || "", { decimal: true });
  const cardioRow = document.createElement("label");
  cardioRow.className = "workout-check";
  const cardioBox = document.createElement("input");
  cardioBox.type = "checkbox";
  cardioBox.dataset.logToggle = "cardio";
  cardioBox.checked = Boolean(gym.cardio?.enabled);
  const cardioName = document.createElement("span");
  cardioName.textContent = "기록";
  cardioBox.addEventListener("change", () => {
    cardioSheet.hidden = !cardioBox.checked;
  });
  cardioRow.append(cardioBox, cardioName);
  cardioCard.append(cardioRow, cardioSheet);
  recordBox.append(stretchCard, strengthCard, cardioCard);
  recordField.append(recordLabel, recordBox);
  gymSheet.append(timeField, recordField);

  const homeTimeField = document.createElement("div");
  homeTimeField.className = "memo-field";
  const homeTimeLabel = document.createElement("span");
  homeTimeLabel.className = "memo-label";
  homeTimeLabel.textContent = "시간 기록";
  const homeTimeBox = document.createElement("div");
  homeTimeBox.className = "workout-log-box";
  HOME_TIME_FIELDS.forEach(([key, label]) => {
    appendWorkoutTimeRow(homeTimeBox, label, key, home.times?.[key] || "", "home");
  });
  homeTimeField.append(homeTimeLabel, homeTimeBox);
  const homeRecordField = document.createElement("div");
  homeRecordField.className = "memo-field";
  const homeRecordLabel = document.createElement("span");
  homeRecordLabel.className = "memo-label";
  homeRecordLabel.textContent = "운동 기록";
  const homeRecordBox = document.createElement("div");
  homeRecordBox.className = "workout-log-box";
  HOME_DONE_FIELDS.forEach(([key, label]) => {
    const row = document.createElement("label");
    row.className = "workout-check";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.dataset.homeCheck = key;
    box.checked = Boolean(home.done?.[key]);
    const name = document.createElement("span");
    name.textContent = label;
    row.append(box, name);
    homeRecordBox.appendChild(row);
  });
  homeRecordField.append(homeRecordLabel, homeRecordBox);
  homeSheet.append(homeTimeField, homeRecordField);
  mount.append(gymSheet, homeSheet);
}

function readWorkoutLogField(name) {
  return document.querySelector(`#workoutLogMount [data-log="${name}"]`)?.value.trim() || "";
}

function readWorkoutTime(prefix, key) {
  const hour = readWorkoutLogField(`${prefix}-time-${key}-hour`);
  const minute = readWorkoutLogField(`${prefix}-time-${key}-minute`);
  if (!hour && !minute) {
    return "";
  }
  return formatWorkoutClock(`${hour}:${minute}`);
}

function readWorkoutLogForm() {
  const mount = document.getElementById("workoutLogMount");
  const placeButton = mount?.querySelector("[data-workout-places]");
  const gymOn = placeButton?.dataset.gym === "1";
  const homeOn = placeButton?.dataset.home === "1";
  if (gymOn === homeOn) {
    showToast("분류를 선택해 주세요");
    return null;
  }
  if (gymOn) {
    const gym = { enabled: true };
    const times = {};
    GYM_TIME_FIELDS.forEach(([key]) => {
      const value = readWorkoutTime("gym", key);
      if (value) {
        times[key] = value;
      }
    });
    if (Object.keys(times).length) {
      gym.times = times;
    }
    const stretchOn = Boolean(mount.querySelector('[data-log-toggle="stretch"]')?.checked);
    if (stretchOn) {
      gym.stretch = { enabled: true, note: readWorkoutLogField("stretch-note") };
    }
    const strength = {};
    GYM_STRENGTH_GROUPS.forEach((group) => {
      const enabled = Boolean(mount.querySelector(`[data-log-toggle="${group.id}"]`)?.checked);
      const moves = {};
      group.moves.forEach(([moveId]) => {
        const sets = readWorkoutLogField(`move-${group.id}-${moveId}-sets`);
        const reps = readWorkoutLogField(`move-${group.id}-${moveId}-reps`);
        const kg = readWorkoutLogField(`move-${group.id}-${moveId}-kg`);
        if (sets || reps || kg) {
          moves[moveId] = { sets, reps, kg };
        }
      });
      if (enabled || Object.keys(moves).length) {
        strength[group.id] = { enabled, moves };
      }
    });
    if (Object.keys(strength).length) {
      gym.strength = strength;
    }
    const cardioOn = Boolean(mount.querySelector('[data-log-toggle="cardio"]')?.checked);
    if (cardioOn) {
      gym.cardio = {
        enabled: true,
        minute: readWorkoutLogField("cardio-minute"),
        second: readWorkoutLogField("cardio-second"),
        speed: readWorkoutLogField("cardio-speed"),
        distance: readWorkoutLogField("cardio-distance"),
        calorie: readWorkoutLogField("cardio-calorie"),
      };
    }
    return { place: "gym", gym };
  }
  const home = { enabled: true };
  const times = {};
  HOME_TIME_FIELDS.forEach(([key]) => {
    const value = readWorkoutTime("home", key);
    if (value) {
      times[key] = value;
    }
  });
  if (Object.keys(times).length) {
    home.times = times;
  }
  const done = {};
  HOME_DONE_FIELDS.forEach(([key]) => {
    if (mount.querySelector(`[data-home-check="${key}"]`)?.checked) {
      done[key] = true;
    }
  });
  if (Object.keys(done).length) {
    home.done = done;
  }
  return { place: "home", home };
}

function appendWorkoutDayLine(col, text, mark) {
  const line = document.createElement("p");
  line.className = "workout-day-log__line";
  if (mark) {
    const accent = document.createElement("span");
    accent.className = "workout-day-log__mark";
    if (mark.plain) {
      accent.classList.add("is-plain");
    } else if (!mark.color) {
      accent.classList.add("is-label");
    }
    if (mark.color) {
      accent.style.color = mark.color;
    }
    accent.textContent = mark.text;
    line.append(accent);
    if (text) {
      line.append(` ${text}`);
    }
  } else {
    line.textContent = text;
  }
  col.appendChild(line);
}

function appendWorkoutExerciseLine(parent, item) {
  if (item.mark) {
    appendWorkoutDayLine(parent, item.text || "", {
      text: item.mark,
      color: item.markColor || "",
      plain: Boolean(item.markPlain),
    });
    return;
  }
  appendWorkoutDayLine(parent, item.text);
}

function appendWorkoutDayCard(list, placeLabel, color, times, exercises, groups) {
  const place = document.createElement("p");
  place.className = "workout-day-place";
  place.style.color = color;
  place.textContent = placeLabel;
  list.appendChild(place);
  const exerciseGroups = groups || [];
  const hasExercises = exerciseGroups.some((group) => group.length) || Boolean(exercises?.length);
  if (!times.length && !hasExercises) {
    return;
  }
  const card = document.createElement("article");
  card.className = "workout-day-log";
  const cols = document.createElement("div");
  cols.className = "workout-day-log__cols";
  const timeCol = document.createElement("div");
  timeCol.className = "workout-day-log__col workout-day-log__col--time";
  const exerciseCol = document.createElement("div");
  exerciseCol.className = "workout-day-log__col";
  times.forEach((item) => appendWorkoutDayLine(timeCol, item.label, { text: item.time }));
  if (groups) {
    exerciseCol.classList.add("is-grouped");
    exerciseGroups.forEach((group) => {
      if (!group.length) {
        return;
      }
      const block = document.createElement("div");
      block.className = "workout-day-log__group";
      group.forEach((item) => appendWorkoutExerciseLine(block, item));
      exerciseCol.appendChild(block);
    });
  } else {
    exercises.forEach((item) => appendWorkoutExerciseLine(exerciseCol, item));
  }
  const hasTimes = times.length > 0;
  if (hasTimes && hasExercises) {
    cols.append(timeCol, exerciseCol);
  } else if (hasTimes) {
    cols.classList.add("is-single");
    cols.append(timeCol);
  } else {
    cols.classList.add("is-single");
    cols.append(exerciseCol);
  }
  card.appendChild(cols);
  list.appendChild(card);
}

function appendWorkoutLogSummary(list, log) {
  let rendered = false;
  const shown = workoutShownPlace(log);
  const gym = shown === "gym" ? log?.gym : null;
  const home = shown === "home" ? log?.home : null;
  if (gym?.enabled) {
    const placeMeta = WORKOUT_PLACES.find((item) => item.id === "gym");
    const color = placeMeta?.labelColor || "#c46a05";
    const times = [];
    GYM_TIME_FIELDS.forEach(([key, label]) => {
      const time = formatWorkoutClock(gym.times?.[key]);
      if (time) {
        times.push({ time, label });
      }
    });
    const groups = [];
    if (gym.stretch?.enabled) {
      groups.push([{ mark: "스트레칭", text: gym.stretch.note || "" }]);
    }
    GYM_STRENGTH_GROUPS.forEach((group) => {
      const saved = gym.strength?.[group.id];
      if (!saved?.enabled) {
        return;
      }
      const lines = [{ mark: group.active }];
      group.moves.forEach(([moveId, moveLabel]) => {
        const move = saved.moves?.[moveId];
        if (!move) {
          return;
        }
        const bits = [];
        if (move.sets) bits.push(`${move.sets}세트`);
        if (move.reps) bits.push(`${move.reps}개`);
        if (move.kg) bits.push(`${move.kg}KG`);
        if (bits.length) {
          lines.push({ text: `${moveLabel} ${bits.join(" ")}` });
        }
      });
      groups.push(lines);
    });
    if (gym.cardio?.enabled) {
      const cardio = gym.cardio;
      const lines = [{ mark: "유산소" }];
      const duration = cardio.minute || cardio.second ? `${cardio.minute || "0"}:${cardio.second || "0"}` : "";
      const distance = cardio.distance ? `${cardio.distance}KM` : "";
      const speed = cardio.speed ? `${cardio.speed}KM/H` : "";
      const calorie = cardio.calorie ? `${cardio.calorie}KCAL` : "";
      const timeDistance = [duration, distance].filter(Boolean).join(" ");
      const speedCalorie = [speed, calorie].filter(Boolean).join(" ");
      if (timeDistance) {
        lines.push({ text: timeDistance });
      }
      if (speedCalorie) {
        lines.push({ text: speedCalorie });
      }
      groups.push(lines);
    }
    appendWorkoutDayCard(list, "헬스장", color, times, null, groups);
    rendered = true;
  }
  if (home?.enabled) {
    const placeMeta = WORKOUT_PLACES.find((item) => item.id === "home");
    const color = placeMeta?.labelColor || "#348a3a";
    const times = [];
    HOME_TIME_FIELDS.forEach(([key, label]) => {
      const time = formatWorkoutClock(home.times?.[key]);
      if (time) {
        times.push({ time, label });
      }
    });
    const exercises = [];
    HOME_DONE_FIELDS.forEach(([key, label]) => {
      if (home.done?.[key]) {
        exercises.push({ mark: label });
      }
    });
    appendWorkoutDayCard(list, "집", color, times, exercises);
    rendered = true;
  }
  return rendered;
}

function openWorkoutLogForm() {
  prunePastWorkoutLogs();
  const key = ensureWorkoutSelectedDateKey();
  const entry = workoutEntryForDate(key);
  editingWorkoutId = entry?.id || null;
  workoutFormDate = parseDateKey(key);
  renderWorkoutLogForm(entry);
  homeHeader.hidden = true;
  workoutView.hidden = true;
  workoutFormView.hidden = false;
  workoutActions?.classList.add("is-hidden");
  headerActions.classList.add("is-empty");
}

function deleteWorkoutEntry() {
  const date = ensureWorkoutSelectedDateKey();
  const existing = workoutEntryForDate(date);
  if (!existing) {
    showToast("이 날짜의 운동 기록이 없습니다");
    return;
  }
  if (!window.confirm("이 날짜의 운동 기록을 모두 삭제할까요?")) {
    return;
  }
  const entries = loadWorkoutEntries().filter((entry) => entry.date !== date);
  if (!saveWorkoutEntries(entries)) {
    return;
  }
  showToast("이 날짜의 운동 기록을 삭제했습니다");
  closeWorkoutForm();
}

function saveWorkoutEntry() {
  const log = readWorkoutLogForm();
  if (!log) {
    return;
  }
  const date = ensureWorkoutSelectedDateKey();
  const existing = workoutEntryForDate(date);
  const previous = existing?.log && typeof existing.log === "object" ? existing.log : {};
  const merged = {
    lastPlace: log.place,
    gym: log.place === "gym" ? log.gym : (previous.gym || { enabled: false }),
    home: log.place === "home" ? log.home : (previous.home || { enabled: false }),
  };
  const entries = loadWorkoutEntries().filter((entry) => entry.date !== date);
  entries.push({
    id: existing?.id || editingWorkoutId || `workout-${Date.now()}`,
    date,
    items: existing?.items && typeof existing.items === "object" ? existing.items : {},
    log: merged,
    updatedAt: Date.now(),
  });
  if (!saveWorkoutEntries(entries)) {
    return;
  }
  const saved = parseDateKey(date);
  workoutViewYear = saved.getFullYear();
  workoutViewMonth = saved.getMonth();
  selectedWorkoutDateKey = date;
  showToast("운동을 저장했습니다");
  closeWorkoutForm();
}

const WORKOUT_RUN_METRICS = {
  time: { label: "시간", unit: "분" },
  km: { label: "키로수", unit: "키로" },
  pace: { label: "페이스", unit: "km/h" },
  cal: { label: "칼로리", unit: "kcal" },
};
const WORKOUT_RUN_GOOD = "#2563eb";
const WORKOUT_RUN_BAD = "#d97706";

function workoutCardioNumber(raw) {
  if (raw == null || raw === "") {
    return null;
  }
  const value = Number(String(raw).replace(/,/g, ""));
  return Number.isFinite(value) ? value : null;
}

function workoutCardioMetricValue(cardio, metric) {
  if (!cardio || !cardio.enabled) {
    return null;
  }
  if (metric === "time") {
    const minute = workoutCardioNumber(cardio.minute);
    const second = workoutCardioNumber(cardio.second);
    if (minute == null && second == null) {
      return null;
    }
    return (minute || 0) + (second || 0) / 60;
  }
  if (metric === "km") {
    return workoutCardioNumber(cardio.distance);
  }
  if (metric === "pace") {
    return workoutCardioNumber(cardio.speed);
  }
  return workoutCardioNumber(cardio.calorie);
}

function formatWorkoutRunMinutes(value) {
  const totalSeconds = Math.round(value * 60);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (seconds === 0) {
    return `${minutes}분`;
  }
  return `${minutes}분 ${seconds}초`;
}

function workoutCardioRecords(metric) {
  const records = [];
  loadWorkoutEntries().forEach((entry) => {
    if (typeof entry.date !== "string") {
      return;
    }
    const cardio = entry.log && entry.log.gym ? entry.log.gym.cardio : null;
    const value = workoutCardioMetricValue(cardio, metric);
    if (value == null) {
      return;
    }
    const date = parseDateKey(entry.date);
    records.push({
      year: date.getFullYear(),
      month: date.getMonth(),
      day: date.getDate(),
      value,
      time: workoutCardioMetricValue(cardio, "time"),
      km: workoutCardioMetricValue(cardio, "km"),
      pace: workoutCardioMetricValue(cardio, "pace"),
      cal: workoutCardioMetricValue(cardio, "cal"),
    });
  });
  records.sort((left, right) => (
    left.year - right.year
    || left.month - right.month
    || left.day - right.day
  ));
  return records;
}

function workoutRunRecordText(record, metric) {
  if (metric === "time") {
    return formatWorkoutRunMinutes(record.value);
  }
  const number = workoutRunTick(record.value);
  if (metric === "km") {
    return `${number}km`;
  }
  if (metric === "pace") {
    return `${number}km/h`;
  }
  return `${number}kcal`;
}

function workoutRunMetricText(value, metric) {
  if (value == null) {
    return "-";
  }
  return workoutRunRecordText({ value }, metric);
}

function workoutRunDetail(record) {
  return {
    date: `${record.month + 1}월 ${record.day}일`,
    time: workoutRunMetricText(record.time, "time"),
    km: workoutRunMetricText(record.km, "km"),
    pace: workoutRunMetricText(record.pace, "pace"),
    cal: workoutRunMetricText(record.cal, "cal"),
  };
}

function workoutRunPreferLower() {
  return false;
}

function workoutRunTick(value) {
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function workoutRunYAxis(minValue, maxValue) {
  let low = minValue;
  let high = maxValue;
  if (!(high > low)) {
    const pad = Math.max(Math.abs(low) * 0.2, 1);
    low -= pad;
    high += pad;
  } else {
    const pad = (high - low) * 0.18;
    low -= pad;
    high += pad;
  }
  if (low < 0 && minValue >= 0) {
    low = 0;
  }
  const span = Math.max(high - low, 1);
  const power = 10 ** Math.floor(Math.log10(span / 3));
  const error = span / 3 / power;
  let step = (error <= 1 ? 1 : error <= 2 ? 2 : error <= 5 ? 5 : 10) * power;
  let min = Math.floor(low / step) * step;
  const max = Math.ceil((high - min) / step) * step + min;
  if (min < 0 && minValue >= 0) {
    min = 0;
  }
  const ticks = [];
  for (let value = min; value <= max + step * 0.001; value += step) {
    ticks.push(Math.round(value * 1000) / 1000);
  }
  if (ticks.length > 5) {
    step *= 2;
    ticks.length = 0;
    for (let value = min; value <= max + step * 0.001; value += step) {
      ticks.push(Math.round(value * 1000) / 1000);
    }
  }
  return { min: ticks[0], max: ticks[ticks.length - 1], ticks };
}

function workoutRunSvg(name, attrs) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", name);
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, String(value));
  });
  return el;
}

function loadWorkoutFightingMemo() {
  const value = readJson(WORKOUT_FIGHTING_MEMO_KEY, "");
  return typeof value === "string" ? memoPlainText(value) : "";
}

function readWorkoutFightingMemoForSync() {
  const input = document.getElementById("workoutFightingInput");
  if (workoutFightingMemoDirty && input) {
    return memoPlainText(input.value);
  }
  return loadWorkoutFightingMemo();
}

function saveWorkoutFightingMemo(text) {
  writeJson(WORKOUT_FIGHTING_MEMO_KEY, memoPlainText(text));
}

function workoutFightingFits(input) {
  return input.scrollHeight <= input.clientHeight + 2;
}

function enforceWorkoutFightingLimit(input) {
  if (input.dataset.composing === "1") {
    return;
  }
  if (workoutFightingFits(input)) {
    input.dataset.acceptedValue = input.value;
    return;
  }
  const attempted = input.value;
  let low = 0;
  let high = attempted.length;
  let best = "";
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    input.value = attempted.slice(0, mid);
    if (workoutFightingFits(input)) {
      best = input.value;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  input.value = best;
  input.dataset.acceptedValue = best;
}

function renderWorkoutFightingMemo() {
  const input = document.getElementById("workoutFightingInput");
  if (!input || document.activeElement === input) {
    return;
  }
  input.value = loadWorkoutFightingMemo();
  input.dataset.acceptedValue = input.value;
}

function workoutRunYearSeries(metric, year) {
  const byMonth = new Map();
  workoutCardioRecords(metric).forEach((record) => {
    if (record.year !== year) {
      return;
    }
    const bucket = byMonth.get(record.month) || [];
    bucket.push(record);
    byMonth.set(record.month, bucket);
  });
  const highPoints = [];
  const lowPoints = [];
  byMonth.forEach((bucket, month) => {
    let high = bucket[0];
    let low = bucket[0];
    bucket.forEach((record) => {
      if (record.value > high.value || (record.value === high.value && record.day > high.day)) {
        high = record;
      }
      if (record.value < low.value || (record.value === low.value && record.day < low.day)) {
        low = record;
      }
    });
    highPoints.push({ x: month, value: high.value, detail: workoutRunDetail(high) });
    lowPoints.push({ x: month, value: low.value, detail: workoutRunDetail(low) });
  });
  highPoints.sort((left, right) => left.x - right.x);
  lowPoints.sort((left, right) => left.x - right.x);
  const axisLabels = Array.from({ length: 12 }, (_, month) => ({ x: month, text: `${month + 1}월` }));
  if (!highPoints.length) {
    return { seriesList: [], axisLabels };
  }
  const lowerIsBetter = workoutRunPreferLower(metric);
  return {
    axisLabels,
    seriesList: [
      {
        points: lowerIsBetter ? lowPoints : highPoints,
        color: WORKOUT_RUN_GOOD,
      },
      {
        points: lowerIsBetter ? highPoints : lowPoints,
        color: WORKOUT_RUN_BAD,
      },
    ],
  };
}

function workoutPdfPointLabel(value, metric) {
  if (metric === "time") {
    const totalSeconds = Math.round(value * 60);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return workoutRunTick(value);
}

function appendWorkoutRunChart(wrap, seriesList, axisLabels, options = {}) {
  const width = options.width ?? 320;
  const height = options.height ?? 156;
  const fontSize = options.fontSize ?? 10;
  const labeled = typeof options.pointLabel === "function";
  const padL = 36;
  const padR = 10;
  const padT = labeled ? 26 : 12;
  const padB = labeled ? 42 : 24;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const pointX = (point) => (Number.isFinite(point.x) ? point.x : point.day);
  let minX = Infinity;
  let maxX = -Infinity;
  let minValue = Infinity;
  let maxValue = -Infinity;
  seriesList.forEach((series) => {
    series.points.forEach((point) => {
      const x = pointX(point);
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minValue = Math.min(minValue, point.value);
      maxValue = Math.max(maxValue, point.value);
    });
  });
  if (options.xDomain) {
    minX = options.xDomain.min;
    maxX = options.xDomain.max;
  } else if (minX === maxX) {
    minX -= 0.45;
    maxX += 0.45;
  } else {
    const xPad = (maxX - minX) * 0.08;
    minX -= xPad;
    maxX += xPad;
  }
  const yAxis = workoutRunYAxis(minValue, maxValue);
  const xAt = (x) => padL + ((x - minX) / (maxX - minX)) * plotW;
  const yAt = (value) => padT + plotH - ((value - yAxis.min) / (yAxis.max - yAxis.min)) * plotH;

  const svg = workoutRunSvg("svg", {
    class: "workout-run-chart__svg",
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
    "aria-label": options.ariaLabel || "",
  });
  yAxis.ticks.forEach((value) => {
    const y = yAt(value);
    svg.appendChild(workoutRunSvg("line", {
      x1: padL,
      y1: y,
      x2: width - padR,
      y2: y,
      stroke: "#efe8da",
      "stroke-width": 1,
    }));
    const label = workoutRunSvg("text", {
      x: padL - 6,
      y,
      "text-anchor": "end",
      "dominant-baseline": "middle",
      fill: "#8a8174",
      "font-size": fontSize,
      "font-weight": 700,
      "font-family": "Pretendard, Apple SD Gothic Neo, sans-serif",
    });
    label.textContent = workoutRunTick(value);
    svg.appendChild(label);
  });

  (axisLabels || []).forEach((item) => {
    const label = workoutRunSvg("text", {
      x: xAt(item.x),
      y: height - 6,
      "text-anchor": "middle",
      fill: "#8a8174",
      "font-size": fontSize,
      "font-weight": 700,
      "font-family": "Pretendard, Apple SD Gothic Neo, sans-serif",
    });
    label.textContent = item.text;
    svg.appendChild(label);
  });

  const tip = options.interactive === false ? null : document.createElement("div");
  if (tip) {
    tip.className = "workout-run-chart__tip";
    tip.hidden = true;
    const tipDate = document.createElement("p");
    const tipMetrics = document.createElement("p");
    const tipTime = document.createElement("span");
    const tipKm = document.createElement("span");
    tipMetrics.append(tipTime, tipKm);
    const tipExtra = document.createElement("p");
    const tipPace = document.createElement("span");
    const tipCal = document.createElement("span");
    tipExtra.append(tipPace, tipCal);
    tip.append(tipDate, tipMetrics, tipExtra);
    const moveTip = (event) => {
      const bounds = wrap.getBoundingClientRect();
      tip.style.left = `${event.clientX - bounds.left}px`;
      tip.style.top = `${event.clientY - bounds.top}px`;
    };
    tip._show = (point, event) => {
      tip.hidden = false;
      tipDate.textContent = point.detail.date;
      tipTime.textContent = point.detail.time;
      tipKm.textContent = point.detail.km;
      tipPace.textContent = point.detail.pace;
      tipCal.textContent = point.detail.cal;
      moveTip(event);
    };
    tip._move = moveTip;
  }

  const pointLabels = [];
  seriesList.forEach((series) => {
    if (series.points.length > 1) {
      svg.appendChild(workoutRunSvg("polyline", {
        points: series.points.map((point) => `${xAt(pointX(point))},${yAt(point.value)}`).join(" "),
        fill: "none",
        stroke: series.color,
        "stroke-width": 2.5,
        "stroke-linejoin": "round",
        "stroke-linecap": "round",
      }));
    }
    series.points.forEach((point) => {
      const cx = xAt(pointX(point));
      const cy = yAt(point.value);
      svg.appendChild(workoutRunSvg("circle", {
        cx,
        cy,
        r: 3.5,
        fill: series.color,
        stroke: "#fff",
        "stroke-width": 1.5,
      }));
      if (labeled) {
        const above = series.color === WORKOUT_RUN_GOOD;
        pointLabels.push({ cx, cy, above, color: series.color, text: options.pointLabel(point.value) });
      }
      if (!tip || !point.detail) {
        return;
      }
      const hit = workoutRunSvg("circle", {
        cx: xAt(pointX(point)),
        cy: yAt(point.value),
        r: 9,
        fill: "transparent",
        cursor: "pointer",
      });
      hit.addEventListener("pointerenter", (event) => tip._show(point, event));
      hit.addEventListener("pointermove", tip._move);
      hit.addEventListener("pointerleave", () => {
        tip.hidden = true;
      });
      svg.appendChild(hit);
    });
  });
  pointLabels.forEach((item) => {
    const label = workoutRunSvg("text", {
      x: item.cx,
      y: item.above ? item.cy - 7 : item.cy + 7,
      "text-anchor": "middle",
      "dominant-baseline": item.above ? "auto" : "hanging",
      fill: item.color,
      "font-size": fontSize,
      "font-weight": 700,
      "font-family": "Pretendard, Apple SD Gothic Neo, sans-serif",
    });
    label.textContent = item.text;
    svg.appendChild(label);
  });
  wrap.appendChild(svg);
  if (tip) {
    wrap.appendChild(tip);
  }
}

function renderWorkoutRunChart() {
  const body = document.getElementById("workoutRunBody");
  if (!body) {
    return;
  }
  const metric = document.querySelector(".workout-run-tabs .workout-run-tab.is-active")?.dataset.run || "time";
  const range = document.querySelector(".workout-run-ranges .workout-run-tab.is-active")?.dataset.runRange || "month";
  const meta = WORKOUT_RUN_METRICS[metric] || WORKOUT_RUN_METRICS.time;
  body.replaceChildren();

  let seriesList = [];
  let axisLabels = null;
  const records = workoutCardioRecords(metric);
  if (range === "all") {
    const byMonth = new Map();
    records.forEach((record) => {
      const key = `${record.year}-${pad2(record.month + 1)}`;
      const bucket = byMonth.get(key) || [];
      bucket.push(record);
      byMonth.set(key, bucket);
    });
    const months = [...byMonth.keys()].sort();
    const showYear = new Set(months.map((key) => key.slice(0, 4))).size > 1;
    const highPoints = [];
    const lowPoints = [];
    months.forEach((key, index) => {
      const bucket = byMonth.get(key);
      let high = bucket[0];
      let low = bucket[0];
      bucket.forEach((record) => {
        if (record.value > high.value || (record.value === high.value && record.day > high.day)) {
          high = record;
        }
        if (record.value < low.value || (record.value === low.value && record.day < low.day)) {
          low = record;
        }
      });
      const label = showYear ? `${high.year}년 ${high.month + 1}월` : `${high.month + 1}월`;
      highPoints.push({ x: index, value: high.value, detail: workoutRunDetail(high) });
      lowPoints.push({ x: index, value: low.value, detail: workoutRunDetail(low) });
      axisLabels = axisLabels || [];
      axisLabels.push({ x: index, text: label });
    });
    if (highPoints.length) {
      const lowerIsBetter = workoutRunPreferLower(metric);
      seriesList = [
        {
          points: lowerIsBetter ? lowPoints : highPoints,
          color: WORKOUT_RUN_GOOD,
          legend: "좋음",
        },
        {
          points: lowerIsBetter ? highPoints : lowPoints,
          color: WORKOUT_RUN_BAD,
          legend: "나쁨",
        },
      ];
    }
  } else {
    const current = records.filter(
      (record) => record.year === workoutViewYear && record.month === workoutViewMonth,
    );
    if (current.length) {
      seriesList = [{
        color: WORKOUT_RUN_BAD,
        legend: `${workoutViewMonth + 1}월`,
        points: current.map((record) => ({
          x: record.day,
          value: record.value,
          detail: workoutRunDetail(record),
        })),
      }];
      axisLabels = current.map((record) => ({ x: record.day, text: `${record.day}일` }));
    }
  }

  if (!seriesList.length) {
    const empty = document.createElement("p");
    empty.className = "workout-run-chart__empty";
    empty.textContent = range === "all"
      ? `${meta.label} 기록이 없습니다.`
      : `이 달의 ${meta.label} 기록이 없습니다.`;
    body.appendChild(empty);
    return;
  }

  const wrap = document.createElement("div");
  wrap.className = "workout-run-chart";
  const unit = document.createElement("p");
  unit.className = "workout-run-chart__unit";
  unit.textContent = meta.unit;
  wrap.appendChild(unit);
  appendWorkoutRunChart(wrap, seriesList, axisLabels, {
    ariaLabel: range === "all"
      ? `유산소 ${meta.label} 비교`
      : `${workoutViewMonth + 1}월 유산소 ${meta.label}`,
  });
  body.appendChild(wrap);
}

function renderWorkoutCalendar() {
  if (!workoutCalendarGrid || !workoutCalendarTitle) {
    return;
  }
  prunePastWorkoutLogs();
  const today = new Date();
  const firstDay = new Date(workoutViewYear, workoutViewMonth, 1);
  const totalDays = daysInMonth(workoutViewYear, workoutViewMonth);
  const startWeekday = firstDay.getDay();

  workoutCalendarTitle.textContent = `${workoutViewYear}년 ${workoutViewMonth + 1}월`;
  workoutCalendarGrid.replaceChildren();

  for (let i = 0; i < startWeekday; i += 1) {
    const cell = document.createElement("div");
    cell.className = "calendar-cell is-empty";
    workoutCalendarGrid.appendChild(cell);
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(workoutViewYear, workoutViewMonth, day);
    const key = dateKey(date);
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "calendar-cell";
    cell.setAttribute(
      "aria-label",
      `${workoutViewYear}년 ${workoutViewMonth + 1}월 ${day}일`,
    );

    const entry = workoutEntryForDate(key);
    const place = WORKOUT_PLACES.find((item) => item.id === workoutShownPlace(entry?.log));
    const items = entry?.items && typeof entry.items === "object" ? entry.items : {};
    let activeCount = place ? 1 : 0;
    if (place) {
      cell.classList.add(place.id === "home" ? "is-home" : "is-gym");
      cell.style.background = place.color;
    } else {
      const stripes = document.createElement("span");
      stripes.className = "workout-stripes";
      stripes.setAttribute("aria-hidden", "true");
      WORKOUT_CATEGORIES.forEach((category) => {
        const band = document.createElement("span");
        const active = Object.prototype.hasOwnProperty.call(items, category.id);
        if (active) {
          activeCount += 1;
        }
        band.style.background = active ? category.color : WORKOUT_STRIPE_IDLE;
        stripes.appendChild(band);
      });
      cell.appendChild(stripes);
    }

    const number = document.createElement("span");
    number.className = "calendar-day";
    number.textContent = String(day);
    cell.appendChild(number);

    if (activeCount > 0) {
      cell.classList.add("has-workout");
    }
    if (sameDay(date, today)) {
      cell.classList.add("is-today");
    }
    if (selectedWorkoutDateKey === key) {
      cell.classList.add("is-selected");
    }

    cell.addEventListener("click", () => {
      workoutDayEditing = false;
      workoutGoalEdit = false;
      workoutPlanEdit = false;
      selectedWorkoutDateKey = key;
      renderWorkoutCalendar();
    });
    workoutCalendarGrid.appendChild(cell);
  }

  renderWorkoutWeekAchieve();
  renderWorkoutWeekPlan();
  renderWorkoutSelectedDayPanels();
  renderWorkoutFightingMemo();
  renderWorkoutRunChart();
}

function ensureWorkoutSelectedDateKey() {
  if (selectedWorkoutDateKey) {
    return selectedWorkoutDateKey;
  }
  selectedWorkoutDateKey = dateKey(todayDate());
  return selectedWorkoutDateKey;
}

function workoutSelectedDayLabel(date) {
  if (sameDay(date, todayDate())) {
    return "오늘의 운동";
  }
  return `${date.getMonth() + 1}월 ${date.getDate()}일의 운동`;
}

function fillWorkoutSelectedDayPanel(titleEl, hintEl, contentEl, listEl, key) {
  if (!titleEl || !hintEl || !contentEl || !listEl) {
    return;
  }
  const selectedDate = parseDateKey(key);
  titleEl.textContent = workoutSelectedDayLabel(selectedDate);
  const entry = workoutEntryForDate(key);
  const items = entry?.items && typeof entry.items === "object" ? entry.items : {};
  const checked = WORKOUT_CATEGORIES.filter((category) =>
    Object.prototype.hasOwnProperty.call(items, category.id),
  );

  const hasLog = Boolean(entry?.log?.gym?.enabled || entry?.log?.home?.enabled);
  if (!checked.length && !hasLog) {
    hintEl.hidden = false;
    hintEl.textContent = "이 날짜의 운동이 없습니다.";
    contentEl.hidden = true;
    listEl.replaceChildren();
    return;
  }

  hintEl.hidden = true;
  contentEl.hidden = false;
  listEl.replaceChildren();
  checked.forEach((category) => {
    const item = document.createElement("article");
    item.className = "schedule-entry schedule-entry--selected";
    const body = document.createElement("div");
    body.className = "schedule-entry__body";
    const title = document.createElement("p");
    title.className = "schedule-entry__title";
    title.textContent = category.label;
    title.style.borderLeftColor = category.color;
    body.appendChild(title);
    const detailText = String(items[category.id] || "").trim();
    if (detailText) {
      const detail = document.createElement("p");
      detail.className = "schedule-entry__detail";
      detail.textContent = detailText;
      body.appendChild(detail);
    }
    item.appendChild(body);
    listEl.appendChild(item);
  });
  const renderedLog = hasLog ? appendWorkoutLogSummary(listEl, entry.log) : false;
  if (!checked.length && !renderedLog) {
    hintEl.hidden = false;
    hintEl.textContent = "이 날짜의 운동이 없습니다.";
    contentEl.hidden = true;
    listEl.replaceChildren();
  }
}

function renderWorkoutDayEditor(key) {
  const editor = document.getElementById("workoutDayEditor");
  if (!editor) {
    return;
  }
  const entry = workoutEntryForDate(key);
  const items = entry?.items && typeof entry.items === "object" ? entry.items : {};
  const list = document.createElement("div");
  list.className = "workout-checks";
  WORKOUT_CATEGORIES.forEach((category) => {
    const row = document.createElement("div");
    row.className = "workout-check-row";
    const label = document.createElement("label");
    label.className = "workout-check";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.dataset.workout = category.id;
    const checked = Object.prototype.hasOwnProperty.call(items, category.id);
    box.checked = checked;
    const name = document.createElement("span");
    name.textContent = category.label;
    name.style.color = category.color;
    label.append(box, name);
    const detail = document.createElement("textarea");
    detail.className = "workout-detail";
    detail.dataset.workout = category.id;
    detail.rows = 3;
    detail.placeholder = `${category.label} 상세 내용을 입력하세요`;
    detail.value = checked ? String(items[category.id] || "") : "";
    detail.hidden = !checked;
    box.addEventListener("change", () => {
      detail.hidden = !box.checked;
      if (box.checked) {
        detail.focus();
      }
    });
    row.append(label, detail);
    list.appendChild(row);
  });
  editor.replaceChildren(list);
}

function saveWorkoutDayEdits() {
  const editor = document.getElementById("workoutDayEditor");
  const items = {};
  WORKOUT_CATEGORIES.forEach((category) => {
    const box = editor?.querySelector(`input[data-workout="${category.id}"]`);
    const detail = editor?.querySelector(`textarea[data-workout="${category.id}"]`);
    if (box?.checked) {
      items[category.id] = String(detail?.value || "");
    }
  });
  const date = ensureWorkoutSelectedDateKey();
  const existing = workoutEntryForDate(date);
  const entries = loadWorkoutEntries().filter((entry) => entry.date !== date);
  if (!Object.keys(items).length) {
    if (!existing) {
      showToast("항목을 하나 이상 선택해 주세요");
      return;
    }
    if (!saveWorkoutEntries(entries)) {
      return;
    }
    workoutDayEditing = false;
    showToast("운동을 삭제했습니다");
    renderWorkoutCalendar();
    return;
  }
  entries.push({
    id: existing?.id || `workout-${Date.now()}`,
    date,
    items,
    updatedAt: Date.now(),
  });
  if (!saveWorkoutEntries(entries)) {
    return;
  }
  workoutDayEditing = false;
  showToast("운동을 저장했습니다");
  renderWorkoutCalendar();
}

function renderWorkoutSelectedDayPanels() {
  const key = ensureWorkoutSelectedDateKey();
  const editor = document.getElementById("workoutDayEditor");
  const editBtn = document.getElementById("workoutDayEditBtn");
  const hintEl = document.getElementById("workoutSelectedDayHint");
  const contentEl = document.getElementById("workoutSelectedDayContent");
  const titleEl = document.getElementById("workoutSelectedDayTitle");
  if (editBtn) {
    editBtn.textContent = workoutDayEditing ? "저장" : "수정";
  }
  if (titleEl) {
    titleEl.textContent = workoutSelectedDayLabel(parseDateKey(key));
  }
  if (workoutDayEditing) {
    if (hintEl) {
      hintEl.hidden = true;
    }
    if (contentEl) {
      contentEl.hidden = true;
    }
    if (editor) {
      editor.hidden = false;
      renderWorkoutDayEditor(key);
    }
    return;
  }
  if (editor) {
    editor.hidden = true;
  }
  fillWorkoutSelectedDayPanel(
    titleEl,
    hintEl,
    contentEl,
    document.getElementById("workoutSelectedDayList"),
    key,
  );
}

function shiftWorkoutMonth(delta) {
  workoutGoalEdit = false;
  workoutPlanEdit = false;
  workoutDayEditing = false;
  const next = new Date(workoutViewYear, workoutViewMonth + delta, 1);
  workoutViewYear = next.getFullYear();
  workoutViewMonth = next.getMonth();
  const today = todayDate();
  if (
    workoutViewYear === today.getFullYear() &&
    workoutViewMonth === today.getMonth()
  ) {
    selectedWorkoutDateKey = dateKey(today);
  } else {
    selectedWorkoutDateKey = `${workoutViewYear}-${pad2(workoutViewMonth + 1)}-01`;
  }
  renderWorkoutCalendar();
}

function shiftScheduleMonth(delta) {
  flushScheduleTodos();
  exitScheduleTodoEditMode({ discard: true });
  const next = new Date(scheduleViewYear, scheduleViewMonth + delta, 1);
  scheduleViewYear = next.getFullYear();
  scheduleViewMonth = next.getMonth();
  const today = todayDate();
  if (
    scheduleViewYear === today.getFullYear() &&
    scheduleViewMonth === today.getMonth()
  ) {
    selectedScheduleDateKey = dateKey(today);
  } else if (selectedScheduleDateKey) {
    const selected = parseDateKey(selectedScheduleDateKey);
    if (
      selected.getFullYear() !== scheduleViewYear ||
      selected.getMonth() !== scheduleViewMonth
    ) {
      selectedScheduleDateKey = `${scheduleViewYear}-${pad2(scheduleViewMonth + 1)}-01`;
    }
  } else {
    selectedScheduleDateKey = `${scheduleViewYear}-${pad2(scheduleViewMonth + 1)}-01`;
  }
  scheduleTodoLoadedMonth = "";
  renderScheduleCalendar();
  renderScheduleTodoList();
}

function closeAllPickers() {
  yearPickerPanel.hidden = true;
  monthPickerPanel.hidden = true;
  dayPickerPanel.hidden = true;
  categoryPanel.hidden = true;
}

function syncDateButtons() {
  yearPickerBtn.textContent = `${formDate.getFullYear()}년`;
  monthPickerBtn.textContent = `${formDate.getMonth() + 1}월`;
  dayPickerBtn.textContent = `${formDate.getDate()}일`;
}

function clampFormDay() {
  const maxDay = daysInMonth(formDate.getFullYear(), formDate.getMonth());
  if (formDate.getDate() > maxDay) {
    formDate = new Date(formDate.getFullYear(), formDate.getMonth(), maxDay, 12);
  }
}

function renderYearPanel() {
  const currentYear = new Date().getFullYear();
  yearPickerPanel.replaceChildren();
  for (let year = currentYear + 1; year >= currentYear - 10; year -= 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${year}년`;
    if (year === formDate.getFullYear()) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      formDate = new Date(year, formDate.getMonth(), formDate.getDate(), 12);
      clampFormDay();
      syncDateButtons();
      closeAllPickers();
    });
    yearPickerPanel.appendChild(option);
  }
}

function renderMonthPanel() {
  monthPickerPanel.replaceChildren();
  for (let month = 1; month <= 12; month += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${month}월`;
    if (month === formDate.getMonth() + 1) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      formDate = new Date(formDate.getFullYear(), month - 1, formDate.getDate(), 12);
      clampFormDay();
      syncDateButtons();
      closeAllPickers();
    });
    monthPickerPanel.appendChild(option);
  }
}

function renderDayPanel() {
  const total = daysInMonth(formDate.getFullYear(), formDate.getMonth());
  dayPickerPanel.replaceChildren();
  for (let day = 1; day <= total; day += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${day}일`;
    if (day === formDate.getDate()) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      formDate = new Date(formDate.getFullYear(), formDate.getMonth(), day, 12);
      syncDateButtons();
      closeAllPickers();
    });
    dayPickerPanel.appendChild(option);
  }
}

function togglePicker(panel, render) {
  const willOpen = panel.hidden;
  closeAllPickers();
  if (!willOpen) {
    return;
  }
  render();
  panel.hidden = false;
}

function renderCategoryPanel() {
  categoryPanel.replaceChildren();
  CATEGORIES.forEach((category) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "category-option";
    if (category.id === selectedCategory) {
      option.classList.add("is-selected");
    }

    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = category.color;

    const label = document.createElement("span");
    label.textContent = category.label;

    option.append(dot, label);
    option.addEventListener("click", () => {
      selectedCategory = category.id;
      syncCategoryButton();
      closeAllPickers();
    });
    categoryPanel.appendChild(option);
  });
}

function syncCategoryButton() {
  const category = categoryById(selectedCategory);
  if (!category) {
    categoryDot.classList.add("is-empty");
    categoryDot.style.background = "";
    categoryLabel.textContent = "분류 선택";
    return;
  }
  categoryDot.classList.remove("is-empty");
  categoryDot.style.background = category.color;
  categoryLabel.textContent = category.label;
}

function getFormValues() {
  return {
    date: dateKey(formDate),
    url: "",
    category: selectedCategory,
    body: memoBody.value.trim(),
  };
}

function economyFormDateKey() {
  return selectedDateKey || dateKey(todayDate());
}

function fillForm(values) {
  formDate = values.date ? parseDateKey(values.date) : parseDateKey(economyFormDateKey());
  selectedCategory = values.category || "";
  memoBody.value = values.body || "";
  syncDateButtons();
  syncCategoryButton();
  closeAllPickers();
}

function openMemoForm(values = null, draftId = null, memoId = null) {
  editingDraftId = draftId;
  editingMemoId = memoId;
  fillForm(values || { date: economyFormDateKey() });
  homeHeader.hidden = true;
  calendarView.hidden = true;
  memoView.hidden = false;
}

function closeMemoForm() {
  editingDraftId = null;
  editingMemoId = null;
  closeAllPickers();
  memoView.hidden = true;
  homeHeader.hidden = false;
  calendarView.hidden = false;
  renderCalendar();
}

function openDraftSheet() {
  closeAllPickers();
  renderDraftList();
  draftSheet.hidden = false;
}

function closeDraftSheet() {
  draftSheet.hidden = true;
}

function draftPreview(draft) {
  const category = categoryById(draft.category);
  const title = draft.body || draft.url || "(내용 없음)";
  return {
    title: title.length > 40 ? `${title.slice(0, 40)}…` : title,
    meta: `${draft.date}${category ? ` · ${category.label}` : ""}`,
  };
}

function renderDraftList() {
  const drafts = loadDrafts().slice().sort((a, b) => b.updatedAt - a.updatedAt);
  draftList.replaceChildren();

  if (!drafts.length) {
    const empty = document.createElement("p");
    empty.className = "draft-empty";
    empty.textContent = "임시저장된 메모가 없습니다.";
    draftList.appendChild(empty);
    return;
  }

  drafts.forEach((draft) => {
    const row = document.createElement("div");
    row.className = "draft-item";

    const loadBtn = document.createElement("button");
    loadBtn.type = "button";
    loadBtn.className = "draft-item__main";
    const preview = draftPreview(draft);
    loadBtn.innerHTML = `<strong>${preview.title}</strong><span>${preview.meta}</span>`;
    loadBtn.addEventListener("click", () => {
      closeDraftSheet();
      openMemoForm(draft, draft.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "draft-item__delete";
    deleteBtn.textContent = "삭제";
    deleteBtn.addEventListener("click", () => {
      saveDrafts(loadDrafts().filter((item) => item.id !== draft.id));
      renderDraftList();
      showToast("임시저장을 삭제했습니다");
    });

    row.append(loadBtn, deleteBtn);
    draftList.appendChild(row);
  });
}

function saveDraft() {
  const values = getFormValues();
  if (!values.body && !values.category) {
    showToast("저장할 내용을 입력해 주세요");
    return;
  }

  const drafts = loadDrafts();
  const now = Date.now();

  if (editingDraftId) {
    const index = drafts.findIndex((item) => item.id === editingDraftId);
    if (index >= 0) {
      drafts[index] = { ...drafts[index], ...values, updatedAt: now };
      saveDrafts(drafts);
      showToast("임시저장했습니다");
      return;
    }
  }

  const draft = {
    id: `draft-${now}`,
    ...values,
    updatedAt: now,
  };
  drafts.unshift(draft);
  editingDraftId = draft.id;
  saveDrafts(drafts);
  showToast("임시저장했습니다");
}

function saveMemo() {
  const values = getFormValues();
  if (!values.category) {
    showToast("분류를 선택해 주세요");
    return;
  }
  if (!values.body) {
    showToast("메모를 입력해 주세요");
    return;
  }

  const memos = loadMemos();
  const now = Date.now();

  if (editingMemoId) {
    const index = memos.findIndex((item) => item.id === editingMemoId);
    if (index >= 0) {
      memos[index] = {
        ...memos[index],
        ...values,
        updatedAt: now,
      };
      saveMemos(memos);
      editingMemoId = null;
      const savedDate = parseDateKey(values.date);
      viewYear = savedDate.getFullYear();
      viewMonth = savedDate.getMonth();
      selectedDateKey = values.date;
      showToast("수정했습니다");
      closeMemoForm();
      return;
    }
  }

  memos.push({
    id: `memo-${now}`,
    ...values,
    createdAt: now,
  });
  saveMemos(memos);

  if (editingDraftId) {
    saveDrafts(loadDrafts().filter((item) => item.id !== editingDraftId));
    editingDraftId = null;
  }

  const savedDate = parseDateKey(values.date);
  viewYear = savedDate.getFullYear();
  viewMonth = savedDate.getMonth();
  selectedDateKey = values.date;
  showToast("캘린더에 저장했습니다");
  closeMemoForm();
}

function enterHome(account, { section } = {}) {
  if (isSharedAccount(account)) {
    enterShared(account);
    return;
  }

  currentAccount = account;
  sessionStorage.setItem(SESSION_KEY, account.key);
  loginError.hidden = true;
  loginForm.reset();
  closeMemoForm();
  closeDraftSheet();
  // Login opens the current week/month; older records stay stored and browsable.
  routineViewMonday = null;
  ensureRoutineWeek({ followCurrentWeek: true, notify: false });
  snapHomeCalendarsToCurrentMonth();
  startPersonalHomeSync();
  const nextSection =
    section || sessionStorage.getItem(SECTION_KEY) || "schedule";
  setActiveSection(nextSection);
  showPage("home");
}

function logout() {
  flushMemoAutosaveNow();
  flushRoutineMemo();
  flushScheduleTodos();
  flushEconomyMonthMemo();
  flushLanguageMonthMemo();
  flushLanguageDayTodos();
  flushDevDayTodos();
  closeLanguageDayTodoMove();
  closeDevDayTodoMove();
  closeDevGoalPopup();
  closeLanguageDayTodoRoutine();
  closeLanguageDayTodoDelete();
  flushScheduleWeekTodos();
  closeScheduleWeekTodoMove();
  flushRoutineWeekTodos();
  closeRoutineWeekTodoMove();
  flushScheduleDayTodos();
  closeScheduleDayTodoMove();
  flushPersonalHomePushNow();
  stopPersonalHomeSync();
  currentAccount = null;
  stopSharedBoardSync();
  setSharedTitleEditing(false);
  sessionStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SECTION_KEY);
  loginError.hidden = true;
  loginForm.reset();
  closeMemoForm();
  closeDraftSheet();
  showPage("login");
  loginId.focus();
}

function restoreSession() {
  const savedKey = sessionStorage.getItem(SESSION_KEY);
  if (!savedKey) {
    showPage("login");
    return;
  }

  const account =
    ACCOUNTS.find((item) => item.key === savedKey) ||
    ACCOUNTS.find(
      (item) =>
        item.role === "personal" &&
        item.id.toUpperCase() === savedKey.toUpperCase(),
    );

  if (!account) {
    logout();
    return;
  }

  enterHome(account);
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const account = findAccount(loginId.value, loginPassword.value);
  if (!account) {
    loginError.hidden = false;
    return;
  }
  if (isSharedAccount(account)) {
    enterShared(account);
    return;
  }
  enterHome(account);
});

function memosInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  return loadMemos()
    .filter((memo) => typeof memo.date === "string" && memo.date.startsWith(prefix))
    .slice()
    .sort((a, b) => {
      if (a.date === b.date) {
        return (a.createdAt || 0) - (b.createdAt || 0);
      }
      return a.date.localeCompare(b.date);
    });
}

function buildPdfPieChart(year, monthIndex) {
  const { counts, total } = categoryCountsInMonth(year, monthIndex);
  const slices = CATEGORIES.map((category) => ({
    ...category,
    count: counts[category.id] || 0,
  })).filter((item) => item.count > 0);

  const wrap = document.createElement("div");
  wrap.className = "pdf-pie";

  const canvas = document.createElement("canvas");
  canvas.className = "pdf-chart-canvas";
  canvas.width = 240;
  canvas.height = 240;
  const ctx = canvas.getContext("2d");
  const cx = 120;
  const cy = 120;
  const radius = 104;
  const hole = 56;

  if (!total) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#efe8da";
    ctx.fill();
  } else {
    let angle = -Math.PI / 2;
    slices.forEach((slice) => {
      const sweep = (slice.count / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, angle, angle + sweep);
      ctx.closePath();
      ctx.fillStyle = slice.soft || slice.color;
      ctx.fill();
      angle += sweep;
    });
  }

  ctx.beginPath();
  ctx.arc(cx, cy, hole, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.fillStyle = "#222222";
  ctx.font = "800 34px Pretendard, Apple SD Gothic Neo, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(total), cx, cy - 8);

  ctx.fillStyle = "#8a8174";
  ctx.font = "700 16px Pretendard, Apple SD Gothic Neo, sans-serif";
  ctx.fillText("건", cx, cy + 18);

  wrap.appendChild(canvas);
  return { wrap, total, slices };
}

function buildPdfCalendar(year, monthIndex, kind = "economy") {
  const wrap = document.createElement("div");
  wrap.className =
    kind === "language"
      ? "pdf-cal pdf-cal--language"
      : kind === "dev"
        ? "pdf-cal pdf-cal--dev"
        : kind === "schedule"
          ? "pdf-cal pdf-cal--schedule"
          : "pdf-cal pdf-cal--economy";
  const weekdays = document.createElement("div");
  weekdays.className = "pdf-cal-weekdays";
  ["일", "월", "화", "수", "목", "금", "토"].forEach((label) => {
    const span = document.createElement("span");
    span.textContent = label;
    weekdays.appendChild(span);
  });

  const grid = document.createElement("div");
  grid.className = "pdf-cal-grid";
  const startWeekday = new Date(year, monthIndex, 1).getDay();
  const totalDays = daysInMonth(year, monthIndex);

  for (let i = 0; i < startWeekday; i += 1) {
    const empty = document.createElement("div");
    empty.className = "pdf-cal-cell is-empty";
    grid.appendChild(empty);
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const cell = document.createElement("div");
    cell.className = "pdf-cal-cell";
    cell.textContent = String(day);
    if (kind === "language") {
      const dayEntries = languageEntriesForDay(year, monthIndex, day);
      if (dayEntries.length) {
        cell.classList.add("has-memo");
        cell.style.background = LANG_CALENDAR_COLOR;
      }
    } else if (kind === "schedule") {
      const dayEntries = scheduleEntriesForDay(year, monthIndex, day);
      if (dayEntries.length >= 2) {
        cell.classList.add("has-memo");
        cell.style.background = "#c4ae5a";
      } else if (dayEntries.length === 1) {
        const category = primaryScheduleCategory(dayEntries);
        if (category) {
          cell.classList.add("has-memo");
          cell.style.background = category.soft;
        }
      } else if (sameDay(new Date(year, monthIndex, day), new Date())) {
        cell.classList.add("is-today");
      }
    } else if (kind === "dev") {
      const key = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
      paintDevStudyCell(cell, key);
    } else {
      const dayMemos = memosForDay(year, monthIndex, day);
      const category = dayMemos.length ? primaryMemoCategory(dayMemos) : null;
      if (category) {
        cell.classList.add("has-memo");
        cell.style.background = category.soft;
      }
    }
    grid.appendChild(cell);
  }

  wrap.append(weekdays, grid);
  return wrap;
}

function languageEntriesInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  return loadLanguageEntries()
    .filter((entry) => typeof entry.date === "string" && entry.date.startsWith(prefix))
    .slice()
    .sort((a, b) => {
      if (a.date === b.date) {
        return String(a.startTime || "").localeCompare(String(b.startTime || ""));
      }
      return a.date.localeCompare(b.date);
    });
}

function buildLanguagePdfSheet(year, monthIndex) {
  const host = document.createElement("div");
  host.className = "pdf-host";
  host.setAttribute("aria-hidden", "true");

  const root = document.createElement("div");
  root.className = "pdf-root";

  const title = document.createElement("h1");
  title.className = "pdf-title";
  title.textContent = `${year}년 ${monthIndex + 1}월`;
  root.appendChild(title);

  const row = document.createElement("div");
  row.className = "pdf-row pdf-row--language";

  const studyCard = document.createElement("section");
  studyCard.className = "pdf-card pdf-card--study";
  const studyTitle = document.createElement("h2");
  studyTitle.className = "pdf-card__title";
  studyTitle.textContent = "공부시간";
  const studyValue = document.createElement("p");
  studyValue.className = "pdf-achieve-value";
  const totalMinutes = languageMinutesInMonth(year, monthIndex);
  studyValue.textContent = formatMinutesLabel(totalMinutes);
  const studyHint = document.createElement("p");
  studyHint.className = "pdf-achieve-count";
  studyHint.textContent = "이번 달 총 공부시간";
  studyCard.append(studyTitle, studyValue, studyHint);

  const categoryCard = document.createElement("section");
  categoryCard.className = "pdf-card pdf-card--lang-cats";
  const categoryTitle = document.createElement("h2");
  categoryTitle.className = "pdf-card__title";
  categoryTitle.textContent = "분류별 공부시간";
  const categoryList = document.createElement("div");
  categoryList.className = "pdf-lang-cats";
  const categoryTotals = languageMinutesByCategory(year, monthIndex);
  LANG_CATEGORIES.forEach((category) => {
    const line = document.createElement("div");
    line.className = "pdf-lang-cat";
    const name = document.createElement("span");
    name.className = "pdf-lang-cat__name";
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = category.color;
    const label = document.createElement("span");
    label.textContent = category.label;
    name.append(dot, label);
    const time = document.createElement("span");
    time.className = "pdf-lang-cat__time";
    time.style.color = category.color;
    time.textContent = formatMinutesLabel(categoryTotals[category.id] || 0);
    line.append(name, time);
    categoryList.appendChild(line);
  });
  categoryCard.append(categoryTitle, categoryList);

  const calendarCard = document.createElement("section");
  calendarCard.className = "pdf-card pdf-card--calendar";
  const calendarTitleEl = document.createElement("h2");
  calendarTitleEl.className = "pdf-card__title";
  calendarTitleEl.textContent = "캘린더";
  calendarCard.append(
    calendarTitleEl,
    buildPdfCalendar(year, monthIndex, "language"),
  );

  row.append(studyCard, categoryCard, calendarCard);
  root.appendChild(row);

  const tableWrap = document.createElement("div");
  tableWrap.className = "pdf-table-wrap";
  const table = document.createElement("table");
  table.className = "pdf-table pdf-table--language";
  const thead = document.createElement("thead");
  thead.innerHTML =
    "<tr><th>날짜</th><th>분류</th><th>시작시간</th><th>끝난시간</th><th>공부시간</th><th>메모 상세</th></tr>";
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  const monthEntries = languageEntriesInMonth(year, monthIndex);

  if (!monthEntries.length) {
    const emptyRow = document.createElement("tr");
    emptyRow.innerHTML =
      '<td colspan="6" style="text-align:center;color:#8a8174;font-weight:700;">이번 달 작성된 기록이 없습니다.</td>';
    tbody.appendChild(emptyRow);
  } else {
    monthEntries.forEach((entry, index) => {
      const category = langCategoryById(entry.category);
      const tr = document.createElement("tr");
      tr.className = "pdf-record";
      const dateCell = document.createElement("td");
      dateCell.className = "pdf-date-span";
      dateCell.textContent = `${Number(entry.date.slice(-2))}일`;
      tr.appendChild(dateCell);

      const catCell = document.createElement("td");
      const cat = document.createElement("span");
      cat.className = "pdf-cat";
      const dot = document.createElement("span");
      dot.className = "category-dot";
      dot.style.background = category?.color || "#8a8174";
      const label = document.createElement("span");
      label.textContent = category?.label || "미분류";
      cat.append(dot, label);
      catCell.appendChild(cat);

      const startCell = document.createElement("td");
      startCell.textContent = entry.startTime || "-";

      const endCell = document.createElement("td");
      endCell.textContent = entry.endTime || "-";

      const durationCell = document.createElement("td");
      durationCell.textContent =
        formatStudyDuration(entry.startTime, entry.endTime) || "-";

      const detailCell = document.createElement("td");
      const detail = document.createElement("div");
      detail.className = "pdf-memo-detail";
      if (entry.body) {
        const body = document.createElement("div");
        body.className = "pdf-memo-body";
        body.textContent = entry.body;
        detail.appendChild(body);
      } else {
        detail.textContent = "-";
      }
      detailCell.appendChild(detail);

      tr.append(catCell, startCell, endCell, durationCell, detailCell);
      tbody.appendChild(tr);
    });
  }

  table.appendChild(tbody);
  tableWrap.appendChild(table);
  root.appendChild(tableWrap);
  host.appendChild(root);
  return { host, root };
}

function buildPdfSheet(year, monthIndex) {
  const host = document.createElement("div");
  host.className = "pdf-host";
  host.setAttribute("aria-hidden", "true");

  const root = document.createElement("div");
  root.className = "pdf-root";

  const title = document.createElement("h1");
  title.className = "pdf-title";
  title.textContent = `${year}년 ${monthIndex + 1}월`;
  root.appendChild(title);

  const row = document.createElement("div");
  row.className = "pdf-row";

  const achieveCard = document.createElement("section");
  achieveCard.className = "pdf-card pdf-card--achieve";
  const achieveTitle = document.createElement("h2");
  achieveTitle.className = "pdf-card__title";
  achieveTitle.textContent = "달성률";
  const goal = economyAchieveGoal(year, monthIndex);
  const achieved = achievedDaysInMonth(year, monthIndex);
  const percent = goal ? Math.round((achieved / goal) * 100) : 0;
  const achieveValue = document.createElement("p");
  achieveValue.className = "pdf-achieve-value";
  achieveValue.textContent = `${percent}%`;
  const achieveCountText = document.createElement("p");
  achieveCountText.className = "pdf-achieve-count";
  achieveCountText.textContent = `${achieved}일 / ${goal}일`;
  const bar = document.createElement("div");
  bar.className = "pdf-achieve-bar";
  const fill = document.createElement("div");
  fill.className = "pdf-achieve-bar__fill";
  fill.style.width = `${Math.min(percent, 100)}%`;
  bar.appendChild(fill);
  achieveCard.append(achieveTitle, achieveValue, achieveCountText, bar);

  const chartCard = document.createElement("section");
  chartCard.className = "pdf-card pdf-card--chart";
  const chartTitle = document.createElement("h2");
  chartTitle.className = "pdf-card__title";
  chartTitle.textContent = "통계";
  const chartWrap = document.createElement("div");
  chartWrap.className = "pdf-chart-wrap";
  const pie = buildPdfPieChart(year, monthIndex);
  chartWrap.appendChild(pie.wrap);
  if (!pie.total) {
    const empty = document.createElement("p");
    empty.className = "pdf-empty";
    empty.textContent = "작성된 메모 없음";
    chartWrap.appendChild(empty);
  } else {
    const legend = document.createElement("div");
    legend.className = "pdf-chart-legend";
    pie.slices.forEach((slice) => {
      const legendRow = document.createElement("div");
      legendRow.className = "pdf-chart-legend__row";
      const name = document.createElement("span");
      name.className = "pdf-chart-legend__name";
      const dot = document.createElement("span");
      dot.className = "category-dot";
      dot.style.background = slice.color;
      const label = document.createElement("span");
      label.textContent = slice.label;
      name.append(dot, label);
      const value = document.createElement("span");
      value.textContent = `${Math.round((slice.count / pie.total) * 100)}%`;
      legendRow.append(name, value);
      legend.appendChild(legendRow);
    });
    chartWrap.appendChild(legend);
  }
  chartCard.append(chartTitle, chartWrap);

  const calendarCard = document.createElement("section");
  calendarCard.className = "pdf-card pdf-card--calendar";
  const calendarTitleEl = document.createElement("h2");
  calendarTitleEl.className = "pdf-card__title";
  calendarTitleEl.textContent = "캘린더";
  calendarCard.append(calendarTitleEl, buildPdfCalendar(year, monthIndex));

  row.append(achieveCard, chartCard, calendarCard);
  root.appendChild(row);

  const tableWrap = document.createElement("div");
  tableWrap.className = "pdf-table-wrap";
  const table = document.createElement("table");
  table.className = "pdf-table pdf-table--economy";

  const thead = document.createElement("thead");
  thead.innerHTML =
    "<tr><th>날짜/분류</th><th>메모상세</th><th>날짜/분류</th><th>메모상세</th></tr>";
  table.appendChild(thead);
  const tbody = document.createElement("tbody");
  const monthMemos = memosInMonth(year, monthIndex);

  if (!monthMemos.length) {
    const emptyRow = document.createElement("tr");
    emptyRow.innerHTML =
      '<td colspan="4" style="text-align:center;color:#8a8174;font-weight:700;">이번 달 작성된 메모가 없습니다.</td>';
    tbody.appendChild(emptyRow);
  } else {
    for (let index = 0; index < monthMemos.length; index += 2) {
      const tr = document.createElement("tr");
      tr.className = "pdf-record";
      tr.append(...buildEconomyPdfMemoCells(monthMemos[index]));
      if (monthMemos[index + 1]) {
        tr.append(...buildEconomyPdfMemoCells(monthMemos[index + 1]));
      } else {
        tr.append(document.createElement("td"), document.createElement("td"));
      }
      tbody.appendChild(tr);
    }
  }

  table.appendChild(tbody);
  tableWrap.appendChild(table);
  root.appendChild(tableWrap);
  host.appendChild(root);
  return { host, root };
}

function splitMemoLead(text) {
  const raw = String(text || "");
  const breakAt = raw.indexOf("\n");
  if (breakAt === -1) {
    return { lead: raw, rest: "" };
  }
  return { lead: raw.slice(0, breakAt), rest: raw.slice(breakAt + 1) };
}

function fillMemoBody(container, text, color) {
  const { lead, rest } = splitMemoLead(text);
  const leadEl = document.createElement("span");
  leadEl.className = "memo-lead";
  leadEl.style.color = color || "#333";
  leadEl.textContent = lead;
  container.appendChild(leadEl);
  if (rest) {
    container.appendChild(document.createTextNode(`\n${rest}`));
  }
}

function stripYoutubeLinks(value) {
  return String(value || "")
    .replace(
      /(?:https?:\/\/)?(?:www\.)?(?:m\.|music\.)?(?:youtube\.com|youtube-nocookie\.com|youtu\.be)\/\S+/gi,
      "",
    )
    .replace(/[ \t]{2,}/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function buildEconomyPdfMemoCells(memo) {
  const category = categoryById(memo.category);
  const dateCell = document.createElement("td");
  const dateLine = document.createElement("div");
  dateLine.className = "pdf-date-line";
  const month = Number(String(memo.date).slice(5, 7));
  const day = Number(String(memo.date).slice(8, 10));
  dateLine.textContent = `${month}월 ${day}일`;

  const cat = document.createElement("span");
  cat.className = "pdf-cat";
  const dot = document.createElement("span");
  dot.className = "category-dot";
  dot.style.background = category?.color || "#8a8174";
  const label = document.createElement("span");
  label.textContent = category?.label || "미분류";
  cat.append(dot, label);
  dateCell.append(dateLine, cat);

  const detailCell = document.createElement("td");
  const detail = document.createElement("div");
  detail.className = "pdf-memo-detail";
  const bodyText = stripYoutubeLinks(memo.body);
  if (bodyText) {
    const body = document.createElement("div");
    body.className = "pdf-memo-body";
    fillMemoBody(body, bodyText, category?.color || "#333");
    detail.appendChild(body);
  } else {
    detail.textContent = "-";
  }
  detailCell.appendChild(detail);
  return [dateCell, detailCell];
}

function waitForPaint() {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(resolve);
    });
  });
}

function buildPdfCheckMark(done) {
  const mark = document.createElement("span");
  mark.className = done ? "pdf-check is-done" : "pdf-check";
  mark.textContent = done ? "✓" : "";
  return mark;
}

function buildRoutinePdfWorkoutAchieve(monday) {
  const { week } = weekNumberInMajorityMonth(monday);
  const card = document.createElement("section");
  card.className = "pdf-card pdf-card--workout-achieve";
  const title = document.createElement("h2");
  title.className = "pdf-card__title";
  title.textContent = `${week}주차 달성률`;
  const row = document.createElement("div");
  row.className = "pdf-workout-week";
  const counts = workoutPlaceCountsInWeek(monday);
  WORKOUT_PLACES.forEach((place) => {
    const goal = workoutWeekGoal(place.id, monday);
    const achieved = counts[place.id] || 0;
    const col = document.createElement("div");
    col.className = "pdf-workout-week__col";
    const line = document.createElement("p");
    line.className = "pdf-workout-week__line";
    const label = document.createElement("span");
    label.textContent = place.label;
    label.style.color = place.labelColor;
    const done = document.createElement("span");
    done.textContent = ` ${achieved}일`;
    done.style.color = place.color;
    const goalText = document.createElement("span");
    goalText.className = "pdf-workout-week__goal";
    goalText.textContent = ` / ${goal}일`;
    line.append(label, done, goalText);
    col.appendChild(line);
    row.appendChild(col);
  });
  card.append(title, row);
  return card;
}

function gymExerciseGroups(gym) {
  if (!gym?.enabled) {
    return [];
  }
  const groups = [];
  if (gym.stretch?.enabled) {
    const note = String(gym.stretch.note || "").trim();
    groups.push([{ label: "스트레칭", detail: note }]);
  }
  GYM_STRENGTH_GROUPS.forEach((group) => {
    const saved = gym.strength?.[group.id];
    if (!saved?.enabled) {
      return;
    }
    const lines = [{ label: group.active }];
    const details = [];
    group.moves.forEach(([moveId, moveLabel]) => {
      const move = saved.moves?.[moveId];
      if (!move) {
        return;
      }
      const bits = [];
      if (move.sets) {
        bits.push(`${move.sets}세트`);
      }
      if (move.reps) {
        bits.push(`${move.reps}개`);
      }
      if (move.kg) {
        bits.push(`${move.kg}KG`);
      }
      if (bits.length) {
        details.push(`${moveLabel} ${bits.join(" ")}`);
      }
    });
    if (details.length) {
      lines.push({ columns: details });
    }
    groups.push(lines);
  });
  if (gym.cardio?.enabled) {
    const cardio = gym.cardio;
    const duration = cardio.minute || cardio.second
      ? `${cardio.minute || "0"}:${cardio.second || "0"}`
      : "";
    const distance = cardio.distance ? `${cardio.distance}KM` : "";
    const speed = cardio.speed ? `${cardio.speed}KM/H` : "";
    const calorie = cardio.calorie ? `${cardio.calorie}KCAL` : "";
    const detail = [duration, distance, speed, calorie].filter(Boolean).join(" ");
    groups.push([{ label: "유산소", detail }]);
  }
  return groups;
}

function buildRoutinePdfGymLog(monday) {
  const days = weekDateList(monday);
  const recorded = [];
  days.forEach((day, index) => {
    const entry = workoutEntryForDate(dateKey(day));
    const groups = gymExerciseGroups(entry?.log?.gym);
    if (!groups.length) {
      return;
    }
    recorded.push({ day, index, groups });
  });
  const card = document.createElement("section");
  card.className = "pdf-card pdf-card--gym-log";
  const title = document.createElement("h2");
  title.className = "pdf-card__title";
  title.textContent = "헬스장 기록";
  const list = document.createElement("div");
  list.className = "pdf-gym-log";
  recorded.forEach(({ day, index, groups }) => {
    const block = document.createElement("div");
    block.className = "pdf-gym-log__day";
    const head = document.createElement("p");
    head.className = "pdf-gym-log__head";
    if (index === 5) {
      head.style.color = "#2563eb";
    } else if (index === 6) {
      head.style.color = "#c2410c";
    }
    head.textContent = `${ROUTINE_DAY_LABELS[index]}요일`;
    block.appendChild(head);
    groups.forEach((lines) => {
      lines.forEach((item) => {
        if (item.columns) {
          const grid = document.createElement("div");
          grid.className = "pdf-gym-log__cols";
          item.columns.forEach((text) => {
            const line = document.createElement("p");
            line.className = "pdf-gym-log__line";
            line.textContent = text;
            grid.appendChild(line);
          });
          block.appendChild(grid);
          return;
        }
        const line = document.createElement("p");
        line.className = "pdf-gym-log__line";
        const name = document.createElement("strong");
        name.textContent = item.label;
        line.appendChild(name);
        if (item.detail) {
          line.appendChild(document.createTextNode(` ${item.detail}`));
        }
        block.appendChild(line);
      });
    });
    list.appendChild(block);
  });
  card.append(title, list);
  return card;
}

function buildRoutinePdfHealthBox(monday, titleText, items, checks) {
  const days = weekDateList(monday);
  const card = document.createElement("section");
  card.className = "pdf-card";
  const title = document.createElement("h2");
  title.className = "pdf-card__title";
  title.textContent = titleText;
  card.appendChild(title);

  const matrix = document.createElement("div");
  matrix.className = "pdf-health-matrix";

  items.forEach((item) => {
    if (isHealthDividerItem(item)) {
      const divider = document.createElement("div");
      divider.className = "pdf-health-matrix__divider";
      matrix.appendChild(divider);
      return;
    }
    const emoji = document.createElement("span");
    emoji.className = "pdf-health-matrix__emoji";
    emoji.textContent = scheduleMealSlot(item.slot)?.emoji || "";
    const label = document.createElement("span");
    label.className = "pdf-health-matrix__label";
    label.textContent = item.label;
    matrix.append(emoji, label);
    days.forEach((day) => {
      const checked = Boolean(checks?.[dateKey(day)]?.[item.id]);
      matrix.appendChild(buildPdfCheckMark(checked));
    });
  });
  card.appendChild(matrix);
  return card;
}

function buildRoutinePdfMealRecords(monday) {
  const card = document.createElement("section");
  card.className = "pdf-card pdf-card--meal-log";
  const title = document.createElement("h2");
  title.className = "pdf-card__title";
  title.textContent = "식사";
  const list = document.createElement("div");
  list.className = "pdf-meal-log";
  weekDateList(monday).forEach((day, index) => {
    const items = mealsForDate(dateKey(day)).filter((item) => item.slot && item.text);
    if (!items.length) {
      return;
    }
    const block = document.createElement("div");
    block.className = "pdf-meal-log__day";
    const head = document.createElement("p");
    head.className = "pdf-meal-log__head";
    if (index === 5) {
      head.style.color = "#2563eb";
    } else if (index === 6) {
      head.style.color = "#c2410c";
    }
    head.textContent = `${ROUTINE_DAY_LABELS[index]}요일`;
    block.appendChild(head);
    items.forEach((item) => {
      const line = document.createElement("p");
      line.className = "pdf-meal-log__line";
      const emoji = document.createElement("span");
      emoji.className = "pdf-meal-log__emoji";
      emoji.textContent = scheduleMealSlot(item.slot)?.emoji || "";
      const text = document.createElement("span");
      text.textContent = item.text;
      line.append(emoji, text);
      block.appendChild(line);
    });
    list.appendChild(block);
  });
  card.append(title, list);
  return card;
}

function buildRoutinePdfBinge(monday) {
  const weekKeys = new Set(weekDateList(monday).map((day) => dateKey(day)));
  const items = loadHealthBingeItems()
    .filter((item) => weekKeys.has(item.date) && item.food && item.time && item.text)
    .sort((a, b) => a.date.localeCompare(b.date));
  const card = document.createElement("section");
  card.className = "pdf-card pdf-card--binge-log";
  const title = document.createElement("h2");
  title.className = "pdf-card__title";
  title.textContent = "허용 폭식";
  const list = document.createElement("div");
  list.className = "pdf-binge-log";
  items.forEach((item) => {
    const line = document.createElement("p");
    line.className = "pdf-binge-log__line";
    const date = parseDateKey(item.date);
    const weekday = ROUTINE_DAY_LABELS[(date.getDay() + 6) % 7];
    const day = document.createElement("span");
    day.textContent = `${weekday}(${date.getDate()})`;
    const time = document.createElement("span");
    time.className = "pdf-binge-log__emoji";
    time.textContent = bingeTimeSlot(item.time)?.emoji || "";
    const food = document.createElement("span");
    food.className = "pdf-binge-log__emoji";
    food.textContent = bingeFoodSlot(item.food)?.emoji || "";
    const text = document.createElement("span");
    text.textContent = item.text;
    line.append(day, document.createTextNode(" "), time, document.createTextNode(" - "), food, document.createTextNode(" "), text);
    list.appendChild(line);
  });
  card.append(title, list);
  return card;
}

function buildRoutinePdfWeek(monday) {
  const weekKey = dateKey(monday);
  const days = weekDateList(monday);
  const week = document.createElement("section");
  week.className = "pdf-week";

  const title = document.createElement("h1");
  title.className = "pdf-title";
  title.textContent = formatRoutineWeekTitle(monday);
  week.appendChild(title);

  const calendarCard = document.createElement("section");
  calendarCard.className = "pdf-card";
  const calendarTitle = document.createElement("h2");
  calendarTitle.className = "pdf-card__title";
  calendarTitle.textContent = formatRoutineWeekRange(monday);
  const calendar = document.createElement("div");
  calendar.className = "pdf-week-cal";
  days.forEach((day, index) => {
    const cell = document.createElement("div");
    cell.className = "pdf-week-cal__day";
    if (index === 5) {
      cell.classList.add("is-sat");
      cell.style.color = "#2563eb";
    } else if (index === 6) {
      cell.classList.add("is-sun");
      cell.style.color = "#c2410c";
    }
    const weekday = document.createElement("span");
    weekday.className = "pdf-week-cal__weekday";
    weekday.textContent = ROUTINE_DAY_LABELS[index];
    const dateNum = document.createElement("span");
    dateNum.className = "pdf-week-cal__date";
    dateNum.textContent = String(day.getDate());
    cell.append(weekday, dateNum);
    calendar.appendChild(cell);
  });
  calendarCard.append(calendarTitle, calendar);

  const layout = document.createElement("div");
  layout.className = "pdf-routine-layout";
  const left = document.createElement("div");
  left.className = "pdf-routine-side";
  const right = document.createElement("div");
  right.className = "pdf-routine-side";

  const cleaningCard = document.createElement("section");
  cleaningCard.className = "pdf-card pdf-card--cleaning";
  const cleaningTitle = document.createElement("h2");
  cleaningTitle.className = "pdf-card__title";
  const cleaningItems = getCleaningItems(weekKey);
  const cleaningDone = cleaningItems.filter((item) =>
    isCleaningChecked(item.id, weekKey),
  ).length;
  cleaningTitle.textContent = `청소 ${cleaningDone}/${cleaningItems.length}`;
  cleaningCard.appendChild(cleaningTitle);

  const cleaningListEl = document.createElement("div");
  cleaningListEl.className = "pdf-clean-list";
  cleaningItems.forEach((item) => {
    const done = isCleaningChecked(item.id, weekKey);
    const line = document.createElement("div");
    line.className = done ? "pdf-clean-item is-done" : "pdf-clean-item";
    line.append(buildPdfCheckMark(done));
    const label = document.createElement("span");
    label.textContent = item.label;
    line.appendChild(label);
    cleaningListEl.appendChild(line);
  });
  cleaningCard.appendChild(cleaningListEl);

  left.append(
    calendarCard,
    cleaningCard,
    buildRoutinePdfHealthBox(
      monday,
      "식사",
      healthItemsForWeek(loadHealthRoutineItems(), weekKey),
      loadHealthRoutineChecks(),
    ),
    buildRoutinePdfHealthBox(
      monday,
      "영양제",
      healthItemsForWeek(loadHealthSupplementItems(), weekKey),
      loadHealthSupplementChecks(),
    ),
    buildRoutinePdfHealthBox(
      monday,
      "습관",
      healthItemsForWeek(loadHealthHabitItems(), weekKey),
      loadHealthHabitChecks(),
    ),
    buildRoutinePdfBinge(monday),
    buildRoutinePdfWorkoutAchieve(monday),
  );

  right.append(
    buildRoutinePdfMealRecords(monday),
    buildRoutinePdfGymLog(monday),
  );
  layout.append(left, right);
  week.appendChild(layout);
  return week;
}

function buildRoutinePdfSheet(monday) {
  const host = document.createElement("div");
  host.className = "pdf-host";
  host.setAttribute("aria-hidden", "true");

  const root = document.createElement("div");
  root.className = "pdf-root pdf-root--routine";
  mondaysInMajorityMonth(monday).forEach((weekMonday, index) => {
    const page = buildRoutinePdfWeek(weekMonday);
    if (index > 0) {
      page.classList.add("pdf-page-break");
    }
    root.appendChild(page);
  });
  host.appendChild(root);
  return { host, root };
}

function downloadPdfBytes(bytes, filename) {
  const blob = new Blob([bytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function renderPdfArrayBuffer(root) {
  const originalAppend = document.body.appendChild.bind(document.body);
  document.body.appendChild = function (node) {
    const result = originalAppend(node);
    if (node.classList && node.classList.contains("html2pdf__overlay")) {
      node.style.overflow = "visible";
      node.style.opacity = "0";
      node.style.pointerEvents = "none";
      const container = node.querySelector(".html2pdf__container");
      if (container) {
        container.style.left = "0";
        container.style.right = "auto";
        container.style.margin = "0";
        container.style.width = "794px";
      }
    }
    return result;
  };
  try {
    await waitForPaint();
    return await html2pdf()
      .set({
        margin: [7.4, 0, 7.4, 0],
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          logging: false,
          scrollX: 0,
          scrollY: 0,
          windowWidth: 794,
          windowHeight: root.scrollHeight,
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"], avoid: [".pdf-week", ".pdf-workout-day", ".pdf-record"] },
      })
      .from(root)
      .outputPdf("arraybuffer");
  } finally {
    document.body.appendChild = originalAppend;
    document.querySelectorAll(".html2pdf__overlay").forEach((node) => node.remove());
  }
}

async function renderSectionPdf(create, layout) {
  const { host, root } = create();
  document.body.appendChild(host);
  try {
    await waitForPaint();
    if (layout) {
      layout(root);
    }
    return await renderPdfArrayBuffer(root);
  } finally {
    host.remove();
  }
}

async function mergePdfBuffersOddStarts(buffers) {
  const { PDFDocument, PageSizes } = PDFLib;
  const merged = await PDFDocument.create();
  for (const buffer of buffers) {
    if (merged.getPageCount() % 2 === 1) {
      merged.addPage(PageSizes.A4);
    }
    const doc = await PDFDocument.load(buffer);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach((page) => merged.addPage(page));
  }
  return merged.save();
}

async function concatPdfBuffers(buffers) {
  const { PDFDocument } = PDFLib;
  const merged = await PDFDocument.create();
  for (const buffer of buffers) {
    const doc = await PDFDocument.load(buffer);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach((page) => merged.addPage(page));
  }
  return merged.save();
}

async function savePdfFromRoot(root, filename, button) {
  if (typeof html2pdf === "undefined") {
    showToast("PDF 기능을 불러오지 못했습니다");
    return;
  }

  if (button) {
    button.disabled = true;
  }
  try {
    const bytes = await renderPdfArrayBuffer(root);
    downloadPdfBytes(bytes, filename);
    showToast("PDF를 저장했습니다");
  } catch (error) {
    showToast("PDF 저장에 실패했습니다");
  } finally {
    if (button) {
      button.disabled = false;
    }
  }
}

async function downloadCombinedPlanPdf() {
  if (typeof html2pdf === "undefined" || typeof PDFLib === "undefined") {
    showToast("PDF 기능을 불러오지 못했습니다");
    return;
  }
  if (schedulePdfBtn) {
    schedulePdfBtn.disabled = true;
  }
  try {
    const selected = parseDateKey(ensureScheduleSelectedDateKey());
    const monday = startOfWeekMonday(selected);
    const buffers = [];
    const calendarPdf = await renderSectionPdf(
      () => buildSchedulePdfSheet(scheduleViewYear, scheduleViewMonth),
      layoutSchedulePdf,
    );
    const recordPdf = await renderSectionPdf(
      () => buildScheduleDayRecordPdfSheet(scheduleViewYear, scheduleViewMonth),
      layoutScheduleDayRecordPdf,
    );
    buffers.push(await concatPdfBuffers([calendarPdf, recordPdf]));
    buffers.push(
      await renderSectionPdf(
        () => buildRoutinePdfSheet(monday),
        fitRoutinePdfSides,
      ),
    );
    buffers.push(
      await renderSectionPdf(
        () => buildDevPdfSheet(devViewYear, devViewMonth),
        (root) => splitWrappedTable(root, ".pdf-table-wrap", "tbody.pdf-record"),
      ),
    );
    buffers.push(
      await renderSectionPdf(
        () => buildPdfSheet(viewYear, viewMonth),
        (root) => splitWrappedTable(root, ".pdf-table-wrap", ".pdf-record"),
      ),
    );
    buffers.push(
      await renderSectionPdf(
        () => buildLanguagePdfSheet(langViewYear, langViewMonth),
        (root) => {
          splitWrappedTable(root, ".pdf-table-wrap", "tr.pdf-record");
          mergeLanguagePdfDates(root);
        },
      ),
    );
    const merged = await mergePdfBuffersOddStarts(buffers);
    const filename = `일정 _ ${scheduleViewYear}년 ${pad2(scheduleViewMonth + 1)}월.pdf`;
    downloadPdfBytes(merged, filename);
    showToast("PDF를 저장했습니다");
  } catch (error) {
    showToast("PDF 저장에 실패했습니다");
  } finally {
    if (schedulePdfBtn) {
      schedulePdfBtn.disabled = false;
    }
  }
}

function workoutPdfFilename(year = workoutViewYear) {
  return `운동 _ ${year}년.pdf`;
}

function workoutItemsForEntry(entry) {
  const items = entry?.items && typeof entry.items === "object" ? entry.items : {};
  return WORKOUT_CATEGORIES.filter((category) =>
    Object.prototype.hasOwnProperty.call(items, category.id),
  ).map((category) => ({
    category,
    memo: String(items[category.id] || "").trim(),
  }));
}

function workoutDaysInMonth(year, monthIndex) {
  const prefix = monthPrefix(year, monthIndex);
  const byDate = new Map();
  loadWorkoutEntries().forEach((entry) => {
    if (typeof entry.date !== "string" || !entry.date.startsWith(prefix)) {
      return;
    }
    const items = workoutItemsForEntry(entry);
    if (!items.length || byDate.has(entry.date)) {
      return;
    }
    byDate.set(entry.date, items);
  });
  return [...byDate.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, items]) => ({
      label: `${Number(date.slice(-2))}일`,
      items,
    }));
}

function buildWorkoutAchieveCard(category, achieved, totalDays) {
  const card = document.createElement("section");
  card.className = "pdf-card pdf-card--achieve";
  const title = document.createElement("h2");
  title.className = "pdf-card__title";
  title.textContent = `${category.label} 달성률`;
  const percent = totalDays ? Math.round((achieved / totalDays) * 100) : 0;
  const value = document.createElement("p");
  value.className = "pdf-achieve-value";
  value.style.color = category.color;
  value.textContent = `${percent}%`;
  const count = document.createElement("p");
  count.className = "pdf-achieve-count";
  count.textContent = `${achieved}일 / ${totalDays}일`;
  const bar = document.createElement("div");
  bar.className = "pdf-achieve-bar";
  const fill = document.createElement("div");
  fill.className = "pdf-achieve-bar__fill";
  fill.style.width = `${percent}%`;
  bar.appendChild(fill);
  card.append(title, value, count, bar);
  return card;
}

function appendWorkoutPairCells(tr, day, rowIndex) {
  const item = day?.items[rowIndex];
  const categoryCell = document.createElement("td");
  const memoCell = document.createElement("td");
  if (item) {
    const cat = document.createElement("span");
    cat.className = "pdf-cat";
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = item.category.color;
    const label = document.createElement("span");
    label.textContent = item.category.label;
    label.style.color = item.category.color;
    cat.append(dot, label);
    categoryCell.appendChild(cat);
    memoCell.textContent = item.memo || "-";
  }
  tr.append(categoryCell, memoCell);
}

function buildWorkoutDayBody(left, right) {
  const body = document.createElement("tbody");
  body.className = "pdf-workout-day";
  const dateRow = document.createElement("tr");
  dateRow.className = "pdf-workout-days__date";
  [left, right].forEach((day) => {
    const cell = document.createElement("th");
    cell.colSpan = 2;
    cell.textContent = day ? day.label : "";
    dateRow.appendChild(cell);
  });
  body.appendChild(dateRow);
  const rowCount = Math.max(left?.items.length || 0, right?.items.length || 0, 1);
  for (let index = 0; index < rowCount; index += 1) {
    const row = document.createElement("tr");
    appendWorkoutPairCells(row, left, index);
    appendWorkoutPairCells(row, right, index);
    body.appendChild(row);
  }
  return body;
}

function buildWorkoutDaysTable(days) {
  const wrap = document.createElement("div");
  wrap.className = "pdf-workout-days-wrap";
  const table = document.createElement("table");
  table.className = "pdf-workout-days";
  const colgroup = document.createElement("colgroup");
  ["cat", "memo", "cat", "memo"].forEach((kind) => {
    const col = document.createElement("col");
    col.className = kind === "cat" ? "pdf-workout-days__cat" : "pdf-workout-days__memo";
    colgroup.appendChild(col);
  });
  table.appendChild(colgroup);
  for (let index = 0; index < days.length; index += 2) {
    table.appendChild(buildWorkoutDayBody(days[index], days[index + 1] || null));
  }
  wrap.appendChild(table);
  return wrap;
}

const PDF_PAGE_PX = Math.floor((794 * (297 - 14.8)) / 210);
const PDF_PAGE_SLACK = 28;

function groupPdfBlocks(blocks, firstAvail, nextAvail) {
  const groups = [];
  let group = [];
  let used = 0;
  let avail = firstAvail;
  blocks.forEach((block) => {
    const height = Math.ceil(block.getBoundingClientRect().height);
    if (!group.length && height > avail && avail < nextAvail) {
      avail = nextAvail;
    }
    if (group.length && used + height > avail) {
      groups.push(group);
      group = [];
      used = 0;
      avail = nextAvail;
    }
    group.push(block);
    used += height;
  });
  if (group.length) groups.push(group);
  return groups;
}

function clonePdfTableShell(table) {
  const clone = table.cloneNode(false);
  const colgroup = table.querySelector("colgroup");
  if (colgroup) clone.appendChild(colgroup.cloneNode(true));
  const thead = table.querySelector("thead");
  if (thead) clone.appendChild(thead.cloneNode(true));
  return clone;
}

function splitWrappedTable(root, wrapSelector, blockSelector) {
  const wrap = root.querySelector(wrapSelector);
  if (!wrap) return;
  const table = wrap.querySelector("table");
  if (!table) return;
  const blocks = [...table.querySelectorAll(blockSelector)];
  if (blocks.length <= 1) return;

  const rootTop = root.getBoundingClientRect().top;
  const wrapTop = wrap.getBoundingClientRect().top;
  const firstAvail = PDF_PAGE_PX - (wrapTop - rootTop) - PDF_PAGE_SLACK;
  const nextAvail = PDF_PAGE_PX - PDF_PAGE_SLACK;
  const groups = groupPdfBlocks(blocks, firstAvail, nextAvail);
  if (groups.length <= 1) return;

  let after = wrap;
  groups.forEach((group, index) => {
    const targetWrap = index === 0 ? wrap : wrap.cloneNode(false);
    const targetTable = index === 0 ? table : clonePdfTableShell(table);
    if (index > 0) {
      targetWrap.classList.add("pdf-page-break");
      targetWrap.appendChild(targetTable);
      after.after(targetWrap);
      after = targetWrap;
    }
    group.forEach((block) => targetTable.appendChild(block));
  });
}

function appendWorkoutYearChart(parent, metric, year) {
  const meta = WORKOUT_RUN_METRICS[metric];
  const { seriesList, axisLabels } = workoutRunYearSeries(metric, year);
  if (!seriesList.length) {
    const empty = document.createElement("p");
    empty.className = "workout-run-chart__empty";
    empty.textContent = `${year}년 ${meta.label} 기록이 없습니다.`;
    parent.appendChild(empty);
    return;
  }
  const wrap = document.createElement("div");
  wrap.className = "workout-run-chart";
  const unit = document.createElement("p");
  unit.className = "workout-run-chart__unit";
  unit.textContent = meta.unit;
  wrap.appendChild(unit);
  appendWorkoutRunChart(wrap, seriesList, axisLabels, {
    ariaLabel: `${year}년 유산소 ${meta.label}`,
    width: 720,
    height: 168,
    fontSize: 12,
    xDomain: { min: -0.45, max: 11.45 },
    interactive: false,
    pointLabel: (value) => workoutPdfPointLabel(value, metric),
  });
  parent.appendChild(wrap);
}

async function rasterizeWorkoutPdfCharts(root) {
  const svgs = [...root.querySelectorAll(".pdf-workout-metric svg")];
  await Promise.all(svgs.map(async (svg) => {
    const rect = svg.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", String(width));
    clone.setAttribute("height", String(height));
    const url = URL.createObjectURL(new Blob(
      [new XMLSerializer().serializeToString(clone)],
      { type: "image/svg+xml;charset=utf-8" },
    ));
    try {
      const image = new Image();
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
        image.src = url;
      });
      const canvas = document.createElement("canvas");
      const scale = 2;
      canvas.width = width * scale;
      canvas.height = height * scale;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      const png = document.createElement("img");
      png.alt = svg.getAttribute("aria-label") || "";
      png.src = canvas.toDataURL("image/png");
      png.style.width = "100%";
      png.style.height = "100%";
      png.style.display = "block";
      svg.replaceWith(png);
    } catch (error) {
      svg.setAttribute("width", String(width));
      svg.setAttribute("height", String(height));
    } finally {
      URL.revokeObjectURL(url);
    }
  }));
}

function workoutYearCardioRows(year) {
  const rows = [];
  loadWorkoutEntries().forEach((entry) => {
    if (typeof entry.date !== "string") {
      return;
    }
    const date = parseDateKey(entry.date);
    if (date.getFullYear() !== year) {
      return;
    }
    const cardio = entry.log?.gym?.cardio;
    if (!cardio?.enabled) {
      return;
    }
    const time = workoutCardioMetricValue(cardio, "time");
    const speed = workoutCardioMetricValue(cardio, "pace");
    const distance = workoutCardioMetricValue(cardio, "km");
    const calorie = workoutCardioMetricValue(cardio, "cal");
    if (time == null && speed == null && distance == null && calorie == null) {
      return;
    }
    rows.push({
      date,
      label: `${date.getMonth() + 1}/${date.getDate()}`,
      time: time == null ? "" : workoutPdfPointLabel(time, "time"),
      speed: speed == null ? "" : workoutRunTick(speed),
      distance: distance == null ? "" : workoutRunTick(distance),
      calorie: calorie == null ? "" : workoutRunTick(calorie),
    });
  });
  rows.sort((left, right) => left.date - right.date);
  return rows;
}

function buildWorkoutPdfLogTable(left, right) {
  const wrap = document.createElement("div");
  wrap.className = "pdf-table-wrap";
  const table = document.createElement("table");
  table.className = "pdf-table pdf-table--workout-log";
  const head = document.createElement("tr");
  ["월/일", "시간", "속도", "거리", "칼로리", "월/일", "시간", "속도", "거리", "칼로리"].forEach((label) => {
    const cell = document.createElement("th");
    cell.textContent = label;
    head.appendChild(cell);
  });
  const thead = document.createElement("thead");
  thead.appendChild(head);
  const tbody = document.createElement("tbody");
  const count = Math.max(left.length, right.length);
  for (let index = 0; index < count; index += 1) {
    const tr = document.createElement("tr");
    tr.className = "pdf-record";
    [left[index] || null, right[index] || null].forEach((row) => {
      ["label", "time", "speed", "distance", "calorie"].forEach((key) => {
        const cell = document.createElement("td");
        cell.textContent = row ? row[key] : "";
        tr.appendChild(cell);
      });
    });
    tbody.appendChild(tr);
  }
  table.append(thead, tbody);
  wrap.appendChild(table);
  return wrap;
}

function workoutPdfLogRowsPerColumn(tableWrap) {
  const head = tableWrap.querySelector("thead")?.getBoundingClientRect().height || 32;
  const bodyRows = [...tableWrap.querySelectorAll("tbody tr")];
  const row = bodyRows[0]?.getBoundingClientRect().height || 30;
  const used = tableWrap.getBoundingClientRect().height;
  const bodyHeight = bodyRows.reduce((sum, item) => sum + item.getBoundingClientRect().height, 0);
  const chrome = Math.max(0, used - head - bodyHeight);
  if (!(row > 0)) {
    return 28;
  }
  return Math.max(1, Math.floor((PDF_PAGE_PX - PDF_PAGE_SLACK - head - chrome) / row));
}

function layoutWorkoutPdfLog(root, perColumn) {
  const title = root.querySelector(".pdf-title");
  const year = Number(String(title?.textContent || "").replace("년", ""));
  const rows = workoutYearCardioRows(year);
  const first = root.querySelector(".pdf-workout-log");
  if (!first) {
    return;
  }
  let capacity = perColumn;
  if (!capacity) {
    first.replaceChildren(buildWorkoutPdfLogTable(rows.slice(0, 2), []));
    capacity = workoutPdfLogRowsPerColumn(first.querySelector(".pdf-table-wrap"));
  }
  const place = () => {
    root.querySelectorAll(".pdf-workout-log").forEach((section, index) => {
      if (index > 0) {
        section.remove();
      }
    });
    const perPage = capacity * 2;
    const pageCount = Math.max(1, Math.ceil(rows.length / perPage));
    let previous = first;
    for (let page = 0; page < pageCount; page += 1) {
      const section = page === 0 ? first : document.createElement("section");
      if (page > 0) {
        section.className = "pdf-workout-log pdf-page-break";
        previous.after(section);
        previous = section;
      }
      const start = page * perPage;
      section.replaceChildren(buildWorkoutPdfLogTable(
        rows.slice(start, start + capacity),
        rows.slice(start + capacity, start + perPage),
      ));
    }
  };
  place();
  if (!perColumn) {
    const limit = PDF_PAGE_PX - PDF_PAGE_SLACK;
    for (let guard = 0; guard < 8; guard += 1) {
      const tooTall = [...root.querySelectorAll(".pdf-workout-log")].some(
        (section) => section.getBoundingClientRect().height > limit,
      );
      if (!tooTall || capacity <= 1) {
        break;
      }
      capacity -= 1;
      place();
    }
  }
}

function buildWorkoutPdfSheet(year) {
  const host = document.createElement("div");
  host.className = "pdf-host";
  host.setAttribute("aria-hidden", "true");

  const root = document.createElement("div");
  root.className = "pdf-root pdf-root--workout";

  const charts = document.createElement("div");
  charts.className = "pdf-workout-charts";

  const title = document.createElement("h1");
  title.className = "pdf-title";
  title.textContent = `${year}년`;
  charts.appendChild(title);

  const metrics = document.createElement("div");
  metrics.className = "pdf-workout-metrics";
  Object.entries(WORKOUT_RUN_METRICS).forEach(([metric, meta]) => {
    const card = document.createElement("section");
    card.className = "pdf-card pdf-workout-metric";
    const heading = document.createElement("h2");
    heading.className = "pdf-card__title";
    heading.textContent = meta.label;
    card.appendChild(heading);
    appendWorkoutYearChart(card, metric, year);
    metrics.appendChild(card);
  });
  charts.appendChild(metrics);
  root.appendChild(charts);

  const log = document.createElement("section");
  log.className = "pdf-workout-log pdf-page-break";
  log.appendChild(buildWorkoutPdfLogTable([], []));
  root.appendChild(log);

  host.appendChild(root);
  return { host, root };
}

async function downloadWorkoutMonthPdf() {
  const { host, root } = buildWorkoutPdfSheet(workoutViewYear);
  document.body.appendChild(host);
  try {
    await waitForPaint();
    layoutWorkoutPdfLog(root);
    await rasterizeWorkoutPdfCharts(root);
    await savePdfFromRoot(root, workoutPdfFilename(), workoutPdfBtn);
  } finally {
    host.remove();
  }
}

function buildSchedulePdfList(entries) {
  const list = document.createElement("div");
  list.className = "pdf-schedule-list";
  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "pdf-empty";
    empty.textContent = "이번 달 일정이 없습니다.";
    list.appendChild(empty);
    return list;
  }
  let index = 0;
  while (index < entries.length) {
    const dateValue = entries[index].date;
    let span = 1;
    while (index + span < entries.length && entries[index + span].date === dateValue) {
      span += 1;
    }
    const groupEntries = entries.slice(index, index + span);
    const entryDate = parseDateKey(dateValue);
    const category = primaryScheduleCategory(groupEntries);
    const group = document.createElement("article");
    group.className = "pdf-schedule-entry";
    const day = document.createElement("p");
    day.className = "schedule-entry__day pdf-schedule-entry__day";
    day.textContent = `${entryDate.getDate()}일`;
    day.style.color = category.ink || category.soft;
    if (span > 1) {
      day.style.gridRow = `1 / span ${span}`;
    }
    group.appendChild(day);
    groupEntries.forEach((entry) => {
      const body = document.createElement("div");
      body.className = "schedule-entry__body pdf-schedule-entry__item";
      const title = document.createElement("p");
      title.className = "schedule-entry__title";
      title.textContent = entry.title || "제목 없음";
      body.appendChild(title);
      if (entry.detail) {
        const detail = document.createElement("p");
        detail.className = "schedule-entry__detail";
        detail.textContent = entry.detail;
        body.appendChild(detail);
      }
      group.appendChild(body);
    });
    list.appendChild(group);
    index += span;
  }
  return list;
}

function buildSchedulePdfCalendarCard(year, monthIndex) {
  const card = document.createElement("section");
  card.className = "pdf-card pdf-card--calendar";
  const heading = document.createElement("h2");
  heading.className = "pdf-card__title";
  heading.textContent = "캘린더";
  card.append(heading, buildPdfCalendar(year, monthIndex, "schedule"));
  return card;
}

function buildSchedulePdfListCard(entries) {
  const card = document.createElement("section");
  card.className = "pdf-card pdf-card--schedule-list";
  const heading = document.createElement("h2");
  heading.className = "pdf-card__title";
  heading.textContent = "월별 일정";
  card.append(heading, buildSchedulePdfList(entries));
  return card;
}

function buildSchedulePdfSheet(year, monthIndex) {
  const host = document.createElement("div");
  host.className = "pdf-host";
  host.setAttribute("aria-hidden", "true");
  const root = document.createElement("div");
  root.className = "pdf-root pdf-root--schedule";
  const title = document.createElement("h1");
  title.className = "pdf-title";
  title.textContent = `${year}년 ${monthIndex + 1}월`;
  const row = document.createElement("div");
  row.className = "pdf-row pdf-row--schedule";
  row.append(
    buildSchedulePdfCalendarCard(year, monthIndex),
    buildSchedulePdfListCard(scheduleEntriesInMonth(year, monthIndex)),
  );
  root.append(title, row);
  host.appendChild(root);
  return { host, root };
}

function layoutSchedulePdf(root) {
  const row = root.querySelector(".pdf-row--schedule");
  const list = row?.querySelector(".pdf-schedule-list");
  if (!row || !list) {
    return;
  }
  const entries = [...list.querySelectorAll(".pdf-schedule-entry")];
  if (entries.length <= 1) {
    return;
  }
  const rootTop = root.getBoundingClientRect().top;
  const rowTop = row.getBoundingClientRect().top;
  const listTop = list.getBoundingClientRect().top;
  const firstRowAvail = PDF_PAGE_PX - (rowTop - rootTop) - PDF_PAGE_SLACK;
  const listOffset = listTop - rowTop;
  const firstAvail = firstRowAvail - listOffset - 16;
  const nextAvail = PDF_PAGE_PX - PDF_PAGE_SLACK - listOffset - 16;
  const groups = groupPdfBlocks(entries, firstAvail, nextAvail);
  if (groups.length <= 1) {
    return;
  }
  let after = row;
  groups.forEach((group, index) => {
    if (index === 0) {
      group.forEach((entry) => list.appendChild(entry));
      return;
    }
    const next = document.createElement("div");
    next.className = "pdf-row pdf-row--schedule pdf-page-break";
    const calendar = row.querySelector(".pdf-card--calendar").cloneNode(true);
    const card = buildSchedulePdfListCard([]);
    const nextList = card.querySelector(".pdf-schedule-list");
    nextList.replaceChildren();
    group.forEach((entry) => nextList.appendChild(entry));
    next.append(calendar, card);
    after.after(next);
    after = next;
  });
}

function buildScheduleMealPdfSheet(year, monthIndex) {
  const host = document.createElement("div");
  host.className = "pdf-host";
  host.setAttribute("aria-hidden", "true");
  const root = document.createElement("div");
  root.className = "pdf-root pdf-root--meal";
  const title = document.createElement("h1");
  title.className = "pdf-title";
  title.textContent = `${monthIndex + 1}월 식사`;
  const wrap = document.createElement("div");
  wrap.className = "pdf-table-wrap";
  const table = document.createElement("table");
  table.className = "pdf-table pdf-table--meal";
  const head = document.createElement("thead");
  const headRow = document.createElement("tr");
  ["날짜", ...SCHEDULE_MEAL_SLOTS.map((slot) => slot.emoji)].forEach((label) => {
    const cell = document.createElement("th");
    cell.textContent = label;
    headRow.appendChild(cell);
  });
  head.appendChild(headRow);
  const body = document.createElement("tbody");
  const days = daysInMonth(year, monthIndex);
  for (let day = 1; day <= days; day += 1) {
    const key = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
    const items = mealsForDate(key);
    const row = document.createElement("tr");
    const dateCell = document.createElement("td");
    dateCell.className = "pdf-date-span";
    dateCell.textContent = String(day);
    row.appendChild(dateCell);
    SCHEDULE_MEAL_SLOTS.forEach((slot) => {
      const cell = document.createElement("td");
      const lines = items.filter((item) => item.slot === slot.id && item.text);
      lines.forEach((item, index) => {
        if (index > 0) {
          cell.appendChild(document.createElement("br"));
        }
        cell.appendChild(document.createTextNode(item.text));
      });
      row.appendChild(cell);
    });
    body.appendChild(row);
  }
  table.append(head, body);
  wrap.appendChild(table);
  root.append(title, wrap);
  host.appendChild(root);
  return { host, root };
}

function buildScheduleDayRecordPdfSheet(year, monthIndex) {
  const host = document.createElement("div");
  host.className = "pdf-host";
  host.setAttribute("aria-hidden", "true");
  const root = document.createElement("div");
  root.className = "pdf-root pdf-root--day-record";
  const title = document.createElement("h1");
  title.className = "pdf-title";
  title.textContent = `${monthIndex + 1}월 기록`;
  const wrap = document.createElement("div");
  wrap.className = "pdf-table-wrap";
  const table = document.createElement("table");
  table.className = "pdf-table pdf-table--day-record";
  const head = document.createElement("thead");
  const headRow = document.createElement("tr");
  ["날짜", "기록"].forEach((label) => {
    const cell = document.createElement("th");
    cell.textContent = label;
    headRow.appendChild(cell);
  });
  head.appendChild(headRow);
  const body = document.createElement("tbody");
  const records = collectScheduleDayRecordsForSync();
  const days = daysInMonth(year, monthIndex);
  for (let day = 1; day <= days; day += 1) {
    const key = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
    const row = document.createElement("tr");
    row.className = "pdf-record";
    const dateCell = document.createElement("td");
    dateCell.className = "pdf-date-span";
    dateCell.textContent = String(day);
    const textCell = document.createElement("td");
    textCell.textContent = records[key] || "";
    row.append(dateCell, textCell);
    body.appendChild(row);
  }
  table.append(head, body);
  wrap.appendChild(table);
  root.append(title, wrap);
  host.appendChild(root);
  return { host, root };
}

function fitScheduleDayRecordPdf(root) {
  const table = root.querySelector(".pdf-table--day-record");
  if (!table) {
    return;
  }
  const limit = PDF_PAGE_PX - PDF_PAGE_SLACK;
  let size = 11;
  const apply = (px) => {
    const padY = Math.max(1, px * 0.22);
    const padX = Math.max(2, px * 0.35);
    table.style.fontSize = `${px}px`;
    table.style.lineHeight = "1.15";
    table.style.setProperty("--record-pad", `${padY}px ${padX}px`);
  };
  apply(size);
  let guard = 0;
  while (root.scrollHeight > limit && size > 6.5 && guard < 20) {
    size -= 0.5;
    apply(size);
    guard += 1;
  }
}

function layoutScheduleDayRecordPdf(root) {
  fitScheduleDayRecordPdf(root);
  splitWrappedTable(root, ".pdf-table-wrap", "tr.pdf-record");
}

function fitScheduleMealPdf(root) {
  const table = root.querySelector(".pdf-table--meal");
  if (!table) {
    return;
  }
  const limit = PDF_PAGE_PX - PDF_PAGE_SLACK;
  let size = 11;
  const apply = (px) => {
    const padY = Math.max(1, px * 0.22);
    const padX = Math.max(2, px * 0.35);
    table.style.fontSize = `${px}px`;
    table.style.lineHeight = "1.15";
    table.style.setProperty("--meal-pad", `${padY}px ${padX}px`);
  };
  apply(size);
  let guard = 0;
  while (root.scrollHeight > limit && size > 6.5 && guard < 20) {
    size -= 0.5;
    apply(size);
    guard += 1;
  }
}

async function downloadScheduleMonthPdf() {
  const { host, root } = buildSchedulePdfSheet(scheduleViewYear, scheduleViewMonth);
  document.body.appendChild(host);
  const filename = `일정 _ ${scheduleViewYear}년 ${pad2(scheduleViewMonth + 1)}월.pdf`;
  try {
    await waitForPaint();
    layoutSchedulePdf(root);
    await savePdfFromRoot(root, filename, schedulePdfBtn);
  } finally {
    host.remove();
  }
}

async function downloadMonthPdf() {
  const { host, root } = buildPdfSheet(viewYear, viewMonth);
  document.body.appendChild(host);
  const filename = `경제 _ ${viewYear}년 ${pad2(viewMonth + 1)}월.pdf`;
  try {
    await waitForPaint();
    splitWrappedTable(root, ".pdf-table-wrap", ".pdf-record");
    await savePdfFromRoot(root, filename, pdfBtn);
  } finally {
    host.remove();
  }
}

function mergeLanguagePdfDates(root) {
  root.querySelectorAll("table.pdf-table--language").forEach((table) => {
    const rows = [...table.querySelectorAll("tr.pdf-record")].filter(
      (row) => row.cells[0]?.classList.contains("pdf-date-span"),
    );
    let index = 0;
    while (index < rows.length) {
      const label = rows[index].cells[0].textContent;
      let span = 1;
      while (index + span < rows.length && rows[index + span].cells[0].textContent === label) {
        span += 1;
      }
      rows[index].cells[0].rowSpan = span;
      for (let offset = 1; offset < span; offset += 1) {
        rows[index + offset].cells[0].remove();
      }
      index += span;
    }
  });
}

async function downloadLanguageMonthPdf() {
  const { host, root } = buildLanguagePdfSheet(langViewYear, langViewMonth);
  document.body.appendChild(host);
  const filename = `언어 _ ${langViewYear}년 ${pad2(langViewMonth + 1)}월.pdf`;
  try {
    await waitForPaint();
    splitWrappedTable(root, ".pdf-table-wrap", "tr.pdf-record");
    mergeLanguagePdfDates(root);
    await savePdfFromRoot(root, filename, langPdfBtn);
  } finally {
    host.remove();
  }
}

logoutBtn.addEventListener("click", logout);
sharedLogoutBtn.addEventListener("click", logout);
sharedTitleEditBtn.addEventListener("click", () => {
  if (!isSharedAdmin()) {
    return;
  }
  setSharedTitleEditing(true);
  renderSharedTitle();
});
sharedTitleCancelBtn.addEventListener("click", () => {
  setSharedTitleEditing(false);
  renderSharedTitle();
});
sharedTitleEditForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveSharedTitle(sharedTitleInput.value);
});
sharedAddPageBtn.addEventListener("click", () => {
  addSharedPage();
});
sharedPagePrev.addEventListener("click", () => {
  shiftSharedPage(-1);
});
sharedPageNext.addEventListener("click", () => {
  shiftSharedPage(1);
});
sharedMemberPrev.addEventListener("click", () => {
  shiftSharedMember(-1);
});
sharedMemberNext.addEventListener("click", () => {
  shiftSharedMember(1);
});
sharedPeriodStartInput.addEventListener("change", () => {
  saveSharedPeriodRange();
});
sharedPeriodEndInput.addEventListener("change", () => {
  saveSharedPeriodRange();
});
sharedPeriodStartInput.addEventListener("blur", () => {
  saveSharedPeriodRange();
});
sharedPeriodEndInput.addEventListener("blur", () => {
  saveSharedPeriodRange();
});
sharedMeetDateInput.addEventListener("change", () => {
  saveSharedMeetDate(sharedMeetDateInput.value);
});
sharedMeetDateInput.addEventListener("blur", () => {
  saveSharedMeetDate(sharedMeetDateInput.value);
});
sharedQuotePanels.forEach((panel) => {
  const memberId = panel.dataset.member;
  const addBtn = panel.querySelector("[data-quote-add]");
  const editBtn = panel.querySelector("[data-quote-edit]");
  const form = panel.querySelector("[data-quote-form]");
  const cancelBtn = panel.querySelector("[data-quote-cancel]");
  const deleteBtn = panel.querySelector("[data-quote-delete]");
  const dateInput = panel.querySelector("[data-quote-date]");
  const textInput = panel.querySelector("[data-quote-text]");
  const editIdInput = panel.querySelector("[data-quote-edit-id]");
  const prevBtn = panel.querySelector("[data-quote-prev]");
  const nextBtn = panel.querySelector("[data-quote-next]");

  addBtn.addEventListener("click", () => {
    if (!canEditSharedMemberQuotes(memberId)) {
      return;
    }
    if (!form.hidden && sharedQuoteFormMode[memberId] === "create") {
      setSharedQuoteFormOpen(panel, { open: false });
      renderSharedQuotePanel(panel);
      return;
    }
    setSharedQuoteFormOpen(panel, { open: true, mode: "create" });
    renderSharedQuotePanel(panel);
  });

  editBtn.addEventListener("click", () => {
    if (!canEditSharedMemberQuotes(memberId)) {
      return;
    }
    const current = getActiveSharedQuote(memberId);
    if (!current) {
      showToast("수정할 메모가 없습니다");
      return;
    }
    if (!form.hidden && sharedQuoteFormMode[memberId] === "edit") {
      setSharedQuoteFormOpen(panel, { open: false });
      renderSharedQuotePanel(panel);
      return;
    }
    setSharedQuoteFormOpen(panel, { open: true, mode: "edit", quote: current });
    renderSharedQuotePanel(panel);
  });

  cancelBtn.addEventListener("click", () => {
    setSharedQuoteFormOpen(panel, { open: false });
    renderSharedQuotePanel(panel);
  });

  deleteBtn.addEventListener("click", () => {
    if (!canEditSharedMemberQuotes(memberId)) {
      return;
    }
    const quoteId = editIdInput.value;
    if (!quoteId) {
      showToast("삭제할 메모가 없습니다");
      return;
    }
    if (removeSharedQuote(memberId, quoteId)) {
      setSharedQuoteFormOpen(panel, { open: false });
      renderSharedQuotePanel(panel);
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    textInput.value = clampSharedQuoteText(textInput.value);
    if (
      saveSharedQuote(memberId, dateInput.value, textInput.value, editIdInput.value)
    ) {
      setSharedQuoteFormOpen(panel, { open: false });
      renderSharedQuotePanel(panel);
    }
  });

  textInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.isComposing) {
      return;
    }
    if (countSharedQuoteLines(textInput.value) >= SHARED_QUOTE_MAX_LINES) {
      event.preventDefault();
      showToast("오늘의 한마디는 최대 5줄까지 작성할 수 있습니다");
    }
  });

  textInput.addEventListener("input", () => {
    const clamped = clampSharedQuoteText(textInput.value);
    if (clamped !== textInput.value) {
      textInput.value = clamped;
      showToast("오늘의 한마디는 최대 5줄까지 작성할 수 있습니다");
    }
  });

  prevBtn.addEventListener("click", () => {
    shiftSharedQuote(memberId, -1);
  });
  nextBtn.addEventListener("click", () => {
    shiftSharedQuote(memberId, 1);
  });
});
sharedTodoPanels.forEach((panel) => {
  const form = panel.querySelector("[data-todo-form]");
  const input = panel.querySelector("[data-todo-input]");
  const list = panel.querySelector("[data-todo-list]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (addSharedTodo(panel.dataset.member, input.value)) {
      input.value = "";
      input.focus();
    }
  });

  list.addEventListener("click", (event) => {
    const actionEl = event.target.closest("[data-action]");
    if (!actionEl || !list.contains(actionEl)) {
      return;
    }
    const { action, member, id } = actionEl.dataset;
    if (action === "toggle") {
      toggleSharedTodo(member, id);
      return;
    }
    if (action === "remove") {
      removeSharedTodo(member, id);
    }
  });
});
sharedRequestPanels.forEach((panel) => {
  const form = panel.querySelector("[data-request-form]");
  const input = panel.querySelector("[data-request-input]");
  const list = panel.querySelector("[data-request-list]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (addSharedRequest(panel.dataset.member, input.value)) {
      input.value = "";
      input.focus();
    }
  });

  list.addEventListener("click", (event) => {
    const actionEl = event.target.closest("[data-action='remove-request']");
    if (!actionEl || !list.contains(actionEl)) {
      return;
    }
    removeSharedRequest(actionEl.dataset.member, actionEl.dataset.id);
  });
});
document.querySelectorAll("[data-action='cheer']").forEach((button) => {
  button.addEventListener("click", () => {
    showToast("추후 개발 예정입니다 🍽");
  });
});
function normalizeHealthEmojiItems(raw) {
  return personalHomeArray(raw)
    .filter((item) => item && typeof item === "object" && typeof item.id === "string")
    .map((item) => {
      if (item.kind === "divider") {
        return { id: item.id, kind: "divider" };
      }
      return {
        id: item.id,
        slot: scheduleMealSlot(item.slot)?.id || "",
        label: typeof item.label === "string" ? item.label : "",
      };
    });
}

function normalizeHealthRoutineItems(raw) {
  return normalizeHealthEmojiItems(raw);
}

function viewedHealthWeekKey() {
  if (!healthViewMonday) {
    healthViewMonday = startOfWeekMonday(todayDate());
  }
  return dateKey(healthViewMonday);
}

function normalizeHealthItemStore(raw, normalizeItems) {
  if (Array.isArray(raw)) {
    return { baseline: normalizeItems(raw), weeks: {} };
  }
  const source = raw && typeof raw === "object" ? raw : {};
  const weeks = {};
  const weekSource =
    source.weeks && typeof source.weeks === "object" && !Array.isArray(source.weeks)
      ? source.weeks
      : {};
  Object.keys(weekSource).forEach((key) => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(key)) {
      weeks[key] = normalizeItems(weekSource[key]);
    }
  });
  return {
    baseline: normalizeItems(source.baseline),
    weeks,
  };
}

function normalizeHealthEmojiItemStore(raw) {
  return normalizeHealthItemStore(raw, normalizeHealthEmojiItems);
}

function normalizeHealthRoutineItemStore(raw) {
  return normalizeHealthItemStore(raw, normalizeHealthRoutineItems);
}

function healthItemsForWeek(store, weekKey) {
  const weeks = store?.weeks && typeof store.weeks === "object" ? store.weeks : {};
  const keys = Object.keys(weeks)
    .filter((key) => key <= weekKey)
    .sort();
  const items = keys.length ? weeks[keys[keys.length - 1]] : store?.baseline;
  return personalHomeArray(items).map((item) => ({ ...item }));
}

function loadHealthItemStore(key, normalizeStore) {
  return normalizeStore(readJson(key, []));
}

function saveHealthItemsForViewedWeek(key, items, normalizeStore, normalizeItems) {
  const store = loadHealthItemStore(key, normalizeStore);
  store.weeks[viewedHealthWeekKey()] = normalizeItems(items);
  return writeJson(key, normalizeStore(store));
}

function isHealthDividerItem(item) {
  return item?.kind === "divider";
}

function healthListId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeHealthRoutineChecks(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {};
  }
  const next = {};
  Object.entries(raw).forEach(([dayKey, ids]) => {
    if (!ids || typeof ids !== "object" || Array.isArray(ids)) {
      return;
    }
    const checked = {};
    Object.entries(ids).forEach(([itemId, value]) => {
      if (value) {
        checked[itemId] = true;
      }
    });
    next[dayKey] = checked;
  });
  return next;
}

function loadHealthRoutineItems() {
  return normalizeHealthRoutineItemStore(readJson(HEALTH_ROUTINE_ITEMS_KEY, []));
}

function saveHealthRoutineItems(items) {
  return saveHealthItemsForViewedWeek(
    HEALTH_ROUTINE_ITEMS_KEY,
    items,
    normalizeHealthRoutineItemStore,
    normalizeHealthRoutineItems,
  );
}

function loadHealthRoutineChecks() {
  return normalizeHealthRoutineChecks(readJson(HEALTH_ROUTINE_CHECKS_KEY, {}));
}

function saveHealthRoutineChecks(checks) {
  return writeJson(HEALTH_ROUTINE_CHECKS_KEY, normalizeHealthRoutineChecks(checks));
}

function bindHealthLongPressAdd(button, addItem, addDivider) {
  if (!button || button.dataset.longPressBound === "1") {
    return;
  }
  button.dataset.longPressBound = "1";
  let timer = 0;
  let longPressed = false;
  const clear = () => {
    window.clearTimeout(timer);
    timer = 0;
  };
  button.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }
    longPressed = false;
    clear();
    timer = window.setTimeout(() => {
      timer = 0;
      longPressed = true;
      addDivider();
    }, 500);
  });
  button.addEventListener("pointerup", () => {
    clear();
    if (longPressed) {
      window.setTimeout(() => {
        longPressed = false;
      }, 400);
    }
  });
  button.addEventListener("pointercancel", clear);
  button.addEventListener("pointerleave", clear);
  button.addEventListener("click", (event) => {
    if (longPressed) {
      event.preventDefault();
      event.stopImmediatePropagation();
      longPressed = false;
      return;
    }
    addItem();
  });
  button.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });
}

function bindHealthListDrag(row, itemId, matrixId, isEditing, reorder) {
  const handle = row.querySelector(".clean-item__drag");
  if (!handle) {
    return;
  }
  const clearDragState = () => {
    row.draggable = false;
    row.classList.remove("is-dragging");
    document
      .querySelectorAll(`#${matrixId} .is-drag-over`)
      .forEach((item) => item.classList.remove("is-drag-over"));
  };
  handle.addEventListener("pointerdown", () => {
    row.draggable = true;
  });
  handle.addEventListener("pointerup", clearDragState);
  handle.addEventListener("pointercancel", clearDragState);
  row.addEventListener("dragstart", (event) => {
    if (!row.draggable) {
      event.preventDefault();
      return;
    }
    row.classList.add("is-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", itemId);
  });
  row.addEventListener("dragend", clearDragState);
  row.addEventListener("dragover", (event) => {
    if (!isEditing()) {
      return;
    }
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    row.classList.add("is-drag-over");
  });
  row.addEventListener("dragleave", () => {
    row.classList.remove("is-drag-over");
  });
  row.addEventListener("drop", (event) => {
    event.preventDefault();
    row.classList.remove("is-drag-over");
    reorder(event.dataTransfer.getData("text/plain"), itemId);
  });
}

function createHealthEmojiList(config) {
  const state = { editMode: false, deleteMode: false, draft: null };

  function loadItems() {
    return healthItemsForWeek(
      loadHealthItemStore(config.itemsKey, config.normalizeStore),
      viewedHealthWeekKey(),
    );
  }

  function saveItems(items) {
    return saveHealthItemsForViewedWeek(
      config.itemsKey,
      items,
      config.normalizeStore,
      config.normalizeItems,
    );
  }

  function loadChecks() {
    return normalizeHealthRoutineChecks(readJson(config.checksKey, {}));
  }

  function saveChecks(checks) {
    return writeJson(config.checksKey, normalizeHealthRoutineChecks(checks));
  }

  function itemsForView() {
    if (state.editMode && state.draft) {
      return state.draft;
    }
    return loadItems();
  }

  function sync() {
    if (!state.editMode || !state.draft) {
      return;
    }
    const matrix = document.getElementById(config.matrixId);
    if (!matrix) {
      return;
    }
    const labels = new Map();
    matrix.querySelectorAll(".routine-matrix__input").forEach((input) => {
      if (input.dataset.itemId) {
        labels.set(input.dataset.itemId, String(input.value || ""));
      }
    });
    state.draft = state.draft.map((item) => {
      if (isHealthDividerItem(item)) {
        return item;
      }
      return {
        ...item,
        label: labels.has(item.id) ? labels.get(item.id) : item.label,
      };
    });
  }

  function setButtons() {
    const addBtn = document.getElementById(config.addBtnId);
    const deleteBtn = document.getElementById(config.deleteBtnId);
    if (addBtn) {
      addBtn.hidden = !state.editMode;
    }
    if (deleteBtn) {
      deleteBtn.hidden = !state.editMode;
      deleteBtn.classList.toggle("is-strong", state.deleteMode);
    }
    setHealthListEditButton();
  }

  function actionHandle(itemId) {
    const handle = document.createElement("button");
    handle.type = "button";
    if (state.deleteMode) {
      handle.className = "clean-item__drag is-delete";
      handle.textContent = "×";
      handle.setAttribute("aria-label", "삭제");
      handle.title = "삭제";
      handle.addEventListener("click", () => {
        removeItem(itemId);
      });
      return handle;
    }
    handle.className = "clean-item__drag";
    handle.setAttribute("aria-label", "드래그해서 순서 변경");
    handle.title = "드래그해서 순서 변경";
    handle.innerHTML = '<span class="clean-item__drag-dots" aria-hidden="true"></span>';
    return handle;
  }

  function render() {
    const matrixEl = document.getElementById(config.matrixId);
    if (!matrixEl) {
      return;
    }
    if (!healthViewMonday) {
      healthViewMonday = startOfWeekMonday(todayDate());
    }
    setButtons();
    const days = weekDateList(healthViewMonday);
    const today = todayDate();
    const checks = loadChecks();
    const items = itemsForView();
    matrixEl.replaceChildren();

    const matrix = document.createElement("div");
    matrix.className = "routine-matrix";
    matrix.classList.toggle("is-editing", state.editMode);

    const head = document.createElement("div");
    head.className = "routine-matrix__head";
    if (state.editMode) {
      const handleSpacer = document.createElement("span");
      handleSpacer.setAttribute("aria-hidden", "true");
      head.appendChild(handleSpacer);
    }
    const emojiSpacer = document.createElement("span");
    emojiSpacer.setAttribute("aria-hidden", "true");
    const nameSpacer = document.createElement("span");
    nameSpacer.className = "routine-matrix__spacer";
    head.append(emojiSpacer, nameSpacer);
    days.forEach((day, index) => {
      head.appendChild(healthMealDayButton(day, index, today));
    });
    matrix.appendChild(head);

    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "routine-matrix__row";
      row.dataset.itemId = item.id;
      if (isHealthDividerItem(item)) {
        row.classList.add("is-divider");
        row.setAttribute("aria-label", "구분선");
        if (state.editMode) {
          const handle = actionHandle(item.id);
          row.appendChild(handle);
          if (!state.deleteMode) {
            bindHealthListDrag(row, item.id, config.matrixId, () => state.editMode && !state.deleteMode, reorder);
          }
        }
        const line = document.createElement("div");
        line.className = "health-divider-line";
        const bar = document.createElement("span");
        bar.setAttribute("aria-hidden", "true");
        line.appendChild(bar);
        row.appendChild(line);
        matrix.appendChild(row);
        return;
      }

      if (state.editMode) {
        const handle = actionHandle(item.id);
        const slots = document.createElement("div");
        slots.className = "meal-item__slots health-supp-slots";
        config.slots.forEach((slot) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "meal-slot";
          if (item.slot === slot.id) {
            button.classList.add("is-selected");
          }
          button.textContent = slot.emoji;
          button.setAttribute("aria-label", slot.label);
          button.addEventListener("click", () => {
            sync();
            const current = state.draft?.find((entry) => entry.id === item.id);
            if (current) {
              current.slot = slot.id;
            }
            render();
            const input = document.querySelector(
              `#${config.matrixId} .routine-matrix__input[data-item-id="${item.id}"]`,
            );
            input?.focus();
          });
          slots.appendChild(button);
        });
        const input = document.createElement("input");
        input.type = "text";
        input.className = "routine-matrix__input";
        input.dataset.itemId = item.id;
        input.value = item.label;
        input.maxLength = 40;
        input.setAttribute("aria-label", config.nameAria);
        input.addEventListener("mousedown", (event) => {
          event.stopPropagation();
        });
        row.append(handle, slots, input);
        if (!state.deleteMode) {
          bindHealthListDrag(row, item.id, config.matrixId, () => state.editMode && !state.deleteMode, reorder);
        }
      } else {
        const emoji = document.createElement("span");
        emoji.className = "meal-item__emoji";
        emoji.textContent = scheduleMealSlot(item.slot)?.emoji || "";
        const name = document.createElement("p");
        name.className = "routine-matrix__label";
        name.textContent = item.label;
        row.append(emoji, name);
      }

      days.forEach((day) => {
        const dayKey = dateKey(day);
        const checked = Boolean(checks[dayKey]?.[item.id]);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "routine-check";
        button.textContent = "✓";
        button.setAttribute(
          "aria-label",
          `${item.label || config.emptyName} ${day.getMonth() + 1}/${day.getDate()}`,
        );
        button.setAttribute("aria-pressed", checked ? "true" : "false");
        if (checked) {
          button.classList.add("is-done");
        }
        if (sameDay(day, today)) {
          button.classList.add("is-today");
        }
        button.addEventListener("click", () => {
          if (state.editMode) {
            sync();
          }
          const next = loadChecks();
          const dayChecks = { ...(next[dayKey] || {}) };
          if (checked) {
            delete dayChecks[item.id];
          } else {
            dayChecks[item.id] = true;
          }
          next[dayKey] = dayChecks;
          saveChecks(next);
          render();
        });
        row.appendChild(button);
      });
      matrix.appendChild(row);
    });

    matrixEl.appendChild(matrix);
  }

  function enter() {
    state.draft = loadItems().map((item) => ({ ...item }));
    state.editMode = true;
    state.deleteMode = false;
    setButtons();
    render();
  }

  function toggleDelete() {
    if (!state.editMode) {
      return;
    }
    sync();
    state.deleteMode = !state.deleteMode;
    render();
  }

  function removeItem(id) {
    if (!state.editMode || !state.deleteMode || !state.draft) {
      return;
    }
    sync();
    state.draft = state.draft.filter((item) => item.id !== id);
    render();
  }

  function addItem() {
    if (!state.editMode) {
      enter();
    } else {
      sync();
    }
    state.draft.push({
      id: healthListId(config.prefix),
      slot: "",
      label: "새 항목",
    });
    render();
    const inputs = document.querySelectorAll(`#${config.matrixId} .routine-matrix__input`);
    const last = inputs[inputs.length - 1];
    last?.focus();
    last?.select();
  }

  function addDivider() {
    if (!state.editMode) {
      enter();
    } else {
      sync();
    }
    state.draft.push({
      id: healthListId(config.prefix),
      kind: "divider",
    });
    render();
  }

  function draftItems() {
    return (state.draft || [])
      .map((item) => {
        if (isHealthDividerItem(item)) {
          return { id: item.id, kind: "divider" };
        }
        return {
          id: item.id,
          slot: scheduleMealSlot(item.slot)?.id || "",
          label: String(item.label || "").trim(),
        };
      })
      .filter((item) => isHealthDividerItem(item) || item.label);
  }

  function persistDraft() {
    if (!state.editMode) {
      return;
    }
    sync();
    saveItems(draftItems());
  }

  function reloadDraft() {
    if (!state.editMode) {
      return;
    }
    state.draft = loadItems().map((item) => ({ ...item }));
  }

  function abandonEdit() {
    state.draft = null;
    state.editMode = false;
    state.deleteMode = false;
  }

  function save({ silent = false } = {}) {
    if (!state.editMode) {
      return;
    }
    persistDraft();
    state.draft = null;
    state.editMode = false;
    state.deleteMode = false;
    setButtons();
    if (activeSection === "health") {
      renderHealthPage();
    }
    if (!silent) {
      showToast(config.toast);
    }
  }

  function reorder(fromId, toId) {
    if (!state.editMode || !state.draft || !fromId || !toId || fromId === toId) {
      return;
    }
    sync();
    const fromIndex = state.draft.findIndex((item) => item.id === fromId);
    const toIndex = state.draft.findIndex((item) => item.id === toId);
    if (fromIndex < 0 || toIndex < 0) {
      return;
    }
    const movingDown = fromIndex < toIndex;
    const [moved] = state.draft.splice(fromIndex, 1);
    let insertAt = state.draft.findIndex((item) => item.id === toId);
    if (movingDown && insertAt >= 0) {
      insertAt += 1;
    }
    state.draft.splice(insertAt < 0 ? state.draft.length : insertAt, 0, moved);
    render();
  }

  return {
    sync,
    render,
    enter,
    addItem,
    addDivider,
    toggleDelete,
    save,
    persistDraft,
    reloadDraft,
    abandonEdit,
    editing: () => state.editMode,
  };
}

const healthMealList = createHealthEmojiList({
  prefix: "health-routine",
  itemsKey: HEALTH_ROUTINE_ITEMS_KEY,
  normalizeStore: normalizeHealthRoutineItemStore,
  normalizeItems: normalizeHealthRoutineItems,
  checksKey: HEALTH_ROUTINE_CHECKS_KEY,
  matrixId: "healthRoutineMatrix",
  addBtnId: "healthRoutineAddBtn",
  deleteBtnId: "healthRoutineDeleteBtn",
  nameAria: "식사 이름",
  emptyName: "식사",
  toast: "식사를 저장했습니다",
  slots: HEALTH_MEAL_SLOTS,
});

const healthHabitList = createHealthEmojiList({
  prefix: "health-habit",
  itemsKey: HEALTH_HABIT_ITEMS_KEY,
  normalizeStore: normalizeHealthEmojiItemStore,
  normalizeItems: normalizeHealthEmojiItems,
  checksKey: HEALTH_HABIT_CHECKS_KEY,
  matrixId: "healthHabitMatrix",
  addBtnId: "healthHabitAddBtn",
  deleteBtnId: "healthHabitDeleteBtn",
  nameAria: "습관 이름",
  emptyName: "습관",
  toast: "습관을 저장했습니다",
  slots: HEALTH_COOKIE_SLOTS,
});

function loadHealthHabitItems() {
  return normalizeHealthEmojiItemStore(readJson(HEALTH_HABIT_ITEMS_KEY, []));
}

function loadHealthHabitChecks() {
  return normalizeHealthRoutineChecks(readJson(HEALTH_HABIT_CHECKS_KEY, {}));
}

function syncHealthRoutineDraftFromDom() {
  healthMealList.sync();
}

function syncHealthHabitDraftFromDom() {
  healthHabitList.sync();
}

function healthListsEditing() {
  return healthMealList.editing() || healthSupplementEditMode || healthHabitList.editing();
}

function setHealthListEditButton() {
  const button = document.getElementById("healthListEditBtn");
  if (!button) {
    return;
  }
  const editing = healthListsEditing();
  button.textContent = editing ? "저장" : "수정";
  button.classList.toggle("is-strong", editing);
}

function enterHealthRoutineEdit() {
  healthMealList.enter();
}

function saveHealthRoutineEdit(options) {
  healthMealList.save(options);
}

function saveHealthHabitEdit(options) {
  healthHabitList.save(options);
}

function enterHealthListsEdit() {
  healthMealList.enter();
  enterHealthSupplementEdit();
  healthHabitList.enter();
  setHealthListEditButton();
}

function syncHealthListsFromDom() {
  healthMealList.sync();
  if (healthSupplementEditMode) {
    syncHealthSupplementDraftFromDom();
  }
  healthHabitList.sync();
}

function saveHealthListsEdit({ silent = false } = {}) {
  syncHealthListsFromDom();
  saveHealthRoutineEdit({ silent: true });
  saveHealthSupplementEdit({ silent: true });
  saveHealthHabitEdit({ silent: true });
  setHealthListEditButton();
  if (!silent) {
    showToast("저장했습니다");
  }
}

function toggleHealthListsEdit() {
  if (healthSupplementEditMode || healthListsEditing()) {
    saveHealthListsEdit();
    return;
  }
  enterHealthListsEdit();
}

function renderHealthPage() {
  const title = document.getElementById("healthWeekTitle");
  const matrixEl = document.getElementById("healthRoutineMatrix");
  if (!title || !matrixEl) {
    return;
  }
  if (!healthViewMonday) {
    healthViewMonday = startOfWeekMonday(todayDate());
  }
  const monday = healthViewMonday;
  const { monthIndex, week } = weekNumberInMajorityMonth(monday);
  title.textContent = `${monthIndex + 1}월 ${week}주차`;
  const mealTitle = document.getElementById("healthRoutineTitle");
  const supplementTitle = document.getElementById("healthSupplementTitle");
  const habitTitle = document.getElementById("healthHabitTitle");
  if (mealTitle) {
    mealTitle.textContent = "식사";
  }
  if (supplementTitle) {
    supplementTitle.textContent = "영양제";
  }
  if (habitTitle) {
    habitTitle.textContent = "습관";
  }

  healthMealList.render();
  renderHealthSupplementMatrix();
  healthHabitList.render();
  renderScheduleMealWeek();
  renderScheduleMealList();
  renderHealthBingeList();
  renderHealthMemo();
}

function healthMealDayButton(day, index, today) {
  const label = document.createElement("button");
  label.type = "button";
  label.className = "routine-matrix__day";
  label.dataset.date = dateKey(day);
  if (sameDay(day, today)) {
    label.classList.add("is-today");
  }
  if (dateKey(day) === viewedHealthMealKey()) {
    label.classList.add("is-selected");
  }
  label.setAttribute("aria-label", `${day.getMonth() + 1}월 ${day.getDate()}일 식사`);
  const dateNum = document.createElement("span");
  dateNum.className = "routine-matrix__date";
  dateNum.textContent = String(day.getDate());
  const weekday = document.createElement("span");
  weekday.className = "routine-matrix__weekday";
  weekday.textContent = ROUTINE_DAY_LABELS[index];
  label.append(dateNum, weekday);
  label.addEventListener("click", () => {
    selectHealthMealDate(dateKey(day));
  });
  return label;
}

function normalizeHealthSupplementItems(raw) {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .filter((item) => item && typeof item === "object" && typeof item.id === "string")
    .map((item) => ({
      id: item.id,
      slot: scheduleMealSlot(item.slot)?.id || "",
      label: typeof item.label === "string" ? item.label : "",
    }));
}

function normalizeHealthSupplementItemStore(raw) {
  return normalizeHealthItemStore(raw, normalizeHealthSupplementItems);
}

function loadHealthSupplementItems() {
  return normalizeHealthSupplementItemStore(readJson(HEALTH_SUPPLEMENT_ITEMS_KEY, []));
}

function saveHealthSupplementItems(items) {
  return saveHealthItemsForViewedWeek(
    HEALTH_SUPPLEMENT_ITEMS_KEY,
    items,
    normalizeHealthSupplementItemStore,
    normalizeHealthSupplementItems,
  );
}

function loadHealthSupplementChecks() {
  return normalizeHealthRoutineChecks(readJson(HEALTH_SUPPLEMENT_CHECKS_KEY, {}));
}

function saveHealthSupplementChecks(checks) {
  return writeJson(HEALTH_SUPPLEMENT_CHECKS_KEY, normalizeHealthRoutineChecks(checks));
}

function healthSupplementItemsForView() {
  if (healthSupplementEditMode && healthSupplementDraft) {
    return healthSupplementDraft;
  }
  return healthItemsForWeek(loadHealthSupplementItems(), viewedHealthWeekKey());
}

function syncHealthSupplementDraftFromDom() {
  if (!healthSupplementEditMode || !healthSupplementDraft) {
    return;
  }
  const matrix = document.getElementById("healthSupplementMatrix");
  if (!matrix) {
    return;
  }
  const labels = new Map();
  matrix.querySelectorAll(".routine-matrix__input").forEach((input) => {
    if (input.dataset.itemId) {
      labels.set(input.dataset.itemId, String(input.value || ""));
    }
  });
  healthSupplementDraft = healthSupplementDraft.map((item) => ({
    ...item,
    label: labels.has(item.id) ? labels.get(item.id) : item.label,
  }));
}

function setHealthSupplementButtons() {
  const addBtn = document.getElementById("healthSupplementAddBtn");
  const deleteBtn = document.getElementById("healthSupplementDeleteBtn");
  if (addBtn) {
    addBtn.hidden = !healthSupplementEditMode;
  }
  if (deleteBtn) {
    deleteBtn.hidden = !healthSupplementEditMode;
    deleteBtn.classList.toggle("is-strong", healthSupplementDeleteMode);
  }
  setHealthListEditButton();
}

function enterHealthSupplementEdit() {
  healthSupplementDraft = healthSupplementItemsForView().map((item) => ({ ...item }));
  healthSupplementEditMode = true;
  healthSupplementDeleteMode = false;
  setHealthSupplementButtons();
  renderHealthSupplementMatrix();
}

function toggleHealthSupplementDelete() {
  if (!healthSupplementEditMode) {
    return;
  }
  syncHealthSupplementDraftFromDom();
  healthSupplementDeleteMode = !healthSupplementDeleteMode;
  renderHealthSupplementMatrix();
}

function removeHealthSupplementItem(id) {
  if (!healthSupplementEditMode || !healthSupplementDeleteMode || !healthSupplementDraft) {
    return;
  }
  syncHealthSupplementDraftFromDom();
  healthSupplementDraft = healthSupplementDraft.filter((item) => item.id !== id);
  renderHealthSupplementMatrix();
}

function reorderHealthSupplementDraft(fromId, toId) {
  if (!healthSupplementEditMode || healthSupplementDeleteMode || !healthSupplementDraft || !fromId || !toId || fromId === toId) {
    return;
  }
  syncHealthSupplementDraftFromDom();
  const fromIndex = healthSupplementDraft.findIndex((item) => item.id === fromId);
  const toIndex = healthSupplementDraft.findIndex((item) => item.id === toId);
  if (fromIndex < 0 || toIndex < 0) {
    return;
  }
  const movingDown = fromIndex < toIndex;
  const [moved] = healthSupplementDraft.splice(fromIndex, 1);
  let insertAt = healthSupplementDraft.findIndex((item) => item.id === toId);
  if (movingDown && insertAt >= 0) {
    insertAt += 1;
  }
  healthSupplementDraft.splice(insertAt < 0 ? healthSupplementDraft.length : insertAt, 0, moved);
  renderHealthSupplementMatrix();
}

function healthSupplementActionHandle(itemId) {
  const handle = document.createElement("button");
  handle.type = "button";
  if (healthSupplementDeleteMode) {
    handle.className = "clean-item__drag is-delete";
    handle.textContent = "×";
    handle.setAttribute("aria-label", "삭제");
    handle.title = "삭제";
    handle.addEventListener("click", () => {
      removeHealthSupplementItem(itemId);
    });
    return handle;
  }
  handle.className = "clean-item__drag";
  handle.setAttribute("aria-label", "드래그해서 순서 변경");
  handle.title = "드래그해서 순서 변경";
  handle.innerHTML = '<span class="clean-item__drag-dots" aria-hidden="true"></span>';
  return handle;
}

function addHealthSupplementItem() {
  if (!healthSupplementEditMode) {
    enterHealthSupplementEdit();
  } else {
    syncHealthSupplementDraftFromDom();
  }
  healthSupplementDraft.push({
    id: `health-supplement-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    slot: "",
    label: "",
  });
  renderHealthSupplementMatrix();
  const inputs = document.querySelectorAll("#healthSupplementMatrix .routine-matrix__input");
  const last = inputs[inputs.length - 1];
  last?.focus();
}

function saveHealthSupplementEdit({ silent = false } = {}) {
  if (!healthSupplementEditMode) {
    return;
  }
  syncHealthSupplementDraftFromDom();
  const items = (healthSupplementDraft || [])
    .map((item) => ({
      id: item.id,
      slot: scheduleMealSlot(item.slot)?.id || "",
      label: String(item.label || "").trim(),
    }))
    .filter((item) => item.label);
  saveHealthSupplementItems(items);
  healthSupplementDraft = null;
  healthSupplementEditMode = false;
  healthSupplementDeleteMode = false;
  setHealthSupplementButtons();
  if (activeSection === "health") {
    renderHealthSupplementMatrix();
  }
  if (!silent) {
    showToast("영양제를 저장했습니다");
  }
}

function renderHealthSupplementMatrix() {
  const matrixEl = document.getElementById("healthSupplementMatrix");
  if (!matrixEl) {
    return;
  }
  if (!healthViewMonday) {
    healthViewMonday = startOfWeekMonday(todayDate());
  }
  setHealthSupplementButtons();
  const days = weekDateList(healthViewMonday);
  const today = todayDate();
  const checks = loadHealthSupplementChecks();
  const items = healthSupplementItemsForView();
  matrixEl.replaceChildren();

  const matrix = document.createElement("div");
  matrix.className = "routine-matrix";
  matrix.classList.toggle("is-editing", healthSupplementEditMode);

  const head = document.createElement("div");
  head.className = "routine-matrix__head";
  if (healthSupplementEditMode) {
    const handleSpacer = document.createElement("span");
    handleSpacer.setAttribute("aria-hidden", "true");
    head.appendChild(handleSpacer);
  }
  const emojiSpacer = document.createElement("span");
  emojiSpacer.setAttribute("aria-hidden", "true");
  const nameSpacer = document.createElement("span");
  nameSpacer.className = "routine-matrix__spacer";
  head.append(emojiSpacer, nameSpacer);
  days.forEach((day, index) => {
    head.appendChild(healthMealDayButton(day, index, today));
  });
  matrix.appendChild(head);

  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "routine-matrix__row";
    row.dataset.itemId = item.id;
    if (healthSupplementEditMode) {
      const handle = healthSupplementActionHandle(item.id);
      const slots = document.createElement("div");
      slots.className = "meal-item__slots health-supp-slots";
      HEALTH_COOKIE_SLOTS.forEach((slot) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "meal-slot";
        if (item.slot === slot.id) {
          button.classList.add("is-selected");
        }
        button.textContent = slot.emoji;
        button.setAttribute("aria-label", slot.label);
        button.addEventListener("click", () => {
          syncHealthSupplementDraftFromDom();
          const current = healthSupplementDraft?.find((entry) => entry.id === item.id);
          if (current) {
            current.slot = slot.id;
          }
          renderHealthSupplementMatrix();
          const input = document.querySelector(
            `#healthSupplementMatrix .routine-matrix__input[data-item-id="${item.id}"]`,
          );
          input?.focus();
        });
        slots.appendChild(button);
      });
      const input = document.createElement("input");
      input.type = "text";
      input.className = "routine-matrix__input";
      input.dataset.itemId = item.id;
      input.value = item.label;
      input.maxLength = 40;
      input.placeholder = "항목명";
      input.setAttribute("aria-label", "영양제 이름");
      row.append(handle, slots, input);
      if (!healthSupplementDeleteMode) {
        bindHealthListDrag(
          row,
          item.id,
          "healthSupplementMatrix",
          () => healthSupplementEditMode && !healthSupplementDeleteMode,
          reorderHealthSupplementDraft,
        );
      }
    } else {
      const emoji = document.createElement("span");
      emoji.className = "meal-item__emoji";
      emoji.textContent = scheduleMealSlot(item.slot)?.emoji || "";
      const name = document.createElement("p");
      name.className = "routine-matrix__label";
      name.textContent = item.label;
      row.append(emoji, name);
    }

    days.forEach((day) => {
      const dayKey = dateKey(day);
      const checked = Boolean(checks[dayKey]?.[item.id]);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "routine-check";
      button.textContent = "✓";
      button.setAttribute(
        "aria-label",
        `${item.label || "영양제"} ${day.getMonth() + 1}/${day.getDate()}`,
      );
      button.setAttribute("aria-pressed", checked ? "true" : "false");
      if (checked) {
        button.classList.add("is-done");
      }
      if (sameDay(day, today)) {
        button.classList.add("is-today");
      }
      button.addEventListener("click", () => {
        if (healthSupplementEditMode) {
          syncHealthSupplementDraftFromDom();
        }
        const next = loadHealthSupplementChecks();
        const dayChecks = { ...(next[dayKey] || {}) };
        if (checked) {
          delete dayChecks[item.id];
        } else {
          dayChecks[item.id] = true;
        }
        next[dayKey] = dayChecks;
        saveHealthSupplementChecks(next);
        renderHealthSupplementMatrix();
      });
      row.appendChild(button);
    });
    matrix.appendChild(row);
  });

  matrixEl.appendChild(matrix);
}

function shiftHealthWeek(delta) {
  if (!healthViewMonday) {
    healthViewMonday = startOfWeekMonday(todayDate());
  }
  syncHealthRoutineDraftFromDom();
  if (healthSupplementEditMode) {
    syncHealthSupplementDraftFromDom();
  }
  syncHealthHabitDraftFromDom();
  if (healthListsEditing()) {
    healthMealList.persistDraft();
    if (healthSupplementEditMode) {
      const items = (healthSupplementDraft || [])
        .map((item) => ({
          id: item.id,
          slot: scheduleMealSlot(item.slot)?.id || "",
          label: String(item.label || "").trim(),
        }))
        .filter((item) => item.label);
      saveHealthSupplementItems(items);
    }
    healthHabitList.persistDraft();
  }
  if (scheduleMealEditMode && !persistScheduleMealDraft()) {
    showToast("식사 저장에 실패했습니다");
    return;
  }
  if (healthBingeEditMode) {
    persistHealthBingeWeekDraft();
  }
  if (healthMemoEditMode && !persistHealthMemoDraft()) {
    showToast("메모 저장에 실패했습니다");
    return;
  }
  const next = new Date(healthViewMonday);
  next.setDate(next.getDate() + delta * 7);
  healthViewMonday = next;
  const weekDays = weekDateList(next).map((day) => dateKey(day));
  if (!weekDays.includes(viewedHealthMealKey())) {
    const todayKey = dateKey(todayDate());
    healthMealDateKey = weekDays.includes(todayKey) ? todayKey : weekDays[0];
  }
  if (scheduleMealEditMode) {
    const viewKey = viewedHealthMealKey();
    scheduleMealDraft = mealsForDate(viewKey).map((item) => ({ ...item }));
    scheduleMealLoadedDate = viewKey;
  }
  if (healthBingeEditMode) {
    loadHealthBingeDraftForView();
  }
  if (healthMemoEditMode) {
    const weekKey = viewedHealthWeekKey();
    healthMemoDraft = loadHealthMemoMap()[weekKey] || "";
    healthMemoLoadedWeek = weekKey;
  }
  if (healthListsEditing()) {
    healthMealList.reloadDraft();
    if (healthSupplementEditMode) {
      healthSupplementDraft = healthItemsForWeek(
        loadHealthSupplementItems(),
        viewedHealthWeekKey(),
      ).map((item) => ({ ...item }));
    }
    healthHabitList.reloadDraft();
  }
  renderHealthPage();
}

pageTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setActiveSection(tab.dataset.section);
  });
});
document.getElementById("healthWeekPrev")?.addEventListener("click", () => shiftHealthWeek(-1));
document.getElementById("healthWeekNext")?.addEventListener("click", () => shiftHealthWeek(1));
document.getElementById("healthListEditBtn")?.addEventListener("click", toggleHealthListsEdit);
bindHealthLongPressAdd(
  document.getElementById("healthRoutineAddBtn"),
  () => healthMealList.addItem(),
  () => healthMealList.addDivider(),
);
document.getElementById("healthRoutineDeleteBtn")?.addEventListener("click", () => healthMealList.toggleDelete());
document.getElementById("healthSupplementAddBtn")?.addEventListener("click", addHealthSupplementItem);
document.getElementById("healthSupplementDeleteBtn")?.addEventListener("click", toggleHealthSupplementDelete);
bindHealthLongPressAdd(
  document.getElementById("healthHabitAddBtn"),
  () => healthHabitList.addItem(),
  () => healthHabitList.addDivider(),
);
document.getElementById("healthHabitDeleteBtn")?.addEventListener("click", () => healthHabitList.toggleDelete());
addMemoBtn.addEventListener("click", () => openMemoForm());
langDayAddBtn?.addEventListener("click", openLangDayAdd);
langDayEditBtn?.addEventListener("click", () => {
  if (langDayEditing) {
    saveLangDayEdits();
    return;
  }
  beginLangDayEdit();
});
function defaultLedgerCategories() {
  return [
    {
      id: "living",
      label: "생활비",
      items: [
        { id: "meal", label: "식사" },
        { id: "cafe", label: "카페" },
        { id: "store", label: "편의점" },
        { id: "parking", label: "주차" },
      ],
    },
    {
      id: "fixed",
      label: "고정비",
      items: [
        { id: "sub", label: "구독" },
        { id: "hospital", label: "병원" },
        { id: "transit", label: "교통" },
        { id: "telecom", label: "통신" },
        { id: "insurance", label: "보험" },
        { id: "car", label: "자동차" },
      ],
    },
    {
      id: "flex",
      label: "유동비",
      items: [
        { id: "regular-meal", label: "정기식사" },
        { id: "style", label: "꾸밈" },
        { id: "edu", label: "교육" },
        { id: "event", label: "경조사" },
        { id: "flex-etc", label: "기타" },
      ],
    },
    {
      id: "save",
      label: "저축비",
      items: [
        { id: "invest", label: "투자" },
        { id: "installment", label: "적금" },
        { id: "save-etc", label: "기타" },
      ],
    },
  ];
}

function defaultIncomeCategories() {
  const minors = [
    ["allowance", "용돈"],
    ["part", "알바"],
    ["labor", "근로"],
    ["duty", "근무"],
  ];
  return [
    {
      id: "income-regular",
      label: "정기",
      items: minors.map(([id, label]) => ({ id: `regular-${id}`, label })),
    },
    {
      id: "income-flex",
      label: "유동",
      items: minors.map(([id, label]) => ({ id: `flex-${id}`, label })),
    },
  ];
}

function createLedgerCategoryId() {
  return `ledger-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeLedgerCategories(raw) {
  const groups = Array.isArray(raw) ? raw : [];
  return groups
    .map((group) => {
      if (!group || typeof group !== "object" || typeof group.id !== "string" || !group.id) {
        return null;
      }
      const label = typeof group.label === "string" ? group.label.trim() : "";
      const items = (Array.isArray(group.items) ? group.items : [])
        .map((item) => {
          if (!item || typeof item !== "object" || typeof item.id !== "string" || !item.id) {
            return null;
          }
          const itemLabel = typeof item.label === "string" ? item.label.trim() : "";
          if (!itemLabel) {
            return null;
          }
          return { id: item.id, label: itemLabel };
        })
        .filter(Boolean);
      if (!label) {
        return null;
      }
      return { id: group.id, label, items };
    })
    .filter(Boolean);
}

function lockLedgerMajorGroups(raw, kind) {
  const templates = kind === "income" ? defaultIncomeCategories() : defaultLedgerCategories();
  const normalized = raw == null ? templates : normalizeLedgerCategories(raw);
  return templates.map((template) => {
    const found = normalized.find((group) => group.id === template.id);
    return {
      id: template.id,
      label: template.label,
      items: found ? found.items : template.items.map((item) => ({ ...item })),
    };
  });
}

function normalizeLedgerBook(raw) {
  if (Array.isArray(raw)) {
    return {
      expense: lockLedgerMajorGroups(raw, "expense"),
      income: lockLedgerMajorGroups(null, "income"),
    };
  }
  const source = raw && typeof raw === "object" ? raw : {};
  return {
    expense: lockLedgerMajorGroups(source.expense, "expense"),
    income: lockLedgerMajorGroups(source.income, "income"),
  };
}

function loadLedgerBook() {
  const stored = readJson(LEDGER_CATEGORIES_KEY, null);
  if (stored == null) {
    return {
      expense: defaultLedgerCategories(),
      income: defaultIncomeCategories(),
    };
  }
  return normalizeLedgerBook(stored);
}

function saveLedgerBook(book) {
  return writeJson(LEDGER_CATEGORIES_KEY, normalizeLedgerBook(book));
}

function ledgerGroups(kind = ledgerFormKind) {
  const book = loadLedgerBook();
  return kind === "income" ? book.income : book.expense;
}

function ledgerTitleKey(kind, itemId) {
  return `${kind}:${itemId}`;
}

function normalizeLedgerTitles(raw) {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const next = {};
  Object.keys(source).forEach((key) => {
    if (!/^(expense|income):.+/.test(key)) {
      return;
    }
    const titles = (Array.isArray(source[key]) ? source[key] : [])
      .map((title) => (typeof title === "string" ? title.replace(/\s+/g, " ").trim() : ""))
      .filter(Boolean)
      .slice(0, LEDGER_TITLE_LIMIT);
    if (titles.length) {
      next[key] = titles;
    }
  });
  return next;
}

function loadLedgerTitles() {
  return normalizeLedgerTitles(readJson(LEDGER_TITLES_KEY, {}));
}

function saveLedgerTitles(map) {
  return writeJson(LEDGER_TITLES_KEY, normalizeLedgerTitles(map));
}

function ledgerMajorById(id, groups = ledgerGroups()) {
  return groups.find((group) => group.id === id) || null;
}

function closeLedgerPickers() {
  ledgerYearPickerPanel?.setAttribute("hidden", "");
  ledgerMonthPickerPanel?.setAttribute("hidden", "");
  ledgerDayPickerPanel?.setAttribute("hidden", "");
  ledgerMajorPanel?.setAttribute("hidden", "");
  ledgerMinorPanel?.setAttribute("hidden", "");
  if (ledgerYearPickerPanel) {
    ledgerYearPickerPanel.hidden = true;
  }
  if (ledgerMonthPickerPanel) {
    ledgerMonthPickerPanel.hidden = true;
  }
  if (ledgerDayPickerPanel) {
    ledgerDayPickerPanel.hidden = true;
  }
  if (ledgerMajorPanel) {
    ledgerMajorPanel.hidden = true;
  }
  if (ledgerMinorPanel) {
    ledgerMinorPanel.hidden = true;
  }
}

function syncLedgerDateButtons() {
  if (!ledgerYearPickerBtn || !ledgerFormDate) {
    return;
  }
  ledgerYearPickerBtn.textContent = `${ledgerFormDate.getFullYear()}년`;
  ledgerMonthPickerBtn.textContent = `${ledgerFormDate.getMonth() + 1}월`;
  ledgerDayPickerBtn.textContent = `${ledgerFormDate.getDate()}일`;
}

function clampLedgerFormDay() {
  const maxDay = daysInMonth(ledgerFormDate.getFullYear(), ledgerFormDate.getMonth());
  if (ledgerFormDate.getDate() > maxDay) {
    ledgerFormDate = new Date(
      ledgerFormDate.getFullYear(),
      ledgerFormDate.getMonth(),
      maxDay,
      12,
    );
  }
}

function formatLedgerAmount(value) {
  const digits = String(value || "").replace(/[^\d]/g, "").slice(0, 12);
  if (!digits) {
    return "";
  }
  return Number(digits).toLocaleString("ko-KR");
}

function renderLedgerTitleSuggest() {
  if (!ledgerTitleSuggest || !ledgerTitleSuggestList) {
    return;
  }
  const titles =
    ledgerMajorId && ledgerMinorId
      ? loadLedgerTitles()[ledgerTitleKey(ledgerFormKind, ledgerMinorId)] || []
      : [];
  ledgerTitleSuggest.hidden = titles.length === 0;
  ledgerTitleSuggestList.replaceChildren();
  titles.forEach((title) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "ledger-title-chip";
    chip.textContent = title;
    chip.addEventListener("click", () => {
      if (ledgerTitleInput) {
        ledgerTitleInput.value = title;
        ledgerTitleInput.focus();
      }
    });
    ledgerTitleSuggestList.appendChild(chip);
  });
}

function syncLedgerEntryFields() {
  const ready = Boolean(ledgerMajorId && ledgerMinorId);
  if (ledgerEntryFields) {
    ledgerEntryFields.hidden = !ready;
  }
  renderLedgerTitleSuggest();
}

function syncLedgerCategoryButtons() {
  const groups = ledgerGroups();
  const major = ledgerMajorById(ledgerMajorId, groups);
  if (!major) {
    ledgerMajorId = "";
    ledgerMinorId = "";
  } else if (!major.items.some((item) => item.id === ledgerMinorId)) {
    ledgerMinorId = "";
  }
  if (ledgerMajorLabel) {
    ledgerMajorLabel.textContent = major ? major.label : "대분류 선택";
  }
  const minor = major?.items.find((item) => item.id === ledgerMinorId);
  if (ledgerMinorLabel) {
    ledgerMinorLabel.textContent = minor ? minor.label : "소분류 선택";
  }
  syncLedgerEntryFields();
}

function renderLedgerYearPanel() {
  const currentYear = new Date().getFullYear();
  ledgerYearPickerPanel.replaceChildren();
  for (let year = currentYear + 1; year >= currentYear - 10; year -= 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${year}년`;
    if (year === ledgerFormDate.getFullYear()) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      ledgerFormDate = new Date(year, ledgerFormDate.getMonth(), ledgerFormDate.getDate(), 12);
      clampLedgerFormDay();
      syncLedgerDateButtons();
      closeLedgerPickers();
    });
    ledgerYearPickerPanel.appendChild(option);
  }
}

function renderLedgerMonthPanel() {
  ledgerMonthPickerPanel.replaceChildren();
  for (let month = 1; month <= 12; month += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${month}월`;
    if (month === ledgerFormDate.getMonth() + 1) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      ledgerFormDate = new Date(
        ledgerFormDate.getFullYear(),
        month - 1,
        ledgerFormDate.getDate(),
        12,
      );
      clampLedgerFormDay();
      syncLedgerDateButtons();
      closeLedgerPickers();
    });
    ledgerMonthPickerPanel.appendChild(option);
  }
}

function renderLedgerDayPanel() {
  const total = daysInMonth(ledgerFormDate.getFullYear(), ledgerFormDate.getMonth());
  ledgerDayPickerPanel.replaceChildren();
  for (let day = 1; day <= total; day += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "picker-option";
    option.textContent = `${day}일`;
    if (day === ledgerFormDate.getDate()) {
      option.classList.add("is-selected");
    }
    option.addEventListener("click", () => {
      ledgerFormDate = new Date(ledgerFormDate.getFullYear(), ledgerFormDate.getMonth(), day, 12);
      syncLedgerDateButtons();
      closeLedgerPickers();
    });
    ledgerDayPickerPanel.appendChild(option);
  }
}

function renderLedgerMajorPanel() {
  ledgerMajorPanel.replaceChildren();
  ledgerGroups().forEach((group) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "category-option";
    if (group.id === ledgerMajorId) {
      option.classList.add("is-selected");
    }
    option.textContent = group.label;
    option.addEventListener("click", () => {
      if (ledgerMajorId !== group.id) {
        ledgerMinorId = "";
      }
      ledgerMajorId = group.id;
      syncLedgerCategoryButtons();
      closeLedgerPickers();
    });
    ledgerMajorPanel.appendChild(option);
  });
}

function renderLedgerMinorPanel() {
  ledgerMinorPanel.replaceChildren();
  const major = ledgerMajorById(ledgerMajorId);
  if (!major) {
    const hint = document.createElement("p");
    hint.className = "draft-empty";
    hint.textContent = "대분류를 먼저 선택해 주세요";
    ledgerMinorPanel.appendChild(hint);
    return;
  }
  major.items.forEach((item) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "category-option";
    if (item.id === ledgerMinorId) {
      option.classList.add("is-selected");
    }
    option.textContent = item.label;
    option.addEventListener("click", () => {
      ledgerMinorId = item.id;
      syncLedgerCategoryButtons();
      closeLedgerPickers();
    });
    ledgerMinorPanel.appendChild(option);
  });
}

function toggleLedgerPicker(panel, render) {
  const willOpen = panel.hidden;
  closeLedgerPickers();
  if (!willOpen) {
    return;
  }
  render();
  panel.hidden = false;
}

function normalizeLedgerEntries(raw) {
  return personalHomeArray(raw)
    .map((entry) => {
      if (!entry || typeof entry !== "object") {
        return null;
      }
      const date =
        typeof entry.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(entry.date)
          ? entry.date
          : "";
      if (!date) {
        return null;
      }
      const digits = String(entry.amount ?? "")
        .replace(/[^\d]/g, "")
        .slice(0, 12);
      return {
        id:
          typeof entry.id === "string" && entry.id
            ? entry.id
            : createLedgerCategoryId(),
        date,
        kind: entry.kind === "income" ? "income" : "expense",
        majorId: String(entry.majorId || ""),
        majorLabel: String(entry.majorLabel || "").trim(),
        minorId: String(entry.minorId || ""),
        minorLabel: String(entry.minorLabel || "").trim(),
        title: String(entry.title || "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 40),
        amount: digits ? Number(digits) : 0,
        memo: String(entry.memo || "").trim().slice(0, 300),
        createdAt: Number(entry.createdAt) || Date.now(),
      };
    })
    .filter(Boolean);
}

function loadLedgerEntries() {
  return normalizeLedgerEntries(readJson(LEDGER_ENTRIES_KEY, []));
}

function saveLedgerEntries(entries) {
  return writeJson(LEDGER_ENTRIES_KEY, normalizeLedgerEntries(entries));
}

function isLedgerLivingEntry(entry) {
  return entry.kind === "expense" && entry.majorLabel === "생활비";
}

function ledgerLivingEntriesForDate(key) {
  return loadLedgerEntries()
    .filter((entry) => entry.date === key && isLedgerLivingEntry(entry))
    .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
}

function ensureSelectedLedgerDateKey() {
  if (selectedLedgerDateKey) {
    return selectedLedgerDateKey;
  }
  selectedLedgerDateKey = dateKey(todayDate());
  return selectedLedgerDateKey;
}

function selectLedgerDay(year, monthIndex, day) {
  selectedLedgerDateKey = `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
  renderLedgerCalendar();
}

function shiftLedgerMonth(delta) {
  const next = new Date(ledgerViewYear, ledgerViewMonth + delta, 1);
  ledgerViewYear = next.getFullYear();
  ledgerViewMonth = next.getMonth();
  const today = todayDate();
  if (ledgerViewYear === today.getFullYear() && ledgerViewMonth === today.getMonth()) {
    selectedLedgerDateKey = dateKey(today);
  } else {
    selectedLedgerDateKey = `${ledgerViewYear}-${pad2(ledgerViewMonth + 1)}-01`;
  }
  renderLedgerCalendar();
}

function ledgerSpendGroupId(entry) {
  if (!entry || entry.kind === "income") {
    return "";
  }
  if (
    entry.majorId === "fixed" ||
    entry.majorLabel === "고정비" ||
    entry.majorLabel === "고정지출비" ||
    entry.majorLabel === "고정지출"
  ) {
    return "fixed";
  }
  if (
    entry.majorId === "flex" ||
    entry.majorLabel === "유동비" ||
    entry.majorLabel === "유동지출비" ||
    entry.majorLabel === "유동지출"
  ) {
    return "flex";
  }
  return "";
}

function ledgerShortDate(key) {
  const parts = String(key || "").split("-");
  if (parts.length < 3) {
    return "";
  }
  return `${parts[1]}/${parts[2]}`;
}

function syncLedgerPickEdit() {
  [
    [ledgerLivingEditBtn, ledgerLivingBox, "living"],
    [ledgerFixedEditBtn, ledgerFixedBox, "fixed"],
    [ledgerFlexEditBtn, ledgerFlexBox, "flex"],
  ].forEach(([button, box, id]) => {
    const active = ledgerPickEdit === id;
    if (button) {
      button.textContent = active ? "취소" : "수정";
    }
    box?.classList.toggle("is-picking", active);
  });
}

function ledgerGroupHasEntries(groupId) {
  if (groupId === "living") {
    return ledgerLivingEntriesForDate(ensureSelectedLedgerDateKey()).length > 0;
  }
  const prefix = monthPrefix(ledgerViewYear, ledgerViewMonth);
  return loadLedgerEntries().some(
    (entry) => entry.date.startsWith(prefix) && ledgerSpendGroupId(entry) === groupId,
  );
}

function toggleLedgerPickEdit(groupId) {
  if (ledgerPickEdit === groupId) {
    ledgerPickEdit = "";
    syncLedgerPickEdit();
    renderLedgerLivingList();
    renderLedgerSpend();
    return;
  }
  if (!ledgerGroupHasEntries(groupId)) {
    showToast("수정할 내용이 없습니다");
    return;
  }
  ledgerPickEdit = groupId;
  syncLedgerPickEdit();
  renderLedgerLivingList();
  renderLedgerSpend();
}

function bindLedgerPick(item, entry, groupId) {
  if (ledgerPickEdit !== groupId) {
    return;
  }
  item.classList.add("is-pickable");
  item.tabIndex = 0;
  item.setAttribute("role", "button");
  item.setAttribute("aria-label", `${entry.title || entry.minorLabel || "기록"} 수정`);
  const open = () => openLedgerForm(entry.kind, entry);
  item.addEventListener("click", open);
  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
}

function renderLedgerSpendGroup(body, groupId) {
  if (!body) {
    return;
  }
  if (ledgerPickEdit === groupId && !ledgerGroupHasEntries(groupId)) {
    ledgerPickEdit = "";
  }
  syncLedgerPickEdit();
  body.replaceChildren();
  const prefix = monthPrefix(ledgerViewYear, ledgerViewMonth);
  const entries = loadLedgerEntries().filter(
    (entry) => entry.date.startsWith(prefix) && ledgerSpendGroupId(entry) === groupId,
  );
  if (!entries.length) {
    return;
  }
  const major = ledgerGroups("expense").find((group) => group.id === groupId);
  const minorOrder = major ? major.items.map((item) => item.id) : [];
  const grouped = new Map();
  entries.forEach((entry) => {
    const key = entry.minorId || entry.minorLabel || "none";
    if (!grouped.has(key)) {
      const fromBook = major?.items.find((item) => item.id === entry.minorId);
      grouped.set(key, {
        id: entry.minorId,
        label: fromBook?.label || entry.minorLabel || "기타",
        entries: [],
      });
    }
    grouped.get(key).entries.push(entry);
  });
  const sections = [...grouped.values()].sort((left, right) => {
    const leftOrder = minorOrder.indexOf(left.id);
    const rightOrder = minorOrder.indexOf(right.id);
    const leftRank = leftOrder === -1 ? 999 : leftOrder;
    const rightRank = rightOrder === -1 ? 999 : rightOrder;
    if (leftRank !== rightRank) {
      return leftRank - rightRank;
    }
    return left.label.localeCompare(right.label, "ko");
  });
  sections.forEach((section) => {
    section.entries.sort(
      (left, right) =>
        String(left.date).localeCompare(String(right.date)) ||
        (left.createdAt || 0) - (right.createdAt || 0),
    );
    const block = document.createElement("section");
    block.className = "ledger-minor";
    const head = document.createElement("div");
    head.className = "ledger-minor__head";
    const name = document.createElement("h3");
    name.className = "ledger-minor__name";
    name.textContent = section.label;
    const total = document.createElement("p");
    total.className = "ledger-minor__total";
    const sum = section.entries.reduce((amount, entry) => amount + (entry.amount || 0), 0);
    total.textContent = sum.toLocaleString("ko-KR");
    head.append(name, total);
    block.appendChild(head);
    section.entries.forEach((entry) => {
      const item = document.createElement("article");
      item.className = "ledger-spend-item";
      const date = document.createElement("p");
      date.className = "ledger-spend-item__date";
      date.textContent = ledgerShortDate(entry.date);
      const title = document.createElement("p");
      title.className = "ledger-spend-item__title";
      title.textContent = entry.title || "제목 없음";
      const amount = document.createElement("p");
      amount.className = "ledger-spend-item__amount";
      amount.textContent = Number(entry.amount || 0).toLocaleString("ko-KR");
      item.append(date, title, amount);
      if (entry.memo) {
        const detail = document.createElement("p");
        detail.className = "ledger-spend-item__detail";
        detail.textContent = entry.memo;
        item.appendChild(detail);
      }
      bindLedgerPick(item, entry, groupId);
      block.appendChild(item);
    });
    body.appendChild(block);
  });
}

function renderLedgerSpend() {
  renderLedgerSpendGroup(ledgerFixedBody, "fixed");
  renderLedgerSpendGroup(ledgerFlexBody, "flex");
}

function ledgerStatsMajorId(entry) {
  if (!entry || entry.kind === "income") {
    return "";
  }
  if (entry.majorId === "living" || entry.majorLabel === "생활비") {
    return "living";
  }
  return ledgerSpendGroupId(entry);
}

const LEDGER_DONUT_COLORS = ["#d97706", "#c4ae5a", "#8a8174", "#c2410c", "#5c574e", "#2563eb", "#b45309", "#a39a8c"];

function ledgerPercentLabel(amount, total) {
  if (!total || amount <= 0) {
    return "0%";
  }
  const value = (amount / total) * 100;
  if (value < 1) {
    return "1% 미만";
  }
  return `${Math.round(value)}%`;
}

function ledgerStatsDonutParts(selection, entries, expenseGroups) {
  const majorEntries = entries.filter((entry) => ledgerStatsMajorId(entry) === selection.majorId);
  if (selection.minorId) {
    const grouped = new Map();
    majorEntries
      .filter((entry) => entry.minorId === selection.minorId)
      .forEach((entry) => {
        const label = entry.title || "제목 없음";
        grouped.set(label, (grouped.get(label) || 0) + (entry.amount || 0));
      });
    const slices = [...grouped.entries()]
      .map(([label, amount]) => ({ label, amount }))
      .filter((slice) => slice.amount > 0)
      .sort((left, right) => right.amount - left.amount || left.label.localeCompare(right.label, "ko"));
    return {
      total: slices.reduce((sum, slice) => sum + slice.amount, 0),
      slices,
    };
  }
  const major = expenseGroups.find((group) => group.id === selection.majorId);
  const grouped = new Map();
  majorEntries.forEach((entry) => {
    const key = entry.minorId || entry.minorLabel || "none";
    const order = major ? major.items.findIndex((item) => item.id === entry.minorId) : -1;
    const fromBook = major?.items.find((item) => item.id === entry.minorId);
    const current = grouped.get(key) || {
      label: fromBook?.label || entry.minorLabel || "기타",
      amount: 0,
      order,
    };
    current.amount += entry.amount || 0;
    grouped.set(key, current);
  });
  const slices = [...grouped.values()]
    .filter((slice) => slice.amount > 0)
    .sort((left, right) => {
      const leftRank = left.order === -1 ? 999 : left.order;
      const rightRank = right.order === -1 ? 999 : right.order;
      if (leftRank !== rightRank) {
        return leftRank - rightRank;
      }
      return left.label.localeCompare(right.label, "ko");
    });
  return {
    total: slices.reduce((sum, slice) => sum + slice.amount, 0),
    slices,
  };
}

function ledgerDonutHeading(selection, expenseGroups) {
  const major = expenseGroups.find((group) => group.id === selection.majorId);
  return `${major?.label || ""} 지출`;
}

function ledgerMonthWeeks(year, monthIndex) {
  const monday = startOfWeekMonday(new Date(year, monthIndex, 15, 12));
  return mondaysInMajorityMonth(monday).map((day) => ({
    week: weekNumberInMajorityMonth(day).week,
    monday: day,
  }));
}

function ledgerEntryInWeek(entry, monday) {
  const date = parseDateKey(entry.date);
  const start = new Date(monday);
  start.setHours(0, 0, 0, 0);
  const end = new Date(monday);
  end.setDate(end.getDate() + 7);
  end.setHours(0, 0, 0, 0);
  return date >= start && date < end;
}

function appendLedgerStatsDonut(panel, selection, entries, expenseGroups) {
  const majorSelection = { majorId: selection.majorId, minorId: "" };
  const { total, slices } = ledgerStatsDonutParts(majorSelection, entries, expenseGroups);
  const detail = document.createElement("div");
  detail.className = "ledger-stats-detail";
  const box = document.createElement("section");
  box.className = "side-panel__box ledger-donut-box";
  const head = document.createElement("div");
  head.className = "side-box-head";
  const heading = document.createElement("h2");
  heading.className = "side-box-title";
  heading.textContent = ledgerDonutHeading(majorSelection, expenseGroups);
  head.appendChild(heading);
  box.appendChild(head);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 160 160");
  svg.setAttribute("class", "ledger-donut-svg");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `총 ${total.toLocaleString("ko-KR")}`);
  const cx = 80;
  const cy = 80;
  const radius = 70;
  if (!slices.length) {
    const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    ring.setAttribute("cx", String(cx));
    ring.setAttribute("cy", String(cy));
    ring.setAttribute("r", "54");
    ring.setAttribute("fill", "none");
    ring.setAttribute("stroke", "#efe8da");
    ring.setAttribute("stroke-width", "28");
    svg.appendChild(ring);
  } else {
    let angle = 0;
    slices.forEach((slice, index) => {
      const sweep = (slice.amount / total) * 360;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", describeSlice(cx, cy, radius, angle, angle + sweep));
      path.setAttribute("fill", LEDGER_DONUT_COLORS[index % LEDGER_DONUT_COLORS.length]);
      path.style.cursor = "pointer";
      path.addEventListener("pointerenter", (event) => showLedgerDonutTip(box, event, slice, total));
      path.addEventListener("pointermove", (event) => moveLedgerDonutTip(box, event));
      path.addEventListener("pointerleave", () => hideLedgerDonutTip(box));
      svg.appendChild(path);
      angle += sweep;
    });
  }
  const hole = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  hole.setAttribute("cx", String(cx));
  hole.setAttribute("cy", String(cy));
  hole.setAttribute("r", "42");
  hole.setAttribute("fill", "#fff");
  svg.appendChild(hole);
  const centerText = document.createElementNS("http://www.w3.org/2000/svg", "text");
  const amountLabel = total.toLocaleString("ko-KR");
  centerText.setAttribute("x", String(cx));
  centerText.setAttribute("y", String(cy));
  centerText.setAttribute("text-anchor", "middle");
  centerText.setAttribute("dominant-baseline", "middle");
  centerText.setAttribute("class", "ledger-donut-value");
  centerText.style.fontSize = amountLabel.length > 8 ? "13px" : amountLabel.length > 6 ? "16px" : "20px";
  centerText.textContent = amountLabel;
  svg.appendChild(centerText);
  const tip = document.createElement("div");
  tip.className = "ledger-donut-tip";
  tip.hidden = true;
  const tipName = document.createElement("p");
  tipName.className = "ledger-donut-tip__name";
  const tipMeta = document.createElement("p");
  tipMeta.className = "ledger-donut-tip__meta";
  tip.append(tipName, tipMeta);
  const legend = document.createElement("div");
  legend.className = "chart-legend ledger-donut-legend";
  slices.forEach((slice, index) => {
    const row = document.createElement("div");
    row.className = "chart-legend__row";
    const left = document.createElement("span");
    left.className = "chart-legend__name";
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = LEDGER_DONUT_COLORS[index % LEDGER_DONUT_COLORS.length];
    const name = document.createElement("span");
    name.textContent = slice.label;
    left.append(dot, name);
    const right = document.createElement("span");
    right.className = "chart-legend__value";
    right.textContent = `${slice.amount.toLocaleString("ko-KR")} · ${ledgerPercentLabel(slice.amount, total)}`;
    row.append(left, right);
    legend.appendChild(row);
  });
  box.appendChild(ledgerDonutLayout(svg, tip, legend));
  detail.appendChild(box);
  appendLedgerStatsCompanion(detail, selection, entries, expenseGroups);
  panel.appendChild(detail);
}

function ledgerDonutLayout(svg, tip, legend) {
  const layout = document.createElement("div");
  layout.className = "ledger-donut-layout";
  layout.append(svg, tip, legend);
  return layout;
}

function appendLedgerWeekDonut(parent, title, total, slices) {
  const head = document.createElement("div");
  head.className = "side-box-head ledger-week-detail-head";
  const heading = document.createElement("h2");
  heading.className = "side-box-title";
  heading.textContent = title;
  const amount = document.createElement("p");
  amount.className = "ledger-week-detail-total";
  amount.textContent = total.toLocaleString("ko-KR");
  head.append(heading, amount);
  parent.appendChild(head);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 160 160");
  svg.setAttribute("class", "ledger-donut-svg");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `총 ${total.toLocaleString("ko-KR")}`);
  const cx = 80;
  const cy = 80;
  const radius = 70;
  if (!slices.length) {
    const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    ring.setAttribute("cx", String(cx));
    ring.setAttribute("cy", String(cy));
    ring.setAttribute("r", "54");
    ring.setAttribute("fill", "none");
    ring.setAttribute("stroke", "#efe8da");
    ring.setAttribute("stroke-width", "28");
    svg.appendChild(ring);
  } else {
    let angle = 0;
    slices.forEach((slice, index) => {
      const sweep = (slice.amount / total) * 360;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", describeSlice(cx, cy, radius, angle, angle + sweep));
      path.setAttribute("fill", LEDGER_DONUT_COLORS[index % LEDGER_DONUT_COLORS.length]);
      path.style.cursor = "pointer";
      path.addEventListener("pointerenter", (event) => showLedgerDonutTip(parent, event, slice, total));
      path.addEventListener("pointermove", (event) => moveLedgerDonutTip(parent, event));
      path.addEventListener("pointerleave", () => hideLedgerDonutTip(parent));
      svg.appendChild(path);
      angle += sweep;
    });
  }
  const hole = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  hole.setAttribute("cx", String(cx));
  hole.setAttribute("cy", String(cy));
  hole.setAttribute("r", "42");
  hole.setAttribute("fill", "#fff");
  svg.appendChild(hole);
  const centerText = document.createElementNS("http://www.w3.org/2000/svg", "text");
  const amountLabel = total.toLocaleString("ko-KR");
  centerText.setAttribute("x", String(cx));
  centerText.setAttribute("y", String(cy));
  centerText.setAttribute("text-anchor", "middle");
  centerText.setAttribute("dominant-baseline", "middle");
  centerText.setAttribute("class", "ledger-donut-value");
  centerText.style.fontSize = amountLabel.length > 8 ? "13px" : amountLabel.length > 6 ? "16px" : "20px";
  centerText.textContent = amountLabel;
  svg.appendChild(centerText);
  const tip = document.createElement("div");
  tip.className = "ledger-donut-tip";
  tip.hidden = true;
  const tipName = document.createElement("p");
  tipName.className = "ledger-donut-tip__name";
  const tipMeta = document.createElement("p");
  tipMeta.className = "ledger-donut-tip__meta";
  tip.append(tipName, tipMeta);
  const legend = document.createElement("div");
  legend.className = "chart-legend ledger-donut-legend";
  slices.forEach((slice, index) => {
    const row = document.createElement("div");
    row.className = "chart-legend__row";
    const left = document.createElement("span");
    left.className = "chart-legend__name";
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = LEDGER_DONUT_COLORS[index % LEDGER_DONUT_COLORS.length];
    const name = document.createElement("span");
    name.textContent = slice.label;
    left.append(dot, name);
    const right = document.createElement("span");
    right.className = "chart-legend__value";
    right.textContent = `${slice.amount.toLocaleString("ko-KR")} · ${ledgerPercentLabel(slice.amount, total)}`;
    row.append(left, right);
    legend.appendChild(row);
  });
  parent.appendChild(ledgerDonutLayout(svg, tip, legend));
}

function appendLedgerStatsCompanion(detail, selection, entries, expenseGroups) {
  if (selection.majorId === "living") {
    const weeks = ledgerMonthWeeks(ledgerViewYear, ledgerViewMonth);
    if (!weeks.some((item) => item.week === ledgerStatsWeek)) {
      ledgerStatsWeek = 0;
    }
    const side = document.createElement("div");
    side.className = "ledger-stats-side";
    const weekBox = document.createElement("section");
    weekBox.className = "side-panel__box ledger-week-box";
    const head = document.createElement("div");
    head.className = "side-box-head";
    const heading = document.createElement("h2");
    heading.className = "side-box-title";
    heading.textContent = "주차별 지출비";
    head.appendChild(heading);
    weekBox.appendChild(head);
    const livingEntries = entries.filter((entry) => ledgerStatsMajorId(entry) === "living");
    const pills = document.createElement("div");
    pills.className = "ledger-week-pills";
    weeks.forEach(({ week }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ledger-week-pill";
      button.classList.toggle("is-selected", ledgerStatsWeek === week);
      button.setAttribute("aria-pressed", ledgerStatsWeek === week ? "true" : "false");
      button.textContent = `${week}주차`;
      button.addEventListener("click", () => {
        ledgerStatsWeek = week;
        renderLedgerStats();
      });
      pills.appendChild(button);
    });
    weekBox.appendChild(pills);
    if (ledgerStatsWeek) {
      const selected = weeks.find((item) => item.week === ledgerStatsWeek);
      const weekEntries = livingEntries.filter((entry) => ledgerEntryInWeek(entry, selected.monday));
      const parts = ledgerStatsDonutParts(
        { majorId: "living", minorId: "" },
        weekEntries,
        expenseGroups,
      );
      appendLedgerWeekDonut(weekBox, `${ledgerStatsWeek}주차 지출비 상세`, parts.total, parts.slices);
    }
    side.appendChild(weekBox);
    detail.appendChild(side);
    return;
  }
  if (selection.majorId !== "fixed" && selection.majorId !== "flex") {
    return;
  }
  const major = expenseGroups.find((group) => group.id === selection.majorId);
  const majorEntries = entries.filter((entry) => ledgerStatsMajorId(entry) === selection.majorId);
  const scoped = selection.minorId
    ? majorEntries.filter((entry) => entry.minorId === selection.minorId)
    : majorEntries;
  if (!scoped.length) {
    return;
  }
  const minorOrder = major ? major.items.map((item) => item.id) : [];
  const grouped = new Map();
  scoped.forEach((entry) => {
    const key = entry.minorId || entry.minorLabel || "none";
    if (!grouped.has(key)) {
      const fromBook = major?.items.find((item) => item.id === entry.minorId);
      grouped.set(key, {
        id: entry.minorId,
        label: fromBook?.label || entry.minorLabel || "기타",
        entries: [],
      });
    }
    grouped.get(key).entries.push(entry);
  });
  const sections = [...grouped.values()].sort((left, right) => {
    const leftOrder = minorOrder.indexOf(left.id);
    const rightOrder = minorOrder.indexOf(right.id);
    const leftRank = leftOrder === -1 ? 999 : leftOrder;
    const rightRank = rightOrder === -1 ? 999 : rightOrder;
    if (leftRank !== rightRank) {
      return leftRank - rightRank;
    }
    return left.label.localeCompare(right.label, "ko");
  });
  const side = document.createElement("div");
  side.className = "ledger-stats-side";
  sections.forEach((section) => {
    const block = document.createElement("section");
    block.className = "ledger-minor";
    const head = document.createElement("div");
    head.className = "ledger-minor__head";
    const name = document.createElement("h3");
    name.className = "ledger-minor__name";
    name.textContent = section.label;
    const total = document.createElement("p");
    total.className = "ledger-minor__total";
    total.textContent = section.entries
      .reduce((amount, entry) => amount + (entry.amount || 0), 0)
      .toLocaleString("ko-KR");
    head.append(name, total);
    block.appendChild(head);
    appendLedgerStatsSpendRows(block, section.entries);
    side.appendChild(block);
  });
  detail.appendChild(side);
}

function appendLedgerStatsSpendRows(parent, listEntries) {
  listEntries
    .slice()
    .sort(
      (left, right) =>
        String(left.date).localeCompare(String(right.date)) ||
        (left.createdAt || 0) - (right.createdAt || 0),
    )
    .forEach((entry) => {
      const item = document.createElement("article");
      item.className = "ledger-spend-item ledger-stats-spend-item";
      const title = document.createElement("p");
      title.className = "ledger-spend-item__title";
      title.textContent = entry.title || "제목 없음";
      const date = document.createElement("p");
      date.className = "ledger-spend-item__date";
      date.textContent = String(parseDateKey(entry.date).getDate());
      const amount = document.createElement("p");
      amount.className = "ledger-spend-item__amount";
      amount.textContent = Number(entry.amount || 0).toLocaleString("ko-KR");
      item.append(title, date, amount);
      if (entry.memo) {
        const detail = document.createElement("p");
        detail.className = "ledger-spend-item__detail";
        detail.textContent = entry.memo;
        item.appendChild(detail);
      }
      parent.appendChild(item);
    });
}

function showLedgerDonutTip(box, event, slice, total) {
  const tip = box.querySelector(".ledger-donut-tip");
  if (!tip) {
    return;
  }
  tip.querySelector(".ledger-donut-tip__name").textContent = slice.label;
  tip.querySelector(".ledger-donut-tip__meta").textContent =
    `${slice.amount.toLocaleString("ko-KR")}  ${ledgerPercentLabel(slice.amount, total)}`;
  tip.hidden = false;
  moveLedgerDonutTip(box, event);
}

function moveLedgerDonutTip(box, event) {
  const tip = box.querySelector(".ledger-donut-tip");
  if (!tip || tip.hidden) {
    return;
  }
  const bounds = box.getBoundingClientRect();
  const tipBounds = tip.getBoundingClientRect();
  let x = event.clientX - bounds.left + 12;
  let y = event.clientY - bounds.top + 12;
  if (x + tipBounds.width > bounds.width - 8) {
    x = event.clientX - bounds.left - tipBounds.width - 12;
  }
  if (y + tipBounds.height > bounds.height - 8) {
    y = event.clientY - bounds.top - tipBounds.height - 12;
  }
  tip.style.left = `${Math.max(8, x)}px`;
  tip.style.top = `${Math.max(8, y)}px`;
}

function hideLedgerDonutTip(box) {
  const tip = box.querySelector(".ledger-donut-tip");
  if (tip) {
    tip.hidden = true;
  }
}

function renderLedgerStats() {
  if (!ledgerStatsPanel) {
    return;
  }
  if (!ledgerStatsSelection?.majorId) {
    ledgerStatsSelection = { majorId: "living", minorId: "" };
  }
  const majors = [
    ["living", "생활비"],
    ["fixed", "고정비"],
    ["flex", "유동비"],
  ];
  const prefix = monthPrefix(ledgerViewYear, ledgerViewMonth);
  const entries = loadLedgerEntries().filter(
    (entry) => entry.date.startsWith(prefix) && majors.some(([id]) => ledgerStatsMajorId(entry) === id),
  );
  const expenseGroups = ledgerGroups("expense");
  ledgerStatsPanel.replaceChildren();
  const grid = document.createElement("div");
  grid.className = "ledger-stats";
  majors.forEach(([majorId, fallbackLabel]) => {
    const major = expenseGroups.find((group) => group.id === majorId);
    const label = major?.label || fallbackLabel;
    const minorOrder = major ? major.items.map((item) => item.id) : [];
    const grouped = new Map();
    (major?.items || []).forEach((item) => {
      grouped.set(item.id, { id: item.id, label: item.label, amount: 0 });
    });
    entries
      .filter((entry) => ledgerStatsMajorId(entry) === majorId)
      .forEach((entry) => {
        const key = entry.minorId || entry.minorLabel || "none";
        if (!grouped.has(key)) {
          grouped.set(key, {
            id: entry.minorId,
            label: entry.minorLabel || "기타",
            amount: 0,
          });
        }
        grouped.get(key).amount += entry.amount || 0;
      });
    const minors = [...grouped.values()].sort((left, right) => {
      const leftOrder = minorOrder.indexOf(left.id);
      const rightOrder = minorOrder.indexOf(right.id);
      const leftRank = leftOrder === -1 ? 999 : leftOrder;
      const rightRank = rightOrder === -1 ? 999 : rightOrder;
      if (leftRank !== rightRank) {
        return leftRank - rightRank;
      }
      return left.label.localeCompare(right.label, "ko");
    });
    const total = minors.reduce((sum, item) => sum + item.amount, 0);
    const box = document.createElement("section");
    box.className = "side-panel__box ledger-stats-box";
    box.classList.toggle("is-open", ledgerStatsOpen.has(majorId));
    const majorLine = document.createElement("div");
    majorLine.className = "ledger-stats-major";
    const fold = document.createElement("button");
    fold.type = "button";
    fold.className = "ledger-stats-fold";
    const opened = ledgerStatsOpen.has(majorId);
    fold.setAttribute("aria-expanded", opened ? "true" : "false");
    fold.setAttribute("aria-label", opened ? `${label} 접기` : `${label} 펼치기`);
    const mark = document.createElement("span");
    mark.className = "ledger-stats-fold__mark";
    mark.setAttribute("aria-hidden", "true");
    fold.appendChild(mark);
    fold.addEventListener("click", () => {
      if (ledgerStatsOpen.has(majorId)) {
        ledgerStatsOpen.delete(majorId);
      } else {
        ledgerStatsOpen.add(majorId);
      }
      renderLedgerStats();
    });
    const majorButton = document.createElement("button");
    majorButton.type = "button";
    majorButton.className = "ledger-stats-row ledger-stats-row--major";
    const majorSelected =
      ledgerStatsSelection?.majorId === majorId && !ledgerStatsSelection?.minorId;
    majorButton.classList.toggle("is-selected", majorSelected);
    majorButton.setAttribute("aria-pressed", majorSelected ? "true" : "false");
    const majorName = document.createElement("span");
    majorName.textContent = label;
    const majorAmount = document.createElement("span");
    majorAmount.textContent = total.toLocaleString("ko-KR");
    majorButton.append(majorName, majorAmount);
    majorButton.addEventListener("click", () => {
      if (ledgerStatsSelection?.majorId !== majorId) {
        ledgerStatsWeek = 0;
      }
      ledgerStatsSelection = { majorId, minorId: "" };
      renderLedgerStats();
    });
    majorLine.append(fold, majorButton);
    box.appendChild(majorLine);
    const minorList = document.createElement("div");
    minorList.className = "ledger-stats-minors";
    const minorClickable = majorId !== "living";
    minors.forEach((item) => {
      const button = document.createElement(minorClickable ? "button" : "div");
      if (minorClickable) {
        button.type = "button";
      }
      button.className = "ledger-stats-row ledger-stats-row--minor";
      if (!minorClickable) {
        button.classList.add("is-static");
      }
      const selected =
        minorClickable &&
        ledgerStatsSelection?.majorId === majorId &&
        ledgerStatsSelection?.minorId === item.id;
      button.classList.toggle("is-selected", selected);
      if (minorClickable) {
        button.setAttribute("aria-pressed", selected ? "true" : "false");
      }
      const name = document.createElement("span");
      name.textContent = item.label;
      const amount = document.createElement("span");
      amount.textContent = item.amount.toLocaleString("ko-KR");
      button.append(name, amount);
      if (minorClickable) {
        button.addEventListener("click", () => {
          if (ledgerStatsSelection?.majorId !== majorId) {
            ledgerStatsWeek = 0;
          }
          ledgerStatsSelection = { majorId, minorId: item.id };
          renderLedgerStats();
        });
      }
      minorList.appendChild(button);
    });
    box.appendChild(minorList);
    grid.appendChild(box);
  });
  ledgerStatsPanel.appendChild(grid);
  if (ledgerStatsSelection?.majorId) {
    appendLedgerStatsDonut(ledgerStatsPanel, ledgerStatsSelection, entries, expenseGroups);
  }
}

function syncLedgerSideNav() {
  [
    [ledgerStatsTab, "stats"],
    [ledgerIncomeSplitTab, "income"],
    [ledgerMonthAnalysisTab, "analysis"],
    [ledgerPlanTab, "plan"],
  ].forEach(([tab, view]) => {
    if (!tab) {
      return;
    }
    const active = ledgerSideView === view;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });
  if (ledgerSpendPanel) {
    ledgerSpendPanel.hidden = true;
  }
  if (ledgerStatsPanel) {
    ledgerStatsPanel.hidden = ledgerSideView !== "stats";
  }
  if (ledgerIncomeSplitPanel) {
    ledgerIncomeSplitPanel.hidden = ledgerSideView !== "income";
  }
  if (ledgerAnalysisPanel) {
    ledgerAnalysisPanel.hidden = ledgerSideView !== "analysis";
  }
  if (ledgerPlanPanel) {
    ledgerPlanPanel.hidden = ledgerSideView !== "plan";
  }
  renderLedgerSpend();
  renderLedgerStats();
}

function renderLedgerLivingList() {
  if (!ledgerLivingTitle || !ledgerLivingHint || !ledgerLivingContent || !ledgerLivingList) {
    return;
  }
  const key = ensureSelectedLedgerDateKey();
  const selectedDate = parseDateKey(key);
  const entries = ledgerLivingEntriesForDate(key);
  const total = entries.reduce((sum, entry) => sum + (entry.amount || 0), 0);
  ledgerLivingTitle.textContent = `${selectedDate.getDate()}일 소비`;
  if (ledgerLivingTotal) {
    ledgerLivingTotal.textContent = total.toLocaleString("ko-KR");
  }
  if (!entries.length) {
    if (ledgerPickEdit === "living") {
      ledgerPickEdit = "";
    }
    syncLedgerPickEdit();
    ledgerLivingHint.textContent = "이 날짜에 사용한 생활비가 없습니다.";
    ledgerLivingHint.hidden = false;
    ledgerLivingContent.hidden = true;
    ledgerLivingList.replaceChildren();
    return;
  }
  syncLedgerPickEdit();
  ledgerLivingHint.hidden = true;
  ledgerLivingContent.hidden = false;
  ledgerLivingList.replaceChildren();
  entries.forEach((entry) => {
    const item = document.createElement("article");
    item.className = "ledger-living-item";
    const row = document.createElement("div");
    row.className = "ledger-living-item__row";
    const title = document.createElement("p");
    title.className = "ledger-living-item__title";
    title.textContent = entry.title || entry.minorLabel || "생활비";
    const amount = document.createElement("p");
    amount.className = "ledger-living-item__amount";
    amount.textContent = Number(entry.amount || 0).toLocaleString("ko-KR");
    row.append(title, amount);
    item.appendChild(row);
    const metaParts = [];
    if (entry.title && entry.minorLabel) {
      metaParts.push(entry.minorLabel);
    }
    if (entry.memo) {
      metaParts.push(entry.memo);
    }
    if (metaParts.length) {
      const meta = document.createElement("p");
      meta.className = "ledger-living-item__meta";
      meta.textContent = metaParts.join(" · ");
      item.appendChild(meta);
    }
    bindLedgerPick(item, entry, "living");
    ledgerLivingList.appendChild(item);
  });
}

function renderLedgerCalendar() {
  if (!ledgerCalendarGrid || !ledgerCalendarTitle) {
    return;
  }
  const today = todayDate();
  const firstDay = new Date(ledgerViewYear, ledgerViewMonth, 1);
  const totalDays = daysInMonth(ledgerViewYear, ledgerViewMonth);
  const startWeekday = firstDay.getDay();
  const livingKeys = new Set(
    loadLedgerEntries()
      .filter(
        (entry) =>
          isLedgerLivingEntry(entry) &&
          entry.date.startsWith(monthPrefix(ledgerViewYear, ledgerViewMonth)),
      )
      .map((entry) => entry.date),
  );
  const selectedKey = ensureSelectedLedgerDateKey();

  ledgerCalendarTitle.textContent = `${ledgerViewYear}년 ${ledgerViewMonth + 1}월`;
  ledgerCalendarGrid.replaceChildren();

  for (let i = 0; i < startWeekday; i += 1) {
    const cell = document.createElement("div");
    cell.className = "calendar-cell is-empty";
    ledgerCalendarGrid.appendChild(cell);
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(ledgerViewYear, ledgerViewMonth, day, 12);
    const key = dateKey(date);
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "calendar-cell";
    cell.setAttribute("aria-label", `${ledgerViewYear}년 ${ledgerViewMonth + 1}월 ${day}일`);
    const number = document.createElement("span");
    number.className = "calendar-day";
    number.textContent = String(day);
    cell.appendChild(number);
    if (livingKeys.has(key)) {
      cell.classList.add("has-living");
    } else if (sameDay(date, today)) {
      cell.classList.add("is-today");
    }
    if (selectedKey === key) {
      cell.classList.add("is-selected");
    }
    cell.addEventListener("click", () => selectLedgerDay(ledgerViewYear, ledgerViewMonth, day));
    ledgerCalendarGrid.appendChild(cell);
  }

  syncLedgerSideNav();
  renderLedgerLivingList();
}

function saveLedgerEntryFromForm() {
  if (!ledgerMajorId || !ledgerMinorId) {
    showToast("분류를 선택해 주세요");
    return;
  }
  const major = ledgerMajorById(ledgerMajorId);
  const minor = major?.items.find((item) => item.id === ledgerMinorId);
  if (!major || !minor) {
    showToast("분류를 선택해 주세요");
    return;
  }
  const digits = String(ledgerAmountInput?.value || "")
    .replace(/[^\d]/g, "")
    .slice(0, 12);
  if (!digits) {
    showToast("금액을 입력해 주세요");
    return;
  }
  const next = loadLedgerEntries();
  const existing = ledgerEditingId ? next.find((item) => item.id === ledgerEditingId) : null;
  const entry = {
    id: existing?.id || createLedgerCategoryId(),
    date: dateKey(ledgerFormDate),
    kind: ledgerFormKind === "income" ? "income" : "expense",
    majorId: major.id,
    majorLabel: major.label,
    minorId: minor.id,
    minorLabel: minor.label,
    title: String(ledgerTitleInput?.value || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 40),
    amount: Number(digits),
    memo: String(ledgerMemoInput?.value || "").trim().slice(0, 300),
    createdAt: existing?.createdAt || Date.now(),
  };
  if (existing) {
    const index = next.findIndex((item) => item.id === existing.id);
    next[index] = entry;
  } else {
    next.push(entry);
  }
  if (!saveLedgerEntries(next)) {
    return;
  }
  const saved = parseDateKey(entry.date);
  ledgerViewYear = saved.getFullYear();
  ledgerViewMonth = saved.getMonth();
  selectedLedgerDateKey = entry.date;
  closeLedgerForm();
  renderLedgerCalendar();
  showToast(existing ? "수정했습니다" : "저장했습니다");
}

function openLedgerForm(kind = "expense", entry = null) {
  ledgerEditingId = entry?.id || "";
  ledgerFormKind = entry
    ? entry.kind === "income"
      ? "income"
      : "expense"
    : kind === "income"
      ? "income"
      : "expense";
  ledgerFormDate = entry?.date ? parseDateKey(entry.date) : todayDate();
  ledgerMajorId = entry?.majorId || "";
  ledgerMinorId = entry?.minorId || "";
  if (ledgerTitleInput) {
    ledgerTitleInput.value = entry?.title || "";
  }
  if (ledgerAmountInput) {
    ledgerAmountInput.value = entry ? formatLedgerAmount(entry.amount) : "";
  }
  if (ledgerMemoInput) {
    ledgerMemoInput.value = entry?.memo || "";
  }
  syncLedgerDateButtons();
  syncLedgerCategoryButtons();
  closeLedgerPickers();
  closeLedgerMenuSheet();
  closeLedgerCategorySheet();
  closeLedgerTitleSheet();
  if (ledgerView) {
    ledgerView.hidden = true;
  }
  ledgerFormView.hidden = false;
  homeHeader.hidden = true;
  ledgerActions?.classList.add("is-hidden");
  headerActions?.classList.add("is-empty");
}

function closeLedgerForm() {
  closeLedgerPickers();
  ledgerEditingId = "";
  if (!ledgerFormView || ledgerFormView.hidden) {
    return;
  }
  ledgerFormView.hidden = true;
  if (ledgerView) {
    ledgerView.hidden = false;
  }
  homeHeader.hidden = false;
  if (activeSection === "ledger") {
    ledgerActions?.classList.remove("is-hidden");
    headerActions?.classList.remove("is-empty");
  }
}

function closeLedgerMenuSheet() {
  if (ledgerMenuSheet) {
    ledgerMenuSheet.hidden = true;
  }
}

function openLedgerMenuSheet() {
  closeLedgerForm();
  if (ledgerMenuSheet) {
    ledgerMenuSheet.hidden = false;
  }
}

function cloneLedgerCategories(groups) {
  return groups.map((group) => ({
    id: group.id,
    label: group.label,
    items: group.items.map((item) => ({ ...item })),
  }));
}

function cloneLedgerBook(book) {
  return {
    expense: cloneLedgerCategories(book.expense || []),
    income: cloneLedgerCategories(book.income || []),
  };
}

function syncLedgerCategoryDraftFromDom() {
  if (!ledgerCategoryDraft || !ledgerCategoryBody) {
    return;
  }
  ledgerCategoryBody.querySelectorAll("[data-ledger-group]").forEach((section) => {
    const kind = section.dataset.ledgerKind === "income" ? "income" : "expense";
    const group = (ledgerCategoryDraft[kind] || []).find(
      (entry) => entry.id === section.dataset.ledgerGroup,
    );
    if (!group) {
      return;
    }
    section.querySelectorAll("[data-ledger-item]").forEach((input) => {
      const item = group.items.find((entry) => entry.id === input.dataset.ledgerItem);
      if (item) {
        item.label = input.value;
      }
    });
  });
}

function renderLedgerCategoryKind(kind, title) {
  const heading = document.createElement("h3");
  heading.className = "ledger-kind-title";
  heading.textContent = title;
  ledgerCategoryBody.appendChild(heading);
  (ledgerCategoryDraft[kind] || []).forEach((group) => {
    const section = document.createElement("section");
    section.className = "routine-defaults-section";
    section.dataset.ledgerKind = kind;
    section.dataset.ledgerGroup = group.id;
    const head = document.createElement("h4");
    head.className = "ledger-cat-title";
    head.textContent = group.label;
    const list = document.createElement("div");
    list.className = "routine-defaults-list";
    group.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "ledger-cat-row";
      const input = document.createElement("input");
      input.type = "text";
      input.className = "routine-defaults-row";
      input.dataset.ledgerItem = item.id;
      input.value = item.label;
      input.maxLength = 20;
      input.setAttribute("aria-label", "소분류 이름");
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "btn-text ledger-cat-remove";
      remove.textContent = "삭제";
      remove.addEventListener("click", () => {
        syncLedgerCategoryDraftFromDom();
        group.items = group.items.filter((entry) => entry.id !== item.id);
        renderLedgerCategoryEditor();
      });
      row.append(input, remove);
      list.appendChild(row);
    });
    const addItem = document.createElement("button");
    addItem.type = "button";
    addItem.className = "btn-text ledger-cat-add";
    addItem.textContent = "소분류 추가";
    addItem.addEventListener("click", () => {
      syncLedgerCategoryDraftFromDom();
      group.items.push({ id: createLedgerCategoryId(), label: "" });
      renderLedgerCategoryEditor();
      const inputs = ledgerCategoryBody.querySelectorAll(
        `[data-ledger-group="${group.id}"] [data-ledger-item]`,
      );
      inputs[inputs.length - 1]?.focus();
    });
    section.append(head, list, addItem);
    ledgerCategoryBody.appendChild(section);
  });
}

function renderLedgerCategoryEditor() {
  if (!ledgerCategoryBody || !ledgerCategoryDraft) {
    return;
  }
  ledgerCategoryBody.replaceChildren();
  renderLedgerCategoryKind("expense", "지출");
  renderLedgerCategoryKind("income", "수입");
}

function closeLedgerCategorySheet() {
  if (ledgerCategorySheet) {
    ledgerCategorySheet.hidden = true;
  }
  ledgerCategoryDraft = null;
}

function openLedgerCategorySheet() {
  closeLedgerMenuSheet();
  closeLedgerTitleSheet();
  ledgerCategoryDraft = cloneLedgerBook(loadLedgerBook());
  renderLedgerCategoryEditor();
  if (ledgerCategorySheet) {
    ledgerCategorySheet.hidden = false;
  }
}

function saveLedgerCategoriesFromEditor() {
  if (!ledgerCategoryDraft) {
    return;
  }
  syncLedgerCategoryDraftFromDom();
  if (!saveLedgerBook(ledgerCategoryDraft)) {
    showToast("분류 저장에 실패했습니다");
    return;
  }
  closeLedgerCategorySheet();
  syncLedgerCategoryButtons();
  showToast("분류를 저장했습니다");
}

function closeLedgerTitleSheet() {
  if (ledgerTitleSheet) {
    ledgerTitleSheet.hidden = true;
  }
  ledgerTitleDraft = null;
}

function syncLedgerTitleDraftFromDom() {
  if (!ledgerTitleDraft || !ledgerTitleBody) {
    return;
  }
  ledgerTitleBody.querySelectorAll("[data-title-key]").forEach((block) => {
    const key = block.dataset.titleKey;
    const titles = [];
    block.querySelectorAll("[data-title-input]").forEach((input) => {
      titles.push(input.value);
    });
    ledgerTitleDraft[key] = titles;
  });
}

function renderLedgerTitleEditor() {
  if (!ledgerTitleBody || !ledgerTitleDraft) {
    return;
  }
  const book = loadLedgerBook();
  ledgerTitleBody.replaceChildren();
  [
    ["expense", "지출", book.expense],
    ["income", "수입", book.income],
  ].forEach(([kind, kindLabel, groups]) => {
    const heading = document.createElement("h3");
    heading.className = "ledger-kind-title";
    heading.textContent = kindLabel;
    ledgerTitleBody.appendChild(heading);
    groups.forEach((group) => {
      const section = document.createElement("section");
      section.className = "routine-defaults-section";
      const major = document.createElement("h4");
      major.className = "routine-defaults-section__title";
      major.textContent = group.label;
      section.appendChild(major);
      group.items.forEach((item) => {
        const key = ledgerTitleKey(kind, item.id);
        if (!Array.isArray(ledgerTitleDraft[key])) {
          ledgerTitleDraft[key] = [];
        }
        const block = document.createElement("div");
        block.className = "ledger-title-minor";
        block.dataset.titleKey = key;
        const head = document.createElement("div");
        head.className = "ledger-title-minor__head";
        const name = document.createElement("p");
        name.className = "ledger-title-group__name";
        name.textContent = item.label;
        const add = document.createElement("button");
        add.type = "button";
        add.className = "btn-text ledger-cat-add";
        add.textContent = "추가";
        add.addEventListener("click", () => {
          syncLedgerTitleDraftFromDom();
          const current = ledgerTitleDraft[key] || [];
          if (current.length >= LEDGER_TITLE_LIMIT) {
            showToast("제목은 10개까지 넣을 수 있습니다");
            return;
          }
          ledgerTitleDraft[key] = [...current, ""];
          renderLedgerTitleEditor();
          const inputs = ledgerTitleBody.querySelectorAll(`[data-title-key="${key}"] [data-title-input]`);
          inputs[inputs.length - 1]?.focus();
        });
        head.append(name, add);
        block.appendChild(head);
        const pills = document.createElement("div");
        pills.className = "ledger-title-pills";
        ledgerTitleDraft[key].forEach((title, index) => {
          const pill = document.createElement("span");
          pill.className = "ledger-title-pill";
          const input = document.createElement("input");
          input.type = "text";
          input.className = "ledger-title-pill__input";
          input.dataset.titleInput = String(index);
          input.value = title;
          input.maxLength = 40;
          input.placeholder = "제목";
          input.setAttribute("aria-label", `${item.label} 제목`);
          const fit = () => {
            input.style.width = `${Math.max(input.value.length, input.placeholder.length, 2)}ch`;
          };
          fit();
          input.addEventListener("input", fit);
          const remove = document.createElement("button");
          remove.type = "button";
          remove.className = "ledger-title-pill__remove";
          remove.textContent = "×";
          remove.setAttribute("aria-label", "삭제");
          remove.addEventListener("click", () => {
            syncLedgerTitleDraftFromDom();
            ledgerTitleDraft[key] = ledgerTitleDraft[key].filter((_, itemIndex) => itemIndex !== index);
            renderLedgerTitleEditor();
          });
          pill.append(input, remove);
          pills.appendChild(pill);
        });
        if (ledgerTitleDraft[key].length) {
          block.appendChild(pills);
        }
        section.appendChild(block);
      });
      ledgerTitleBody.appendChild(section);
    });
  });
}

function openLedgerTitleSheet() {
  closeLedgerMenuSheet();
  closeLedgerCategorySheet();
  ledgerTitleDraft = { ...loadLedgerTitles() };
  renderLedgerTitleEditor();
  if (ledgerTitleSheet) {
    ledgerTitleSheet.hidden = false;
  }
}

function saveLedgerTitlesFromEditor() {
  if (!ledgerTitleDraft) {
    return;
  }
  syncLedgerTitleDraftFromDom();
  if (!saveLedgerTitles(ledgerTitleDraft)) {
    showToast("제목 저장에 실패했습니다");
    return;
  }
  closeLedgerTitleSheet();
  renderLedgerTitleSuggest();
  showToast("제목을 저장했습니다");
}

if (addScheduleBtn) {
  addScheduleBtn.addEventListener("click", () => openScheduleForm());
}
if (addLedgerBtn) {
  addLedgerBtn.addEventListener("click", () => openLedgerForm());
}
ledgerFormBackBtn?.addEventListener("click", closeLedgerForm);
ledgerFormSaveBtn?.addEventListener("click", () => saveLedgerEntryFromForm());
ledgerForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  saveLedgerEntryFromForm();
});
ledgerLivingEditBtn?.addEventListener("click", () => toggleLedgerPickEdit("living"));
ledgerFixedEditBtn?.addEventListener("click", () => toggleLedgerPickEdit("fixed"));
ledgerFlexEditBtn?.addEventListener("click", () => toggleLedgerPickEdit("flex"));
ledgerCalendarPrev?.addEventListener("click", () => shiftLedgerMonth(-1));
ledgerCalendarNext?.addEventListener("click", () => shiftLedgerMonth(1));
[
  [ledgerStatsTab, "stats"],
  [ledgerIncomeSplitTab, "income"],
  [ledgerMonthAnalysisTab, "analysis"],
  [ledgerPlanTab, "plan"],
].forEach(([tab, view]) => {
  tab?.addEventListener("click", () => {
    ledgerSideView = view;
    syncLedgerSideNav();
  });
});
ledgerYearPickerBtn?.addEventListener("click", () =>
  toggleLedgerPicker(ledgerYearPickerPanel, renderLedgerYearPanel),
);
ledgerMonthPickerBtn?.addEventListener("click", () =>
  toggleLedgerPicker(ledgerMonthPickerPanel, renderLedgerMonthPanel),
);
ledgerDayPickerBtn?.addEventListener("click", () =>
  toggleLedgerPicker(ledgerDayPickerPanel, renderLedgerDayPanel),
);
ledgerMajorBtn?.addEventListener("click", () =>
  toggleLedgerPicker(ledgerMajorPanel, renderLedgerMajorPanel),
);
ledgerMinorBtn?.addEventListener("click", () =>
  toggleLedgerPicker(ledgerMinorPanel, renderLedgerMinorPanel),
);
ledgerFormView?.addEventListener("click", (event) => {
  if (
    !event.target.closest(".date-picker") &&
    !event.target.closest(".picker-panel") &&
    !event.target.closest(".category-trigger") &&
    !event.target.closest(".category-panel")
  ) {
    closeLedgerPickers();
  }
});
ledgerDefaultsBtn?.addEventListener("click", () => openLedgerMenuSheet());
ledgerMenuSheetBackdrop?.addEventListener("click", closeLedgerMenuSheet);
ledgerMenuSheetClose?.addEventListener("click", closeLedgerMenuSheet);
ledgerCategoryEditBtn?.addEventListener("click", () => openLedgerCategorySheet());
ledgerCategorySheetBackdrop?.addEventListener("click", closeLedgerCategorySheet);
ledgerCategorySheetClose?.addEventListener("click", closeLedgerCategorySheet);
ledgerCategorySaveBtn?.addEventListener("click", () => saveLedgerCategoriesFromEditor());
ledgerIncomeBtn?.addEventListener("click", () => openLedgerForm("income"));
ledgerTitleEditBtn?.addEventListener("click", () => openLedgerTitleSheet());
ledgerTitleSheetBackdrop?.addEventListener("click", closeLedgerTitleSheet);
ledgerTitleSheetClose?.addEventListener("click", closeLedgerTitleSheet);
ledgerTitleSaveBtn?.addEventListener("click", () => saveLedgerTitlesFromEditor());
ledgerAmountInput?.addEventListener("input", () => {
  const next = formatLedgerAmount(ledgerAmountInput.value);
  if (ledgerAmountInput.value === next) {
    return;
  }
  ledgerAmountInput.value = next;
  const end = next.length;
  ledgerAmountInput.setSelectionRange?.(end, end);
});
if (scheduleFormBackBtn) {
  scheduleFormBackBtn.addEventListener("click", closeScheduleForm);
}
if (scheduleFormEditBtn) {
  scheduleFormEditBtn.addEventListener("click", () => {
    openScheduleEditSheet();
  });
}
if (scheduleFormSaveBtn) {
  scheduleFormSaveBtn.addEventListener("click", saveScheduleEntry);
}
if (scheduleEditSheetBackdrop) {
  scheduleEditSheetBackdrop.addEventListener("click", closeScheduleEditSheet);
}
if (scheduleEditSheetClose) {
  scheduleEditSheetClose.addEventListener("click", closeScheduleEditSheet);
}
if (scheduleYearPickerBtn) {
  scheduleYearPickerBtn.addEventListener("click", () =>
    toggleSchedulePicker(scheduleYearPickerPanel, renderScheduleYearPanel),
  );
}
if (scheduleMonthPickerBtn) {
  scheduleMonthPickerBtn.addEventListener("click", () =>
    toggleSchedulePicker(scheduleMonthPickerPanel, renderScheduleMonthPanel),
  );
}
if (scheduleDayPickerBtn) {
  scheduleDayPickerBtn.addEventListener("click", () =>
    toggleSchedulePicker(scheduleDayPickerPanel, renderScheduleDayPanel),
  );
}
if (scheduleCategoryBtn) {
  scheduleCategoryBtn.addEventListener("click", () =>
    toggleSchedulePicker(scheduleCategoryPanel, renderScheduleCategoryPanel),
  );
}
if (scheduleFormView) {
  scheduleFormView.addEventListener("click", (event) => {
    if (
      !event.target.closest(".date-picker") &&
      !event.target.closest(".picker-panel") &&
      !event.target.closest(".category-trigger") &&
      !event.target.closest(".category-panel")
    ) {
      closeSchedulePickers();
    }
  });
}
routineWeekPrev?.addEventListener("click", () => shiftRoutineWeek(-1));
routineWeekNext?.addEventListener("click", () => shiftRoutineWeek(1));
exerciseEditBtn?.addEventListener("click", () => {
  enterExerciseEditMode();
});
exerciseSaveBtn?.addEventListener("click", () => {
  if (!exerciseEditMode) {
    showToast("수정을 누른 뒤 저장해 주세요");
    return;
  }
  saveExerciseItemsFromEditor();
});
document.getElementById("scheduleCleaningEditBtn")?.addEventListener("click", () => {
  if (scheduleCleaningEditMode) {
    saveScheduleCleaningFromEditor();
    return;
  }
  enterScheduleCleaningEditMode();
});
routineDefaultsSheetBackdrop?.addEventListener("click", closeRoutineDefaultsSheet);
routineDefaultsSheetClose?.addEventListener("click", closeRoutineDefaultsSheet);
routineDefaultsSaveBtn?.addEventListener("click", () => {
  saveRoutineDefaultsFromEditor();
});
economyAchieveEditBtn?.addEventListener("click", () => {
  if (!economyAchieveEdit) {
    economyAchieveEdit = true;
    renderAchievePanel();
    const field = achieveCount?.querySelector(".workout-goal-input");
    field?.focus();
    field?.select();
    return;
  }
  saveEconomyAchieveGoalFromEditor();
});
economyMonthMemoEditBtn?.addEventListener("click", () => {
  economyMonthMemoInput.readOnly = false;
  economyMonthMemoInput.focus();
  const length = economyMonthMemoInput.value.length;
  economyMonthMemoInput.setSelectionRange(length, length);
});
economyMonthTodoAddBtn?.addEventListener("click", () => {
  addEconomyMonthTodoItem();
});
economyMonthTodoEditBtn?.addEventListener("click", () => {
  if (!economyMonthTodoEditMode || !economyMonthTodoDraft) {
    economyMonthTodoDraft = cloneEconomyMonthTodoBucket(getEconomyMonthTodoBucket());
    economyMonthTodoLoadedMonth = monthMemoKey(viewYear, viewMonth);
    economyMonthTodoEditMode = true;
  }
  updateEconomyMonthTodoEditButtons();
  renderEconomyMonthTodoList();
  economyMonthTodoList?.querySelector(".clean-item__input")?.focus();
});
economyMonthTodoSaveBtn?.addEventListener("click", () => {
  saveEconomyMonthTodosFromEditor();
});
economyMonthMemoInput?.addEventListener("focus", () => {
  economyMonthMemoInput.readOnly = false;
});
langMonthMemoInput?.addEventListener("focus", () => {
  langMonthMemoInput.readOnly = false;
});
langMonthMemoInput?.addEventListener("input", () => {
  fitRoutineDayMemoInput(langMonthMemoInput);
});
[
  economyMonthMemoInput,
  langMonthMemoInput,
  document.getElementById("workoutFightingInput"),
].forEach((input) => {
  input?.addEventListener("input", () => {
    if (input.id === "workoutFightingInput") {
      enforceWorkoutFightingLimit(input);
      workoutFightingMemoDirty = true;
    }
    queueMemoAutosave();
  });
  input?.addEventListener("blur", () => {
    flushMemoAutosaveNow();
  });
});
document.getElementById("workoutFightingInput")?.addEventListener("compositionstart", (event) => {
  event.currentTarget.dataset.composing = "1";
});
document.getElementById("workoutFightingInput")?.addEventListener("compositionend", (event) => {
  delete event.currentTarget.dataset.composing;
  enforceWorkoutFightingLimit(event.currentTarget);
  workoutFightingMemoDirty = true;
  queueMemoAutosave();
});
routineDayMemoInputs.forEach((input) => {
  input.dataset.acceptedValue = input.value;
  input.addEventListener("compositionstart", () => {
    input.dataset.composing = "1";
  });
  input.addEventListener("compositionend", () => {
    delete input.dataset.composing;
    enforceRoutineMemoLimit(input);
    queueMemoAutosave();
  });
  input.addEventListener("input", () => {
    if (input.dataset.composing === "1") {
      fitRoutineDayMemoInput(input);
      return;
    }
    enforceRoutineMemoLimit(input);
    queueMemoAutosave();
  });
  input.addEventListener("blur", () => {
    flushMemoAutosaveNow();
  });
});
pdfBtn.addEventListener("click", () => {
  downloadMonthPdf();
});
langPdfBtn.addEventListener("click", () => {
  downloadLanguageMonthPdf();
});
workoutPdfBtn?.addEventListener("click", () => {
  downloadWorkoutMonthPdf();
});
schedulePdfBtn?.addEventListener("click", () => {
  downloadCombinedPlanPdf();
});
memoBackBtn.addEventListener("click", closeMemoForm);
langFormBackBtn.addEventListener("click", closeLangForm);
langFormSaveBtn.addEventListener("click", saveLangEntry);
langDraftListBtn.addEventListener("click", openLangDraftSheet);
langDraftSaveBtn.addEventListener("click", saveLangDraft);
langDraftSheetBackdrop.addEventListener("click", closeLangDraftSheet);
langDraftSheetClose.addEventListener("click", closeLangDraftSheet);
langYearPickerBtn.addEventListener("click", () =>
  toggleLangPicker(langYearPickerPanel, renderLangYearPanel),
);
langMonthPickerBtn.addEventListener("click", () =>
  toggleLangPicker(langMonthPickerPanel, renderLangMonthPanel),
);
langDayPickerBtn.addEventListener("click", () =>
  toggleLangPicker(langDayPickerPanel, renderLangDayPanel),
);
langCategoryBtn.addEventListener("click", () =>
  toggleLangPicker(langCategoryPanel, renderLangCategoryPanel),
);
draftListBtn.addEventListener("click", openDraftSheet);
draftSaveBtn.addEventListener("click", saveDraft);
memoSaveBtn.addEventListener("click", saveMemo);
draftSheetBackdrop.addEventListener("click", closeDraftSheet);
draftSheetClose.addEventListener("click", closeDraftSheet);

yearPickerBtn.addEventListener("click", () =>
  togglePicker(yearPickerPanel, renderYearPanel),
);
monthPickerBtn.addEventListener("click", () =>
  togglePicker(monthPickerPanel, renderMonthPanel),
);
dayPickerBtn.addEventListener("click", () =>
  togglePicker(dayPickerPanel, renderDayPanel),
);
categoryBtn.addEventListener("click", () =>
  togglePicker(categoryPanel, renderCategoryPanel),
);

calendarPrev.addEventListener("click", () => shiftMonth(-1));
calendarNext.addEventListener("click", () => shiftMonth(1));
langCalendarPrev.addEventListener("click", () => shiftLanguageMonth(-1));
langCalendarNext.addEventListener("click", () => shiftLanguageMonth(1));
devCalendarPrev?.addEventListener("click", () => shiftDevMonth(-1));
devCalendarNext?.addEventListener("click", () => shiftDevMonth(1));
devDayEditBtn?.addEventListener("click", () => {
  if (devDayEditing) {
    saveDevDayEdits();
    return;
  }
  devDayEditing = true;
  renderDevDayDetail();
});
devDayAddBtn?.addEventListener("click", () => openDevDayAdd());
devGoalEditBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  openDevGoalPopup(devGoalEditBtn);
});
devGoalCancel?.addEventListener("click", () => closeDevGoalPopup());
devGoalSave?.addEventListener("click", () => saveDevGoalFromPopup());
devDayTodoAddBtn?.addEventListener("click", () => addDevDayTodoItem());
devDayTodoEditBtn?.addEventListener("click", () => {
  if (!devDayTodoEditMode || !devDayTodoDraft) {
    devDayTodoDraft = cloneScheduleTodoBucket(getDevDayTodoBucket(viewedDevDateKey()));
  }
  devDayTodoEditMode = true;
  renderDevDayTodoList();
  devDayTodoList?.querySelector(".clean-item__input")?.focus();
});
devDayTodoSaveBtn?.addEventListener("click", () => saveDevDayTodosFromEditor());
devDayTodoMovePrev?.addEventListener("click", () => shiftDevDayTodoMoveMonth(-1));
devDayTodoMoveNext?.addEventListener("click", () => shiftDevDayTodoMoveMonth(1));
devDayTodoMoveCancel?.addEventListener("click", () => closeDevDayTodoMove());
devDayTodoMoveConfirm?.addEventListener("click", () => confirmDevDayTodoMove());
devPdfBtn?.addEventListener("click", () => {
  downloadDevMonthPdf();
});
document.addEventListener("click", (event) => {
  if (!devGoalPopup || devGoalPopup.hidden) {
    return;
  }
  if (event.target.closest("#devGoalPopup, #devGoalEditBtn")) {
    return;
  }
  closeDevGoalPopup();
});
document.addEventListener("click", (event) => {
  if (!devDayTodoMove || devDayTodoMove.hidden) {
    return;
  }
  if (event.target.closest("#devDayTodoMove, [data-dev-day-todo-move]")) {
    return;
  }
  closeDevDayTodoMove();
});
function bindScheduleFold(buttonId, boxId) {
  const button = document.getElementById(buttonId);
  const box = document.getElementById(boxId);
  button?.addEventListener("click", () => {
    if (!box) {
      return;
    }
    const open = box.classList.toggle("is-open");
    button.setAttribute("aria-expanded", open ? "true" : "false");
  });
}
bindScheduleFold("scheduleMonthToggle", "scheduleDayDetail");
bindScheduleFold("devCategoryToggle", "devCategoryBox");
bindScheduleFold("devDayTodoToggle", "devDayTodoBox");
bindScheduleFold("langCategoryToggle", "langStudyByCategoryBox");
if (scheduleCalendarPrev) {
  scheduleCalendarPrev.addEventListener("click", () => shiftScheduleMonth(-1));
}
if (scheduleCalendarNext) {
  scheduleCalendarNext.addEventListener("click", () => shiftScheduleMonth(1));
}
if (workoutCalendarPrev) {
  workoutCalendarPrev.addEventListener("click", () => shiftWorkoutMonth(-1));
}
if (workoutCalendarNext) {
  workoutCalendarNext.addEventListener("click", () => shiftWorkoutMonth(1));
}
document.querySelectorAll(".workout-run-tabs, .workout-run-ranges").forEach((nav) => {
  nav.querySelectorAll(".workout-run-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      nav.querySelectorAll(".workout-run-tab").forEach((item) => {
        item.classList.toggle("is-active", item === tab);
      });
      renderWorkoutRunChart();
    });
  });
});
document.getElementById("addWorkoutBtn")?.addEventListener("click", () => openWorkoutLogForm());
document.getElementById("workoutForm")?.addEventListener("click", (event) => {
  const panel = document.querySelector("#workoutLogMount .category-panel");
  const field = panel?.parentElement;
  if (!panel || panel.hidden || field?.contains(event.target)) {
    return;
  }
  panel.hidden = true;
});
workoutFormBackBtn?.addEventListener("click", () => closeWorkoutForm());
workoutFormSaveBtn?.addEventListener("click", () => saveWorkoutEntry());
document.getElementById("workoutFormDeleteBtn")?.addEventListener("click", () => deleteWorkoutEntry());
workoutChartPrev?.addEventListener("click", () => shiftWorkoutChart(-1));
workoutChartNext?.addEventListener("click", () => shiftWorkoutChart(1));
document.getElementById("workoutGoalEditBtn")?.addEventListener("click", () => {
  if (!workoutGoalEdit) {
    workoutGoalEdit = true;
    renderWorkoutWeekAchieve();
    const field = document.querySelector("#workoutAchieveRow .workout-goal-input");
    field?.focus();
    field?.select();
    return;
  }
  saveWorkoutWeekGoals();
});
document.getElementById("workoutPlanEditBtn")?.addEventListener("click", () => {
  if (!workoutPlanEdit) {
    workoutPlanEdit = true;
    renderWorkoutWeekPlan();
    return;
  }
  saveWorkoutWeekPlan();
});
document.querySelectorAll("#workoutForm input[data-workout]").forEach((box) => {
  box.addEventListener("change", () => syncWorkoutDetailVisibility(box.dataset.workout));
});
workoutYearPickerBtn?.addEventListener("click", () =>
  toggleWorkoutPicker(workoutYearPickerPanel, renderWorkoutYearPanel),
);
workoutMonthPickerBtn?.addEventListener("click", () =>
  toggleWorkoutPicker(workoutMonthPickerPanel, renderWorkoutMonthPanel),
);
workoutDayPickerBtn?.addEventListener("click", () =>
  toggleWorkoutPicker(workoutDayPickerPanel, renderWorkoutDayPanel),
);
document.getElementById("workoutForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  saveWorkoutEntry();
});
scheduleTodoAddBtn?.addEventListener("click", () => {
  addScheduleTodoItem();
});
scheduleTodoEditBtn?.addEventListener("click", () => {
  if (scheduleTodoEditMode) {
    saveScheduleTodosFromEditor();
    return;
  }
  enterScheduleTodoEditMode();
});
scheduleTodoSaveBtn?.addEventListener("click", () => {
  saveScheduleTodosFromEditor();
});
scheduleDayTodoAddBtn?.addEventListener("click", () => {
  addScheduleDayTodoItem();
});
scheduleDayTodoEditBtn?.addEventListener("click", () => {
  if (scheduleDayTodoEditMode) {
    saveScheduleDayTodosFromEditor();
    return;
  }
  enterScheduleDayTodoEditMode();
});
scheduleDayTodoSaveBtn?.addEventListener("click", () => {
  saveScheduleDayTodosFromEditor();
});
scheduleDayRecordEditBtn?.addEventListener("click", () => {
  if (scheduleDayRecordEditMode) {
    saveScheduleDayRecordFromEditor();
    return;
  }
  enterScheduleDayRecordEditMode();
});
scheduleDayRecordSaveBtn?.addEventListener("click", () => {
  saveScheduleDayRecordFromEditor();
});
scheduleMealAddBtn?.addEventListener("click", () => {
  addScheduleMealItem();
});
document.getElementById("healthBingeAddBtn")?.addEventListener("click", addHealthBingeItem);
document.getElementById("healthSideEditBtn")?.addEventListener("click", toggleHealthSideEdit);
document.getElementById("healthMemoInput")?.addEventListener("input", fitHealthMemoInput);
scheduleDayTodoMovePrev?.addEventListener("click", () => shiftScheduleDayTodoMoveMonth(-1));
scheduleDayTodoMoveNext?.addEventListener("click", () => shiftScheduleDayTodoMoveMonth(1));
scheduleDayTodoMoveCancel?.addEventListener("click", () => closeScheduleDayTodoMove());
scheduleDayTodoMoveConfirm?.addEventListener("click", () => confirmScheduleDayTodoMove());
scheduleWeekTodoAddBtn?.addEventListener("click", () => {
  addScheduleWeekTodoItem();
});
scheduleWeekTodoEditBtn?.addEventListener("click", () => {
  if (scheduleWeekTodoView.editMode) {
    saveScheduleWeekTodosFromEditor();
    return;
  }
  enterScheduleWeekTodoEditMode();
});
scheduleWeekTodoSaveBtn?.addEventListener("click", () => {
  saveScheduleWeekTodosFromEditor();
});
scheduleWeekTodoMovePrev?.addEventListener("click", () => shiftScheduleWeekTodoMoveMonth(-1));
scheduleWeekTodoMoveNext?.addEventListener("click", () => shiftScheduleWeekTodoMoveMonth(1));
scheduleWeekTodoMoveCancel?.addEventListener("click", () => closeScheduleWeekTodoMove());
scheduleWeekTodoMoveConfirm?.addEventListener("click", () => confirmScheduleWeekTodoMove());
routineWeekTodoAddBtn?.addEventListener("click", () => {
  addWeekTodoItem(routineWeekTodoView);
});
routineWeekTodoEditBtn?.addEventListener("click", () => {
  enterWeekTodoEditMode(routineWeekTodoView);
});
routineWeekTodoSaveBtn?.addEventListener("click", () => {
  saveWeekTodoFromEditor(routineWeekTodoView);
});
routineWeekTodoMovePrev?.addEventListener("click", () => shiftWeekTodoMoveMonth(routineWeekTodoView, -1));
routineWeekTodoMoveNext?.addEventListener("click", () => shiftWeekTodoMoveMonth(routineWeekTodoView, 1));
routineWeekTodoMoveCancel?.addEventListener("click", () => closeRoutineWeekTodoMove());
routineWeekTodoMoveConfirm?.addEventListener("click", () => confirmWeekTodoMove(routineWeekTodoView));
langDayTodoAddBtn?.addEventListener("click", () => {
  addLanguageDayTodoItem();
});
langDayTodoEditBtn?.addEventListener("click", () => {
  enterLanguageDayTodoEditMode();
});
langDayTodoSaveBtn?.addEventListener("click", () => {
  saveLanguageDayTodosFromEditor();
});
langDayTodoMovePrev?.addEventListener("click", () => shiftLanguageDayTodoMoveMonth(-1));
langDayTodoMoveNext?.addEventListener("click", () => shiftLanguageDayTodoMoveMonth(1));
langDayTodoMoveCancel?.addEventListener("click", () => closeLanguageDayTodoMove());
langDayTodoMoveConfirm?.addEventListener("click", () => confirmLanguageDayTodoMove());
langDayTodoRoutinePrev?.addEventListener("click", () => shiftLanguageDayTodoRoutineMonth(-1));
langDayTodoRoutineNext?.addEventListener("click", () => shiftLanguageDayTodoRoutineMonth(1));
langDayTodoRoutineCancel?.addEventListener("click", () => closeLanguageDayTodoRoutine());
langDayTodoRoutineSave?.addEventListener("click", () => confirmLanguageDayTodoRoutine());
langDayTodoDeleteToday?.addEventListener("click", () => selectLanguageDayTodoDeleteChoice("today"));
langDayTodoDeleteForward?.addEventListener("click", () => selectLanguageDayTodoDeleteChoice("forward"));
langDayTodoDeleteCancel?.addEventListener("click", () => closeLanguageDayTodoDelete());
langDayTodoDeleteConfirm?.addEventListener("click", () => confirmLanguageDayTodoDelete());
document.addEventListener("click", (event) => {
  if (!langDayTodoMove || langDayTodoMove.hidden) {
    return;
  }
  if (event.target.closest("#langDayTodoMove, [data-lang-day-todo-move]")) {
    return;
  }
  closeLanguageDayTodoMove();
});
document.addEventListener("click", (event) => {
  if (!langDayTodoRoutine || langDayTodoRoutine.hidden) {
    return;
  }
  if (event.target.closest("#langDayTodoRoutine, [data-lang-day-todo-routine]")) {
    return;
  }
  closeLanguageDayTodoRoutine();
});
document.addEventListener("click", (event) => {
  if (!langDayTodoDelete || langDayTodoDelete.hidden) {
    return;
  }
  if (event.target.closest("#langDayTodoDelete, .clean-item__remove")) {
    return;
  }
  closeLanguageDayTodoDelete();
});
document.addEventListener("click", (event) => {
  if (!scheduleWeekTodoMove || scheduleWeekTodoMove.hidden) {
    return;
  }
  if (event.target.closest("#scheduleWeekTodoMove, #scheduleWeekTodoList .day-todo-move-btn")) {
    return;
  }
  closeScheduleWeekTodoMove();
});
document.addEventListener("click", (event) => {
  if (!routineWeekTodoMove || routineWeekTodoMove.hidden) {
    return;
  }
  if (event.target.closest("#routineWeekTodoMove, #routineWeekTodoList .day-todo-move-btn")) {
    return;
  }
  closeRoutineWeekTodoMove();
});
document.addEventListener("click", (event) => {
  if (!scheduleDayTodoMove || scheduleDayTodoMove.hidden) {
    return;
  }
  if (event.target.closest("#scheduleDayTodoMove, [data-day-todo-move]")) {
    return;
  }
  closeScheduleDayTodoMove();
});

startScheduleDayTodoWatcher();

startRoutineWeekWatcher();
restoreSession();
