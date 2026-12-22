import React, { useState } from 'react';

const COLORS = [
  { name: 'Purple', value: '#5B2EE5' },
  { name: 'Charcoal', value: '#2B2B2B' },
  { name: 'Orange', value: '#E8590C' },
  { name: 'Red', value: '#D92D20' },
];
const FONTS = ['Geist', 'Figtree', 'DM Sans', 'Urbanist'];

export default function Website({ user, onDashboard }) {
  const [color, setColor] = useState(COLORS[0]);
  const [font, setFont] = useState('Geist');
  const [tab, setTab] = useState('Home');
  const [toast, setToast] = useState('');
  const username = user?.username || 'aanya';
  const fontFamily = font === 'Geist' ? "'Inter', sans-serif" : `'${font}', sans-serif`;

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3200); };

  return (
    <div className="website-wrap">
      <h2>Here's your website</h2>
      <p style={{ color: 'var(--muted)', marginTop: 6 }}>This is live at <b>creators.app/{username}</b>. Make it yours, then head to your dashboard.</p>

      <div className="website-grid">
        <div className="browser-card" style={{ fontFamily }}>
          <div className="browser-bar">
            <span className="dot" style={{ background: '#FF5F57' }} />
            <span className="dot" style={{ background: '#FEBC2E' }} />
            <span className="dot" style={{ background: '#28C840' }} />
            <span className="url-pill">creators.app/{username}</span>
          </div>
          <div className="site-body">
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginBottom: 18 }}>
              <button className="btn btn-outline btn-sm" onClick={() => showToast('This is a preview — fans will log in here.')}>Log in</button>
              <button className="btn btn-sm" style={{ background: color.value, color: '#fff' }} onClick={() => showToast('Fans join your page from here.')}>Join</button>
            </div>
            <div className="site-head">
              <div className="site-avatar">M</div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 800 }}>Maya Chen</div>
                <div style={{ color: 'var(--muted)', fontSize: 14 }}>@{username} · 128K followers</div>
                <div style={{ fontSize: 14, marginTop: 4 }}>Fitness coach · Daily workouts &amp; meal plans 💪</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button className="btn btn-black btn-sm" onClick={() => showToast('Enquiry form opens for brands here.')}>Send Enquiry</button>
              <button className="btn btn-outline btn-sm" onClick={() => showToast('Connect options open here.')}>Connect</button>
            </div>

            <div className="tabs">
              {['Home', 'Exclusive'].map((t) => (
                <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>
              ))}
            </div>

            <div style={{ fontWeight: 800, marginBottom: 6 }}>Highlights</div>
            <div style={{ display: 'flex', gap: 14, marginBottom: 22 }}>
              {['Workouts', 'Meals', 'Live Q&A', 'Travel'].map((h) => (
                <div key={h} style={{ textAlign: 'center', fontSize: 12, fontWeight: 600 }}>
                  <div style={{ width: 58, height: 58, borderRadius: '50%', background: 'var(--sage)', border: `2px solid ${color.value}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 5 }}>✦</div>
                  {h}
                </div>
              ))}
            </div>

            <div style={{ fontWeight: 800 }}>Recent posts</div>
            {[
              { title: '30-day strength plan — Week 1', badge: 'Members Only', cls: 'badge-members' },
              { title: 'My morning routine, unfiltered', badge: 'Public', cls: 'badge-public' },
              { title: 'Inner Circle live: form check Friday', badge: 'Members Only', cls: 'badge-members' },
            ].filter((p) => tab === 'Home' || p.badge === 'Members Only').map((p) => (
              <div className="post-row" key={p.title}>
                <span style={{ fontWeight: 600, fontSize: 15 }}>{p.title}</span>
                <span className={`badge ${p.cls}`}>{p.badge}</span>
              </div>
            ))}

            <div style={{ fontWeight: 800, marginTop: 26 }}>Subscriptions</div>
            {[
              { name: 'Community', price: '₹199/month', desc: 'Exclusive posts, community chat, monthly live.' },
              { name: 'Inner Circle', price: '₹599/month', desc: 'Everything in Community + personal form checks.' },
            ].map((s) => (
              <div className="sub-card" key={s.name}>
                <div>
                  <div style={{ fontWeight: 800 }}>{s.name}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 13.5, marginTop: 2 }}>{s.desc}</div>
                  <div style={{ fontWeight: 700, marginTop: 6 }}>{s.price}</div>
                </div>
                <button className="btn btn-sm" style={{ background: color.value, color: '#fff' }}
                  onClick={() => showToast(`Fans subscribe to ${s.name} from here.`)}>Subscribe</button>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <h3 style={{ fontSize: 20 }}>Make it yours</h3>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>Pick a colour and font. The preview updates instantly.</p>

          <div style={{ fontWeight: 700, marginTop: 22 }}>Color</div>
          <div className="swatches">
            {COLORS.map((c) => (
              <button key={c.name} title={c.name} aria-label={c.name}
                className={`swatch ${color.name === c.name ? 'sel' : ''}`}
                style={{ background: c.value }} onClick={() => setColor(c)} />
            ))}
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: -12 }}>{color.name}</div>

          <div style={{ fontWeight: 700, marginTop: 22 }}>Font</div>
          <div className="font-opts">
            {FONTS.map((f) => (
              <button key={f} className={`font-opt ${font === f ? 'sel' : ''}`}
                style={{ fontFamily: f === 'Geist' ? "'Inter', sans-serif" : `'${f}', sans-serif` }}
                onClick={() => setFont(f)}>{f}</button>
            ))}
          </div>

          <div style={{ fontWeight: 700, marginTop: 8 }}>Setup checklist</div>
          {[
            ['Profile photo added', true],
            ['Username claimed', true],
            ['Colour & font chosen', true],
            ['First subscription tier', true],
            ['Payout details', false],
          ].map(([label, done]) => (
            <div className="check-row" key={label}>
              <span style={{ color: done ? 'var(--green)' : 'var(--disabled-fg)', fontWeight: 800 }}>{done ? '✓' : '○'}</span>
              <span style={{ color: done ? 'var(--ink)' : 'var(--muted)' }}>{label}</span>
            </div>
          ))}

          <button className="btn btn-purple" style={{ width: '100%', marginTop: 24 }} onClick={onDashboard}>
            Complete Building the Website
          </button>
          <button className="btn btn-outline" style={{ marginTop: 12 }} onClick={onDashboard}>Skip to Dashboard</button>
        </div>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
