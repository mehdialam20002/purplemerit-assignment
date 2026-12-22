import React, { useEffect, useRef, useState } from 'react';

const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

function Landing() {
  return (
    <div className="landing" aria-hidden="true">
      <nav>
        <span className="logo">Creators.app</span>
        <span className="nav-links"><span>Discover</span><span>Features</span><span>Pricing</span><span>Stories</span></span>
        <span className="nav-right">
          <span style={{ fontWeight: 600, fontSize: 14 }}>Sign In</span>
          <span className="btn btn-black btn-sm">Join as a Creator</span>
        </span>
      </nav>
      <div className="hero">
        <div>
          <h1>Your audience.<br />Your business.<br />One link.</h1>
          <p>Build your creator website, sell subscriptions, and take 1:1 bookings from fans and brands — all from one page.</p>
          <div className="hero-btns">
            <span className="btn btn-black">Get Started</span>
            <span className="btn btn-outline" style={{ width: 'auto' }}>Learn More</span>
          </div>
        </div>
        <div className="img-ph">Creator photo placeholder</div>
      </div>
    </div>
  );
}

function Shell({ children }) {
  return (
    <div className="auth-wrap">
      <Landing />
      <div className="auth-overlay">
        <div className="auth-card">{children}</div>
      </div>
    </div>
  );
}

