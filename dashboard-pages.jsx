// ── DashboardPage ──────────────────────────────────────────────────────
const MOCK_BOOKINGS = [
  {
    code: 'MIM-2024-A3F7K', status: 'upcoming',
    date: '15 Juni 2024', sesi: 'Sesi Pagi — 09:00 – 11:00',
    jenis: 'Umum', jumlah: 3, nama: 'Pengguna Museum',
  },
  {
    code: 'MIM-2024-BX2QP', status: 'upcoming',
    date: '22 Juni 2024', sesi: 'Sesi Sore — 13:00 – 15:00',
    jenis: 'Pelajar / Mahasiswa', jumlah: 12, nama: 'Pengguna Museum',
  },
  {
    code: 'MIM-2023-Z9TM1', status: 'past',
    date: '10 November 2023', sesi: 'Sesi Siang — 11:00 – 13:00',
    jenis: 'Umum', jumlah: 2, nama: 'Pengguna Museum',
  },
];

const StatusBadge = ({ status }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', gap: 5,
    padding: '3px 10px',
    background: status === 'upcoming' ? '#f0f9f4' : DS.surface,
    color: status === 'upcoming' ? DS.green : DS.muted,
    border: `1px solid ${status === 'upcoming' ? '#a0d3a7' : DS.border}`,
    fontFamily: SANS, fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
  }}>
    <span style={{ width: 6, height: 6, borderRadius: '50%', background: status === 'upcoming' ? DS.green : DS.muted, flexShrink: 0 }} />
    {status === 'upcoming' ? 'Akan Datang' : 'Selesai'}
  </span>
);

