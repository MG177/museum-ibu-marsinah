const { useState: useAState } = React;

const IMG_AUTH = "https://lh3.googleusercontent.com/aida-public/AB6AXuCJ87Wsu8wHMronJ9gtWlvXlaTauHZ1zMMKN3hooPymzs5j6Rbb4ndjZ57IMHaYnH1LE2TVZeIwBHK3-Bx9kJSmyXsfifRHfvX1XPIe7RwCvZBWEV1Ty4onwqOA2NTXuCnznCNXEJ4IFMM-FCqiEdOrPUZjAzHc28yiUJgFypHoVfmarysyWsX9sIUsuJ23wuLKfWwRqzMqVPmpVnhuPzhFrlaUCw-cAX5pByn8ltCP3WhyXInuzgz2xbAlJdIa2nKlJ15m0Edsb5QN";

// ── FloatingInput ──────────────────────────────────────────────────────
// IMPORTANT: renders <input> BEFORE <label> so CSS :placeholder-shown selector works
const FloatingInput = ({ type, id, label, value, onChange, error, required, autoComplete }) => {
  const [showPw, setShowPw] = useAState(false);
  const isPw = type === 'password';
  const actualType = isPw ? (showPw ? 'text' : 'password') : (type || 'text');

  return (
    <div style={{ marginBottom: 4 }}>
      <div className="fi-wrap" style={{ position: 'relative' }}>
        <input
          type={actualType}
          id={id}
          placeholder=" "
          value={value}
          onChange={onChange}
          required={required}
          autoComplete={autoComplete}
          style={{ paddingRight: isPw ? 36 : 0 }}
        />
        <label htmlFor={id}>{label}{required && ' *'}</label>
        {isPw && (
          <button type="button" onClick={() => setShowPw(s => !s)} style={{
            position: 'absolute', right: 0, bottom: 8, background: 'none', border: 'none',
            cursor: 'pointer', color: DS.outline, padding: 0, display: 'flex',
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
              {showPw ? 'visibility_off' : 'visibility'}
            </span>
          </button>
        )}
      </div>
      {error && <div className="fi-error">{error}</div>}
    </div>
  );
};

// ── Auth left panel (shared) ───────────────────────────────────────────
const AuthLeftPanel = ({ tag, headline, body, step, totalSteps }) => (
  <div className="auth-panel-left" style={{
    background: DS.redDark, flexDirection: 'column',
  }}>
    <img src={IMG_AUTH} alt="" style={{
      position: 'absolute', inset: 0, width: '100%', height: '100%',
      objectFit: 'cover', opacity: 0.22, filter: 'grayscale(80%)',
    }} />
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(160deg, rgba(74,0,6,0.96) 0%, rgba(105,0,8,0.97) 100%)',
    }} />
    <div style={{
      position: 'relative', padding: '44px 40px',
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%',
    }}>
      {/* Icon */}
      <div style={{
        width: 48, height: 48, background: 'rgba(255,255,255,0.12)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 32,
      }}>
        <span className="material-symbols-outlined"
          style={{ color: '#fff', fontSize: 26, fontVariationSettings: '"FILL" 1' }}>history_edu</span>
      </div>

      {/* Tag */}
      {tag && (
        <span style={{
          display: 'inline-block', padding: '4px 12px', marginBottom: 16,
          border: '1px solid rgba(253,210,102,0.45)', color: DS.gold,
          fontFamily: SANS, fontSize: 10, fontWeight: 800, letterSpacing: '0.12em',
          textTransform: 'uppercase', width: 'fit-content',
        }}>{tag}</span>
      )}

      <h2 style={{
        fontFamily: SANS, fontSize: 34, fontWeight: 800, color: '#fff',
        lineHeight: 1.1, marginBottom: 16, letterSpacing: '-0.02em',
      }} dangerouslySetInnerHTML={{ __html: headline }} />

      <p style={{
        fontFamily: SERIF, fontSize: 15, color: 'rgba(255,255,255,0.65)',
        lineHeight: 1.75, fontStyle: 'italic', marginBottom: 32,
      }}>{body}</p>

      {/* Step pills */}
      {totalSteps && (
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {Array.from({ length: totalSteps }, (_, i) => (
            <div key={i} style={{
              height: 4, borderRadius: 2, transition: 'all 0.35s',
              width: i < step ? 28 : 10,
              background: i < step ? DS.gold : 'rgba(255,255,255,0.22)',
            }} />
          ))}
          <span style={{
            fontFamily: SANS, fontSize: 11, color: 'rgba(255,255,255,0.45)',
            marginLeft: 8, letterSpacing: '0.04em',
          }}>Langkah {step} dari {totalSteps}</span>
        </div>
      )}

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: 24, marginTop: 32 }}>
        <blockquote style={{
          fontFamily: SERIF, fontSize: 13, color: 'rgba(255,255,255,0.5)',
          fontStyle: 'italic', lineHeight: 1.65,
        }}>
          "Marsinah (1969–1993) — buruh, pejuang, pahlawan nasional."
        </blockquote>
      </div>
    </div>
  </div>
);

