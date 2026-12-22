import React, { useState } from 'react';
import Availability from './Availability.jsx';

const INITIAL_REQUESTS = [
  {
    id: 'priya', name: 'Priya Sharma', initials: 'PS', color: '#E8590C',
    type: 'Video call', duration: '30 min', price: '₹1,500', respondIn: '22h',
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    warning: 'Heads up: another fan has requested this same slot. Accepting Priya will auto-decline the other request.',
    topic: 'Career switch into product design — portfolio review',
    note: 'Hi Aanya! I have been following your work for a year. I would love your honest feedback on my portfolio before I apply to product roles.',
  },
  {
    id: 'rohan', name: 'Rohan Mehta', initials: 'RM', color: '#2F6FED',
    type: 'Voice call', duration: '15 min', price: '₹800', respondIn: '40h',
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    topic: 'Quick questions on starting a fitness page',
    note: 'Just starting out with content. Want to understand what worked for you in the first 90 days.',
  },
];

const UPCOMING = [
  { id: 'kabir', name: 'Kabir Singh', initials: 'KS', color: '#5B2EE5', type: 'Video call · 30 min', when: 'Today · 5:00 – 5:30 PM', starts: 'Starts in 42 min', price: '₹1,500' },
  { id: 'sana', name: 'Sana Iqbal', initials: 'SI', color: '#1F9D55', type: 'Video call · 15 min', when: 'Tomorrow · 10:00 – 10:15 AM', starts: 'Starts in 18h', price: '₹800' },
  { id: 'vikram', name: 'Vikram Rao', initials: 'VR', color: '#B54708', type: 'Voice call · 30 min', when: 'Sat, Oct 10 · 12:00 – 12:30 PM', starts: 'Starts in 3d', price: '₹1,200' },
];

const DECLINE_REASONS = [
  'I am unavailable at this time',
  'This topic is not a fit for me',
  'I need more information first',
  'Other',
];

