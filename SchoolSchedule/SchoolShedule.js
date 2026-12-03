
// ============================================
// SchoolSchedule 1.0.0
// iPhone Widget for Scriptable
// Automatic RU / EN localization
// ============================================

const APP_NAME = "SchoolSchedule";
const VERSION = "1.0.0";

// ============================================
// LANGUAGE DETECTION
// ============================================

function detectLanguage() {
    try {
        const locale = Device.locale().toLowerCase();

        return locale.startsWith("ru") ? "ru" : "en";
    } catch (error) {
        return "en";
    }
}

const LANGUAGE = detectLanguage();

// ============================================
// TRANSLATIONS
// ============================================

const TEXT = {
    ru: {
        days: [
            "Понедельник",
            "Вторник",
            "Среда",
            "Четверг",
            "Пятница",
            "Суббота"
        ],

        sunday: "Воскресенье",

        chooseDay: "Выбрать день",
        cancel: "Отмена",
        ok: "OK",
        done: "Готово",

        newLesson: "Новый урок",
        editLesson: "Редактировать урок",
        lessonInfo: "Информация об уроке",

        subject: "Предмет",
        room: "Кабинет",
        start: "Начало, например 08:30",
        end: "Окончание, например 09:15",

        save: "💾 Сохранить",
        saved: "Сохранено",
        lessonAdded: "Урок добавлен в расписание.",
        lessonUpdated: "Урок обновлён.",

        error: "Ошибка",
        enterSubject: "Укажи название предмета.",
        invalidTime: "Неверный формат времени. Используй ЧЧ:ММ.",
        invalidEnd: "Окончание должно быть позже начала.",
        overlap: "Время пересекается с другим уроком.",

        emptyTitle: "Расписание пустое",
        emptyMessage: "В этот день пока нет уроков.",

        chooseLesson: "Выбрать урок",
        deleteLesson: "Удалить урок?",
        deleted: "Удалено",
        lessonDeleted: "Урок удалён из расписания.",

        viewSchedule: "Просмотреть расписание",
        scheduleEmpty: "Уроков пока нет.",

        schoolWeek: "Учебная неделя",
        chooseSchoolDays: "Выбери количество учебных дней.",
        fiveDays: "5 дней",
        sixDays: "6 дней",
        settingsSaved: "Настройки сохранены",
        weekChanged: "Теперь используется {count}-дневная неделя.",

        now: "🟢 СЕЙЧАС",
        next: "⏭️ СЛЕДУЮЩИЙ УРОК",
        further: "⏭️ ДАЛЕЕ",

        weekend: "🏖️ Выходной! 🎉",
        noLessons: "📝 Расписание пока пустое",
        finished: "✅ Уроки на сегодня закончились",

        todayCount: "📊 Сегодня уроков: {count}",
        moreLessons: "➕ Ещё {count} уроков",

        addLesson: "➕ Добавить урок",
        editLessonMenu: "✏️ Редактировать урок",
        deleteLessonMenu: "🗑️ Удалить урок",
        viewScheduleMenu: "📖 Просмотреть расписание",
        settingsMenu: "⚙️ Настроить учебную неделю",
        showWidget: "👀 Показать виджет",
        close: "Закрыть",

        version: "Версия",
        roomLabel: "Каб."
    },

    en: {
        days: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
        ],

        sunday: "Sunday",

        chooseDay: "Choose a day",
        cancel: "Cancel",
        ok: "OK",
        done: "Done",

        newLesson: "New lesson",
        editLesson: "Edit lesson",
        lessonInfo: "Lesson information",

        subject: "Subject",
        room: "Classroom",
        start: "Start, e.g. 08:30",
        end: "End, e.g. 09:15",

        save: "💾 Save",
        saved: "Saved",
        lessonAdded: "Lesson added to your schedule.",
        lessonUpdated: "Lesson updated.",

        error: "Error",
        enterSubject: "Enter a subject name.",
        invalidTime: "Invalid time format. Use HH:MM.",
        invalidEnd: "End time must be later than start time.",
        overlap: "This time overlaps with another lesson.",

        emptyTitle: "Empty schedule",
        emptyMessage: "There are no lessons on this day yet.",

        chooseLesson: "Choose a lesson",
        deleteLesson: "Delete lesson?",
        deleted: "Deleted",
        lessonDeleted: "Lesson removed from your schedule.",

        viewSchedule: "View schedule",
        scheduleEmpty: "No lessons yet.",

        schoolWeek: "School week",
        chooseSchoolDays: "Choose the number of school days.",
        fiveDays: "5 days",
        sixDays: "6 days",
        settingsSaved: "Settings saved",
        weekChanged: "Your school week now has {count} days.",

        now: "🟢 NOW",
        next: "⏭️ NEXT LESSON",
        further: "⏭️ UP NEXT",

        weekend: "🏖️ Day off! 🎉",
        noLessons: "📝 No schedule yet",
        finished: "✅ No more lessons today",

        todayCount: "📊 Lessons today: {count}",
        moreLessons: "➕ {count} more lessons",

        addLesson: "➕ Add lesson",
        editLessonMenu: "✏️ Edit lesson",
        deleteLessonMenu: "🗑️ Delete lesson",
        viewScheduleMenu: "📖 View schedule",
        settingsMenu: "⚙️ Configure school week",
        showWidget: "👀 Preview widget",
        close: "Close",

        version: "Version",
        roomLabel: "Room"
    }
};

