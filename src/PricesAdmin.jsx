import { useEffect, useMemo, useState } from "react";
import { supabase } from "./supabaseClient";
import { DATA } from "./data.js";

// Admin-only screen: edit item prices (stored as overrides over the base list).
export default function PricesAdmin({ C, onBack }) {
  const [overrides, setOverrides] = useState({});
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(null);

  const items = useMemo(() => {
    const seen = new Map();
    for (const room of ["rooms3", "rooms4", "rooms5"]) {
      for (const cat of DATA[room] || []) {
        for (const it of cat.items) {
          if (!seen.has(it.id)) seen.set(it.id, { ...it, cat: cat.name });
        }
      }
    }
    return [...seen.values()];
  }, []);

  useEffect(() => {
    supabase
      .from("price_overrides")
      .select("item_id,low,mid,high")
      .then(({ data }) => {
        const m = {};
        (data || []).forEach((r) => (m[r.item_id] = r));
        setOverrides(m);
      });
  }, []);

  const shown = items.filter((it) => !q.trim() || it.name.includes(q.trim()) || it.cat.includes(q.trim()));

  const save = async (it, vals) => {
    setSaving(it.id);
    const num = (v) => (v === "" || v == null || isNaN(Number(v)) ? null : Number(v));
    const row = { item_id: it.id, low: num(vals.low), mid: num(vals.mid), high: num(vals.high) };
    const { error } = await supabase.from("price_overrides").upsert(row, { onConflict: "item_id" });
    setSaving(null);
    if (error) return setMsg("השמירה נכשלה: " + error.message);
    setOverrides((o) => ({ ...o, [it.id]: row }));
    setMsg(`נשמר: ${it.name}`);
  };
  const reset = async (it) => {
    setSaving(it.id);
    const { error } = await supabase.from("price_overrides").delete().eq("item_id", it.id);
    setSaving(null);
    if (error) return setMsg("האיפוס נכשל: " + error.message);
    setOverrides((o) => { const n = { ...o }; delete n[it.id]; return n; });
    setMsg(`הוחזר למחיר הבסיס: ${it.name}`);
  };

  return (
    <div dir="rtl" lang="he" className="min-h-screen px-4 py-4" style={{ background: C.bg, color: C.text }}>
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-extrabold" style={{ fontFamily: "Heebo, sans-serif" }}>✏️ עריכת מחירים</h1>
          <button type="button" onClick={onBack} className="px-4 min-h-[44px] rounded-xl text-sm font-bold" style={{ background: C.chip, color: C.text }}>
            חזרה
          </button>
        </div>
        <div className="rounded-2xl p-4 mb-3 text-sm" style={{ background: C.accentSoft, color: C.accentText }}>
          <p className="font-bold mb-1">איך מזינים מחיר ידנית?</p>
          <ol className="list-decimal pr-5 space-y-1">
            <li>מחפשים פריט למטה (למשל "ריצוף").</li>
            <li>כותבים מחיר חדש בשדה של הרמה: בינוני, גבוה או פרימיום. שדה ריק משאיר את מחיר הבסיס, שמוצג באפור.</li>
            <li>לוחצים "שמירה". השינוי חל מיד על כל המשתמשים.</li>
          </ol>
          <p className="mt-2">המחיר הוא ליחידה, לפני מע"מ, במחירי 2024. האפליקציה מוסיפה עליו את עדכון 2026. כל שינוי נשמר בהיסטוריה.</p>
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="חיפוש פריט או קטגוריה"
          aria-label="חיפוש"
          className="w-full px-4 min-h-[48px] rounded-xl mb-3 text-base"
          style={{ background: C.card, color: C.text, border: `1px solid ${C.border}` }}
        />
        {msg && <p role="status" className="text-sm mb-3 font-bold" style={{ color: C.accentText }}>{msg}</p>}
        {shown.map((it) => (
          <Row key={it.id} it={it} ov={overrides[it.id]} C={C} busy={saving === it.id} onSave={save} onReset={reset} />
        ))}
      </div>
    </div>
  );
}

function Row({ it, ov, C, busy, onSave, onReset }) {
  const [v, setV] = useState({ low: ov?.low ?? "", mid: ov?.mid ?? "", high: ov?.high ?? "" });
  useEffect(() => { setV({ low: ov?.low ?? "", mid: ov?.mid ?? "", high: ov?.high ?? "" }); }, [ov]);
  const f = (k, label) => (
    <label className="flex-1 text-[13px]" style={{ color: C.textFaint }}>
      {label}
      <input
        type="number"
        inputMode="decimal"
        value={v[k]}
        placeholder={String(it[k])}
        onChange={(e) => setV((s) => ({ ...s, [k]: e.target.value }))}
        className="w-full px-2 min-h-[44px] rounded-lg text-base"
        style={{ background: C.cardAlt, color: C.text, border: `1px solid ${C.border}` }}
      />
    </label>
  );
  return (
    <div className="rounded-2xl p-3 mb-2" style={{ background: C.card, border: `1px solid ${ov ? C.accent : C.borderSoft}` }}>
      <p className="text-[13px]" style={{ color: C.textFaint }}>{it.cat}</p>
      <p className="font-bold mb-2">{it.name} <span className="text-[13px] font-normal" style={{ color: C.textFaint }}>({it.unit})</span></p>
      <div className="flex gap-2 mb-2">{f("low", "בינוני")}{f("mid", "גבוה")}{f("high", "פרימיום")}</div>
      <div className="flex gap-2">
        <button type="button" disabled={busy} onClick={() => onSave(it, v)} className="flex-1 min-h-[44px] rounded-xl text-sm font-bold" style={{ background: C.accent, color: C.cardAlt }}>
          {busy ? "שומר…" : "שמירה"}
        </button>
        {ov && (
          <button type="button" disabled={busy} onClick={() => onReset(it)} className="min-h-[44px] px-4 rounded-xl text-sm font-bold" style={{ background: C.chip, color: C.text }}>
            איפוס לבסיס
          </button>
        )}
      </div>
    </div>
  );
}