export default function Dashboard({ user, firstTime }) {
  const [page, setPage] = useState(firstTime ? 'intro' : 'bookings');
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [upcoming, setUpcoming] = useState(UPCOMING);
  const [detail, setDetail] = useState(null);
  const [declining, setDeclining] = useState(null);
  const [reason, setReason] = useState(DECLINE_REASONS[0]);
  const [allowRebook, setAllowRebook] = useState(true);
  const [toast, setToast] = useState(null); // {msg, undo}
  const [notifs, setNotifs] = useState([]);
  const [joinState, setJoinState] = useState('before'); // before | soon | live
  const username = user?.username || 'aanya';

  const showToast = (msg, undo) => {
    setToast({ msg, undo });
    setTimeout(() => setToast((t) => (t?.msg === msg ? null : t)), 6000);
  };
  const notify = (title, body) => {
    const id = Date.now() + Math.random();
    setNotifs((n) => [...n, { id, title, body }]);
    setTimeout(() => setNotifs((n) => n.filter((x) => x.id !== id)), 7000);
  };

  const accept = (req) => {
    setRequests(requests.filter((r) => r.id !== req.id));
    setUpcoming([{ id: req.id, name: req.name, initials: req.initials, color: req.color,
      type: `${req.type} · ${req.duration}`, when: req.when, starts: 'Confirmed', price: req.price }, ...upcoming]);
    setDetail(null);
    showToast(`✓ Accepted · ${req.name} is confirmed for ${req.when.split('·')[0].trim()}`);
    notify('Booking confirmed', `${req.name} has been notified and added to your calendar.`);
  };

  const decline = () => {
    const req = declining;
    const prev = requests;
    setRequests(requests.filter((r) => r.id !== req.id));
    setDeclining(null); setDetail(null);
    showToast(`✓ Request declined · ${req.name.split(' ')[0]} is refunded ${req.price}`,
      () => setRequests(prev));
  };

  const cycleJoin = () => {
    const next = joinState === 'before' ? 'soon' : joinState === 'soon' ? 'live' : 'before';
    setJoinState(next);
    if (next === 'soon') notify('Your call starts in 10 minutes', 'Kabir Singh · Video call · 30 min. You can join the waiting room now.');
    if (next === 'live') notify('🔴 Kabir Singh has joined', 'Your call is live. Join now to start.');
  };

  const sideItem = (icon, label, active, badge) => (
    <button key={label} className={`side-item ${active ? 'active' : ''}`}
      onClick={() => { if (label === 'Bookings') setPage('bookings'); else showToast(`${label} is outside this assignment demo.`); }}>
      <span>{icon}</span>{label}
      {badge && <span className="side-badge">{badge}</span>}
    </button>
  );

  return (
    <div className="dash">
      <aside className="sidebar">
        <div className="logo">Creators.app</div>
        <div className="side-label">YOUR WEBSITE</div>
        <div className="side-site">
          <span className="mini-avatar">AK</span>
          <span>
            <span style={{ display: 'block', fontWeight: 700, fontSize: 14 }}>Aanya Kapoor</span>
            <span style={{ display: 'block', color: 'var(--muted)', fontSize: 12.5 }}>creators.app/{username}</span>
          </span>
        </div>
        <div className="side-label">OVERVIEW</div>
        {sideItem('🏠', 'Home')}
        {sideItem('📅', 'Bookings', page !== 'intro')}
        {sideItem('💬', 'Messages')}
        {sideItem('📊', 'Analytics')}
        <div className="side-label">MAIN</div>
        {sideItem('🤝', 'Brands & Work', false, 3)}
        {sideItem('🤖', 'DM Automation')}
        {sideItem('🗓', 'Scheduling Posts')}
        <div className="side-label">MORE</div>
        {sideItem('👛', 'Wallet & Earnings')}
        {sideItem('🎓', 'Learn & Earn')}
        <div className="side-bottom">
          <div className="side-site">
            <span className="mini-avatar" style={{ background: 'linear-gradient(135deg,#FFB86B,#FF7A59)' }}>KD</span>
            <span>
              <span style={{ display: 'block', fontWeight: 700, fontSize: 14 }}>Karina Dang</span>
              <span style={{ display: 'block', color: 'var(--muted)', fontSize: 12.5 }}>Creator manager</span>
            </span>
          </div>
        </div>
      </aside>

      <main className="main">
        {page === 'availability' ? (
          <Availability onBack={() => setPage('bookings')} toast={(m) => showToast(m)} />
        ) : page === 'intro' ? (
          <>
            <div className="hero-intro">
              <h2>Take 1:1 calls with your fans and brands</h2>
              <p style={{ color: 'var(--muted)', margin: '14px 0 26px', maxWidth: 540, fontSize: 16 }}>
                Set your availability and price once. Fans book, pay upfront, and you just show up — we handle reminders, links and refunds.
              </p>
              <button className="btn btn-black btn-sm" style={{ width: 'auto', padding: '13px 30px' }} onClick={() => setPage('bookings')}>Get started</button>
            </div>
            <div className="step-grid">
              {[
                ['Set availability & pricing', 'Choose your weekly hours and what a 15 or 30 minute call costs.'],
                ['Share your booking page', 'Put creator.link/' + username + ' in your bio. Fans pick a slot and pay.'],
                ['Accept & join the call', 'Approve requests, then join from here — no extra apps needed.'],
              ].map(([t, d], i) => (
                <div className="step-card" key={t}>
                  <div className="step-num">{i + 1}</div>
                  <div style={{ fontWeight: 800, fontSize: 16.5 }}>{t}</div>
                  <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 6 }}>{d}</p>
                </div>
              ))}
            </div>
            <button className="btn btn-outline" style={{ width: 'auto', padding: '12px 26px' }} onClick={() => setPage('availability')}>
              Set availability first →
            </button>
          </>
        ) : (
          <>
            <div className="page-head">
              <div>
                <h1>Bookings</h1>
                <p className="sub">1:1 calls with your fans and brands.</p>
              </div>
              <button className="btn btn-outline btn-sm" style={{ width: 'auto', padding: '11px 20px' }}
                onClick={() => setPage('availability')}>Availability &amp; pricing</button>
            </div>

            <div className="stat-grid">
              {[
                ['₹18,400', 'Earned this month'],
                [String(requests.length), 'Requests waiting'],
                [String(upcoming.length), 'Upcoming calls'],
                ['4.9 ★', 'Average rating'],
              ].map(([num, lbl]) => (
                <div className="stat-card" key={lbl}><div className="num">{num}</div><div className="lbl">{lbl}</div></div>
              ))}
            </div>

            <div className="section-label">NEEDS YOUR RESPONSE · {requests.length}</div>
            {requests.length === 0 && (
              <div className="req-card" style={{ textAlign: 'center', color: 'var(--muted)' }}>
                🎉 All caught up. New requests will appear here.
              </div>
            )}
            {requests.map((r) => (
              <div className="req-card" key={r.id}>
                <div className="req-top">
                  <span className="person-avatar" style={{ background: r.color }}>{r.initials}</span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 17 }}>{r.name}</div>
                    <div className="req-meta">{r.type} · {r.duration} · <b style={{ color: 'var(--ink)' }}>{r.price}</b></div>
                    <div className="req-meta">{r.when}</div>
                  </div>
                  <span className="respond-pill">⏳ Respond in {r.respondIn}</span>
                </div>
                {r.warning && <div className="warn-note">⚠ {r.warning}</div>}
                <div className="req-actions">
                  <button className="btn btn-decline" onClick={() => setDeclining(r)}>Decline</button>
                  <button className="btn btn-black" style={{ width: 'auto' }} onClick={() => accept(r)}>Accept</button>
                  <button className="btn btn-outline" style={{ width: 'auto' }} onClick={() => setDetail(r)}>View details</button>
                </div>
              </div>
            ))}

            <div className="dark-card">
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '.08em', color: '#A8ADA8' }}>NEXT CALL</div>
                <div style={{ fontSize: 21, fontWeight: 800, marginTop: 6 }}>Kabir Singh · Video call</div>
                <div className="muted">Today · 5:00 – 5:30 PM · 30 min · ₹1,500 paid</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                {joinState === 'live' ? (
                  <button className="btn btn-red" style={{ width: 'auto', padding: '13px 28px' }}
                    onClick={() => showToast('Opening your call room… (demo)')}>🔴 Live · Join now</button>
                ) : (
                  <button className="btn" style={{ width: 'auto', padding: '13px 28px', background: joinState === 'soon' ? '#fff' : '#2C2C2C', color: joinState === 'soon' ? '#111' : '#8A908A' }}
                    disabled={joinState === 'before'}
                    onClick={() => showToast('You are in the waiting room. Kabir will be let in at 5:00 PM.')}>
                    Join call
                  </button>
                )}
                <div style={{ fontSize: 12.5, color: '#A8ADA8', marginTop: 9 }}>
                  {joinState === 'before' && 'Join opens 10 min before the call'}
                  {joinState === 'soon' && 'Starts in 10 min — waiting room open'}
                  {joinState === 'live' && 'Kabir is waiting for you'}
                </div>
                <button onClick={cycleJoin} style={{ background: 'none', border: 'none', color: '#B9A5FF', fontWeight: 700, fontSize: 12.5, marginTop: 6 }}>
                  Demo: simulate time →
                </button>
              </div>
            </div>

            <div className="ai-card">
              <div style={{ fontWeight: 800, fontSize: 17 }}>🤖 Your AI agent is pitching brands</div>
              <p style={{ color: '#43503F', fontSize: 14, marginTop: 5 }}>
                While you take fan calls, your agent is in conversation with 2 brands about paid collaborations.
              </p>
              <div className="brand-chips">
                <span className="brand-chip">Zomato · Replied</span>
                <span className="brand-chip">Lenskart · In talks</span>
              </div>
            </div>

            <div className="section-label">UPCOMING · {upcoming.length}</div>
            {upcoming.map((u) => (
              <div className="up-row" key={u.id}>
                <span className="person-avatar" style={{ background: u.color, width: 46, height: 46, fontSize: 15 }}>{u.initials}</span>
                <div>
                  <div style={{ fontWeight: 700 }}>{u.name}</div>
                  <div className="req-meta">{u.type} · {u.when} · {u.price}</div>
                </div>
                <span className={`starts-pill ${u.starts === 'Starts in 42 min' && joinState === 'live' ? 'live' : ''}`}>
                  {u.starts === 'Starts in 42 min' && joinState === 'live' ? '🔴 Live now' : u.starts}
                </span>
              </div>
            ))}
          </>
        )}
      </main>

      {page === 'bookings' && (
        <div className="floating-pill">
          <span>Your booking page <b>creator.link/{username === 'aanya' ? 'aisha' : username}</b></span>
          <button onClick={() => { navigator.clipboard?.writeText(`https://creator.link/${username}`); showToast('✓ Booking link copied'); }}>Copy</button>
          <button onClick={() => showToast('Your public booking page opens here. (demo)')}>Open</button>
        </div>
      )}

      <div className="notif-stack">
        {notifs.map((n) => (
          <div className="notif" key={n.id}><b>{n.title}</b>{n.body}</div>
        ))}
      </div>

      {detail && (
        <div className="side-panel">
          <button className="back-btn" onClick={() => setDetail(null)}>✕</button>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 8 }}>
            <span className="person-avatar" style={{ background: detail.color, width: 60, height: 60, fontSize: 20 }}>{detail.initials}</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: 20 }}>{detail.name}</div>
              <div className="req-meta">{detail.type} · {detail.duration}</div>
            </div>
          </div>
          <div className="detail-row"><span>When</span><b>{detail.when}</b></div>
          <div className="detail-row"><span>Price paid</span><b>{detail.price}</b></div>
          <div className="detail-row"><span>Respond within</span><b>{detail.respondIn}</b></div>
          <div className="detail-row"><span>Topic</span><b style={{ textAlign: 'right', maxWidth: 240 }}>{detail.topic}</b></div>
          <div style={{ fontWeight: 800, margin: '22px 0 8px' }}>Message from {detail.name.split(' ')[0]}</div>
          <p style={{ background: 'var(--panel)', borderRadius: 12, padding: 16, fontSize: 14.5, lineHeight: 1.55 }}>{detail.note}</p>
          {detail.warning && <div className="warn-note">⚠ {detail.warning}</div>}
          <div className="req-actions">
            <button className="btn btn-decline" onClick={() => setDeclining(detail)}>Decline</button>
            <button className="btn btn-black" style={{ width: 'auto' }} onClick={() => accept(detail)}>Accept</button>
          </div>
        </div>
      )}

      {declining && (
        <div className="modal-bg">
          <div className="modal">
            <h3>Decline {declining.name.split(' ')[0]}'s request?</h3>
            <p className="muted">Tell us why — this helps us match you with better requests.</p>
            {DECLINE_REASONS.map((r) => (
              <label key={r} className={`radio-row ${reason === r ? 'sel' : ''}`} onClick={() => setReason(r)}>
                <input type="radio" name="reason" checked={reason === r} readOnly /> {r}
              </label>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, margin: '18px 0' }}>
              <span style={{ fontSize: 14.5, fontWeight: 600 }}>Allow {declining.name.split(' ')[0]} to pick another time</span>
              <button className={`toggle ${allowRebook ? 'on' : ''}`} aria-label="Allow picking another time"
                onClick={() => setAllowRebook(!allowRebook)} />
            </div>
            <p style={{ background: 'var(--panel)', borderRadius: 10, padding: '12px 14px', fontSize: 13.5, color: 'var(--muted)' }}>
              {declining.name.split(' ')[0]} will be refunded the full {declining.price} automatically. No charge to you.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
              <button className="btn btn-outline" onClick={() => setDeclining(null)}>Keep request</button>
              <button className="btn btn-red" style={{ flex: 1 }} onClick={decline}>Decline request</button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast">
          {toast.msg}
          {toast.undo && <button onClick={() => { toast.undo(); setToast(null); }}>Undo</button>}
        </div>
      )}
    </div>
  );
}