function t(key, values = {}) {
    let result = TEXT[LANGUAGE][key] || key;

    for (const name in values) {
        result = result.replace(
            `{${name}}`,
            String(values[name])
        );
    }

    return result;
}

// ============================================
// DAYS
// ============================================

const DAYS = TEXT[LANGUAGE].days;

const WEEKDAYS = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday"
];

const DAY_NAMES = DAYS;

// ============================================
// SUBJECT EMOJI
// ============================================

const SUBJECT_EMOJI = [
    { words: ["алгебра", "algebra"], emoji: "📐" },
    { words: ["геометрия", "geometry"], emoji: "📏" },
    { words: ["математика", "math", "mathematics"], emoji: "➗" },
    { words: ["русский", "russian"], emoji: "✍️" },
    { words: ["литература", "literature"], emoji: "📖" },
    { words: ["английский", "англ", "english"], emoji: "🇬🇧" },
    { words: ["история", "history"], emoji: "🏛️" },
    { words: ["обществознание", "social studies"], emoji: "⚖️" },
    { words: ["география", "geography"], emoji: "🌍" },
    { words: ["биология", "biology"], emoji: "🧬" },
    { words: ["физика", "physics"], emoji: "⚛️" },
    { words: ["химия", "chemistry"], emoji: "🧪" },
    { words: ["информатика", "computer science"], emoji: "💻" },
    { words: ["физкультура", "физ-ра", "physical education", "pe"], emoji: "⚽" },
    { words: ["музыка", "music"], emoji: "🎵" },
    { words: ["изо", "art"], emoji: "🎨" },
    { words: ["технология", "труд", "technology"], emoji: "🔧" }
];

function getSubjectEmoji(subject) {
    const normalized = subject.toLowerCase().trim();

    for (const item of SUBJECT_EMOJI) {
        for (const word of item.words) {
            if (normalized.includes(word)) {
                return item.emoji;
            }
        }
    }

    return "📚";
}

function formatSubject(subject) {
    return `${getSubjectEmoji(subject)} ${subject}`;
}

// ============================================
// FILE STORAGE
// ============================================

const fm = FileManager.local();

const folder = fm.joinPath(
    fm.documentsDirectory(),
    APP_NAME
);

const dataPath = fm.joinPath(
    folder,
    "schedule.json"
);

if (!fm.fileExists(folder)) {
    fm.createDirectory(folder);
}

// ============================================
// DATA MANAGEMENT
// ============================================

