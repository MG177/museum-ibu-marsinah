// ── Gallery Page ───────────────────────────────────────────────────────
const IMG_UNI    = "https://lh3.googleusercontent.com/aida-public/AB6AXuBjThdHR2cFBfK8FguipmYHp2-x2_MNJzXo9uE40iARsgNyayj_d87ZCg0FntvfHPhPLSdEadstbJa0-xWH668VqWTJZrcl-5wzXPMeGsPXCpXhUeEQkLxCFNPavk0ZiOnmbih5FE5BcGd33NhNMO02eaz2BQzO6-IIUZuG77P3y_v8ZYmjPFOi8CRSF66GqLyBK0WWjyqEzdrIrMK4ekdKc9RwL6WzoDEyh4gSJmL6b6XCws_WQbOnTX_z_KXMeqcgcUOpHhVg8u6Q";
const IMG_BIKE   = "https://lh3.googleusercontent.com/aida-public/AB6AXuBSUIhqQr949TnXnSFaddGf3tJl35cq3RjYlhG0-I16H9_LH4vwq62OzK8e_noOgaXikLqAJ0LnY01_KwQxpz72IGJW3RJIeWtHK2w0jx6ZZ1zd82R1iUfCLFOCdBdH65YrvPNpB0H5OVa1zEWOwNFOsRGF4LykM-1RpGfm7WSWu-SzEOg9RGTpBoEkR6PvdhGa8Lkq1NxxF3BhFu7qHl4inAZ3mwyqZ3g09YmozTT0ox_pA7XUCSSZEuRpG4jWP_VQqy_DjMU_n_";
const IMG_MON    = "https://lh3.googleusercontent.com/aida-public/AB6AXuAH8xS8ePGPf18ww-Vp2eQhDbLVX7ilQ7UY9sP7PDMGoB1v3QEYEsobtfSjnUj3efwICwIeRyMH4_TBz3OR3SVqaVgNP6S9Qo6LYQwYaeF9fAdqUhD5fDxxxAx1J_RzQfXeqSG1Buv-UQPuOBtcoSJu3pUqGQRNTpeeN2_qf_iJpTdAAz420qDhYOu3DmDMcjbQc18Y7Oigf5Ny6EdigspLo1WJ21bEkZXbR10xc3Trvg5WKbGNYpKRmvnRaDVypyDu6rCbAILqda8T";
const IMG_DEMO1  = "https://lh3.googleusercontent.com/aida-public/AB6AXuAiU8ADiUM0CpHrJjBEucZi5_ac3_Ah_B8R_8F802ph9XMiN9q7ePilZuK3Xbl8CZlteN5GbwINaXMIOSDER746Wv4W3DfCrjw6R_6ZDvzvAqoC7KlnCc1hlMGcFbyiWzjq-EpKAcO2mmVjF9KNbeNBKfQRvTQBVTWb8pvPXYF-Z0q6JZRgeGe8LLW3tWpDuZKYZpSZ9kQMX4Cwe0brsTVsDUG56CLM-4A4bBzfBLNpFMjE9t7_JkH-CSRPXp3i_CcSysuvY3QTqnqu";
const IMG_BAG    = "https://lh3.googleusercontent.com/aida-public/AB6AXuD6JNV_aB2dHVS1epQ15qMFdvpqNVxpivK_Mw3el8gg1DNrTuKKezbAEXY_OZB2D74Hv-OE0s-jISLM9nD8avscks7NKUdg4BRHTdlWu8hEE4Xym0PimKI2hCmb43LxEEzoI4qVWwPyvyJBrfmwMpFrlspt9U2XJJtHat88c5ItFAXOE84jxqb4qpFsQZJ982zZNDRJMNUQwjQHQmSnqC4TeE83VR8gtPzD7MRVk3c5Wlc5eEgkHxU7mY_Js2K7hBFbkan52r3ZD1tq";
const IMG_DEMO2  = "https://lh3.googleusercontent.com/aida-public/AB6AXuBnf32aAPQYVgozswETMEhHwfD6bPQ_spr_vWlcLcM3wI_bYKM3H6dOD485kz42f_KRctn2ax0O9FOq7aZtyGK9aC1LDXdF5kPQIXZFmxnMpMTXJmolIZMWKy0jYsJMfLWs2OccX8uYP2vMMTSIOou0InrxiXDtWXF2D-jc5z0zz-aMar5lnzmMbIDXN12LwwufGQlWp6C5rRfAoKtpoDU8R2ML2fKqsEJhiIFnn6jB5oSQ55xCJ6zh4jCS3XmkHFa2srJj4fbzNO-z";