export default function Auth({ onDone }) {
  const [step, setStep] = useState('start'); // start|phone|password|create|otp|profile|reset|inbox
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [resendIn, setResendIn] = useState(30);
  const otpRefs = useRef([]);

  // profile
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const [username, setUsername] = useState('');
  const [photo, setPhoto] = useState(null);
  const [photoError, setPhotoError] = useState('');
  const [cropSrc, setCropSrc] = useState(null);
  const [zoom, setZoom] = useState(1);
  const fileRef = useRef(null);

  useEffect(() => {
    if (step !== 'otp' || resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [step, resendIn]);

  const continueEmail = () => {
    setEmailTouched(true);
    if (!emailOk(email)) return;
    setPassword(''); setPwError('');
    setStep(email.trim().toLowerCase() === 'aanya@example.com' ? 'password' : 'create');
  };

  const login = () => {
    if (password.length < 8) { setPwError('⚠ Incorrect password. Try again or reset it.'); return; }
    onDone({ name: 'Aanya Kapoor', username: 'aanya', returning: true });
  };

  const createAccount = () => {
    const strong = password.length >= 8 && /[a-zA-Z]/.test(password) && /\d/.test(password) && /[^a-zA-Z0-9]/.test(password);
    if (!strong) { setPwError('⚠ Use 8+ characters with a mix of letters, numbers & symbols.'); return; }
    setStep('profile');
  };

  const sendCode = () => { setOtp(['', '', '', '', '', '']); setOtpError(''); setResendIn(30); setStep('otp'); };

  const setOtpDigit = (i, v) => {
    const d = v.replace(/\D/g, '').slice(-1);
    const next = [...otp]; next[i] = d; setOtp(next); setOtpError('');
    if (d && i < 5) otpRefs.current[i + 1]?.focus();
  };

  const verifyOtp = () => {
    if (otp.join('') === '482916') setStep('profile');
    else setOtpError('⚠ Incorrect code. Check the code and try again.');
  };

  const pickPhoto = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) { setPhotoError('⚠ This photo is too large. Please choose one under 5MB.'); return; }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => { setCropSrc(reader.result); setZoom(1); };
    reader.readAsDataURL(f);
  };

  const usernameTaken = username.trim().toLowerCase() === 'aanya';
  const profileValid = first.trim() && last.trim() && username.trim() && !usernameTaken;

  const continueProfile = () => {
    if (!photo) { setPhotoError('⚠ Please add a profile photo so fans can recognise you.'); return; }
    if (!profileValid) return;
    onDone({ name: `${first.trim()} ${last.trim()}`, username: username.trim().toLowerCase(), returning: false, photo });
  };

  if (step === 'start') return (
    <Shell>
      <div className="auth-avatar">C</div>
      <h2>Welcome to Creators.app</h2>
      <p className="auth-sub">Please sign in or sign up below.</p>
      <div className="field-label"><span>Email</span><button onClick={() => setStep('phone')}>Use Mobile Number</button></div>
      <input className={`input ${emailTouched && email && !emailOk(email) ? 'err' : ''}`} placeholder="you@email.com"
        value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setEmailTouched(true)}
        onKeyDown={(e) => e.key === 'Enter' && continueEmail()} type="email" />
      {emailTouched && email && !emailOk(email) && <p className="err-text">⚠ Please enter a valid email address.</p>}
      <div style={{ height: 18 }} />
      <button className="btn btn-black" disabled={!emailOk(email)} onClick={continueEmail}>Continue with Email</button>
      <div className="divider">or</div>
      <div className="social-stack">
        <button className="btn btn-outline" onClick={() => setStep('profile')}>Sign in with Google</button>
        <button className="btn btn-outline" onClick={() => setStep('profile')}>Sign in with Apple</button>
      </div>
      <p className="helper" style={{ textAlign: 'center', marginTop: 22 }}>
        Demo: existing account <b>aanya@example.com</b> · any other email creates a new account
      </p>
    </Shell>
  );

  if (step === 'phone') return (
    <Shell>
      <button className="back-btn" onClick={() => setStep('start')}>←</button>
      <div className="auth-avatar">C</div>
      <h2>Welcome to Creators.app</h2>
      <p className="auth-sub">Please sign in or sign up below.</p>
      <div className="field-label"><span>Mobile number</span><button onClick={() => setStep('start')}>Use Email</button></div>
      <input className="input" placeholder="+91 98765 43210" value={phone}
        onChange={(e) => setPhone(e.target.value)} inputMode="tel" />
      <div style={{ height: 18 }} />
      <button className="btn btn-black" disabled={phone.replace(/\D/g, '').length < 10} onClick={sendCode}>Send Code</button>
      <div className="divider">or</div>
      <div className="social-stack">
        <button className="btn btn-outline" onClick={() => setStep('profile')}>Sign in with Google</button>
        <button className="btn btn-outline" onClick={() => setStep('profile')}>Sign in with Apple</button>
      </div>
    </Shell>
  );

  if (step === 'password' || step === 'create') {
    const existing = step === 'password';
    return (
      <Shell>
        <button className="back-btn" onClick={() => setStep('start')}>←</button>
        <div>
          <span className="email-pill">{email.trim()}<button onClick={() => setStep('start')}>Edit</button></span>
        </div>
        <h2 style={{ textAlign: 'left' }}>{existing ? 'Enter your password' : 'Create a password'}</h2>
        <p className="auth-sub" style={{ textAlign: 'left', marginBottom: 24 }}>
          {existing ? 'Welcome back! Enter your password to continue.' : "You're creating a new Creators.app account."}
        </p>
        <div className="field-label"><span>Password</span></div>
        <div className="pw-wrap">
          <input className={`input ${pwError ? 'err' : ''}`} type={showPw ? 'text' : 'password'}
            placeholder="••••••••" value={password} autoFocus
            onChange={(e) => { setPassword(e.target.value); setPwError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && (existing ? login() : createAccount())} />
          <button className="pw-eye" onClick={() => setShowPw(!showPw)} aria-label="Toggle password visibility">{showPw ? '🙈' : '👁'}</button>
        </div>
        {pwError && <p className="err-text">{pwError}</p>}
        {!existing && !pwError && <p className="helper">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>}
        {existing
          ? <button className="forgot" onClick={() => setStep('reset')}>Forgot password?</button>
          : <div style={{ height: 22 }} />}
        <button className="btn btn-black" disabled={!password} onClick={existing ? login : createAccount}>
          {existing ? 'Log In' : 'Create Account'}
        </button>
      </Shell>
    );
  }

  if (step === 'reset') return (
    <Shell>
      <button className="back-btn" onClick={() => setStep('password')}>←</button>
      <div className="auth-avatar">🔑</div>
      <h2>Reset your password</h2>
      <p className="auth-sub">Enter your email and we'll send you a link to reset your password.</p>
      <div className="field-label"><span>Email</span></div>
      <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
      <div style={{ height: 18 }} />
      <button className="btn btn-black" disabled={!emailOk(email)} onClick={() => setStep('inbox')}>Send Reset Link</button>
    </Shell>
  );

  if (step === 'inbox') return (
    <Shell>
      <div className="auth-avatar">✉️</div>
      <h2>Check your inbox</h2>
      <p className="auth-sub">We've sent a password reset link to <b>{email.trim() || 'your email'}</b>. It expires in 30 minutes.</p>
      <button className="btn btn-black" onClick={() => setStep('start')}>Back to Sign In</button>
      <p className="resend" style={{ marginTop: 20 }}>Didn't get it? <button onClick={() => setStep('reset')}>Resend link</button></p>
    </Shell>
  );

  if (step === 'otp') return (
    <Shell>
      <button className="back-btn" onClick={() => setStep('phone')}>←</button>
      <div className="auth-avatar">💬</div>
      <h2>Enter verification code</h2>
      <p className="auth-sub">We sent a 6-digit code to {phone.trim() || '+91 98765 43210'}.</p>
      <div className="otp-row">
        {otp.map((d, i) => (
          <input key={i} ref={(el) => (otpRefs.current[i] = el)}
            className={`otp-box ${otpError ? 'err' : ''}`} value={d} inputMode="numeric" maxLength={1}
            onChange={(e) => setOtpDigit(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Backspace' && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus(); }} />
        ))}
      </div>
      {otpError && <p className="err-text" style={{ textAlign: 'center', marginBottom: 14 }}>{otpError}</p>}
      <p className="resend">
        {resendIn > 0
          ? <>Didn't get a code? Resend in 00:{String(resendIn).padStart(2, '0')}</>
          : <>Didn't get a code? <button onClick={() => setResendIn(30)}>Resend code</button></>}
      </p>
      <button className="btn btn-black" disabled={otp.join('').length < 6} onClick={verifyOtp}>Verify</button>
      <p className="helper" style={{ textAlign: 'center', marginTop: 16 }}>Demo code: <b>482916</b></p>
    </Shell>
  );

  // profile
  return (
    <Shell>
      <h2>Complete your profile</h2>
      <p className="auth-sub">This is how fans will see you.</p>
      <div className="avatar-upload" onClick={() => fileRef.current?.click()}>
        <div className="avatar-circle">{photo ? <img src={photo} alt="Profile" /> : '👤'}</div>
        <span className="plus-badge">+</span>
      </div>
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickPhoto} />
      {photoError && <p className="err-text" style={{ textAlign: 'center', marginBottom: 14 }}>{photoError}</p>}
      <div className="two-col">
        <div>
          <div className="field-label"><span>First name</span></div>
          <input className="input" placeholder="Aanya" value={first} onChange={(e) => setFirst(e.target.value)} />
        </div>
        <div>
          <div className="field-label"><span>Last name</span></div>
          <input className="input" placeholder="Kapoor" value={last} onChange={(e) => setLast(e.target.value)} />
        </div>
      </div>
      <div style={{ height: 16 }} />
      <div className="field-label"><span>Username</span></div>
      <input className={`input ${usernameTaken ? 'err' : ''}`} placeholder="yourname" value={username}
        onChange={(e) => setUsername(e.target.value.replace(/\s/g, ''))} />
      {usernameTaken ? (
        <>
          <p className="err-text">⚠ This username is taken. Try one of these:</p>
          <div className="chips">
            {['aanya.kapoor', 'aanya_k', 'itsaanya'].map((s) => (
              <button key={s} className="chip" onClick={() => setUsername(s)}>{s}</button>
            ))}
          </div>
        </>
      ) : (
        <p className="helper">creators.app/{username.trim().toLowerCase() || 'username'}</p>
      )}
      <div style={{ height: 22 }} />
      <button className="btn btn-black" disabled={!profileValid} onClick={continueProfile}>Continue</button>

      {cropSrc && (
        <div className="modal-bg">
          <div className="modal">
            <h3>Crop your photo</h3>
            <p className="muted">Drag the slider to zoom. Your photo will appear in a circle.</p>
            <div style={{ width: 240, height: 240, borderRadius: '50%', overflow: 'hidden', margin: '0 auto 22px', background: 'var(--panel)' }}>
              <img src={cropSrc} alt="Crop preview" style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})` }} />
            </div>
            <input type="range" min="1" max="2.5" step="0.01" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
            <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
              <button className="btn btn-outline" onClick={() => setCropSrc(null)}>Cancel</button>
              <button className="btn btn-black" onClick={() => { setPhoto(cropSrc); setCropSrc(null); setPhotoError(''); }}>Save Photo</button>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}