function createDefaultSchedule() {
    const week = {};

    for (const day of WEEKDAYS) {
        week[day] = [];
    }

    return {
        version: VERSION,
        settings: {
            language: "auto",
            theme: "glass",
            schoolDays: 5
        },
        week
    };
}

function normalizeSchedule(data) {
    const defaults = createDefaultSchedule();

    if (!data || typeof data !== "object") {
        return defaults;
    }

    if (!data.settings || typeof data.settings !== "object") {
        data.settings = defaults.settings;
    }

    data.settings.schoolDays =
        data.settings.schoolDays === 6 ? 6 : 5;

    if (!data.week || typeof data.week !== "object") {
        data.week = {};
    }

    for (const day of WEEKDAYS) {
        if (!Array.isArray(data.week[day])) {
            data.week[day] = [];
        }

        data.week[day] = data.week[day].filter(lesson =>
            lesson &&
            typeof lesson.subject === "string" &&
            typeof lesson.start === "string" &&
            typeof lesson.end === "string"
        );
    }

    data.version = VERSION;

    return data;
}

function loadSchedule() {
    if (!fm.fileExists(dataPath)) {
        const initial = createDefaultSchedule();

        saveSchedule(initial);

        return initial;
    }

    try {
        const content = fm.readString(dataPath);
        const data = normalizeSchedule(JSON.parse(content));

        saveSchedule(data);

        return data;

    } catch (error) {
        const initial = createDefaultSchedule();

        saveSchedule(initial);

        return initial;
    }
}

function saveSchedule(data) {
    fm.writeString(
        dataPath,
        JSON.stringify(data, null, 2)
    );
}

// ============================================
// DATE AND TIME
// ============================================

function getTodayKey() {
    const day = new Date().getDay();

    if (day === 0) return null;

    return WEEKDAYS[day - 1];
}

function isDayEnabled(day, data) {
    if (!day) return false;

    if (
        day === "saturday" &&
        data.settings.schoolDays !== 6
    ) {
        return false;
    }

    return true;
}

function toMinutes(time) {
    if (typeof time !== "string") {
        return NaN;
    }

    const parts = time.split(":").map(Number);

    if (
        parts.length !== 2 ||
        !Number.isInteger(parts[0]) ||
        !Number.isInteger(parts[1]) ||
        parts[0] < 0 ||
        parts[0] > 23 ||
        parts[1] < 0 ||
        parts[1] > 59
    ) {
        return NaN;
    }

    return parts[0] * 60 + parts[1];
}

function sortLessons(lessons) {
    return [...lessons].sort(
        (a, b) => toMinutes(a.start) - toMinutes(b.start)
    );
}

function getLessons(data) {
    const key = getTodayKey();

    if (!isDayEnabled(key, data)) {
        return [];
    }

    return sortLessons(data.week[key] || []);
}

function getLessonStatus(lessons) {
    const now = new Date();

    const currentMinutes =
        now.getHours() * 60 + now.getMinutes();

    let current = null;
    let next = null;

    for (const lesson of lessons) {
        const start = toMinutes(lesson.start);
        const end = toMinutes(lesson.end);

        if (
            currentMinutes >= start &&
            currentMinutes < end
        ) {
            current = lesson;
        }

        if (start > currentMinutes && !next) {
            next = lesson;
        }
    }

    return { current, next };
}

// ============================================
// DAY SELECTION
// ============================================

async function chooseDay(data) {
    const alert = new Alert();

    alert.title = `📅 ${t("chooseDay")}`;

    const dayCount = data.settings.schoolDays;

    for (let i = 0; i < dayCount; i++) {
        alert.addAction(`📚 ${DAY_NAMES[i]}`);
    }

    alert.addCancelAction(t("cancel"));

    const index = await alert.presentSheet();

    return index < 0 ? null : WEEKDAYS[index];
}

// ============================================
// LESSON VALIDATION
// ============================================

