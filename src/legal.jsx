import { useEffect, useState } from "react";

// פרטי יצירת הקשר שמופיעים במסמכים המשפטיים — לעדכן כאן במקום אחד.
export const LEGAL_CONTACT_EMAIL = "shimrit.och@gmail.com";
export const LEGAL_BUSINESS_NAME = "שמרית אוחיון – תכנון ועיצוב פנים";
const LAST_UPDATED = "30.11.2026";

const ACCESSIBILITY = [
  {
    h: "מחויבות לנגישות",
    p: [
      `${LEGAL_BUSINESS_NAME} רואה חשיבות רבה בהנגשת אפליקציית "שיפוץ בקלות" לכלל המשתמשים, כולל אנשים עם מוגבלות, ופועלת להתאים אותה להנחיות WCAG 2.1 ברמה AA ולתקן הישראלי ת"י 5568.`,
    ],
  },
  {
    h: "התאמות שבוצעו",
    p: [
      "תמיכה מלאה בעברית ובכיוון כתיבה מימין לשמאל.",
      "תפריט הגדרות נגישות באפליקציה: הגדלת טקסט, ניגודיות גבוהה, קו תחתון לקישורים, כיבוי אנימציות וגופן קריא.",
      "מצב כהה אוטומטי לפי הגדרות המכשיר, או בבחירה ידנית.",
      "שדות וכפתורים בגודל נוח למגע, ותוויות לקוראי מסך.",
      "ניווט במקלדת עם הדגשת מיקוד ברורה.",
    ],
  },
  {
    h: "מגבלות ידועות",
    p: [
      "ייתכן שחלק מהתכנים, כגון קבצי PDF שהמשתמש מעלה או תמונות שהועלו, אינם נגישים במלואם. אנו ממשיכים לשפר את הנגישות באופן שוטף.",
    ],
  },
  {
    h: "פנייה בנושא נגישות",
    p: [
      "נתקלת בבעיית נגישות או שיש לך הצעה לשיפור? נשמח לשמוע ונטפל בפנייה בהקדם.",
      `דוא"ל: ${LEGAL_CONTACT_EMAIL}`,
    ],
  },
];

const PRIVACY = [
  {
    h: "מי אנחנו",
    p: [
      `אפליקציית "שיפוץ בקלות" (להלן: "האפליקציה") מופעלת על ידי ${LEGAL_BUSINESS_NAME} (להלן: "הסטודיו"). מסמך זה מסביר איזה מידע נאסף, למה, ומה הזכויות שלך.`,
    ],
  },
  {
    h: "איזה מידע אנחנו אוספים",
    p: [
      "פרטי חשבון: כתובת אימייל וסיסמה (הסיסמה נשמרת מוצפנת ואיננה גלויה לנו).",
      "תוכן שאת/ה מזין/ה: נתוני פרויקט השיפוץ, כמויות, בחירות, רשימות, תמונות וקבצי PDF שהעלית.",
      'פרטי יצירת קשר: אם מילאת את טופס "שיחת ייעוץ ללא עלות" — שם, טלפון, אימייל (אם מילאת), הערות, ושם וסוג הפרויקט וסכום האומדן.',
    ],
  },
  {
    h: "למה אנחנו משתמשים במידע",
    p: [
      "כדי להפעיל את האפליקציה ולשמור את הפרויקטים שלך.",
      "כדי ליצור איתך קשר בנוגע לשיחת ייעוץ — רק אם ביקשת זאת בטופס.",
      "כדי לתפעל, לאבטח ולשפר את האפליקציה.",
    ],
  },
  {
    h: "עם מי המידע משותף",
    p: [
      "אנחנו לא מוכרים את המידע שלך. המידע מעובד על ידי ספקי שירות שנדרשים להפעלת האפליקציה: Supabase (אחסון נתונים והתחברות), Render (אירוח האתר), Make (העברת פרטי טופס הייעוץ במייל לסטודיו) ושירות שליחת מיילים.",
      "פרטי טופס הייעוץ מועברים לסטודיו בלבד, ורק אם שלחת אותו.",
      "ייתכן שנחשוף מידע אם נידרש לכך על פי דין.",
    ],
  },
  {
    h: "שמירה ומחיקה",
    p: [
      "המידע נשמר כל עוד החשבון פעיל. את/ה יכול/ה למחוק פרויקטים בכל עת מתוך האפליקציה.",
      `לבקשת מחיקת החשבון וכל המידע, או לעיון ותיקון מידע — כתבו אלינו ל-${LEGAL_CONTACT_EMAIL}.`,
    ],
  },
  {
    h: "אבטחה",
    p: [
      "המידע מאוחסן בשרתים מאובטחים, והגישה אליו מוגבלת כך שכל משתמש רואה רק את הנתונים שלו. עם זאת, אין מערכת מאובטחת לחלוטין, ולכן מומלץ לא להעלות מסמכים רגישים שאינם נחוצים לשימוש באפליקציה.",
    ],
  },
  {
    h: "עוגיות ואחסון מקומי",
    p: [
      "האפליקציה משתמשת באחסון מקומי בדפדפן רק לצורך שמירת ההתחברות שלך. איננו משתמשים בעוגיות פרסום או מעקב.",
    ],
  },
  {
    h: "יצירת קשר",
    p: [`לשאלות בנושא פרטיות: ${LEGAL_CONTACT_EMAIL}`],
  },
];