const BookingCard = ({ booking, onNavigate }) => (
  <div style={{
    background: DS.parchment, border: `1px solid ${DS.border}`, padding: '20px 24px',
    transition: 'box-shadow 0.2s',
  }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.07)'}
    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
      <div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 15, color: DS.red, letterSpacing: '0.04em', marginBottom: 3 }}>
          {booking.code}
        </div>
        <StatusBadge status={booking.status} />
      </div>
      {booking.status === 'upcoming' && (
        <button onClick={() => onNavigate('booking')} style={{
          border: `1.5px solid ${DS.red}`, color: DS.red, background: 'none',
          padding: '6px 14px', fontFamily: SANS, fontSize: 11, fontWeight: 700,
          letterSpacing: '0.05em', cursor: 'pointer',
        }}>Lihat Tiket</button>
      )}
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 24px' }}>
      {[
        { l: 'Tanggal',   v: booking.date    },
        { l: 'Sesi',      v: booking.sesi    },
        { l: 'Jenis',     v: booking.jenis   },
        { l: 'Pengunjung',v: `${booking.jumlah} Orang` },
      ].map(({ l, v }) => (
        <div key={l}>
          <div style={{ fontFamily: SANS, fontSize: 9, fontWeight: 700, color: DS.muted, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{l}</div>
          <div style={{ fontFamily: SERIF, fontSize: 14, color: DS.text }}>{v}</div>
        </div>
      ))}
    </div>
  </div>
);

const DashboardPage = ({ user, onNavigate }) => {
  const [tab, setTab] = React.useState('upcoming');

  if (!user) {
    return (
      <div className="page-in" style={{ minHeight: 'calc(100dvh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: DS.bg }}>
        <div style={{ textAlign: 'center', padding: '40px 24px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 48, color: DS.border, display: 'block', marginBottom: 16 }}>lock</span>
          <h3 style={{ fontFamily: SANS, fontSize: 20, fontWeight: 700, color: DS.text, marginBottom: 10 }}>Masuk Diperlukan</h3>
          <p style={{ fontFamily: SERIF, fontSize: 15, color: DS.muted, marginBottom: 28, maxWidth: 320, margin: '0 auto 28px' }}>
            Silakan masuk untuk mengakses halaman profil dan riwayat reservasi Anda.
          </p>
          <button onClick={() => onNavigate('login')} style={{
            background: DS.red, color: '#fff', border: 'none', padding: '13px 32px',
            fontFamily: SANS, fontSize: 13, fontWeight: 800, letterSpacing: '0.07em', cursor: 'pointer',
          }}>Masuk ke Dossier</button>
        </div>
      </div>
    );
  }

  const upcoming = MOCK_BOOKINGS.filter(b => b.status === 'upcoming');
  const past     = MOCK_BOOKINGS.filter(b => b.status === 'past');

  return (
    <div className="page-in" style={{ minHeight: 'calc(100dvh - 64px)', background: DS.bg }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 80px' }}>
        <div className="dash-grid">

          {/* ── Left: Profile card ── */}
          <div>
            <div style={{ background: DS.parchment, border: `1px solid ${DS.border}`, padding: '28px 24px', marginBottom: 16 }}>
              {/* Avatar */}
              <div style={{
                width: 64, height: 64, borderRadius: '50%', background: DS.gold,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: SANS, fontWeight: 800, color: DS.goldText, fontSize: 26,
                margin: '0 auto 16px',
              }}>{(user.name || 'U').charAt(0).toUpperCase()}</div>
              <div style={{ textAlign: 'center', marginBottom: 20 }}>
                <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 17, color: DS.text, marginBottom: 4 }}>{user.name}</div>
                <div style={{ fontFamily: SERIF, fontSize: 14, color: DS.muted }}>{user.email}</div>
              </div>
              <div style={{
                background: DS.surface, padding: '10px 14px',
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: 15, color: DS.green }}>verified</span>
                <span style={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, color: DS.green, letterSpacing: '0.05em' }}>
                  ANGGOTA TERVERIFIKASI
                </span>
              </div>
            </div>

            {/* Quick links */}
            <div style={{ background: DS.parchment, border: `1px solid ${DS.border}`, overflow: 'hidden' }}>
              {[
                { icon: 'event_available', label: 'Buat Reservasi Baru', action: () => onNavigate('booking') },
                { icon: 'photo_library',   label: 'Galeri Arsip',        action: () => onNavigate('gallery')  },
                { icon: 'timeline',        label: 'Linimasa Perjuangan', action: () => onNavigate('timeline') },
              ].map(({ icon, label, action }) => (
                <button key={label} onClick={action} style={{
                  display: 'flex', alignItems: 'center', gap: 12, width: '100%',
                  padding: '13px 20px', border: 'none', borderBottom: `1px solid ${DS.border}`,
                  background: 'transparent', fontFamily: SANS, fontSize: 13, color: DS.text,
                  cursor: 'pointer', textAlign: 'left', transition: 'background 0.15s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = DS.surface}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <span className="material-symbols-outlined" style={{ fontSize: 18, color: DS.red }}>
                    {icon}
                  </span>
                  {label}
                  <span className="material-symbols-outlined" style={{ fontSize: 14, color: DS.border, marginLeft: 'auto' }}>
                    chevron_right
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Right: Bookings ── */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
              <h2 style={{ fontFamily: SANS, fontSize: 22, fontWeight: 700, color: DS.text, letterSpacing: '-0.01em' }}>
                Riwayat Reservasi
              </h2>
              <button onClick={() => onNavigate('booking')} style={{
                background: DS.red, color: '#fff', border: 'none', padding: '9px 20px',
                fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: 15 }}>add</span>
                Reservasi Baru
              </button>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: `2px solid ${DS.border}`, marginBottom: 24, gap: 0 }}>
              {[
                { id: 'upcoming', label: `Akan Datang (${upcoming.length})` },
                { id: 'past',     label: `Selesai (${past.length})`         },
              ].map(t => (
                <button key={t.id} onClick={() => setTab(t.id)} style={{
                  background: 'none', border: 'none', padding: '10px 20px',
                  fontFamily: SANS, fontSize: 13, fontWeight: tab === t.id ? 700 : 400,
                  color: tab === t.id ? DS.red : DS.muted, cursor: 'pointer',
                  borderBottom: `2px solid ${tab === t.id ? DS.red : 'transparent'}`,
                  marginBottom: -2, transition: 'all 0.2s',
                }}>{t.label}</button>
              ))}
            </div>

            {/* Booking cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {(tab === 'upcoming' ? upcoming : past).map((b, i) => (
                <BookingCard key={i} booking={b} onNavigate={onNavigate} />
              ))}
              {(tab === 'upcoming' ? upcoming : past).length === 0 && (
                <div style={{
                  textAlign: 'center', padding: '48px 24px',
                  border: `1px dashed ${DS.border}`, background: DS.parchment,
                }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 36, color: DS.border, display: 'block', marginBottom: 12 }}>
                    {tab === 'upcoming' ? 'calendar_today' : 'history'}
                  </span>
                  <p style={{ fontFamily: SERIF, fontSize: 15, color: DS.muted }}>
                    {tab === 'upcoming' ? 'Belum ada reservasi mendatang.' : 'Belum ada riwayat kunjungan.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { DashboardPage });