function validateLesson(
    subject,
    start,
    end,
    room,
    lessons,
    ignoredIndex = -1
) {
    if (!subject.trim()) {
        return t("enterSubject");
    }

    const startMinutes = toMinutes(start);
    const endMinutes = toMinutes(end);

    if (
        !Number.isFinite(startMinutes) ||
        !Number.isFinite(endMinutes)
    ) {
        return t("invalidTime");
    }

    if (endMinutes <= startMinutes) {
        return t("invalidEnd");
    }

    for (let i = 0; i < lessons.length; i++) {
        if (i === ignoredIndex) continue;

        const other = lessons[i];

        const otherStart = toMinutes(other.start);
        const otherEnd = toMinutes(other.end);

        if (
            startMinutes < otherEnd &&
            endMinutes > otherStart
        ) {
            return t("overlap");
        }
    }

    return null;
}

// ============================================
// LESSON FORM
// ============================================

async function lessonForm(
    data,
    day,
    existing = null,
    ignoredIndex = -1
) {
    const alert = new Alert();

    alert.title = existing
        ? `✏️ ${t("editLesson")}`
        : `➕ ${t("newLesson")}`;

    alert.message = t("lessonInfo");

    alert.addTextField(
        t("subject"),
        existing ? existing.subject : ""
    );

    alert.addTextField(
        t("room"),
        existing ? existing.room : ""
    );

    alert.addTextField(
        t("start"),
        existing ? existing.start : ""
    );

    alert.addTextField(
        t("end"),
        existing ? existing.end : ""
    );

    alert.addAction(t("save"));
    alert.addCancelAction(t("cancel"));

    const result = await alert.presentAlert();

    if (result !== 0) return;

    const subject = alert.textFieldValue(0).trim();
    const room = alert.textFieldValue(1).trim();
    const start = alert.textFieldValue(2).trim();
    const end = alert.textFieldValue(3).trim();

    const errorMessage = validateLesson(
        subject,
        start,
        end,
        room,
        data.week[day],
        ignoredIndex
    );

    if (errorMessage) {
        const error = new Alert();

        error.title = `❌ ${t("error")}`;
        error.message = errorMessage;
        error.addAction(t("ok"));

        await error.presentAlert();

        return;
    }

    const lesson = {
        subject,
        room,
        start,
        end
    };

    if (existing) {
        data.week[day][ignoredIndex] = lesson;
    } else {
        data.week[day].push(lesson);
    }

    data.week[day] = sortLessons(data.week[day]);

    saveSchedule(data);

    const success = new Alert();

    success.title = `✅ ${t("saved")}`;

    success.message = existing
        ? t("lessonUpdated")
        : t("lessonAdded");

    success.addAction(t("done"));

    await success.presentAlert();
}

// ============================================
// ADD LESSON
// ============================================

async function addLesson(data) {
    const day = await chooseDay(data);

    if (!day) return;

    await lessonForm(data, day);
}

// ============================================
// EDIT AND DELETE LESSONS
// ============================================

async function chooseLesson(data, day) {
    const lessons = data.week[day] || [];

    if (lessons.length === 0) {
        const alert = new Alert();

        alert.title = `📝 ${t("emptyTitle")}`;
        alert.message = t("emptyMessage");
        alert.addAction(t("ok"));

        await alert.presentAlert();

        return -1;
    }

    const alert = new Alert();

    alert.title = `📚 ${t("chooseLesson")}`;

    for (const lesson of lessons) {
        alert.addAction(
            `${getSubjectEmoji(lesson.subject)} ${lesson.start} ${lesson.subject}`
        );
    }

    alert.addCancelAction(t("cancel"));

    return await alert.presentSheet();
}

async function editLesson(data) {
    const day = await chooseDay(data);

    if (!day) return;

    const index = await chooseLesson(data, day);

    if (index < 0) return;

    const lesson = data.week[day][index];

    await lessonForm(data, day, lesson, index);
}

