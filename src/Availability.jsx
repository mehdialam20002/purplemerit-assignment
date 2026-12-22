import React, { useState } from 'react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const INITIAL = {
  Monday: [['10:00 AM', '1:00 PM'], ['3:00 PM', '6:00 PM']],
  Tuesday: [['10:00 AM', '1:00 PM'], ['2:00 PM', '6:00 PM']],
  Wednesday: [['10:00 AM', '6:00 PM']],
  Thursday: [['11:00 AM', '1:00 PM'], ['2:00 PM', '6:00 PM']],
  Friday: [['10:00 AM', '4:00 PM']],
  Saturday: [['11:00 AM', '2:00 PM']],
  Sunday: [],
};
const TIMES = [];
for (let h = 6; h <= 22; h++) {
  for (const m of ['00', '30']) {
    const hr = h % 12 === 0 ? 12 : h % 12;
    TIMES.push(`${hr}:${m} ${h < 12 ? 'AM' : 'PM'}`);
  }
}
const toMin = (t) => {
  const [time, ap] = t.split(' ');
  let [h, m] = time.split(':').map(Number);
  if (ap === 'PM' && h !== 12) h += 12;
  if (ap === 'AM' && h === 12) h = 0;
  return h * 60 + m;
};

export default function Availability({ onBack, toast }) {
  const [hours, setHours] = useState(INITIAL);
  const [enabled, setEnabled] = useState(() => Object.fromEntries(DAYS.map((d) => [d, INITIAL[d].length > 0])));
  const [editing, setEditing] = useState(null); // {day, idx}
  const [copyFor, setCopyFor] = useState(null);
  const [copyTargets, setCopyTargets] = useState([]);
  const [unavail, setUnavail] = useState([{ range: 'OCT 15 – 18', note: 'Travelling' }]);
  const [showUnavail, setShowUnavail] = useState(false);
  const [uStart, setUStart] = useState('2026-10-20');
  const [uEnd, setUEnd] = useState('2026-10-22');
  const [uNote, setUNote] = useState('');
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showLeave, setShowLeave] = useState(false);
  const [barter, setBarter] = useState(true);
  const [rules, setRules] = useState({ break: '15 minutes', notice: '24 hours', window: '30 days' });

  const mutate = (fn) => { fn(); setDirty(true); };

  const toggleDay = (day, on) => mutate(() => {
    setEnabled({ ...enabled, [day]: on });
    if (on && hours[day].length === 0) setHours({ ...hours, [day]: [['10:00 AM', '4:00 PM']] });
  });

  const addSlot = (day) => mutate(() => {
    const slots = [...hours[day], ['6:00 PM', '8:00 PM']];
    setHours({ ...hours, [day]: slots });
    setEditing({ day, idx: slots.length - 1 });
  });

  const removeSlot = (day, idx) => mutate(() =>
    setHours({ ...hours, [day]: hours[day].filter((_, i) => i !== idx) }));

  const setSlotTime = (day, idx, which, value) => mutate(() => {
    const slots = hours[day].map((s, i) => (i === idx ? (which === 0 ? [value, s[1]] : [s[0], value]) : s));
    setHours({ ...hours, [day]: slots });
  });

  // times already used by other slots that day (greyed in dropdown)
  const inUse = (day, exceptIdx) => {
    const used = new Set();
    hours[day].forEach(([a, b], i) => {
      if (i === exceptIdx) return;
      TIMES.forEach((t) => { if (toMin(t) >= toMin(a) && toMin(t) < toMin(b)) used.add(t); });
    });
    return used;
  };

  const applyCopy = () => {
    mutate(() => {
      const next = { ...hours };
      const nextEnabled = { ...enabled };
      copyTargets.forEach((d) => { next[d] = hours[copyFor].map((s) => [...s]); nextEnabled[d] = enabled[copyFor]; });
      setHours(next); setEnabled(nextEnabled);
    });
    setCopyFor(null); setCopyTargets([]);
    toast('✓ Hours copied');
  };

  const save = () => {
    setSaving(true);
    setTimeout(() => { setSaving(false); setDirty(false); toast('✓ Availability saved'); }, 900);
  };

  const leave = () => { if (dirty) setShowLeave(true); else onBack(); };

  const fmtDate = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase();

  return (
    <div>
      <button className="copy-btn" onClick={leave} style={{ fontSize: 15 }}>← Bookings</button>
      <div className="avail-head">
        <div>
          <h1 style={{ marginTop: 10 }}>Availability</h1>
          <p className="sub">Set when fans and brands can book 1:1 calls with you.</p>
          <span className="tz-pill">🌐 Asia/Kolkata (IST)</span>
        </div>
        <button className="btn btn-black btn-sm" style={{ width: 'auto', padding: '12px 24px' }}
          disabled={saving || !dirty} onClick={save}>
          {saving ? 'Saving…' : 'Save availability'}
        </button>
      </div>

      <div className="section-label">WEEKLY HOURS</div>
      {DAYS.map((day) => (
        <div className="day-row" key={day}>
          <label className="day-name">
            <input type="checkbox" checked={enabled[day]} onChange={(e) => toggleDay(day, e.target.checked)} />
            {day}
          </label>
          <div className="slots">
            {!enabled[day] && <span style={{ color: 'var(--muted)', fontSize: 14, paddingTop: 8 }}>Unavailable</span>}
            {enabled[day] && hours[day].map(([a, b], idx) => (
              <div className="slot-row" key={idx}>
                {editing?.day === day && editing?.idx === idx ? (
                  <>
                    <select className="time-select" value={a} onChange={(e) => setSlotTime(day, idx, 0, e.target.value)}>
                      {TIMES.map((t) => <option key={t} disabled={inUse(day, idx).has(t)}>{t}</option>)}
                    </select>
                    <span style={{ color: 'var(--muted)' }}>–</span>
                    <select className="time-select" value={b} onChange={(e) => setSlotTime(day, idx, 1, e.target.value)}>
                      {TIMES.map((t) => <option key={t} disabled={inUse(day, idx).has(t)}>{t}</option>)}
                    </select>
                    <button className="btn btn-black btn-sm" onClick={() => setEditing(null)}>Done</button>
                  </>
                ) : (
                  <>
                    <button className="time-pill" onClick={() => setEditing({ day, idx })}>{a} – {b}</button>
                    <button className="icon-btn" aria-label="Remove hours" onClick={() => removeSlot(day, idx)}>×</button>
                  </>
                )}
              </div>
            ))}
          </div>
          {enabled[day] && (
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', position: 'relative' }}>
              <button className="icon-btn" aria-label="Add hours" onClick={() => addSlot(day)}>+</button>
              <button className="copy-btn" onClick={() => { setCopyFor(copyFor === day ? null : day); setCopyTargets([]); }}>Copy</button>
              {copyFor === day && (
                <div className="copy-pop">
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>Copy {day} hours to</div>
                  {DAYS.filter((d) => d !== day).map((d) => (
                    <label key={d}>
                      <input type="checkbox" checked={copyTargets.includes(d)}
                        onChange={(e) => setCopyTargets(e.target.checked ? [...copyTargets, d] : copyTargets.filter((x) => x !== d))} />
                      {d}
                    </label>
                  ))}
                  <button className="btn btn-black btn-sm" style={{ width: '100%', marginTop: 10 }}
                    disabled={!copyTargets.length} onClick={applyCopy}>Apply</button>
                </div>
              )}
            </div>
          )}
        </div>
      ))}

      <div className="sage-note">
        🌱 Fans only see open slots inside these hours. Existing bookings are never moved when you change your availability.
      </div>

      <div className="section-label">UNAVAILABLE DAYS</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        {unavail.map((u, i) => (
          <span className="unavail-chip" key={i}>
            {u.range}{u.note ? ` · ${u.note}` : ''}
            <button className="icon-btn" style={{ width: 24, height: 24, fontSize: 13 }} aria-label="Remove"
              onClick={() => mutate(() => setUnavail(unavail.filter((_, j) => j !== i)))}>×</button>
          </span>
        ))}
        <button className="btn btn-outline btn-sm" style={{ width: 'auto' }} onClick={() => setShowUnavail(true)}>+ Add unavailable days</button>
      </div>

      <div className="section-label">BOOKING RULES</div>
      {[
        ['break', 'Break between calls', 'Buffer time after every call', ['No break', '15 minutes', '30 minutes', '1 hour']],
        ['notice', 'Minimum notice', 'How far ahead fans must book', ['1 hour', '12 hours', '24 hours', '48 hours']],
        ['window', 'Book up to', 'How far in advance your calendar opens', ['7 days', '14 days', '30 days', '60 days']],
      ].map(([key, label, desc, opts]) => (
        <div className="rule-row" key={key}>
          <div><div style={{ fontWeight: 700 }}>{label}</div><div className="muted">{desc}</div></div>
          <select className="time-select" value={rules[key]}
            onChange={(e) => mutate(() => setRules({ ...rules, [key]: e.target.value }))}>
            {opts.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      ))}

      <div className="ai-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 17 }}>Barter bookings</div>
          <p style={{ color: '#43503F', fontSize: 14, marginTop: 4, maxWidth: 520 }}>
            Let brands book you with products or services instead of cash. You approve every barter request before it's confirmed.
          </p>
        </div>
        <button className={`toggle ${barter ? 'on' : ''}`} aria-label="Toggle barter bookings"
          onClick={() => mutate(() => setBarter(!barter))} />
      </div>

      {showUnavail && (
        <div className="modal-bg">
          <div className="modal">
            <h3>Add unavailable days</h3>
            <p className="muted">No one will be able to book you on these dates.</p>
            <div className="two-col">
              <div>
                <div className="field-label"><span>From</span></div>
                <input className="input" type="date" value={uStart} onChange={(e) => setUStart(e.target.value)} />
              </div>
              <div>
                <div className="field-label"><span>To</span></div>
                <input className="input" type="date" value={uEnd} onChange={(e) => setUEnd(e.target.value)} />
              </div>
            </div>
            <div style={{ height: 14 }} />
            <div className="field-label"><span>Note (optional)</span></div>
            <input className="input" placeholder="Travelling" value={uNote} onChange={(e) => setUNote(e.target.value)} />
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button className="btn btn-outline" onClick={() => setShowUnavail(false)}>Cancel</button>
              <button className="btn btn-black" onClick={() => {
                mutate(() => setUnavail([...unavail, { range: `${fmtDate(uStart)} – ${fmtDate(uEnd).split(' ')[1]}`, note: uNote.trim() }]));
                setShowUnavail(false); toast('✓ Unavailable days added');
              }}>Add days</button>
            </div>
          </div>
        </div>
      )}

      {showLeave && (
        <div className="modal-bg">
          <div className="modal">
            <h3>Unsaved changes</h3>
            <p className="muted">You have unsaved availability changes. Save them before leaving?</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-outline" onClick={() => { setShowLeave(false); onBack(); }}>Discard</button>
              <button className="btn btn-black" onClick={() => { setShowLeave(false); save(); setTimeout(onBack, 950); }}>Save changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
