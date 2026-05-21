const { useState: useHState, useEffect: useHEffect, useRef: useHRef } = React;

// ── Shared image URLs ─────────────────────────────────────────────────
const H_HERO    = "https://lh3.googleusercontent.com/aida-public/AB6AXuAfbYGtZGYiJziky3GSQVvS1UMToz75RHRa70QnkFogDIg6t83O5hPPfJ_YW0eN2Ly30wDORbtaxcVxgXmzTc7s0S3guZ1HbFV77ZKTqKpKDgYlyXN0mYCf7TNs1jipogCLjSIuynUsGzAwrVjzplQBCsmGDaS_D2DKimrW5jNtr0xYznsbx7qasnv-CLSlPruFAmKMYEAeO24WUenxLy1N9iGU1pogxGuehyYpisWOsFa2JdjehkPmTwbh7KHkairtMC6P_gK0XHco";
const H_UNI     = "https://lh3.googleusercontent.com/aida-public/AB6AXuBjThdHR2cFBfK8FguipmYHp2-x2_MNJzXo9uE40iARsgNyayj_d87ZCg0FntvfHPhPLSdEadstbJa0-xWH668VqWTJZrcl-5wzXPMeGsPXCpXhUeEQkLxCFNPavk0ZiOnmbih5FE5BcGd33NhNMO02eaz2BQzO6-IIUZuG77P3y_v8ZYmjPFOi8CRSF66GqLyBK0WWjyqEzdrIrMK4ekdKc9RwL6WzoDEyh4gSJmL6b6XCws_WQbOnTX_z_KXMeqcgcUOpHhVg8u6Q";
const H_BIKE    = "https://lh3.googleusercontent.com/aida-public/AB6AXuBSUIhqQr949TnXnSFaddGf3tJl35cq3RjYlhG0-I16H9_LH4vwq62OzK8e_noOgaXikLqAJ0LnY01_KwQxpz72IGJW3RJIeWtHK2w0jx6ZZ1zd82R1iUfCLFOCdBdH65YrvPNpB0H5OVa1zEWOwNFOsRGF4LykM-1RpGfm7WSWu-SzEOg9RGTpBoEkR6PvdhGa8Lkq1NxxF3BhFu7qHl4inAZ3mwyqZ3g09YmozTX_z_KXMeqcgcUOpHhVg8u6Q";
const H_BAG     = "https://lh3.googleusercontent.com/aida-public/AB6AXuD6JNV_aB2dHVS1epQ15qMFdvpqNVxpivK_Mw3el8gg1DNrTuKKezbAEXY_OZB2D74Hv-OE0s-jISLM9nD8avscks7NKUdg4BRHTdlWu8hEE4Xym0PimKI2hCmb43LxEEzoI4qVWwPyvyJBrfmwMpFrlspt9U2XJJtHat88c5ItFAXOE84jxqb4qpFsQZJ982zZNDRJMNUQwjQHQmSnqC4TeE83VR8gtPzD7MRVk3c5Wlc5eEgkHxU7mY_Js2K7hBFbkan52r3ZD1tq";
const H_MON     = "https://lh3.googleusercontent.com/aida-public/AB6AXuAH8xS8ePGPf18ww-Vp2eQhDbLVX7ilQ7UY9sP7PDMGoB1v3QEYEsobtfSjnUj3efwICwIeRyMH4_TBz3OR3SVqaVgNP6S9Qo6LYQwYaeF9fAdqUhD5fDxxxAx1J_RzQfXeqSG1Buv-UQPuOBtcoSJu3pUqGQRNTpeeN2_qf_iJpTdAAz420qDhYOu3DmDMcjbQc18Y7Oigf5Ny6EdigspLo1WJ21bEkZXbR10xc3Trvg5WKbGNYpKRmvnRaDVypyDu6rCbAILqda8T";
const H_DEMO    = "https://lh3.googleusercontent.com/aida-public/AB6AXuAiU8ADiUM0CpHrJjBEucZi5_ac3_Ah_B8R_8F802ph9XMiN9q7ePilZuK3Xbl8CZlteN5GbwINaXMIOSDER746Wv4W3DfCrjw6R_6ZDvzvAqoC7KlnCc1hlMGcFbyiWzjq-EpKAcO2mmVjF9KNbeNBKfQRvTQBVTWb8pvPXYF-Z0q6JZRgeGe8LLW3tWpDuZKYZpSZ9kQMX4Cwe0brsTVsDUG56CLM-4A4bBzfBLNpFMjE9t7_JkH-CSRPXp3i_CcSysuvY3QTqnqu";
const H_SOL     = "https://lh3.googleusercontent.com/aida-public/AB6AXuBQQGw9UvdrIRVtGpMillHfadE-eGlQatVurTIOYfbhp7pFrRBmhsO4sIIfwGEL0hXRM31h6ZMlHzSsptaCIVlXFgmB-pmTuC7uHJoO-BiN6d4QcC9nfx3Wpmc_CIwuRXlWV7E9pjEfqI7aUNgq1NCTrYbSKedLhDNs0tRf1lnrB9cqLPKi6_0BMnzjUci0j0fAn81eQCGR54nfnTNzV3CW5BZW7ABjbhtfyeGucJh6oSva0_nZxHhNQPLzRv4TP-yisbIpSdfUIZZS";

