"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import type { Alert, PersonFig } from "@/lib/data";
import { fmtInt, fmtPct } from "@/lib/format";
import { InfoIcon, OkIcon, WarnIcon } from "@/components/ui";
import { addPerson, answerSupport, dismissAlert, markLeft, mergeEmployees, renameEmployee, updatePerson, type PersonPatch } from "./actions";

type Store = { id: number; code: string; name: string };
const LEVELS = ["零階", "一階", "二階", "三階"];
const TITLES = ["老闆", "店長", "副店長", "主任", "組長", "專員", "行政", "藥師", "門市人員", "兼職人員", "督導", "支援"];
const SHIFTS = ["早班", "晚班", "大夜", "輪班", "早班PT", "晚班PT"];

export function RosterClient({ month, stores, editStores, readOnly, people, gone, alerts, supportCheck, posInfo, hasPos }: {
  month: string; stores: Store[]; editStores: Store[]; readOnly: boolean; people: PersonFig[]; gone: PersonFig[]; alerts: Alert[]; supportCheck: number; posInfo: string; hasPos: boolean;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, okText = "已儲存") => {
    setStatus({ ok: true, text: "儲存中…" });
    start(async () => {
      const r = await fn();
      setStatus(r.ok ? { ok: true, text: okText } : { ok: false, text: r.error ?? "儲存失敗" });
      router.refresh();
    });
  };
  const save = (p: PersonFig, patch: PersonPatch) => run(() => updatePerson(month, p.id, patch));

  const storeName = (id: number | null) => stores.find((s) => s.id === id)?.name ?? "";
  const q = query.trim().toLowerCase();
  const match = (p: PersonFig) => !q || p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q) || p.aliases.some((a) => a.toLowerCase().includes(q));

  const groups = useMemo(() => {
    const g = stores.map((s) => ({ key: s.code, title: s.name, code: s.code as string | null, people: people.filter((p) => p.storeId === s.id) }));
    g.push({ key: "none", title: "沒有本店，不領團體獎金", code: null, people: people.filter((p) => p.storeId == null) });
    return g.map((x) => ({ ...x, people: x.people.sort((a, b) => Number(b.eligible) - Number(a.eligible) || a.code.localeCompare(b.code)) }));
  }, [stores, people]);

  const eligible = people.filter((p) => p.eligible && p.storeId != null);
  const achieved = eligible.filter((p) => (p.achievement ?? 0) >= 1).length;
  const allOpen = open.size >= groups.length;

  return (
    <>
      <div className="row" style={{ gap: 10 }}>
        <Stat label="本月名冊" value={people.length} unit="人" />
        <Stat label="計獎人數" value={eligible.length} unit="人" />
        <Stat label="個人目標達成" value={hasPos ? achieved : "—"} unit={hasPos ? `／${eligible.length} 人` : ""} />
        <Stat label="待處理提醒" value={alerts.length} unit="項" bad={alerts.length > 0} />
      </div>

      <section className="card">
        <div className="card-head"><h2>需要處理</h2><span className="muted small">{posInfo}</span></div>
        <fieldset className="ro alerts" disabled={readOnly}>
          {alerts.map((a) => <AlertRow key={a.key} a={a} month={month} stores={stores} run={run} storeName={storeName} />)}
          {hasPos && !alerts.some((a) => a.type === "support") && (
            <div className="alert ok"><OkIcon size={20} /><div><div className="t">本月沒有「毛利額比較高在其他門市」的人</div><div className="d">有跨店支援的 {supportCheck} 人，歸屬都等於本店</div></div><div /></div>
          )}
          {!hasPos && alerts.length === 0 && <div className="alert info"><InfoIcon /><div className="d">本月還沒有 POS 資料，匯入後會檢查同一人兩個員編、支援店毛利、沒有毛利或目標的人。</div><div /></div>}
        </fieldset>
      </section>

      <section className="card">
        <div className="card-head">
          <h2>{Number(month.slice(5))} 月名冊</h2>
          <div className="row">
            {status && <span className={`saving${pending ? " busy" : ""}`} style={status.ok ? undefined : { color: "var(--bad-text)" }}><i />{status.text}</span>}
            <input className="input" placeholder="搜尋姓名或員編" value={query} onChange={(e) => setQuery(e.target.value)} style={{ width: 170, height: 34 }} />
            <button className="btn sm" onClick={() => setOpen(allOpen ? new Set() : new Set(groups.map((g) => g.key)))}>{allOpen ? "全部收合" : "全部展開"}</button>
            {!readOnly && <button className="btn sm primary" onClick={() => setAdding((v) => !v)}>＋ 新增人員</button>}
          </div>
        </div>

        {adding && !readOnly && <AddForm month={month} stores={editStores} onDone={() => setAdding(false)} run={run} />}

        <fieldset className="ro table-wrap" disabled={readOnly}>
          <table style={{ minWidth: 1080 }}>
            <thead><tr>
              <th>員編</th><th>姓名</th><th>職稱</th><th>主要班別</th><th>本店</th><th className="c">考核</th>
              <th className="r">個人月毛利目標</th><th className="c">計獎</th><th className="r">本月跨店毛利</th><th className="r">達成率</th><th></th>
            </tr></thead>
            <tbody>
              {groups.map((g) => {
                const list = g.people.filter(match);
                if (q && !list.length) return null;
                const isOpen = !!q || open.has(g.key);
                const el = g.people.filter((p) => p.eligible);
                const tgt = el.reduce((a, p) => a + (p.target ?? 0), 0);
                const hit = el.filter((p) => (p.achievement ?? 0) >= 1).length;
                return (
                  <FragmentRows key={g.key}>
                    <tr className="group clickable" onClick={() => setOpen((s) => { const n = new Set(s); if (n.has(g.key)) n.delete(g.key); else n.add(g.key); return n; })}>
                      <td colSpan={6}>
                        <span className="chev">{isOpen ? "▾" : "▸"}</span>
                        <span className="store-cell">{g.code && <span>{g.code}</span>}<b>{g.title}</b></span>
                      </td>
                      <td className="r num muted small">{g.code ? <>目標合計 <b style={{ color: "var(--ink)" }}>{fmtInt(tgt)}</b></> : ""}</td>
                      <td colSpan={4} className="muted small">
                        {g.people.length} 人{g.code ? `・計獎 ${el.length} 人${hasPos ? `・個人達標 ${hit}／${el.length}` : ""}` : "・可能是督導、支援人員、離職人員"}
                      </td>
                    </tr>
                    {isOpen && list.map((p) => <PersonRow key={p.id} p={p} stores={editStores.some((s) => s.id === p.storeId) || p.storeId == null ? editStores : [...editStores, ...stores.filter((s) => s.id === p.storeId)]} save={save} run={run} month={month} />)}
                  </FragmentRows>
                );
              })}
            </tbody>
          </table>
        </fieldset>
        {gone.length > 0 && (
          <div className="muted small" style={{ marginTop: 10 }}>
            已離職、不在 {Number(month.slice(5))} 月名冊，但本月還有獎金或 POS 業績（會列在獎金頁的「沒有本店，不領團體獎金」）：
            {gone.map((p) => `${p.name}（${p.code}，${shortDate(p.leftOn!)} 離職）`).join("、")}
          </div>
        )}
        <datalist id="titles">{TITLES.map((t) => <option key={t} value={t} />)}</datalist>
        <datalist id="shifts">{SHIFTS.map((t) => <option key={t} value={t} />)}</datalist>
      </section>
    </>
  );
}