// ── LoginPage ──────────────────────────────────────────────────────────
const LoginPage = ({ onNavigate, onLogin }) => {
  const [email,    setEmail]    = useAState('');
  const [password, setPassword] = useAState('');
  const [loading,  setLoading]  = useAState(false);
  const [errors,   setErrors]   = useAState({});

  const validate = () => {
    const e = {};
    if (!email)                              e.email    = 'Email wajib diisi';
    else if (!/\S+@\S+\.\S+/.test(email))   e.email    = 'Format email tidak valid';
    if (!password)                           e.password = 'Kata sandi wajib diisi';
    else if (password.length < 6)           e.password = 'Minimal 6 karakter';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    onLogin({ name: 'Pengguna Museum', email, role: 'user' });
    setLoading(false);
  };

  return (
    <div className="auth-split page-in">
      <AuthLeftPanel
        headline="Museum Ibu<br/>Marsinah"
        body="Masuk ke arsip digital untuk mengakses koleksi sejarah perjuangan buruh Indonesia."
      />

      {/* Right: form */}
      <div style={{
        flex: 1, background: DS.parchment,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 28px', overflowY: 'auto',
      }}>
        <div style={{ width: '100%', maxWidth: 380 }}>
          <div style={{ marginBottom: 40 }}>
            <h1 style={{ fontFamily: SANS, fontSize: 26, fontWeight: 700, color: DS.text, marginBottom: 8, letterSpacing: '-0.01em' }}>
              Masuk ke Dossier
            </h1>
            <p style={{ fontFamily: SERIF, fontSize: 15, color: DS.muted }}>
              Selamat datang kembali di arsip digital.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ marginBottom: 22 }}>
              <FloatingInput type="email" id="l-email" label="Surat Elektronik"
                value={email} onChange={e => setEmail(e.target.value)}
                error={errors.email} required autoComplete="email" />
            </div>
            <div style={{ marginBottom: 8 }}>
              <FloatingInput type="password" id="l-password" label="Kata Sandi"
                value={password} onChange={e => setPassword(e.target.value)}
                error={errors.password} required autoComplete="current-password" />
            </div>

            <div style={{ textAlign: 'right', marginBottom: 28 }}>
              <button type="button" style={{
                background: 'none', border: 'none', fontFamily: SANS, fontSize: 12,
                color: DS.red, fontWeight: 600, cursor: 'pointer', letterSpacing: '0.03em',
              }}>Lupa kata sandi?</button>
            </div>

            <button type="submit" disabled={loading} style={{
              background: DS.red, color: '#fff', border: 'none', padding: '14px',
              width: '100%', fontFamily: SANS, fontSize: 13, fontWeight: 800,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1, transition: 'opacity 0.2s',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              {loading ? (
                <>
                  <span style={{
                    width: 16, height: 16, border: '2px solid #fff', borderTopColor: 'transparent',
                    borderRadius: '50%', animation: 'spin 0.75s linear infinite', display: 'inline-block', flexShrink: 0,
                  }} />
                  Memverifikasi...
                </>
              ) : 'Masuk'}
            </button>
          </form>

          <div style={{ marginTop: 32, borderTop: `1px solid ${DS.border}`, paddingTop: 24, textAlign: 'center' }}>
            <p style={{ fontFamily: SERIF, fontSize: 14, color: DS.muted }}>
              Belum memiliki akun?{' '}
              <button onClick={() => onNavigate('register')} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: DS.red, fontFamily: SANS, fontWeight: 700, fontSize: 13,
              }}>Daftar sekarang</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── RegisterPage ───────────────────────────────────────────────────────