// ── Data ──────────────────────────────────────────────────────────────
const H_EVENTS = [
  { year:'1969', month:'November', title:'Kelahiran di Nglundo',   desc:'Marsinah lahir di Desa Nglundo, Nganjuk, Jawa Timur. Tumbuh dalam keluarga sederhana yang menanamkan nilai kerja keras dan kejujuran.', dot: DS.gold },
  { year:'1989', month:'Maret',    title:'Masuk Dunia Kerja',      desc:'Mulai bekerja di PT Catur Putra Surya (CPS), pabrik jam tangan di Porong, Sidoarjo. Di sinilah ia mengenal langsung perjuangan buruh.', dot: DS.outline },
  { year:'1993', month:'Mei',      title:'Memimpin Aksi Mogok',    desc:'Menjadi koordinator mogok kerja massal menuntut kenaikan upah minimum. Mewakili 150 buruh dengan 12 poin tuntutan perubahan kondisi kerja.', dot: DS.red },
  { year:'1993', month:'5 Mei',    title:'PHK & Tekanan Aparat',   desc:'Manajemen dan aparat menekan para buruh. Marsinah menolak menandatangani surat pengunduran diri dan terus memperjuangkan hak rekan-rekannya.', dot: DS.outline },
  { year:'1993', month:'8 Mei',    title:'Penghilangan Paksa',     desc:'Marsinah tidak pulang ke rumah. Tubuhnya ditemukan di Dusun Jegong, Nganjuk dengan tanda-tanda kekerasan yang mengenaskan.', dot: DS.red },
  { year:'2012', month:'Mei',      title:'Pahlawan Nasional',      desc:'Pemerintah RI resmi menetapkan Marsinah sebagai Pahlawan Nasional. Perjuangannya diakui sebagai simbol hak asasi manusia Indonesia.', dot: DS.gold },
];

