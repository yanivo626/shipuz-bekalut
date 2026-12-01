import { useEffect, useMemo, useState } from "react";
import { supabase } from "./supabaseClient";

const STATUSES = [
  { key: "new", label: "חדש" },
  { key: "contacted", label: "נוצר קשר" },
  { key: "closed", label: "נסגר" },
];
const nis = (n) => (n == null ? "—" : `₪${Math.round(Number(n)).toLocaleString("he-IL")}`);

// מספר טלפון ישראלי -> פורמט בינלאומי לוואטסאפ
function waLink(phone) {
  let d = String(phone || "").replace(/\D/g, "");
  if (d.startsWith("0")) d = "972" + d.slice(1);
  return d ? `https://wa.me/${d}` : null;
}

export default function LeadsDashboard({ C, onBack }) {
  const [leads, setLeads] = useState(null);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [savingId, setSavingId] = useState(null);

  const load = async () => {
    setError(null);
    const { data, error: err } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (err) setError("לא הצלחנו לטעון את הלידים. נסי לרענן.");
    else setLeads(data);
  };

  useEffect(() => {
    load();
  }, []);

  const counts = useMemo(() => {
    const c = { all: 0, new: 0, contacted: 0, closed: 0 };
    (leads || []).forEach((l) => {
      c.all += 1;
      c[l.status] = (c[l.status] || 0) + 1;
    });
    return c;
  }, [leads]);

  const shown = (leads || []).filter((l) => filter === "all" || l.status === filter);

  const setStatus = async (id, status) => {
    setSavingId(id);
    const prev = leads;
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, status } : l)));
    const { error: err } = await supabase.from("leads").update({ status }).eq("id", id);
    setSavingId(null);
    if (err) {
      setLeads(prev);
      setError("העדכון נכשל, נסי שוב.");
    }
  };

  const font = { fontFamily: "Assistant, sans-serif" };
  const chip = (active) => ({
    background: active ? C.accent : C.card,
    color: active ? C.cardAlt : C.text,
    border: `1px solid ${active ? C.accent : C.border}`,
    ...font,
  });

  return (
    <div dir="rtl" lang="he" className="min-h-screen px-4 py-6" style={{ background: C.bg }}>
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-extrabold" style={{ color: C.text, fontFamily: "Heebo, sans-serif" }}>
            לידים — בקשות לשיחת ייעוץ
          </h1>
          <button
            type="button"
            onClick={onBack}
            className="text-xs px-3 py-2 min-h-[36px] rounded-full"
            style={{ background: C.card, color: C.accentText, border: `1px solid ${C.border}`, ...font }}
          >
            חזרה לאפליקציה
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-4" role="tablist" aria-label="סינון לפי סטטוס">
          {[{ key: "all", label: "הכול" }, ...STATUSES].map((s) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={filter === s.key}
              onClick={() => setFilter(s.key)}
              className="text-sm font-semibold px-4 py-2 min-h-[40px] rounded-full"
              style={chip(filter === s.key)}
            >
              {s.label} ({counts[s.key] || 0})
            </button>
          ))}
          <button
            type="button"
            onClick={load}
            className="text-xs px-3 py-2 min-h-[40px] rounded-full mr-auto"
            style={{ ...chip(false), color: C.textMuted }}
          >
            רענון
          </button>
        </div>

        {error && (
          <p role="alert" className="text-sm mb-3" style={{ color: "#9C4A24", ...font }}>
            {error}
          </p>
        )}

        {leads === null && !error && (
          <p className="text-sm" style={{ color: C.textFaint, ...font }}>
            טוען...
          </p>
        )}

        {leads && shown.length === 0 && (
          <p className="text-sm text-center py-10" style={{ color: C.textMuted, ...font }}>
            {leads.length === 0 ? "עוד לא התקבלו לידים." : "אין לידים בסטטוס הזה."}
          </p>
        )}

        <ul className="space-y-3">
          {shown.map((l) => {
            const wa = waLink(l.phone);
            const when = new Date(l.created_at).toLocaleString("he-IL", { dateStyle: "short", timeStyle: "short" });
            return (
              <li key={l.id} className="rounded-2xl p-4" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <p className="text-base font-bold" style={{ color: C.text, fontFamily: "Heebo, sans-serif" }}>
                      {l.name}
                    </p>
                    <p className="text-xs" style={{ color: C.textFaint, ...font }}>
                      {when}
                    </p>
                  </div>
                  <select
                    value={l.status}
                    onChange={(e) => setStatus(l.id, e.target.value)}
                    disabled={savingId === l.id}
                    aria-label={`סטטוס הליד של ${l.name}`}
                    className="text-sm rounded-lg px-2 py-2 min-h-[40px]"
                    style={{ border: `1px solid ${C.border}`, background: C.cardAlt, color: C.text, ...font }}
                  >
                    {STATUSES.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  <a
                    href={`tel:${l.phone}`}
                    className="text-sm font-semibold px-3 py-2 min-h-[40px] rounded-full inline-flex items-center"
                    style={{ background: C.accent, color: C.cardAlt, ...font }}
                  >
                    {l.phone}
                  </a>
                  {wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold px-3 py-2 min-h-[40px] rounded-full inline-flex items-center"
                      style={{ background: C.cardAlt, color: C.accentText, border: `1px solid ${C.border}`, ...font }}
                    >
                      וואטסאפ
                    </a>
                  )}
                  {l.email && (
                    <a
                      href={`mailto:${l.email}`}
                      className="text-sm font-semibold px-3 py-2 min-h-[40px] rounded-full inline-flex items-center"
                      style={{ background: C.cardAlt, color: C.accentText, border: `1px solid ${C.border}`, ...font }}
                    >
                      {l.email}
                    </a>
                  )}
                </div>

                <dl className="text-sm grid grid-cols-[auto_1fr] gap-x-3 gap-y-1" style={{ color: C.textMuted, ...font }}>
                  <dt className="font-semibold">פרויקט</dt>
                  <dd>{[l.project_name, l.project_type].filter(Boolean).join(" · ") || "—"}</dd>
                  <dt className="font-semibold">אומדן</dt>
                  <dd>{nis(l.estimate_total)}</dd>
                  {l.notes && (
                    <>
                      <dt className="font-semibold">הערות</dt>
                      <dd style={{ whiteSpace: "pre-wrap" }}>{l.notes}</dd>
                    </>
                  )}
                </dl>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