async function deleteLesson(data) {
    const day = await chooseDay(data);

    if (!day) return;

    const index = await chooseLesson(data, day);

    if (index < 0) return;

    const lesson = data.week[day][index];

    const confirm = new Alert();

    confirm.title = `🗑️ ${t("deleteLesson")}`;
    confirm.message = formatSubject(lesson.subject);

    confirm.addDestructiveAction(t("deleteLesson"));
    confirm.addCancelAction(t("cancel"));

    const result = await confirm.presentAlert();

    if (result !== 0) return;

    data.week[day].splice(index, 1);

    saveSchedule(data);

    const success = new Alert();

    success.title = `✅ ${t("deleted")}`;
    success.message = t("lessonDeleted");
    success.addAction(t("ok"));

    await success.presentAlert();
}

// ============================================
// VIEW SCHEDULE
// ============================================

async function showSchedule(data) {
    const day = await chooseDay(data);

    if (!day) return;

    const lessons = sortLessons(data.week[day] || []);

    const alert = new Alert();

    alert.title =
        `📚 ${DAY_NAMES[WEEKDAYS.indexOf(day)]}`;

    if (lessons.length === 0) {
        alert.message = `📝 ${t("scheduleEmpty")}`;

    } else {
        alert.message = lessons.map((lesson, i) =>
            `${i + 1}. ${formatSubject(lesson.subject)}\n` +
            `⏰ ${lesson.start}–${lesson.end}\n` +
            `🚪 ${t("roomLabel")}: ${lesson.room || "—"}`
        ).join("\n\n");
    }

    alert.addAction(t("done"));

    await alert.presentAlert();
}

// ============================================
// SETTINGS
// ============================================

async function changeSchoolDays(data) {
    const alert = new Alert();

    alert.title = `📅 ${t("schoolWeek")}`;
    alert.message = t("chooseSchoolDays");

    alert.addAction(t("fiveDays"));
    alert.addAction(t("sixDays"));
    alert.addCancelAction(t("cancel"));

    const result = await alert.presentSheet();

    if (result < 0) return;

    data.settings.schoolDays = result === 0 ? 5 : 6;

    saveSchedule(data);

    const success = new Alert();

    success.title = `✅ ${t("settingsSaved")}`;

    success.message = t("weekChanged", {
        count: data.settings.schoolDays
    });

    success.addAction(t("ok"));

    await success.presentAlert();
}

// ============================================
// WIDGET DESIGN
// ============================================

function addLessonView(widget, title, lesson, color) {
    const block = widget.addStack();

    block.layoutVertically();
    block.spacing = 3;

    const name = block.addText(title);

    name.font = Font.systemFont(10);
    name.textColor = color;

    const subject = block.addText(
        formatSubject(lesson.subject)
    );

    subject.font = Font.semiboldSystemFont(16);
    subject.textColor = Color.white();
    subject.lineLimit = 1;

    const details = block.addText(
        `⏰ ${lesson.start}–${lesson.end}  ·  🚪 ${lesson.room || "—"}`
    );

    details.font = Font.systemFont(11);
    details.textColor = new Color("D0D5E5");

    return block;
}

function addLargeSchedule(widget, lessons, status) {
    const maxLessons = 8;
    const visibleLessons = lessons.slice(0, maxLessons);

    for (const lesson of visibleLessons) {
        const isCurrent = status.current === lesson;
        const isNext = status.next === lesson;

        const row = widget.addStack();

        row.layoutVertically();
        row.spacing = 2;

        const prefix = isCurrent
            ? "🟢 "
            : isNext
                ? "⏭️ "
                : "📖 ";

        const subject = row.addText(
            `${prefix}${formatSubject(lesson.subject)}`
        );

        subject.font = Font.semiboldSystemFont(13);

        subject.textColor = isCurrent
            ? new Color("75E0B2")
            : isNext
                ? new Color("A9C7FF")
                : Color.white();

        const details = row.addText(
            `⏰ ${lesson.start}–${lesson.end} · 🚪 ${lesson.room || "—"}`
        );

        details.font = Font.systemFont(10);
        details.textColor = new Color("D0D5E5");

        widget.addSpacer(7);
    }

    if (lessons.length > maxLessons) {
        const more = widget.addText(
            t("moreLessons", {
                count: lessons.length - maxLessons
            })
        );

        more.font = Font.systemFont(10);
        more.textColor = new Color("AAB4CC");
    }
}