const TERMS = [
  {
    h: "כללי",
    p: [
      `השימוש באפליקציה "שיפוץ בקלות" כפוף לתנאים אלה. השימוש באפליקציה מהווה הסכמה להם. האפליקציה מופעלת על ידי ${LEGAL_BUSINESS_NAME}.`,
    ],
  },
  {
    h: "האומדנים הם הערכה בלבד",
    p: [
      "כל המחירים והאומדנים באפליקציה הם הערכה כללית לצורך תכנון ראשוני, ואינם הצעת מחיר מחייבת, חוות דעת מקצועית או תחליף להצעות מחיר מבעלי מקצוע. מחירי השוק משתנים לפי אזור, חומרים, היקף ותנאי העבודה.",
      "אנא בדקו כל נתון ופעלו על פי הצעות מחיר מעודכנות לפני קבלת החלטות כספיות.",
    ],
  },
  {
    h: "חשבון משתמש",
    p: [
      "את/ה אחראי/ת לשמירה על פרטי ההתחברות שלך ולכל פעולה שנעשית בחשבון. יש למסור פרטים נכונים ולא להשתמש באפליקציה לצרכים בלתי חוקיים.",
    ],
  },
  {
    h: "תוכן שמועלה",
    p: [
      "את/ה אחראי/ת לכך שיש לך זכות להעלות את התמונות והמסמכים שאת/ה מעלה. אין להעלות תוכן פוגעני, בלתי חוקי או הפוגע בזכויות צד שלישי. אנו רשאים להגביל גודל ומספר קבצים.",
    ],
  },
  {
    h: "שיחת ייעוץ",
    p: [
      "שליחת טופס הייעוץ היא בקשה ליצירת קשר בלבד, ואיננה יוצרת התחייבות של אף צד. פרטיך יועברו לסטודיו כמפורט במדיניות הפרטיות.",
    ],
  },
  {
    h: "זמינות והגבלת אחריות",
    p: [
      'האפליקציה מסופקת "כפי שהיא". איננו מתחייבים לזמינות רציפה או להיעדר טעויות, ובמידה המותרת בדין לא נישא באחריות לנזק הנובע משימוש באפליקציה או הסתמכות על האומדנים.',
    ],
  },
  {
    h: "שינויים ודין חל",
    p: [
      "אנו רשאים לעדכן תנאים אלה מעת לעת, והגרסה העדכנית תפורסם באפליקציה. על התנאים יחול הדין הישראלי, וסמכות השיפוט הבלעדית נתונה לבתי המשפט המוסמכים בישראל.",
      `לפניות: ${LEGAL_CONTACT_EMAIL}`,
    ],
  },
];