/** "2026-11-15" → "11/15" */
const shortDate = (d: string) => `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`;

function FragmentRows({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function Stat({ label, value, unit, bad }: { label: string; value: number | string; unit: string; bad?: boolean }) {
  return (
    <div className="card tile" style={{ padding: "10px 16px", minWidth: 140 }}>
      <span className="label" style={{ fontSize: 12.5 }}>{label}</span>
      <span className="value num" style={{ fontSize: 22, color: bad ? "var(--bad-text)" : undefined }}>{value}<small>{unit}</small></span>
    </div>
  );
}

function PersonRow({ p, stores, save, run, month }: {
  p: PersonFig; stores: Store[]; save: (p: PersonFig, patch: PersonPatch) => void;
  run: (fn: () => Promise<{ ok: boolean; error?: string }>, ok?: string) => void; month: string;
}) {
  const others = p.byStore.filter((b) => b.storeId !== p.storeId);
  return (
    <tr className={p.needsReview ? "warnrow" : undefined}>
      <td className="code num">{p.code}{p.aliases.length > 0 && <div className="faint" style={{ fontSize: 11 }}>＋{p.aliases.join("、")}</div>}</td>
      <td>
        <input className="cell-input" defaultValue={p.name} key={p.name} style={{ width: 84, fontWeight: 600 }}
          onBlur={(e) => { if (e.target.value !== p.name) run(() => renameEmployee(p.id, e.target.value)); }} />
      </td>
      <td><input className="cell-input" list="titles" defaultValue={p.title ?? ""} key={`t${p.title}`} style={{ width: 96 }} placeholder="未填"
        onBlur={(e) => { if (e.target.value !== (p.title ?? "")) save(p, { title: e.target.value || null }); }} /></td>
      <td><input className="cell-input" list="shifts" defaultValue={p.shift ?? ""} key={`s${p.shift}`} style={{ width: 80 }} placeholder="未填"
        onBlur={(e) => { if (e.target.value !== (p.shift ?? "")) save(p, { shift: e.target.value || null }); }} /></td>
      <td>
        <select className="cell-input" value={p.storeId ?? ""} style={{ width: 104 }} onChange={(e) => save(p, { store_id: e.target.value ? Number(e.target.value) : null })}>
          <option value="">督導／支援</option>
          {stores.map((s) => <option key={s.id} value={s.id}>{s.code} {s.name}</option>)}
        </select>
      </td>
      <td className="c">
        <select className="cell-input" value={p.level} style={{ width: 70 }} onChange={(e) => save(p, { level: Number(e.target.value) })}>
          {LEVELS.map((l, i) => <option key={i} value={i}>{l}</option>)}
        </select>
        {p.ratioOverride != null && <div className="faint" style={{ fontSize: 11 }}>比例 {fmtPct(p.ratioOverride, 0)}</div>}
      </td>
      <td className="r">
        <input className="cell-input r" defaultValue={p.target == null ? "" : String(p.target)} key={`g${p.target}`} style={{ width: 104 }} placeholder="不設定" inputMode="numeric"
          onBlur={(e) => {
            const v = e.target.value.replace(/[,\s]/g, "");
            const n = v === "" ? null : Number(v);
            if (n !== p.target && (n == null || Number.isFinite(n))) save(p, { target: n });
          }} />
      </td>
      <td className="c">
        <button className="switch" role="switch" aria-checked={p.eligible} aria-label="計獎" onClick={() => save(p, { eligible: !p.eligible })} />
      </td>
      <td className="r num">
        {p.hasPos ? fmtInt(p.crossGp) : <span className="faint">—</span>}
        {others.length > 0 && <div className="faint" style={{ fontSize: 11 }}>含支援 {fmtInt(others.reduce((a, b) => a + b.gp, 0))}</div>}
      </td>
      <td className="r num">{p.achievement == null ? <span className="faint">—</span> : <span className={p.achievement >= 1 ? "up" : "down"}>{fmtPct(p.achievement)}</span>}</td>
      <td className="r">
        {p.leftOn ? (
          <span className="small" style={{ whiteSpace: "nowrap" }}>
            <span className="tag">{shortDate(p.leftOn)} 離職</span>{" "}
            <button className="btn sm" title="取消離職" onClick={() => { if (confirm(`取消 ${p.name} 的離職標記？`)) run(() => markLeft(p.id, null), "已取消離職"); }}>取消</button>
          </span>
        ) : (
        <button className="btn sm" title="標記離職"
          onClick={() => {
            const d = prompt(`${p.name} 的離職日（YYYY-MM-DD）。離職日之後的月份不會再出現在名冊。`, `${month}-${new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0).getDate()}`);
            if (d) run(() => markLeft(p.id, d), "已標記離職");
          }}>離職</button>
        )}
      </td>
    </tr>
  );
}

function AlertRow({ a, month, stores, run, storeName }: {
  a: Alert; month: string; stores: Store[]; storeName: (id: number | null) => string;
  run: (fn: () => Promise<{ ok: boolean; error?: string }>, ok?: string) => void;
}) {
  const dismiss = (text = "已處理") => run(() => dismissAlert(month, a.key), text);
  if (a.type === "duplicate") {
    return <DuplicateAlert a={a} month={month} run={run} dismiss={dismiss} />;
  }
  const p = a.person;
  let t = "", d = "", btns: React.ReactNode = null;
  if (a.type === "new") {
    t = `POS 出現名冊沒有的員編：${p.name}（${p.code}）`;
    d = `已自動加入名冊（先不計獎），暫定本店 ${storeName(p.storeId)}，跨店毛利 ${fmtInt(p.crossGp)}。如果是正式人員，請補上職稱、階數、個人目標並打開計獎；督導或支援請把本店改成「督導／支援」。`;
    btns = <button className="btn sm" onClick={() => dismiss("已確認")}>資料已確認</button>;
  } else if (a.type === "nopos") {
    t = `計獎人員本月沒有 POS 毛利：${p.name}（${storeName(p.storeId)}）`;
    d = "若已離職或留職停薪，請標記離職或關閉計獎";
    btns = (
      <>
        <button className="btn sm" onClick={() => { const dt = prompt("離職日（YYYY-MM-DD）", `${month}-01`); if (dt) run(() => markLeft(p.id, dt), "已標記離職"); }}>標記離職</button>
        <button className="btn sm" onClick={() => dismiss("已確認")}>已確認</button>
      </>
    );
  } else if (a.type === "notarget") {
    t = `有毛利但沒有個人目標：${p.name}（${storeName(p.storeId)}）`;
    d = `跨店毛利 ${fmtInt(p.crossGp)}，沒有目標就無法計算團體獎金。請在下方名冊填目標，或關閉計獎。`;
    btns = <button className="btn sm" onClick={() => dismiss("已確認")}>不需要目標</button>;
  } else if (a.type === "support") {
    t = `毛利額比較高在其他門市，是否有調店？${p.name}`;
    d = `本店 ${a.home.name} 毛利 ${fmtInt(a.home.gp)}／${a.other.name} 毛利 ${fmtInt(a.other.gp)}。他是哪間店的人？按「${a.home.name}店」＝已調店到${a.home.name}；按「${a.other.name}店」＝是${a.other.name}的人來${a.home.name}支援。`;
    btns = (
      <>
        <button className="btn sm primary" title={`已調店到${a.home.name}`}
          onClick={() => run(() => answerSupport(month, p.id, a.home.id), `已記錄：調店到${a.home.name}`)}>{a.home.name}店</button>
        <button className="btn sm" title={`${a.other.name}的人，來${a.home.name}支援`}
          onClick={() => run(() => answerSupport(month, p.id, a.other.id), `已記錄：${a.other.name}來支援`)}>{a.other.name}店</button>
      </>
    );
  }
  return <div className="alert"><WarnIcon /><div><div className="t">{t}</div><div className="d">{d}</div></div><div className="btns">{btns}</div></div>;
}

function DuplicateAlert({ a, month, run, dismiss }: {
  a: Extract<Alert, { type: "duplicate" }>; month: string;
  run: (fn: () => Promise<{ ok: boolean; error?: string }>, ok?: string) => void; dismiss: (t?: string) => void;
}) {
  const [keep, setKeep] = useState(a.people[0].id);
  const total = a.people.reduce((s, p) => s + p.gp, 0);
  return (
    <div className="alert">
      <WarnIcon />
      <div>
        <div className="t">同一姓名有兩個員編：{a.name}{a.people[0].store ? `（${a.people[0].store}）` : ""}</div>
        <div className="d">{a.people.map((p) => `${p.code} 毛利 ${fmtInt(p.gp)}`).join(" ／ ")}・合併後跨店毛利 {fmtInt(total)}；之後 POS 再出現其他員編也會自動併入</div>
      </div>
      <div className="btns">
        <select className="select" value={keep} onChange={(e) => setKeep(Number(e.target.value))} style={{ height: 30, fontSize: 13 }}>
          {a.people.map((p) => <option key={p.id} value={p.id}>保留員編 {p.code}</option>)}
        </select>
        <button className="btn sm primary" onClick={() => run(() => mergeEmployees(month, keep, a.people.map((p) => p.id)), "已合併")}>合併為同一人</button>
        <button className="btn sm" onClick={() => dismiss("已標示不是同一人")}>不是同一人</button>
      </div>
    </div>
  );
}

function AddForm({ month, stores, onDone, run }: { month: string; stores: Store[]; onDone: () => void; run: (fn: () => Promise<{ ok: boolean; error?: string }>, ok?: string) => void }) {
  const [f, setF] = useState({ code: "", name: "", storeId: "", title: "", shift: "", level: "1", target: "", eligible: true });
  const set = (k: string, v: string | boolean) => setF((x) => ({ ...x, [k]: v }));
  return (
    <div className="notice" style={{ marginBottom: 12, display: "grid", gap: 8 }}>
      <b>新增人員（{Number(month.slice(5))} 月起）</b>
      <div className="row">
        <input className="input" placeholder="員編，例如 FK1300" value={f.code} onChange={(e) => set("code", e.target.value)} style={{ width: 150 }} />
        <input className="input" placeholder="姓名" value={f.name} onChange={(e) => set("name", e.target.value)} style={{ width: 110 }} />
        <select className="select" value={f.storeId} onChange={(e) => set("storeId", e.target.value)}>
          <option value="">督導／支援（無本店）</option>
          {stores.map((s) => <option key={s.id} value={s.id}>{s.code} {s.name}</option>)}
        </select>
        <input className="input" list="titles" placeholder="職稱" value={f.title} onChange={(e) => set("title", e.target.value)} style={{ width: 100 }} />
        <input className="input" list="shifts" placeholder="班別" value={f.shift} onChange={(e) => set("shift", e.target.value)} style={{ width: 90 }} />
        <select className="select" value={f.level} onChange={(e) => set("level", e.target.value)}>{LEVELS.map((l, i) => <option key={i} value={i}>{l}</option>)}</select>
        <input className="input" placeholder="個人目標" value={f.target} onChange={(e) => set("target", e.target.value)} style={{ width: 110 }} inputMode="numeric" />
        <label className="row small" style={{ gap: 4 }}><input type="checkbox" checked={f.eligible} onChange={(e) => set("eligible", e.target.checked)} />計獎</label>
        <button className="btn primary sm" onClick={() => {
          run(() => addPerson(month, {
            code: f.code, name: f.name, storeId: f.storeId ? Number(f.storeId) : null, title: f.title, shift: f.shift,
            level: Number(f.level), target: f.target ? Number(f.target.replace(/,/g, "")) : null, eligible: f.eligible,
          }), "已新增");
          onDone();
        }}>新增</button>
        <button className="btn sm" onClick={onDone}>取消</button>
      </div>
    </div>
  );
}
