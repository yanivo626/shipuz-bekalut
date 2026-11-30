import { useEffect } from "react";

// פרטי יצירת הקשר שמופיעים במסמכים המשפטיים — לעדכן כאן במקום אחד.
export const LEGAL_CONTACT_EMAIL = "shimrit.och@gmail.com";
export const LEGAL_BUSINESS_NAME = "שמרית אוחיון – תכנון ועיצוב פנים";
const LAST_UPDATED = "30.11.2026";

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
  const sections = isPrivacy ? PRIVACY : TERMS;
  const title = isPrivacy ? "מדיניות פרטיות" : "תנאי שימוש";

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
    </p>
  );
}