const ARTIFACTS = [
  { img: IMG_UNI,   cat: 'Pakaian Kerja',    title: 'Seragam PT CPS',       desc: 'Saksi bisu hari-hari terakhir di pabrik, 1993.' },
  { img: IMG_BIKE,  cat: 'Peninggalan',       title: 'Sepeda Ontel',          desc: 'Kendaraan harian menuju pabrik Sidoarjo.' },
  { img: IMG_BAG,   cat: 'Peninggalan',       title: 'Tas Kerja',             desc: 'Digunakan untuk membawa bekal dan buku catatan.' },
  { img: IMG_MON,   cat: 'Monumen',           title: 'Patung Nganjuk',        desc: 'Diresmikan sebagai penghormatan atas keberanian beliau.' },
  { img: IMG_DEMO1, cat: 'Dokumentasi',       title: 'Mogok Kerja CPS',       desc: 'Dokumentasi koordinasi tuntutan 12 poin hak buruh.' },
  { img: IMG_DEMO2, cat: 'Arsip Fisik',       title: 'Daftar Tuntutan',       desc: 'Salinan dokumen tuntutan kenaikan upah.' },
];

const GalleryPage = ({ onNavigate }) => {
  const [filter, setFilter] = React.useState('Semua');
  const cats = ['Semua', 'Peninggalan', 'Pakaian Kerja', 'Monumen', 'Dokumentasi', 'Arsip Fisik'];
  const visible = filter === 'Semua' ? ARTIFACTS : ARTIFACTS.filter(a => a.cat === filter);

  return (
    <div className="page-in" style={{ minHeight: 'calc(100dvh - 64px)', background: DS.bg }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 80px' }}>
        {/* Title */}
        <div style={{ borderLeft: `4px solid ${DS.red}`, paddingLeft: 20, marginBottom: 40 }}>
          <h2 style={{ fontFamily: SANS, fontSize: 32, fontWeight: 800, color: DS.text, letterSpacing: '-0.02em', marginBottom: 8 }}>
            Galeri Arsip Perjuangan
          </h2>
          <p style={{ fontFamily: SERIF, fontSize: 17, color: DS.muted, lineHeight: 1.7 }}>
            Menelusuri jejak keberanian melalui saksi bisu keseharian dan artefak sejarah Ibu Marsinah.
          </p>
        </div>

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{
              padding: '6px 16px', border: `1.5px solid ${filter === c ? DS.red : DS.border}`,
              background: filter === c ? DS.red : 'transparent',
              color: filter === c ? '#fff' : DS.muted,
              fontFamily: SANS, fontSize: 12, fontWeight: 600,
              letterSpacing: '0.04em', cursor: 'pointer', transition: 'all 0.2s',
            }}>{c}</button>
          ))}
        </div>

        {/* Grid */}
        <div className="gallery-grid">
          {visible.map((item, i) => (
            <div key={i} style={{
              background: DS.parchment, border: `1px solid ${DS.border}`,
              overflow: 'hidden', cursor: 'pointer',
              transition: 'box-shadow 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
              <div style={{ aspectRatio: '4/3', overflow: 'hidden', background: DS.surface }}>
                <img src={item.img} alt={item.title} style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  filter: 'grayscale(20%)', transition: 'transform 0.5s, filter 0.4s',
                }}
                  onMouseEnter={e => { e.target.style.transform = 'scale(1.05)'; e.target.style.filter = 'grayscale(0%)'; }}
                  onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.filter = 'grayscale(20%)'; }} />
              </div>
              <div style={{ padding: '16px 18px' }}>
                <span style={{
                  display: 'inline-block', padding: '2px 9px', marginBottom: 8,
                  background: DS.surface, color: DS.outline,
                  fontFamily: SANS, fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
                }}>{item.cat}</span>
                <h4 style={{ fontFamily: SANS, fontSize: 16, fontWeight: 700, color: DS.text, marginBottom: 4 }}>{item.title}</h4>
                <p style={{ fontFamily: SERIF, fontSize: 14, color: DS.muted, lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Timeline Page ──────────────────────────────────────────────────────
const EVENTS = [
  { year: '1969', month: 'November', title: 'Kelahiran di Nglundo', desc: 'Marsinah lahir di Desa Nglundo, Kecamatan Sukomoro, Nganjuk, Jawa Timur. Tumbuh dalam keluarga sederhana yang menanamkan nilai kerja keras.', color: DS.goldText, bg: DS.gold },
  { year: '1989', month: 'Maret', title: 'Masuk Dunia Kerja', desc: 'Marsinah mulai bekerja di PT Catur Putra Surya (CPS), pabrik jam tangan di Porong, Sidoarjo. Di sinilah ia mulai mengenal perjuangan buruh.', color: DS.muted, bg: DS.surface },
  { year: '1993', month: 'Mei', title: 'Memimpin Aksi Mogok', desc: 'Marsinah menjadi salah satu koordinator mogok kerja massal di PT CPS, menuntut kenaikan upah minimum dan perbaikan kondisi kerja. Ia mewakili 150 buruh yang menuntut 12 poin perubahan.', color: DS.red, bg: DS.parchDeep },
  { year: '1993', month: '5 Mei', title: 'PHK Massal', desc: 'Setelah aksi mogok, pihak manajemen dan aparat militer menekan para buruh. Marsinah menolak menandatangani surat pengunduran diri dan terus memperjuangkan hak rekan-rekannya.', color: DS.muted, bg: DS.surface },
  { year: '1993', month: '8 Mei', title: 'Penghilangan Paksa', desc: 'Marsinah tidak pulang ke rumah. Tubuhnya ditemukan di Dusun Jegong, Nganjuk pada 9 Mei 1993 dengan tanda-tanda kekerasan yang mengenaskan.', color: '#fff', bg: DS.red },
  { year: '2012', month: 'Mei', title: 'Pahlawan Nasional', desc: 'Pemerintah Republik Indonesia resmi menetapkan Marsinah sebagai Pahlawan Nasional melalui Keputusan Presiden. Perjuangannya diakui sebagai simbol hak asasi manusia dan ketenagakerjaan.', color: DS.goldText, bg: DS.gold },
];

const TimelinePage = () => (
  <div className="page-in" style={{ minHeight: 'calc(100dvh - 64px)', background: DS.bg }}>
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px 80px' }}>
      <div style={{ borderLeft: `4px solid ${DS.red}`, paddingLeft: 20, marginBottom: 56 }}>
        <h2 style={{ fontFamily: SANS, fontSize: 32, fontWeight: 800, color: DS.text, letterSpacing: '-0.02em', marginBottom: 8 }}>
          Linimasa Perjuangan
        </h2>
        <p style={{ fontFamily: SERIF, fontSize: 17, color: DS.muted, lineHeight: 1.7 }}>
          Rekonstruksi perjalanan hidup Marsinah dari lahir hingga warisannya diabadikan sejarah.
        </p>
      </div>

      {/* Timeline */}
      <div style={{ position: 'relative', paddingLeft: 40 }}>
        {/* Vertical line */}
        <div style={{
          position: 'absolute', left: 15, top: 0, bottom: 0,
          width: 2, background: `linear-gradient(to bottom, ${DS.red}, ${DS.border})`,
        }} />

        {EVENTS.map((ev, i) => (
          <div key={i} style={{ position: 'relative', marginBottom: 48 }}>
            {/* Dot */}
            <div style={{
              position: 'absolute', left: -32, top: 4,
              width: 18, height: 18, borderRadius: '50%',
              background: ev.bg, border: `3px solid ${DS.bg}`,
              boxShadow: `0 0 0 2px ${ev.bg === DS.surface ? DS.border : ev.bg}`,
            }} />

            {/* Card */}
            <div style={{
              background: DS.parchment, border: `1px solid ${DS.border}`, padding: '22px 26px',
              transition: 'box-shadow 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 3px 16px rgba(0,0,0,0.08)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'baseline', marginBottom: 10, flexWrap: 'wrap' }}>
                <span style={{
                  fontFamily: SANS, fontWeight: 800, fontSize: 22, color: DS.red, letterSpacing: '-0.01em',
                }}>{ev.year}</span>
                <span style={{
                  fontFamily: SANS, fontSize: 11, fontWeight: 700, color: DS.muted,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                }}>{ev.month}</span>
                <div style={{
                  width: 28, height: 3, background: ev.bg === DS.surface ? DS.border : ev.bg,
                  marginLeft: 'auto',
                }} />
              </div>
              <h3 style={{ fontFamily: SANS, fontSize: 18, fontWeight: 700, color: DS.text, marginBottom: 10 }}>{ev.title}</h3>
              <p style={{ fontFamily: SERIF, fontSize: 15, color: DS.muted, lineHeight: 1.75 }}>{ev.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ── Visit Page ─────────────────────────────────────────────────────────
const VisitPage = ({ onNavigate }) => {
  const hours = [
    { day: 'Selasa – Jumat',  time: '09:00 – 16:00', open: true  },
    { day: 'Sabtu – Minggu',  time: '09:00 – 17:00', open: true  },
    { day: 'Senin',           time: 'Tutup',          open: false },
    { day: 'Hari Libur Nasional', time: 'Tutup',     open: false },
  ];

  const infos = [
    { icon: 'location_on',   label: 'Alamat',   val: 'Jl. Raya Porong, Sidoarjo, Jawa Timur 61274' },
    { icon: 'phone',         label: 'Telepon',  val: '+62 31 8912 3456' },
    { icon: 'mail',          label: 'Email',    val: 'info@museummarsinah.id' },
    { icon: 'directions_bus',label: 'Angkutan', val: 'Bus Sidoarjo–Porong, turun Halte CPS' },
  ];

  return (
    <div className="page-in" style={{ minHeight: 'calc(100dvh - 64px)', background: DS.bg }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 80px' }}>
        <div style={{ borderLeft: `4px solid ${DS.red}`, paddingLeft: 20, marginBottom: 40 }}>
          <h2 style={{ fontFamily: SANS, fontSize: 32, fontWeight: 800, color: DS.text, letterSpacing: '-0.02em', marginBottom: 8 }}>
            Kunjungi Kami
          </h2>
          <p style={{ fontFamily: SERIF, fontSize: 17, color: DS.muted, lineHeight: 1.7 }}>
            Temukan kami di Sidoarjo dan rasakan pengalaman mengenang perjuangan langsung di tempat sejarah.
          </p>
        </div>

        <div className="visit-grid">
          {/* Info card */}
          <div>
            <div style={{ background: DS.parchment, border: `1px solid ${DS.border}`, padding: '28px 28px', marginBottom: 20 }}>
              <h3 style={{ fontFamily: SANS, fontWeight: 700, fontSize: 15, color: DS.text, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 20 }}>
                Informasi Kunjungan
              </h3>
              {infos.map(({ icon, label, val }) => (
                <div key={label} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 18 }}>
                  <div style={{
                    width: 36, height: 36, background: DS.surface, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 18, color: DS.red }}>
                      {icon}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontFamily: SANS, fontSize: 10, fontWeight: 700, color: DS.muted, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 3 }}>{label}</div>
                    <div style={{ fontFamily: SERIF, fontSize: 15, color: DS.text, lineHeight: 1.5 }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => onNavigate('booking')} style={{
              width: '100%', background: DS.red, color: '#fff', border: 'none',
              padding: '15px', fontFamily: SANS, fontSize: 13, fontWeight: 800,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>event_available</span>
              Reservasi Tiket Gratis
            </button>
          </div>

          {/* Hours + map */}
          <div>
            <div style={{ background: DS.parchment, border: `1px solid ${DS.border}`, padding: '28px 28px', marginBottom: 20 }}>
              <h3 style={{ fontFamily: SANS, fontWeight: 700, fontSize: 15, color: DS.text, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 20 }}>
                Jam Operasional
              </h3>
              {hours.map(({ day, time, open }) => (
                <div key={day} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '11px 0', borderBottom: `1px solid ${DS.border}`,
                }}>
                  <span style={{ fontFamily: SERIF, fontSize: 15, color: DS.text }}>{day}</span>
                  <span style={{
                    fontFamily: SANS, fontSize: 13, fontWeight: 700,
                    color: open ? DS.green : DS.error, letterSpacing: '0.02em',
                  }}>{time}</span>
                </div>
              ))}
              <p style={{ fontFamily: SERIF, fontSize: 13, color: DS.muted, marginTop: 14, fontStyle: 'italic', lineHeight: 1.6 }}>
                * Kunjungan harus melalui reservasi terlebih dahulu. Kapasitas dibatasi 50 orang per sesi.
              </p>
            </div>

            {/* Map placeholder */}
            <div style={{
              background: DS.surfHigh, border: `1px solid ${DS.border}`,
              height: 200, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 12,
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: 36, color: DS.outline }}>map</span>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: DS.muted }}>Peta Lokasi</div>
                <div style={{ fontFamily: SERIF, fontSize: 12, color: DS.outline, marginTop: 4 }}>Jl. Raya Porong, Sidoarjo</div>
              </div>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" style={{
                fontFamily: SANS, fontSize: 11, fontWeight: 700, color: DS.red,
                letterSpacing: '0.06em', textDecoration: 'none',
              }}>Buka di Google Maps →</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Gallery Detail Page ────────────────────────────────────────────────
const GalleryDetailPage = ({ artifactId, onNavigate }) => {
  const artifacts = window.H_ARTIFACTS_FULL || [];
  const item = artifacts.find(a => a.id === artifactId) || artifacts[0];
  if (!item) return null;

  const related = artifacts.filter(a => a.id !== item.id).slice(0, 3);

  return (
    <div className="page-in" style={{ minHeight: 'calc(100dvh - 64px)', background: DS.bg }}>
      {/* Back bar */}
      <div style={{ background: DS.parchment, borderBottom: `1px solid ${DS.border}`, padding: '12px 24px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <button onClick={() => onNavigate('home')} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6,
            fontFamily: SANS, fontSize: 12, fontWeight: 600,
            color: DS.muted, letterSpacing: '0.05em', transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.color = DS.red}
            onMouseLeave={e => e.currentTarget.style.color = DS.muted}>
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_back</span>
            Kembali ke Galeri
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* Hero image */}
        <div style={{
          width: '100%', aspectRatio: '16/7', overflow: 'hidden',
          background: DS.surfHigh, marginBottom: 36,
        }}>
          <img src={item.img} alt={item.title} style={{
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'grayscale(15%)', transition: 'filter 0.5s',
          }}
            onMouseEnter={e => e.target.style.filter = 'grayscale(0%)'}
            onMouseLeave={e => e.target.style.filter = 'grayscale(15%)'} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32 }}>
          <div>
            {/* Category + title */}
            <span style={{
              display: 'inline-block', padding: '3px 12px', marginBottom: 14,
              background: DS.red, color: '#fff',
              fontFamily: SANS, fontSize: 10, fontWeight: 800,
              letterSpacing: '0.14em', textTransform: 'uppercase',
            }}>{item.cat}</span>

            <h1 style={{
              fontFamily: SANS, fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800,
              color: DS.text, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 20,
            }}>{item.title}</h1>

            {/* Metadata row */}
            <div style={{
              display: 'flex', gap: 28, flexWrap: 'wrap', marginBottom: 20,
              paddingBottom: 20, borderBottom: `1px solid ${DS.border}`,
            }}>
              {[
                { icon: 'schedule', label: 'Periode', val: item.period },
                { icon: 'location_on', label: 'Lokasi', val: item.location },
              ].map(({ icon, label, val }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 16, color: DS.red, marginTop: 2, flexShrink: 0 }}>{icon}</span>
                  <div>
                    <div style={{ fontFamily: SANS, fontSize: 9, fontWeight: 700, color: DS.muted, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{label}</div>
                    <div style={{ fontFamily: SERIF, fontSize: 14, color: DS.text }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 32 }}>
              {item.tags.map(tag => (
                <span key={tag} style={{
                  padding: '4px 12px', background: DS.surface,
                  border: `1px solid ${DS.border}`,
                  fontFamily: SANS, fontSize: 11, fontWeight: 600,
                  color: DS.muted, letterSpacing: '0.04em',
                }}>{tag}</span>
              ))}
            </div>

            {/* Full description */}
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontFamily: SANS, fontWeight: 700, fontSize: 14, color: DS.text, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 14 }}>
                Tentang Koleksi Ini
              </h2>
              <p style={{ fontFamily: SERIF, fontSize: 17, color: DS.text, lineHeight: 1.85 }}>
                {item.fullDesc}
              </p>
            </div>

            {/* Context */}
            <div style={{ background: DS.parchment, border: `1px solid ${DS.border}`, borderLeft: `4px solid ${DS.red}`, padding: '20px 24px', marginBottom: 40 }}>
              <h2 style={{ fontFamily: SANS, fontWeight: 700, fontSize: 12, color: DS.red, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
                Konteks Sejarah
              </h2>
              <p style={{ fontFamily: SERIF, fontSize: 16, color: DS.muted, lineHeight: 1.85 }}>
                {item.context}
              </p>
            </div>

            {/* Related artifacts */}
            <div>
              <h2 style={{ fontFamily: SANS, fontWeight: 700, fontSize: 12, color: DS.text, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 18 }}>
                Koleksi Terkait
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
                {related.map(rel => (
                  <button key={rel.id} onClick={() => onNavigate('gallery-detail', rel.id)}
                    style={{
                      background: 'none', border: `1px solid ${DS.border}`, cursor: 'pointer',
                      textAlign: 'left', padding: 0, overflow: 'hidden',
                      transition: 'box-shadow 0.2s, border-color 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.09)'; e.currentTarget.style.borderColor = DS.outline; }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = DS.border; }}>
                    <div style={{ aspectRatio: '4/3', overflow: 'hidden', background: DS.surfHigh }}>
                      <img src={rel.img} alt={rel.title} style={{
                        width: '100%', height: '100%', objectFit: 'cover',
                        filter: 'grayscale(30%)', transition: 'transform 0.4s, filter 0.4s',
                      }}
                        onMouseEnter={e => { e.target.style.transform = 'scale(1.05)'; e.target.style.filter = 'grayscale(0%)'; }}
                        onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.filter = 'grayscale(30%)'; }} />
                    </div>
                    <div style={{ padding: '10px 12px' }}>
                      <div style={{ fontFamily: SANS, fontSize: 9, color: DS.outline, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 3 }}>{rel.cat}</div>
                      <div style={{ fontFamily: SANS, fontSize: 13, fontWeight: 700, color: DS.text }}>{rel.title}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { GalleryPage, TimelinePage, VisitPage, GalleryDetailPage });