export function LegalModal({ kind, onClose, C }) {
  const isPrivacy = kind === "privacy";
  const sections = kind === "accessibility" ? ACCESSIBILITY : isPrivacy ? PRIVACY : TERMS;
  const title = kind === "accessibility" ? "הצהרת נגישות" : isPrivacy ? "מדיניות פרטיות" : "תנאי שימוש";

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      dir="rtl"
      lang="he"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl p-6"
        style={{ background: C.card, border: `1px solid ${C.border}` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-1">
          <h2 className="text-lg font-bold" style={{ color: C.text, fontFamily: "Heebo, sans-serif" }}>
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגירה"
            className="w-10 h-10 -mt-2 -ml-2 flex items-center justify-center rounded-lg text-xl"
            style={{ color: C.textMuted }}
          >
            ×
          </button>
        </div>
        <p className="text-xs mb-4" style={{ color: C.textFaint, fontFamily: "Assistant, sans-serif" }}>
          עודכן לאחרונה: {LAST_UPDATED}
        </p>

        {sections.map((s) => (
          <section key={s.h} className="mb-4">
            <h3 className="text-sm font-bold mb-1" style={{ color: C.text, fontFamily: "Heebo, sans-serif" }}>
              {s.h}
            </h3>
            {s.p.map((t, i) => (
              <p key={i} className="text-sm leading-relaxed mb-1.5" style={{ color: C.textMuted, fontFamily: "Assistant, sans-serif" }}>
                {t}
              </p>
            ))}
          </section>
        ))}

        <button
          type="button"
          onClick={onClose}
          className="w-full mt-2 py-3 min-h-[44px] rounded-xl text-sm font-bold"
          style={{ background: C.accent, color: C.cardAlt, fontFamily: "Heebo, sans-serif" }}
        >
          סגירה
        </button>
      </div>
    </div>
  );
}

export function LegalLinks({ onOpen, C, className = "" }) {
  const style = { color: C.textMuted, fontFamily: "Assistant, sans-serif", textDecoration: "underline" };
  return (
    <p className={`text-xs text-center ${className}`}>
      <button type="button" onClick={() => onOpen("terms")} className="px-1 min-h-[32px]" style={style}>
        תנאי שימוש
      </button>
      <span style={{ color: C.textFaint }}>·</span>
      <button type="button" onClick={() => onOpen("privacy")} className="px-1 min-h-[32px]" style={style}>
        מדיניות פרטיות
      </button>
      <span style={{ color: C.textFaint }}>·</span>
      <button type="button" onClick={() => onOpen("accessibility")} className="px-1 min-h-[32px]" style={style}>
        הצהרת נגישות
      </button>
    </p>
  );
}

// ---- Accessibility settings (stored per browser, applied as classes on <html>) ----
const A11Y_KEY = "shipuz_a11y";
const A11Y_CLASSES = { font1: "a11y-font-1", font2: "a11y-font-2", contrast: "a11y-contrast", links: "a11y-links", motion: "a11y-motion", readable: "a11y-readable" };

export function loadA11y() {
  try { return JSON.parse(localStorage.getItem(A11Y_KEY) || "{}"); } catch { return {}; }
}
function applyA11y(s) {
  const d = document.documentElement;
  d.classList.toggle(A11Y_CLASSES.font1, s.font === 1);
  d.classList.toggle(A11Y_CLASSES.font2, s.font === 2);
  d.classList.toggle(A11Y_CLASSES.contrast, !!s.contrast);
  d.classList.toggle(A11Y_CLASSES.links, !!s.links);
  d.classList.toggle(A11Y_CLASSES.motion, !!s.motion);
  d.classList.toggle(A11Y_CLASSES.readable, !!s.readable);
}

export function AccessibilityModal({ onClose, onOpenStatement, C }) {
  const [s, setS] = useState(loadA11y);
  const update = (patch) => {
    const next = { ...s, ...patch };
    setS(next);
    applyA11y(next);
    try { localStorage.setItem(A11Y_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const reset = () => update({ font: 0, contrast: false, links: false, motion: false, readable: false });

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const Toggle = ({ label, on, onClick }) => (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onClick}
      className="w-full flex items-center justify-between gap-3 px-4 min-h-[56px] rounded-xl mb-2 text-base font-semibold"
      style={{ background: C.cardAlt, border: `1px solid ${C.border}`, color: C.text, fontFamily: "Heebo, sans-serif" }}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="relative w-[54px] h-8 rounded-full shrink-0"
        style={{ background: on ? C.accent : C.border }}
      >
        <span className="absolute top-[3px] w-[26px] h-[26px] rounded-full" style={{ background: "#fff", insetInlineStart: on ? 25 : 3, boxShadow: "0 1px 4px rgba(0,0,0,.3)" }} />
      </span>
    </button>
  );

  return (
    <div
      dir="rtl"
      lang="he"
      role="dialog"
      aria-modal="true"
      aria-label="הגדרות נגישות"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6"
        style={{ background: C.card, border: `1px solid ${C.border}` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <h2 className="text-xl font-extrabold" style={{ color: C.text, fontFamily: "Heebo, sans-serif" }}>♿ הגדרות נגישות</h2>
          <button type="button" onClick={onClose} aria-label="סגירה" className="w-11 h-11 -mt-2 -ml-2 flex items-center justify-center rounded-lg text-2xl" style={{ color: C.textMuted }}>×</button>
        </div>

        <p className="text-sm font-bold mb-2" style={{ color: C.text, fontFamily: "Heebo, sans-serif" }}>גודל טקסט</p>
        <div role="radiogroup" aria-label="גודל טקסט" className="flex gap-2 mb-4">
          {[[0, "רגיל"], [1, "גדול"], [2, "גדול מאוד"]].map(([v, label]) => {
            const sel = (s.font || 0) === v;
            return (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={sel}
                onClick={() => update({ font: v })}
                className="flex-1 min-h-[52px] rounded-xl text-sm font-bold"
                style={{ background: sel ? C.accent : C.chip, color: sel ? C.cardAlt : C.text, fontFamily: "Heebo, sans-serif" }}
              >
                {label}
              </button>
            );
          })}
        </div>

        <Toggle label="ניגודיות גבוהה" on={!!s.contrast} onClick={() => update({ contrast: !s.contrast })} />
        <Toggle label="קו תחתון לקישורים" on={!!s.links} onClick={() => update({ links: !s.links })} />
        <Toggle label="גופן קריא" on={!!s.readable} onClick={() => update({ readable: !s.readable })} />
        <Toggle label="עצירת אנימציות" on={!!s.motion} onClick={() => update({ motion: !s.motion })} />

        <div className="flex gap-2 mt-4">
          <button type="button" onClick={reset} className="flex-1 min-h-[48px] rounded-xl text-sm font-bold" style={{ background: C.chip, color: C.text, fontFamily: "Heebo, sans-serif" }}>
            איפוס הגדרות
          </button>
          <button type="button" onClick={onOpenStatement} className="flex-1 min-h-[48px] rounded-xl text-sm font-bold" style={{ background: C.chip, color: C.text, fontFamily: "Heebo, sans-serif" }}>
            הצהרת נגישות
          </button>
        </div>
        <button type="button" onClick={onClose} className="w-full mt-3 min-h-[52px] rounded-xl text-base font-extrabold" style={{ background: C.accent, color: C.cardAlt, fontFamily: "Heebo, sans-serif" }}>
          סגירה
        </button>
      </div>
    </div>
  );
}
