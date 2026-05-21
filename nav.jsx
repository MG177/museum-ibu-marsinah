// ── Shared design tokens ──────────────────────────────────────────────
const DS = {
  red: '#690008',
  redDark: '#4a0006',
  bg: '#fff9eb',
  surface: '#f3eddf',
  border: '#e0bfbc',
  outline: '#8c716e',
  text: '#1d1c13',
  muted: '#58413f',
  gold: '#fdd266',
  goldText: '#755900',
  green: '#07391a',
  error: '#ba1a1a',
  parchment: '#FAF7F0',
  parchDeep: '#EAE2D1',
  surfHigh: '#eee8da'
};
const SANS = "'Work Sans', sans-serif";
const SERIF = "'Source Serif 4', serif";
window.DS = DS;
window.SANS = SANS;
window.SERIF = SERIF;

// ── TopBar ────────────────────────────────────────────────────────────
const { useState: useStateNav, useEffect: useEffectNav } = React;

const TopBar = ({ onNavigate, currentPage, user, onMenuToggle }) => {
  const [scrolled, setScrolled] = useStateNav(false);
  useEffectNav(() => {
    const h = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  const navItems = [
  { id: 'home', label: 'Beranda' },
  { id: 'timeline', label: 'Linimasa' },
  { id: 'gallery', label: 'Galeri' },
  { id: 'visit', label: 'Kunjungi' }];


  const btn = (style) => ({
    background: 'none', border: 'none', cursor: 'pointer',
    ...style
  });

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: DS.bg, height: 64,
      borderBottom: `1px solid ${scrolled ? 'transparent' : DS.border}`,
      boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.07)' : 'none',
      transition: 'box-shadow 0.3s, border-color 0.3s'
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', height: '100%',
        padding: '0 24px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Left: hamburger + wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <button className="nav-mobile-only" onClick={onMenuToggle}
          style={btn({ color: DS.red, padding: 4, display: 'flex' })}>
            <span className="material-symbols-outlined" style={{ fontSize: 24 }}>menu</span>
          </button>
          <button onClick={() => onNavigate('home')}
          style={btn({ display: 'flex', alignItems: 'center', gap: 10 })}>
            <div style={{
              width: 30, height: 30, background: DS.red, borderRadius: 4,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <span className="material-symbols-outlined"
              style={{ color: '#fff', fontSize: 17, fontVariationSettings: '"FILL" 1' }}>
                history_edu
              </span>
            </div>
            <span style={{
              fontFamily: SANS, fontWeight: 700, color: DS.red,
              fontSize: 15, letterSpacing: '-0.01em', whiteSpace: 'nowrap'
            }}>Museum Ibu Marsinah</span>
          </button>
        </div>

        {/* Centre: nav links (desktop) */}
        <nav className="nav-desktop" style={{ gap: 28, alignItems: 'center' }}>
          {navItems.map(({ id, label }) =>
          <button key={id} onClick={() => onNavigate(id)}
          style={btn({
            fontFamily: SANS, fontSize: 12, fontWeight: 600,
            color: currentPage === id ? DS.red : DS.muted,
            letterSpacing: '0.07em', textTransform: 'uppercase',
            borderBottom: `2px solid ${currentPage === id ? DS.red : 'transparent'}`,
            paddingBottom: 2, transition: 'color 0.2s, border-color 0.2s'
          })}>
              {label}
            </button>
          )}
        </nav>

        {/* Right: CTA + avatar / login */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="top-book-btn" onClick={() => onNavigate('booking')}
          style={btn({
            alignItems: 'center', gap: 6, background: DS.red, color: '#fff',
            padding: '8px 16px', fontFamily: SANS, fontSize: 12,
            fontWeight: 700, letterSpacing: '0.05em', transition: 'opacity 0.2s'
          })}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '0.82'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>
            <span className="material-symbols-outlined" style={{ fontSize: 15 }}>event_available</span>
            Reservasi
          </button>

          {user ?
          <button onClick={() => onNavigate('dashboard')}
          style={btn({
            width: 34, height: 34, borderRadius: '50%', background: DS.gold,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: SANS, fontWeight: 800, color: DS.goldText, fontSize: 14
          })}>
              {(user.name || 'U').charAt(0).toUpperCase()}
            </button> :

          <button onClick={() => onNavigate('login')}
          style={btn({
            border: `1.5px solid ${DS.border}`, padding: '6px 14px',
            fontFamily: SANS, fontSize: 12, fontWeight: 600,
            color: DS.muted, letterSpacing: '0.04em', transition: 'all 0.2s'
          })}
          onMouseEnter={(e) => {e.currentTarget.style.borderColor = DS.red;e.currentTarget.style.color = DS.red;}}
          onMouseLeave={(e) => {e.currentTarget.style.borderColor = DS.border;e.currentTarget.style.color = DS.muted;}}>
              Masuk
            </button>
          }
        </div>
      </div>
    </header>);

};

// ── BottomNav ─────────────────────────────────────────────────────────
const BottomNav = ({ currentPage, onNavigate }) => {
  const items = [
  { id: 'home', icon: 'home', label: 'Beranda' },
  { id: 'gallery', icon: 'photo_library', label: 'Galeri' },
  { id: 'booking', icon: 'event_available', label: null, special: true },
  { id: 'timeline', icon: 'timeline', label: 'Linimasa' },
  { id: 'visit', icon: 'location_on', label: 'Kunjungi' }];


  return (
    <nav className="nav-mobile-only" style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50,
      background: DS.bg, borderTop: `1px solid ${DS.border}`,
      justifyContent: 'space-around', alignItems: 'center', height: 68, padding: '0 4px'
    }}>
      {items.map((item) => {
        const active = currentPage === item.id;
        if (item.special) return (
          <button key={item.id} onClick={() => onNavigate(item.id)} style={{
            background: DS.red, border: 'none', width: 50, height: 50, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 10, boxShadow: '0 4px 16px rgba(105,0,8,0.38)',
            transition: 'transform 0.15s'
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.9)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          onTouchStart={(e) => e.currentTarget.style.transform = 'scale(0.9)'}
          onTouchEnd={(e) => e.currentTarget.style.transform = 'scale(1)'}>
            <span className="material-symbols-outlined"
            style={{ color: '#fff', fontSize: 22, fontVariationSettings: '"FILL" 1' }}>
              {item.icon}
            </span>
          </button>);

        return (
          <button key={item.id} onClick={() => onNavigate(item.id)} style={{
            background: 'none', border: 'none', display: 'flex',
            flexDirection: 'column', alignItems: 'center', gap: 2,
            padding: '6px 8px', color: active ? DS.red : DS.outline, transition: 'color 0.2s'
          }}>
            <span className="material-symbols-outlined"
            style={{ fontSize: 22, fontVariationSettings: active ? '"FILL" 1' : '"FILL" 0' }}>
              {item.icon}
            </span>
            <span style={{ fontFamily: SANS, fontSize: 10, fontWeight: 500 }}>{item.label}</span>
          </button>);

      })}
    </nav>);

};

// ── DrawerMenu ────────────────────────────────────────────────────────
const DrawerMenu = ({ open, onClose, onNavigate, user, currentPage }) => {
  const navItems = [
  { id: 'home', icon: 'home', label: 'Beranda' },
  { id: 'timeline', icon: 'timeline', label: 'Linimasa Perjuangan' },
  { id: 'gallery', icon: 'photo_library', label: 'Galeri Arsip' },
  { id: 'visit', icon: 'location_on', label: 'Kunjungi Kami' },
  { id: 'booking', icon: 'event_available', label: 'Reservasi Tiket' },
  ...(user ? [{ id: 'dashboard', icon: 'person', label: 'Profil Saya' }] : [])];


  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, pointerEvents: open ? 'all' : 'none' }}>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0,
        background: 'rgba(26,26,26,0.52)', backdropFilter: 'blur(3px)',
        opacity: open ? 1 : 0, transition: 'opacity 0.3s'
      }} />
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 288,
        background: DS.bg, display: 'flex', flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.32s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: '4px 0 28px rgba(0,0,0,0.13)'
      }}>
        {/* Header */}
        <div style={{ padding: '20px 20px 16px', borderBottom: `1px solid ${DS.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{
              width: 38, height: 38, background: DS.red, borderRadius: 4, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <span className="material-symbols-outlined"
              style={{ color: '#fff', fontVariationSettings: '"FILL" 1' }}>history_edu</span>
            </div>
            <div>
              <div style={{ fontFamily: SANS, fontWeight: 700, color: DS.red, fontSize: 13 }}>
                Museum Ibu Marsinah
              </div>
              <div style={{ fontFamily: SERIF, fontSize: 11, color: DS.muted, fontStyle: 'italic' }}>
                Arsip Digital Perjuangan
              </div>
            </div>
          </div>

          {user ?
          <div style={{
            background: DS.surface, borderRadius: 6, padding: '10px 12px',
            display: 'flex', alignItems: 'center', gap: 10
          }}>
              <div style={{
              width: 34, height: 34, borderRadius: '50%', background: DS.gold,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: SANS, fontWeight: 800, color: DS.goldText, fontSize: 14, flexShrink: 0
            }}>{(user.name || 'U').charAt(0).toUpperCase()}</div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 13, color: DS.text,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
                <div style={{ fontFamily: SERIF, fontSize: 12, color: DS.muted,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</div>
              </div>
            </div> :

          <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => {onNavigate('login');onClose();}} style={{
              flex: 1, border: `1.5px solid ${DS.red}`, color: DS.red, background: 'none',
              padding: 8, fontFamily: SANS, fontSize: 12, fontWeight: 700
            }}>Masuk</button>
              <button onClick={() => {onNavigate('register');onClose();}} style={{
              flex: 1, border: 'none', color: '#fff', background: DS.red,
              padding: 8, fontFamily: SANS, fontSize: 12, fontWeight: 700
            }}>Daftar</button>
            </div>
          }
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '6px 0', overflowY: 'auto' }}>
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button key={item.id} onClick={() => {onNavigate(item.id);onClose();}}
              style={{
                display: 'flex', alignItems: 'center', gap: 14, width: '100%',
                padding: '11px 20px', border: 'none', textAlign: 'left',
                background: active ? DS.surface : 'transparent',
                borderLeft: `3px solid ${active ? DS.red : 'transparent'}`,
                fontFamily: SANS, fontSize: 14, fontWeight: active ? 600 : 400,
                color: active ? DS.red : DS.text, transition: 'background 0.15s'
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: 18, color: 'inherit' }}>
                  {item.icon}
                </span>
                {item.label}
              </button>);

          })}
        </nav>

        {user &&
        <div style={{ padding: '12px 20px', borderTop: `1px solid ${DS.border}` }}>
            <button style={{
            width: '100%', border: `1px solid ${DS.border}`, background: 'none',
            padding: 8, fontFamily: SANS, fontSize: 13, color: DS.muted
          }}>Keluar</button>
          </div>
        }
      </div>
    </div>);

};

// ── Toast ─────────────────────────────────────────────────────────────
const { useEffect: useEff2 } = React;

const Toast = ({ message, type, onClose }) => {
  useEff2(() => {const t = setTimeout(onClose, 3400);return () => clearTimeout(t);}, []);
  const bg = type === 'error' ? DS.red : DS.green;
  return (
    <div style={{
      position: 'fixed', top: 76, left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 200, background: bg, color: '#fff',
      padding: '10px 20px', borderRadius: 3,
      fontFamily: SANS, fontSize: 14, fontWeight: 500,
      boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
      display: 'flex', alignItems: 'center', gap: 8,
      animation: 'toastIn 0.3s ease both', whiteSpace: 'nowrap'
    }}>
      <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
        {type === 'error' ? 'error' : 'check_circle'}
      </span>
      {message}
    </div>);

};

Object.assign(window, { TopBar, BottomNav, DrawerMenu, Toast });