function createWidget(data) {
    const widget = new ListWidget();

    const gradient = new LinearGradient();

    gradient.colors = [
        new Color("202B46"),
        new Color("111827")
    ];

    gradient.locations = [0, 1];

    widget.backgroundGradient = gradient;
    widget.setPadding(16, 16, 16, 16);
    widget.spacing = 8;

    const dayIndex = new Date().getDay();

    const dayKey = getTodayKey();

    const dayName = dayIndex === 0
        ? t("sunday")
        : DAYS[dayIndex - 1];

    const heading = widget.addText(`📚 ${dayName}`);

    heading.font = Font.boldSystemFont(17);
    heading.textColor = Color.white();

    const isWeekend =
        dayIndex === 0 ||
        !isDayEnabled(dayKey, data);

    const lessons = getLessons(data);
    const status = getLessonStatus(lessons);

    widget.addSpacer(4);

    if (isWeekend) {
        const text = widget.addText(t("weekend"));

        text.font = Font.semiboldSystemFont(16);
        text.textColor = Color.white();

    } else if (lessons.length === 0) {
        const text = widget.addText(t("noLessons"));

        text.font = Font.systemFont(13);
        text.textColor = Color.white();

    } else if (config.widgetFamily === "large") {
        addLargeSchedule(widget, lessons, status);

    } else {
        if (status.current) {
            addLessonView(
                widget,
                t("now"),
                status.current,
                new Color("75E0B2")
            );

        } else if (status.next) {
            addLessonView(
                widget,
                t("next"),
                status.next,
                new Color("A9C7FF")
            );

        } else {
            const text = widget.addText(t("finished"));

            text.font = Font.systemFont(13);
            text.textColor = Color.white();
        }

        if (status.current && status.next) {
            widget.addSpacer(5);

            addLessonView(
                widget,
                t("further"),
                status.next,
                new Color("A9C7FF")
            );
        }

        if (config.widgetFamily !== "small") {
            widget.addSpacer();

            const count = widget.addText(
                t("todayCount", {
                    count: lessons.length
                })
            );

            count.font = Font.systemFont(10);
            count.textColor = new Color("AAB4CC");
        }
    }

    widget.url =
        "scriptable:///run?scriptName=SchoolSchedule";

    return widget;
}

// ============================================
// MAIN
// ============================================

async function main() {
    const data = loadSchedule();

    if (config.runsInWidget) {
        const widget = createWidget(data);

        Script.setWidget(widget);
        Script.complete();

        return;
    }

    const menu = new Alert();

    menu.title = `📚 ${APP_NAME}`;

    menu.message =
        `${t("version")} ${VERSION} · ${LANGUAGE.toUpperCase()}`;

    menu.addAction(t("addLesson"));
    menu.addAction(t("editLessonMenu"));
    menu.addAction(t("deleteLessonMenu"));
    menu.addAction(t("viewScheduleMenu"));
    menu.addAction(t("settingsMenu"));
    menu.addAction(t("showWidget"));

    menu.addCancelAction(t("close"));

    const choice = await menu.presentSheet();

    if (choice === 0) {
        await addLesson(data);

    } else if (choice === 1) {
        await editLesson(data);

    } else if (choice === 2) {
        await deleteLesson(data);

    } else if (choice === 3) {
        await showSchedule(data);

    } else if (choice === 4) {
        await changeSchoolDays(data);

    } else if (choice === 5) {
        const widget = createWidget(data);
        await widget.presentMedium();
    }
}

await main();