const H_ARTIFACTS_FULL = [
  {
    id:0, img:H_UNI, cat:'Pakaian Kerja', title:'Seragam PT CPS',
    desc:'Saksi bisu hari-hari terakhir di pabrik, 1993.',
    period:'1989 – 1993', location:'PT Catur Putra Surya, Porong, Sidoarjo',
    fullDesc:'Seragam kerja berwarna biru muda ini adalah koleksi paling ikonik di Museum Ibu Marsinah. Dikenakan Marsinah selama hampir empat tahun bekerja di pabrik jam tangan PT Catur Putra Surya, seragam ini menjadi simbol perjuangan buruh Indonesia yang tak pernah padam. Terbuat dari bahan katun dengan jahitan sederhana, ia mencerminkan kondisi kerja yang keras namun dipenuhi semangat kolektif para buruh.',
    context:'Pada Mei 1993, Marsinah mengenakan seragam ini saat memimpin aksi mogok kerja yang menuntut kenaikan upah minimum dan perbaikan kondisi kerja. Seragam ini diserahkan keluarga Marsinah ke museum sebagai bagian dari koleksi peninggalan pribadinya.',
    tags:['Peninggalan Pribadi','Koleksi Utama','Era 1990-an'],
  },
  {
    id:1, img:H_BIKE, cat:'Peninggalan', title:'Sepeda Ontel',
    desc:'Kendaraan harian menuju pabrik Sidoarjo.',
    period:'ca. 1985', location:'Nglundo, Nganjuk → Porong, Sidoarjo',
    fullDesc:'Sepeda ontel tua ini adalah satu-satunya alat transportasi yang dimiliki Marsinah. Setiap pagi ia mengayuhnya puluhan kilometer dari tempat tinggalnya menuju pabrik PT CPS. Sepeda ini menjadi bukti nyata kerja keras dan ketabahan seorang buruh yang rela berkorban demi keadilan.',
    context:'Kondisi fisik sepeda yang sederhana mencerminkan keterbatasan ekonomi yang dialami Marsinah. Meski demikian, ia tidak pernah mengeluh dan selalu tiba tepat waktu di pabrik untuk memenuhi kewajibannya.',
    tags:['Peninggalan Pribadi','Transportasi','Kehidupan Sehari-hari'],
  },
  {
    id:2, img:H_BAG, cat:'Peninggalan', title:'Tas Kerja',
    desc:'Untuk membawa bekal dan buku catatan setiap hari.',
    period:'ca. 1990', location:'PT Catur Putra Surya, Porong, Sidoarjo',
    fullDesc:'Tas kanvas sederhana ini menemani Marsinah setiap hari ke pabrik. Di dalamnya tersimpan bekal makan siang yang disiapkan sendiri, buku catatan kecil berisi notulen rapat serikat buruh, dan dokumen-dokumen tuntutan upah yang sedang diperjuangkannya.',
    context:'Buku catatan yang ditemukan di dalam tas ini berisi tulisan tangan Marsinah mengenai rencana aksi buruh dan daftar nama rekan-rekan pendukungnya. Dokumen ini kini disimpan dalam ruang arsip museum.',
    tags:['Peninggalan Pribadi','Arsip Dokumen'],
  },
  {
    id:3, img:H_MON, cat:'Monumen', title:'Patung Monumen Nganjuk',
    desc:'Diresmikan sebagai penghormatan atas keberanian beliau.',
    period:'2013', location:'Alun-alun Kota Nganjuk, Jawa Timur',
    fullDesc:'Patung perunggu setinggi tiga meter ini diresmikan setahun setelah Marsinah ditetapkan sebagai Pahlawan Nasional. Karya seniman lokal Jawa Timur, patung ini menampilkan Marsinah dengan tangan terkepal ke atas — gestur yang melambangkan semangat perlawanan dan keberanian tanpa batas.',
    context:'Peresmian patung ini dihadiri ribuan buruh dari seluruh Jawa Timur. Setiap tahun pada tanggal 8 Mei, berbagai organisasi buruh mengadakan ziarah dan upacara peringatan di lokasi ini sebagai bentuk penghormatan kolektif.',
    tags:['Monumen','Seni Publik','Penghargaan Nasional'],
  },
  {
    id:4, img:H_DEMO, cat:'Dokumentasi', title:'Mogok Kerja PT CPS — Mei 1993',
    desc:'Dokumentasi koordinasi tuntutan 12 poin hak buruh.',
    period:'Mei 1993', location:'PT Catur Putra Surya, Porong, Sidoarjo',
    fullDesc:'Foto dan dokumen ini merekam momen bersejarah ketika 150 buruh PT CPS melakukan aksi mogok kerja terorganisir pada Mei 1993. Dipimpin oleh Marsinah, aksi ini menuntut 12 poin perubahan meliputi kenaikan upah minimum, perbaikan fasilitas kesehatan, dan penghapusan sistem lembur paksa.',
    context:'Aksi mogok berlangsung tiga hari dan menarik perhatian media nasional. Namun, keterlibatan aparat dalam penanganan aksi berujung pada PHK massal dan tragedi penghilangan paksa Marsinah pada 8 Mei 1993.',
    tags:['Dokumentasi Sejarah','Aksi Buruh','Arsip 1993'],
  },
  {
    id:5, img:H_SOL, cat:'Dokumentasi', title:'Aksi Solidaritas Modern',
    desc:'Bagaimana semangat Marsinah terus hidup di era modern.',
    period:'2004 – sekarang', location:'Berbagai kota di Indonesia',
    fullDesc:'Kumpulan dokumentasi aksi solidaritas yang terinspirasi oleh perjuangan Marsinah, mulai dari demonstrasi buruh di Jakarta, Surabaya, hingga Bandung. Foto-foto ini menunjukkan bahwa semangat Marsinah tidak pernah padam — generasi baru aktivis terus mengangkat namanya sebagai simbol perlawanan.',
    context:'Setiap tahun pada Hari Buruh (1 Mei) dan tanggal wafat Marsinah (8 Mei), ribuan buruh dari berbagai serikat turun ke jalan mengenakan atribut bergambar Marsinah, menuntut keadilan yang lebih baik bagi kaum pekerja Indonesia.',
    tags:['Dokumentasi Modern','Gerakan Buruh','Warisan Perjuangan'],
  },
];
window.H_ARTIFACTS_FULL = H_ARTIFACTS_FULL;

const H_VISIT_INFOS = [
  { icon:'location_on',    label:'Alamat',    val:'Jl. Raya Porong, Sidoarjo, Jawa Timur 61274' },
  { icon:'phone',          label:'Telepon',   val:'+62 31 8912 3456' },
  { icon:'mail',           label:'Email',     val:'info@museummarsinah.id' },
  { icon:'directions_bus', label:'Angkutan',  val:'Bus Sidoarjo–Porong, turun Halte CPS' },
];