const RegisterPage = ({ onNavigate, onLogin }) => {
  const [step,    setStep]    = useAState(1);
  const [dir,     setDir]     = useAState('forward');
  const [loading, setLoading] = useAState(false);
  const [errors,  setErrors]  = useAState({});
  const [form,    setForm]    = useAState({
    nama: '', email: '', telepon: '',
    password: '', confirmPassword: '', terms: false,
  });

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validateStep1 = () => {
    const e = {};
    if (!form.nama.trim())                    e.nama    = 'Nama wajib diisi';
    if (!form.email)                          e.email   = 'Email wajib diisi';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Format email tidak valid';
    if (!form.telepon)                        e.telepon = 'No. telepon wajib diisi';
    return e;
  };

  const validateStep2 = () => {
    const e = {};
    if (!form.password)              e.password        = 'Kata sandi wajib diisi';
    else if (form.password.length < 8) e.password      = 'Minimal 8 karakter';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Kata sandi tidak cocok';
    if (!form.terms)                 e.terms           = 'Anda harus menyetujui syarat & ketentuan';
    return e;
  };

  const goNext = () => {
    const e = validateStep1();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({}); setDir('forward'); setStep(2);
  };

  const goBack = () => { setErrors({}); setDir('back'); setStep(1); };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validateStep2();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1100));
    onLogin({ name: form.nama, email: form.email, role: 'user' });
    setLoading(false);
  };

  const stepAnim = dir === 'forward' ? 'step-in' : 'step-back';

  return (
    <div className="auth-split page-in">
      <AuthLeftPanel
        tag="Arsip Pendaftaran"
        headline="Daftarkan Diri<br/>ke Arsip Digital"
        body="Akses koleksi penuh arsip perjuangan dan jadilah bagian dari komunitas pelestari sejarah."
        step={step} totalSteps={2}
      />

      {/* Right: form */}
      <div style={{
        flex: 1, background: DS.parchment, overflowY: 'auto',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 28px',
      }}>
        <div style={{ width: '100%', maxWidth: 380 }}>
          {/* Mobile step indicator */}
          <div className="nav-mobile-only" style={{ gap: 6, marginBottom: 24 }}>
            {[1, 2].map(s => (
              <div key={s} style={{
                height: 3, borderRadius: 2, flex: s <= step ? 2 : 1,
                background: s <= step ? DS.red : DS.border, transition: 'all 0.35s',
              }} />
            ))}
          </div>

          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontFamily: SANS, fontSize: 24, fontWeight: 700, color: DS.text, marginBottom: 6, letterSpacing: '-0.01em' }}>
              {step === 1 ? 'Data Diri' : 'Buat Kata Sandi'}
            </h1>
            <p style={{ fontFamily: SERIF, fontSize: 14, color: DS.muted }}>
              {step === 1 ? 'Langkah 1 dari 2 — Informasi pribadi' : 'Langkah 2 dari 2 — Keamanan akun'}
            </p>
          </div>

          {step === 1 && (
            <div key="s1" className={stepAnim}
              style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <FloatingInput type="text" id="r-nama" label="Nama Lengkap"
                value={form.nama} onChange={e => upd('nama', e.target.value)}
                error={errors.nama} required autoComplete="name" />
              <FloatingInput type="email" id="r-email" label="Surat Elektronik"
                value={form.email} onChange={e => upd('email', e.target.value)}
                error={errors.email} required autoComplete="email" />
              <FloatingInput type="tel" id="r-telp" label="Nomor Telepon"
                value={form.telepon} onChange={e => upd('telepon', e.target.value)}
                error={errors.telepon} required autoComplete="tel" />

              <button type="button" onClick={goNext} style={{
                marginTop: 12, background: DS.red, color: '#fff', border: 'none',
                padding: '14px', width: '100%', fontFamily: SANS, fontSize: 13,
                fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
                Lanjutkan
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>arrow_forward</span>
              </button>

              <div style={{ textAlign: 'center', borderTop: `1px solid ${DS.border}`, paddingTop: 20, marginTop: 8 }}>
                <p style={{ fontFamily: SERIF, fontSize: 14, color: DS.muted }}>
                  Sudah punya akun?{' '}
                  <button onClick={() => onNavigate('login')} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: DS.red, fontFamily: SANS, fontWeight: 700, fontSize: 13,
                  }}>Masuk</button>
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <form key="s2" className={stepAnim} onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <FloatingInput type="password" id="r-pw" label="Kata Sandi"
                value={form.password} onChange={e => upd('password', e.target.value)}
                error={errors.password} required autoComplete="new-password" />
              <FloatingInput type="password" id="r-cpw" label="Konfirmasi Kata Sandi"
                value={form.confirmPassword} onChange={e => upd('confirmPassword', e.target.value)}
                error={errors.confirmPassword} required autoComplete="new-password" />

              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', marginTop: 4 }}>
                <input type="checkbox" checked={form.terms} onChange={e => upd('terms', e.target.checked)}
                  style={{ marginTop: 3, accentColor: DS.red, width: 15, height: 15, flexShrink: 0 }} />
                <span style={{ fontFamily: SERIF, fontSize: 13, color: DS.muted, lineHeight: 1.6 }}>
                  Saya menyetujui syarat dan ketentuan serta kebijakan privasi Museum Ibu Marsinah.
                </span>
              </label>
              {errors.terms && <div className="fi-error" style={{ marginTop: -10 }}>{errors.terms}</div>}

              <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                <button type="button" onClick={goBack} style={{
                  background: 'none', border: `1.5px solid ${DS.border}`, color: DS.muted,
                  padding: '14px 18px', fontFamily: SANS, fontSize: 13, cursor: 'pointer',
                  display: 'flex', alignItems: 'center',
                }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_back</span>
                </button>
                <button type="submit" disabled={loading} style={{
                  flex: 1, background: DS.red, color: '#fff', border: 'none',
                  padding: '14px', fontFamily: SANS, fontSize: 13, fontWeight: 800,
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}>
                  {loading ? (
                    <>
                      <span style={{
                        width: 15, height: 15, border: '2px solid #fff', borderTopColor: 'transparent',
                        borderRadius: '50%', animation: 'spin 0.75s linear infinite',
                        display: 'inline-block', flexShrink: 0,
                      }} />
                      Mendaftar...
                    </>
                  ) : 'Buat Akun'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { LoginPage, RegisterPage });