const H_HOURS = [
  { day:'Selasa – Jumat',       time:'09:00 – 16:00', open:true  },
  { day:'Sabtu – Minggu',       time:'09:00 – 17:00', open:true  },
  { day:'Senin',                time:'Tutup',           open:false },
  { day:'Hari Libur Nasional',  time:'Tutup',           open:false },
];

// ── useReveal hook — safe to use in component bodies ─────────────────
const useReveal = (threshold = 0.12) => {
  const ref = useHRef(null);
  useHEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('is-visible'); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
};

// ── Animated counter ──────────────────────────────────────────────────
const AnimCounter = ({ target, suffix = '', duration = 1500 }) => {
  const [val, setVal] = useHState(0);
  const ref  = useHRef(null);
  const done = useHRef(false);
  useHEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !done.current) {
        done.current = true;
        const t0 = Date.now();
        const tick = () => {
          const p = Math.min((Date.now() - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.unobserve(el);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <span ref={ref}>{val.toLocaleString('id-ID')}{suffix}</span>;
};

// ── Section header ────────────────────────────────────────────────────
const HSectionHeader = ({ sup, title, body }) => {
  const ref = useReveal(0.1);
  return (
    <div ref={ref} className="reveal" style={{ marginBottom: 52 }}>
      <span style={{
        display:'inline-block', padding:'3px 14px', marginBottom:14,
        background:DS.red, color:'#fff',
        fontFamily:SANS, fontSize:10, fontWeight:800, letterSpacing:'0.14em', textTransform:'uppercase',
      }}>{sup}</span>
      <h2 style={{
        fontFamily:SANS, fontSize:'clamp(26px,4vw,40px)', fontWeight:800,
        color:DS.text, letterSpacing:'-0.02em', lineHeight:1.1, marginBottom:14,
      }}>{title}</h2>
      {body && <p style={{ fontFamily:SERIF, fontSize:17, color:DS.muted, lineHeight:1.75, maxWidth:560 }}>{body}</p>}
    </div>
  );
};

// ── Timeline item (proper component so hooks are valid) ───────────────
const HTimelineItem = ({ ev, idx }) => {
  const ref = useReveal(0.12);
  return (
    <div ref={ref} className={`reveal d-${(idx % 3) + 1}`}
      style={{ position:'relative', marginBottom:36 }}>
      {/* Dot */}
      <div style={{
        position:'absolute', left:-34, top:10, width:18, height:18, borderRadius:'50%',
        background: ev.dot === DS.outline ? DS.border : ev.dot,
        border:`3px solid ${DS.bg}`, zIndex:1,
        boxShadow:`0 0 0 2px ${ev.dot === DS.outline ? DS.border : ev.dot}`,
      }} />
      {/* Card */}
      <div style={{
        background:DS.parchment, border:`1px solid ${DS.border}`,
        padding:'20px 24px', transition:'box-shadow 0.25s, border-color 0.25s',
      }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow='0 4px 20px rgba(0,0,0,0.09)'; e.currentTarget.style.borderColor=DS.outline; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow='none'; e.currentTarget.style.borderColor=DS.border; }}>
        <div style={{ display:'flex', gap:12, alignItems:'baseline', marginBottom:8, flexWrap:'wrap' }}>
          <span style={{ fontFamily:SANS, fontWeight:800, fontSize:20, color:DS.red }}>{ev.year}</span>
          <span style={{ fontFamily:SANS, fontSize:10, fontWeight:700, color:DS.muted, letterSpacing:'0.1em', textTransform:'uppercase' }}>{ev.month}</span>
        </div>
        <h3 style={{ fontFamily:SANS, fontSize:17, fontWeight:700, color:DS.text, marginBottom:8 }}>{ev.title}</h3>
        <p style={{ fontFamily:SERIF, fontSize:14, color:DS.muted, lineHeight:1.75 }}>{ev.desc}</p>
      </div>
    </div>
  );
};

// ── Gallery card (proper component) ──────────────────────────────────
const HGalleryCard = ({ item, idx, onNavigate }) => {
  const ref = useReveal(0.08);
  return (
    <div ref={ref} className={`reveal d-${(idx % 4) + 1}`}
      style={{ background:DS.parchment, border:`1px solid ${DS.border}`, overflow:'hidden',
        cursor:'pointer', transition:'box-shadow 0.25s, border-color 0.25s' }}
      onClick={() => onNavigate && onNavigate('gallery-detail', item.id)}
      onMouseEnter={e => { e.currentTarget.style.boxShadow='0 6px 24px rgba(0,0,0,0.1)'; e.currentTarget.style.borderColor=DS.outline; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow='none'; e.currentTarget.style.borderColor=DS.border; }}>
      <div style={{ aspectRatio:'4/3', overflow:'hidden', background:DS.surface }}>
        <img src={item.img} alt={item.title} style={{
          width:'100%', height:'100%', objectFit:'cover',
          filter:'grayscale(25%)', transition:'transform 0.6s ease, filter 0.45s ease',
        }}
          onMouseEnter={e => { e.target.style.transform='scale(1.06)'; e.target.style.filter='grayscale(0%)'; }}
          onMouseLeave={e => { e.target.style.transform='scale(1)'; e.target.style.filter='grayscale(25%)'; }} />
      </div>
      <div style={{ padding:'14px 16px' }}>
        <span style={{
          display:'inline-block', padding:'2px 8px', marginBottom:7,
          background:DS.surface, color:DS.outline,
          fontFamily:SANS, fontSize:9, fontWeight:700, letterSpacing:'0.09em', textTransform:'uppercase',
        }}>{item.cat}</span>
        <h4 style={{ fontFamily:SANS, fontSize:15, fontWeight:700, color:DS.text, marginBottom:4 }}>{item.title}</h4>
        <p style={{ fontFamily:SERIF, fontSize:13, color:DS.muted, lineHeight:1.65 }}>{item.desc}</p>
      </div>
    </div>
  );
};

// ── Visit info card (proper component) ────────────────────────────────
const HVisitInfoCard = ({ icon, label, val, delay }) => {
  const ref = useReveal(0.1);
  return (
    <div ref={ref} className={`reveal d-${delay}`}
      style={{ display:'flex', gap:14, alignItems:'flex-start', marginBottom:16,
        padding:'18px 20px', background:DS.parchment, border:`1px solid ${DS.border}`,
        transition:'box-shadow 0.2s' }}
      onMouseEnter={e => e.currentTarget.style.boxShadow='0 3px 14px rgba(0,0,0,0.07)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow='none'}>
      <div style={{ width:40, height:40, background:DS.red, flexShrink:0,
        display:'flex', alignItems:'center', justifyContent:'center' }}>
        <span className="material-symbols-outlined" style={{ color:'#fff', fontSize:18 }}>{icon}</span>
      </div>
      <div>
        <div style={{ fontFamily:SANS, fontSize:10, fontWeight:700, color:DS.muted, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:4 }}>{label}</div>
        <div style={{ fontFamily:SERIF, fontSize:15, color:DS.text, lineHeight:1.5 }}>{val}</div>
      </div>
    </div>
  );
};

// ── Hours card (proper component) ─────────────────────────────────────
const HHoursCard = ({ hours }) => {
  const ref = useReveal(0.1);
  return (
    <div ref={ref} className="reveal"
      style={{ background:DS.parchment, border:`1px solid ${DS.border}`, padding:'28px', marginBottom:20 }}>
      <h3 style={{ fontFamily:SANS, fontWeight:700, fontSize:11, letterSpacing:'0.1em', textTransform:'uppercase', color:DS.text, marginBottom:18 }}>
        Jam Operasional
      </h3>
      {hours.map(({ day, time, open }) => (
        <div key={day} style={{ display:'flex', justifyContent:'space-between', alignItems:'center',
          padding:'12px 0', borderBottom:`1px solid ${DS.border}` }}>
          <span style={{ fontFamily:SERIF, fontSize:15, color:DS.text }}>{day}</span>
          <span style={{ fontFamily:SANS, fontSize:12, fontWeight:700, color:open ? DS.green : DS.error }}>{time}</span>
        </div>
      ))}
      <p style={{ fontFamily:SERIF, fontSize:13, color:DS.muted, marginTop:14, fontStyle:'italic', lineHeight:1.65 }}>
        * Kunjungan melalui reservasi terlebih dahulu. Maks. 50 orang/sesi.
      </p>
    </div>
  );
};

// ── Quote block (proper component) ────────────────────────────────────
const HQuoteBlock = () => {
  const ref = useReveal(0.2);
  return (
    <div ref={ref} className="reveal" style={{ maxWidth:680, margin:'0 auto', textAlign:'center' }}>
      <div style={{ fontFamily:SERIF, fontSize:60, color:`${DS.red}22`, lineHeight:1, marginBottom:20 }}>"</div>
      <blockquote style={{ fontFamily:SERIF, fontSize:20, fontStyle:'italic', color:DS.text, lineHeight:1.8, marginBottom:24 }}>
        "Keadilan tidak diberikan, ia harus diperjuangkan. Suara yang dibungkam akan meledak menjadi sejarah."
      </blockquote>
      <cite style={{ fontFamily:SANS, fontSize:11, fontWeight:700, color:DS.red, letterSpacing:'0.14em', textTransform:'uppercase' }}>
        — Catatan Perjuangan
      </cite>
    </div>
  );
};

// ── HomePage ──────────────────────────────────────────────────────────
const HomePage = ({ onNavigate }) => {
  const [heroReady,    setHeroReady]    = useHState(false);
  const [galFilter,   setGalFilter]    = useHState('Semua');
  const [activeSection,setActiveSection]= useHState('hero');

  // ── Scroll spy for dot navigator ──────────────────────────────────
  useHEffect(() => {
    const onScroll = () => {
      const checks = [
        { id:'section-visit',    key:'visit'    },
        { id:'section-gallery',  key:'gallery'  },
        { id:'section-timeline', key:'timeline' },
        { id:'section-stats',    key:'stats'    },
      ];
      for (const { id, key } of checks) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) { setActiveSection(key); return; }
      }
      setActiveSection('hero');
    };
    window.addEventListener('scroll', onScroll, { passive:true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    if (id === 'hero') { window.scrollTo({ top:0, behavior:'smooth' }); return; }
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior:'smooth' });
  };

  const galCats    = ['Semua','Peninggalan','Pakaian Kerja','Monumen','Dokumentasi'];
  const visibleGal = galFilter === 'Semua' ? H_ARTIFACTS_FULL : H_ARTIFACTS_FULL.filter(a => a.cat === galFilter);

  const dotNav = [
    { key:'hero',     id:'hero',             label:'Beranda'  },
    { key:'stats',    id:'section-stats',    label:'Statistik'},
    { key:'timeline', id:'section-timeline', label:'Linimasa' },
    { key:'gallery',  id:'section-gallery',  label:'Galeri'   },
    { key:'visit',    id:'section-visit',    label:'Kunjungi' },
  ];

  return (
    <div>
      {/* ── Floating dot navigator (desktop) ── */}
      <div className="nav-desktop" style={{
        position:'fixed', right:18, top:'50%', transform:'translateY(-50%)',
        flexDirection:'column', gap:10, zIndex:40, alignItems:'flex-end',
      }}>
        {dotNav.map(({ key, id, label }) => {
          const active = activeSection === key;
          return (
            <button key={key} onClick={() => scrollTo(id)} title={label}
              style={{ background:'none', border:'none', cursor:'pointer', padding:'3px 0',
                display:'flex', alignItems:'center', gap:8 }}>
              {active && (
                <span style={{ fontFamily:SANS, fontSize:10, fontWeight:700, color:DS.red,
                  letterSpacing:'0.07em', textTransform:'uppercase', animation:'pageIn 0.25s ease' }}>
                  {label}
                </span>
              )}
              <div style={{
                width:active ? 10 : 6, height:active ? 10 : 6, borderRadius:'50%', flexShrink:0,
                background: active ? DS.red : DS.border,
                border:`2px solid ${active ? DS.red : 'transparent'}`,
                transition:'all 0.3s',
              }} />
            </button>
          );
        })}
      </div>

      {/* ════════════════════════════════════════ */}
      {/* HERO — full viewport                    */}
      {/* ════════════════════════════════════════ */}
      <section id="hero" style={{ position:'relative', height:'100dvh', minHeight:600, overflow:'hidden', background:DS.surfHigh }}>
        <img src={H_HERO} alt="Marsinah" onLoad={() => setHeroReady(true)}
          style={{
            position:'absolute', inset:0, width:'100%', height:'100%',
            objectFit:'cover', objectPosition:'center top',
            filter:'grayscale(22%) contrast(1.06)',
            animation:'kenBurns 16s ease forwards',
            opacity: heroReady ? 1 : 0, transition:'opacity 1s',
          }} />
        <div style={{
          position:'absolute', inset:0,
          background:'linear-gradient(to top, rgba(105,0,8,0.96) 0%, rgba(105,0,8,0.44) 40%, rgba(255,249,235,0) 100%)',
        }} />

        {/* Hero text */}
        <div style={{
          position:'absolute', bottom:0, left:0, right:0,
          textAlign:'center', padding:'0 24px 88px',
          animation:'heroIn 0.9s ease 0.4s both',
        }}>
          <span style={{
            display:'inline-block', padding:'4px 16px', marginBottom:18,
            background:DS.gold, color:DS.goldText,
            fontFamily:SANS, fontSize:11, fontWeight:800, letterSpacing:'0.14em', textTransform:'uppercase',
          }}>Pahlawan Nasional · 1969 – 1993</span>

          <h1 style={{
            fontFamily:SANS, fontSize:'clamp(56px,10vw,112px)', fontWeight:800,
            color:'#fff', letterSpacing:'-0.04em', lineHeight:1,
            marginBottom:22, textShadow:'0 2px 40px rgba(0,0,0,0.22)',
          }}>MARSINAH</h1>

          <p style={{
            fontFamily:SERIF, fontSize:18, color:'rgba(255,255,255,0.8)',
            fontStyle:'italic', maxWidth:460, margin:'0 auto 34px', lineHeight:1.75,
          }}>Buruh, pejuang, pahlawan. Ia yang berdiri untuk yang tak bersuara.</p>

          <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
            <button onClick={() => scrollTo('section-timeline')} style={{
              background:'#fff', color:DS.red, border:'none',
              padding:'13px 30px', fontFamily:SANS, fontSize:12, fontWeight:800,
              letterSpacing:'0.08em', textTransform:'uppercase', transition:'opacity 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity='0.88'}
              onMouseLeave={e => e.currentTarget.style.opacity='1'}>
              Pelajari Kisahnya
            </button>
            <button onClick={() => onNavigate('booking')} style={{
              background:'transparent', color:'#fff',
              border:'1.5px solid rgba(255,255,255,0.52)',
              padding:'13px 30px', fontFamily:SANS, fontSize:12, fontWeight:700,
              letterSpacing:'0.08em', textTransform:'uppercase', transition:'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background='transparent'}>
              Reservasi Kunjungan
            </button>
          </div>
        </div>

        {/* Scroll mouse indicator */}
        <div style={{
          position:'absolute', bottom:28, left:'50%', transform:'translateX(-50%)',
          display:'flex', flexDirection:'column', alignItems:'center', gap:6,
          animation:'heroIn 1s 1.4s both', opacity:0.65,
        }}>
          <div style={{
            width:22, height:38, border:'1.5px solid rgba(255,255,255,0.5)',
            borderRadius:11, display:'flex', justifyContent:'center', paddingTop:5,
          }}>
            <div style={{
              width:3, height:8, background:'rgba(255,255,255,0.9)',
              borderRadius:2, animation:'scrollDot 1.6s ease-in-out infinite',
            }} />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* STATS — animated counters               */}
      {/* ════════════════════════════════════════ */}
      <section id="section-stats" style={{ background:DS.red, padding:'56px 24px' }}>
        <div style={{
          maxWidth:960, margin:'0 auto',
          display:'flex', justifyContent:'space-around', flexWrap:'wrap', gap:32, textAlign:'center',
        }}>
          {[
            { val:1993, suffix:'',  label:'Tahun Gugur',      delay:0    },
            { val:12,   suffix:'',  label:'Poin Tuntutan',    delay:100  },
            { val:150,  suffix:'+', label:'Buruh Terwakili',  delay:200  },
            { val:30,   suffix:'+', label:'Tahun Warisan',    delay:300  },
          ].map(({ val, suffix, label, delay }) => (
            <div key={label} style={{ minWidth:120 }}>
              <div style={{
                fontFamily:SANS, fontSize:'clamp(34px,5.5vw,54px)', fontWeight:800,
                color:'#fff', letterSpacing:'-0.02em', lineHeight:1, marginBottom:8,
              }}>
                <AnimCounter target={val} suffix={suffix} duration={1400 + delay} />
              </div>
              <div style={{ fontFamily:SANS, fontSize:10, color:'rgba(255,255,255,0.6)', letterSpacing:'0.1em', textTransform:'uppercase' }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* LINIMASA                                */}
      {/* ════════════════════════════════════════ */}
      <section id="section-timeline" style={{ background:DS.bg, padding:'88px 24px' }}>
        <div style={{ maxWidth:800, margin:'0 auto' }}>
          <HSectionHeader
            sup="Arsip Kronologi"
            title="Linimasa Perjuangan"
            body="Rekonstruksi perjalanan hidup Marsinah dari kelahirannya di Nganjuk hingga warisannya diabadikan sejarah bangsa."
          />
          {/* Timeline track */}
          <div style={{ position:'relative', paddingLeft:44 }}>
            <div style={{
              position:'absolute', left:16, top:8, bottom:8, width:2,
              background:`linear-gradient(to bottom, ${DS.red} 0%, ${DS.border} 100%)`,
              transformOrigin:'top', animation:'lineGrow 1.2s ease 0.3s both',
            }} />
            {H_EVENTS.map((ev, i) => <HTimelineItem key={i} ev={ev} idx={i} />)}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* GALERI                                  */}
      {/* ════════════════════════════════════════ */}
      <section id="section-gallery" style={{ background:DS.surfHigh, padding:'88px 24px' }}>
        <div style={{ maxWidth:1200, margin:'0 auto' }}>
          <HSectionHeader
            sup="Koleksi Museum"
            title="Galeri Arsip Perjuangan"
            body="Menelusuri jejak keberanian melalui artefak dan dokumentasi sejarah yang tersimpan di museum."
          />
          {/* Filter chips */}
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:36 }}>
            {galCats.map(c => (
              <button key={c} onClick={() => setGalFilter(c)} style={{
                padding:'6px 18px',
                border:`1.5px solid ${galFilter === c ? DS.red : DS.border}`,
                background: galFilter === c ? DS.red : 'transparent',
                color: galFilter === c ? '#fff' : DS.muted,
                fontFamily:SANS, fontSize:12, fontWeight:600, letterSpacing:'0.04em',
                cursor:'pointer', transition:'all 0.22s',
              }}>{c}</button>
            ))}
          </div>
          {/* Grid */}
          <div className="gallery-grid">
            {visibleGal.map((item, i) => <HGalleryCard key={item.id} item={item} idx={i} onNavigate={onNavigate} />)}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* KUNJUNGI KAMI                           */}
      {/* ════════════════════════════════════════ */}
      <section id="section-visit" style={{ background:DS.bg, padding:'88px 24px' }}>
        <div style={{ maxWidth:1200, margin:'0 auto' }}>
          <HSectionHeader
            sup="Informasi Kunjungan"
            title="Kunjungi Kami"
            body="Temukan kami di Sidoarjo dan rasakan pengalaman mengenang perjuangan langsung di tempat bersejarah."
          />
          <div className="visit-grid">
            {/* Left: info cards */}
            <div>
              {H_VISIT_INFOS.map(({ icon, label, val }, i) => (
                <HVisitInfoCard key={label} icon={icon} label={label} val={val} delay={i + 1} />
              ))}
            </div>
            {/* Right: hours + CTA */}
            <div>
              <HHoursCard hours={H_HOURS} />
              <button onClick={() => onNavigate('booking')} style={{
                width:'100%', background:DS.red, color:'#fff', border:'none',
                padding:'16px', fontFamily:SANS, fontSize:13, fontWeight:800,
                letterSpacing:'0.08em', textTransform:'uppercase',
                display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                transition:'opacity 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.opacity='0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity='1'}>
                <span className="material-symbols-outlined" style={{ fontSize:18 }}>event_available</span>
                Reservasi Tiket Gratis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* QUOTE                                   */}
      {/* ════════════════════════════════════════ */}
      <section style={{ background:DS.surfHigh, padding:'80px 24px' }}>
        <HQuoteBlock />
      </section>

      {/* ── Footer ──────────────────────────────── */}
      <footer style={{ background:DS.parchDeep, borderTop:`1px solid ${DS.border}`, padding:'48px 24px 32px' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', display:'flex', gap:48, flexWrap:'wrap', justifyContent:'space-between' }}>
          <div style={{ maxWidth:280 }}>
            <h4 style={{ fontFamily:SANS, fontWeight:700, color:DS.red, marginBottom:12, fontSize:15 }}>Arsip Perjuangan</h4>
            <p style={{ fontFamily:SERIF, fontSize:14, color:DS.muted, lineHeight:1.8 }}>
              Inisiatif digital untuk melestarikan memori kolektif bangsa atas perjuangan hak asasi manusia dan ketenagakerjaan.
            </p>
          </div>
          <div style={{ display:'flex', gap:48, flexWrap:'wrap' }}>
            <div>
              <h5 style={{ fontFamily:SANS, fontWeight:700, fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:DS.text, marginBottom:14 }}>Menu</h5>
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {[{l:'Beranda',id:'hero'},{l:'Linimasa',id:'section-timeline'},{l:'Galeri',id:'section-gallery'},{l:'Kunjungi',id:'section-visit'}].map(({l,id}) => (
                  <button key={l} onClick={() => scrollTo(id)} style={{
                    background:'none', border:'none', fontFamily:SERIF, fontSize:14, color:DS.muted,
                    cursor:'pointer', textAlign:'left', padding:0, transition:'color 0.2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = DS.red}
                    onMouseLeave={e => e.currentTarget.style.color = DS.muted}>{l}</button>
                ))}
              </div>
            </div>
            <div>
              <h5 style={{ fontFamily:SANS, fontWeight:700, fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:DS.text, marginBottom:14 }}>Jam Buka</h5>
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {['Sel – Jum: 09:00 – 16:00','Sab – Min: 09:00 – 17:00','Senin: Tutup'].map(t => (
                  <span key={t} style={{ fontFamily:SERIF, fontSize:14, color:DS.muted }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div style={{ maxWidth:1200, margin:'32px auto 0', paddingTop:20, borderTop:`1px solid ${DS.border}`, textAlign:'center' }}>
          <p style={{ fontFamily:SERIF, fontSize:13, color:DS.muted }}>
            © 2024 Yayasan Museum Ibu Marsinah · Dibuat dengan penghormatan mendalam.
          </p>
        </div>
      </footer>
    </div>
  );
};

Object.assign(window, { HomePage });
