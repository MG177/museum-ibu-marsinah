const { useState: useBState, useEffect: useBEffect } = React;

const MONTHS_ID = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const DAYS_ID   = ['Min','Sen','Sel','Rab','Kam','Jum','Sab'];

// ── Interactive Calendar ───────────────────────────────────────────────
const BookingCalendar = ({ selectedDate, onSelect }) => {
  const today = new Date();
  const [year,  setYear]  = useBState(today.getFullYear());
  const [month, setMonth] = useBState(today.getMonth());

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay    = new Date(year, month, 1).getDay(); // 0=Sun

  // Deterministic "full" days (3 and 10 days from today, current month only)
  const fullSet = new Set();
  if (month === today.getMonth() && year === today.getFullYear()) {
    const d3 = today.getDate() + 3; if (d3 <= daysInMonth) fullSet.add(d3);
    const d10 = today.getDate() + 10; if (d10 <= daysInMonth) fullSet.add(d10);
  }

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const todayMid   = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const isPast     = d => d && new Date(year, month, d) < todayMid;
  const isClosed   = d => d && new Date(year, month, d).getDay() === 1;      // Mon closed
  const isFull     = d => fullSet.has(d);
  const isToday    = d => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  const isSelected = d => selectedDate && d === selectedDate.getDate()
                       && month === selectedDate.getMonth() && year === selectedDate.getFullYear();

  const prevDisabled = year === today.getFullYear() && month <= today.getMonth();
  const prevMonth = () => { if (prevDisabled) return; month === 0 ? (setYear(y => y-1), setMonth(11)) : setMonth(m => m-1); };
  const nextMonth = () => { month === 11 ? (setYear(y => y+1), setMonth(0)) : setMonth(m => m+1); };

  const handleDay = (d) => {
    if (!d || isPast(d) || isClosed(d) || isFull(d)) return;
    onSelect(new Date(year, month, d));
  };

  return (
    <div>
      {/* Month nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <button onClick={prevMonth} disabled={prevDisabled} style={{
          background: 'none', border: `1px solid ${DS.border}`, width: 34, height: 34,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: prevDisabled ? 'not-allowed' : 'pointer', opacity: prevDisabled ? 0.3 : 1, color: DS.text,
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>chevron_left</span>
        </button>
        <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 16, color: DS.text }}>
          {MONTHS_ID[month]} {year}
        </span>
        <button onClick={nextMonth} style={{
          background: 'none', border: `1px solid ${DS.border}`, width: 34, height: 34,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: DS.text,
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>chevron_right</span>
        </button>
      </div>

      {/* Day labels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, marginBottom: 6 }}>
        {DAYS_ID.map(d => (
          <div key={d} style={{
            textAlign: 'center', fontFamily: SANS, fontSize: 10, fontWeight: 700,
            color: DS.outline, padding: '4px 0', letterSpacing: '0.04em',
          }}>{d}</div>
        ))}
      </div>

      {/* Day grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 3 }}>
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const past = isPast(day), closed = isClosed(day), full = isFull(day);
          const disabled = past || closed || full;
          const sel = isSelected(day), tod = isToday(day);
          return (
            <button key={i} onClick={() => handleDay(day)} disabled={disabled} style={{
              aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: '50%',
              border: tod && !sel ? `2px solid ${DS.red}` : '2px solid transparent',
              background: sel ? DS.red : 'transparent',
              color: sel ? '#fff' : disabled ? (full ? DS.error : '#c5b8b6') : DS.text,
              textDecoration: full ? 'line-through' : 'none',
              cursor: disabled ? 'not-allowed' : 'pointer',
              fontFamily: SANS, fontSize: 13, fontWeight: tod ? 700 : 400,
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => { if (!disabled && !sel) e.currentTarget.style.background = DS.surface; }}
              onMouseLeave={e => { if (!disabled && !sel) e.currentTarget.style.background = 'transparent'; }}>
              {day}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 16, marginTop: 14, flexWrap: 'wrap' }}>
        {[
          { fill: DS.red,   border: null,     label: 'Terpilih' },
          { fill: null,     border: DS.red,   label: 'Hari ini' },
          { fill: '#c5b8b6',border: null,     label: 'Libur/Tutup' },
          { fill: null,     border: DS.error, label: 'Penuh' },
        ].map(({ fill, border, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{
              width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
              background: fill || 'transparent',
              border: border ? `1.5px solid ${border}` : 'none',
            }} />
            <span style={{ fontFamily: SERIF, fontSize: 12, color: DS.muted }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Progress Stepper ───────────────────────────────────────────────────
const BookingProgress = ({ currentStep, steps }) => (
  <div style={{ paddingTop: 24 }}>
    <div className="stepper-row" style={{ maxWidth: 580, margin: '0 auto' }}>
      {steps.map((label, i) => {
        const n = i + 1;
        const done = n < currentStep, active = n === currentStep;
        return (
          <React.Fragment key={n}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
              <div style={{
                width: 30, height: 30, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: done || active ? DS.red : DS.surface,
                border: `2px solid ${done || active ? DS.red : DS.border}`,
                color: done || active ? '#fff' : DS.muted,
                fontFamily: SANS, fontSize: 12, fontWeight: 700,
                transition: 'all 0.3s',
              }}>
                {done
                  ? <span className="material-symbols-outlined" style={{ fontSize: 14 }}>check</span>
                  : n}
              </div>
              <span style={{
                fontFamily: SANS, fontSize: 10, fontWeight: active ? 700 : 400,
                color: active ? DS.red : done ? DS.muted : '#c5b8b6',
                marginTop: 5, whiteSpace: 'nowrap', letterSpacing: '0.02em',
              }}>{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div style={{
                flex: 1, height: 2, margin: '0 4px', marginBottom: 18,
                background: done ? DS.red : DS.border, transition: 'background 0.3s',
                minWidth: 12,
              }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  </div>
);

// ── Step 1: Jenis Kunjungan ────────────────────────────────────────────
const Step1TicketType = ({ value, onChange }) => {
  const types = [
    { id: 'umum',      icon: 'person',  label: 'Umum',                sub: 'Perorangan & Keluarga',   desc: 'Untuk individu atau kelompok kecil (maks. 9 orang).', badge: 'Gratis',          reqs: [] },
    { id: 'pelajar',   icon: 'school',  label: 'Pelajar / Mahasiswa', sub: 'Kunjungan Edukatif',       desc: 'Untuk siswa sekolah atau mahasiswa, maks. 30 orang.',  badge: 'Gratis',          reqs: ['Bawa kartu pelajar / KTM'] },
    { id: 'rombongan', icon: 'groups',  label: 'Rombongan',           sub: 'Kunjungan Institusi',      desc: 'Untuk komunitas atau institusi, minimum 10 orang.',    badge: 'Gratis + Pemandu', reqs: ['Min. 10 orang','Perlu penanggung jawab'] },
  ];

  return (
    <div className="step-in">
      <h3 style={{ fontFamily: SANS, fontSize: 20, fontWeight: 700, color: DS.text, marginBottom: 6 }}>Jenis Kunjungan</h3>
      <p style={{ fontFamily: SERIF, fontSize: 15, color: DS.muted, marginBottom: 24, lineHeight: 1.7 }}>
        Pilih kategori kunjungan. Semua tiket Museum Ibu Marsinah tidak dipungut biaya.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {types.map(t => {
          const sel = value === t.id;
          return (
            <button key={t.id} onClick={() => onChange(t.id)} style={{
              display: 'flex', alignItems: 'flex-start', gap: 16,
              padding: '18px 20px', textAlign: 'left',
              background: sel ? '#fdf7ef' : DS.parchment,
              border: `2px solid ${sel ? DS.red : DS.border}`,
              cursor: 'pointer', transition: 'all 0.2s',
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: '50%', flexShrink: 0,
                background: sel ? DS.red : DS.surface,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}>
                <span className="material-symbols-outlined"
                  style={{ color: sel ? '#fff' : DS.outline, fontVariationSettings: '"FILL" 1', fontSize: 20 }}>
                  {t.icon}
                </span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 15, color: sel ? DS.red : DS.text }}>{t.label}</div>
                    <div style={{ fontFamily: SERIF, fontSize: 13, color: DS.muted, fontStyle: 'italic', marginTop: 2 }}>{t.sub}</div>
                  </div>
                  <span style={{
                    padding: '3px 10px', flexShrink: 0,
                    background: sel ? DS.red : DS.surface,
                    color: sel ? '#fff' : DS.muted,
                    fontFamily: SANS, fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
                    transition: 'all 0.2s',
                  }}>{t.badge}</span>
                </div>
                <p style={{ fontFamily: SERIF, fontSize: 14, color: DS.muted, marginTop: 6, lineHeight: 1.55 }}>{t.desc}</p>
                {t.reqs.length > 0 && (
                  <div style={{ display: 'flex', gap: 14, marginTop: 8, flexWrap: 'wrap' }}>
                    {t.reqs.map(r => (
                      <span key={r} style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: SANS, fontSize: 11, color: DS.outline }}>
                        <span className="material-symbols-outlined" style={{ fontSize: 13 }}>info</span>{r}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {/* Radio indicator */}
              <div style={{
                width: 18, height: 18, borderRadius: '50%', flexShrink: 0, marginTop: 2,
                border: `2px solid ${sel ? DS.red : DS.border}`,
                background: sel ? DS.red : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}>
                {sel && <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff' }} />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ── Step 2: Pilih Jadwal ───────────────────────────────────────────────
const Step2Schedule = ({ date, session, onDateChange, onSessionChange }) => {
  const getSessions = (d) => {
    if (!d) return [];
    const dow = d.getDay(); // 0=Sun
    const weekend = dow === 0 || dow === 6;
    return [
      { id: 'pagi',  label: 'Sesi Pagi',  time: '09:00 – 11:00', cap: 50, left: 35 },
      { id: 'siang', label: 'Sesi Siang', time: '11:00 – 13:00', cap: 50, left: weekend ? 6 : 24 },
      { id: 'sore',  label: 'Sesi Sore',  time: '13:00 – 15:00', cap: 50, left: 50 },
      { id: 'akhir', label: 'Sesi Akhir', time: '15:00 – 17:00', cap: 30, left: 11 },
    ];
  };

  const sessions = getSessions(date);

  return (
    <div className="step-in">
      <h3 style={{ fontFamily: SANS, fontSize: 20, fontWeight: 700, color: DS.text, marginBottom: 6 }}>Pilih Jadwal</h3>
      <p style={{ fontFamily: SERIF, fontSize: 15, color: DS.muted, marginBottom: 26, lineHeight: 1.7 }}>
        Pilih tanggal kunjungan. Museum tutup setiap Senin. Kapasitas harian terbatas.
      </p>

      <div style={{
        background: DS.parchment, border: `1px solid ${DS.border}`,
        padding: '24px', marginBottom: 24,
      }}>
        <BookingCalendar selectedDate={date} onSelect={d => { onDateChange(d); onSessionChange(null); }} />
      </div>

      {date && (
        <div className="step-in">
          <h4 style={{
            fontFamily: SANS, fontWeight: 700, fontSize: 12, color: DS.text,
            marginBottom: 14, letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>
            Sesi Tersedia —{' '}
            {date.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </h4>
          <div className="slot-grid">
            {sessions.map(s => {
              const sel = session === s.id;
              const pct = s.left / s.cap;
              const low = pct < 0.25;
              return (
                <button key={s.id} onClick={() => onSessionChange(s.id)} style={{
                  padding: '16px 18px', textAlign: 'left', cursor: 'pointer',
                  background: sel ? '#fdf7ef' : DS.parchment,
                  border: `2px solid ${sel ? DS.red : DS.border}`, transition: 'all 0.2s',
                }}>
                  <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 14, color: sel ? DS.red : DS.text }}>{s.label}</div>
                  <div style={{ fontFamily: SANS, fontSize: 13, color: DS.muted, marginTop: 3 }}>{s.time}</div>
                  <div style={{ marginTop: 10, height: 3, background: DS.border, borderRadius: 2 }}>
                    <div style={{
                      width: `${pct * 100}%`, height: '100%', borderRadius: 2,
                      background: low ? DS.error : DS.green, transition: 'width 0.3s',
                    }} />
                  </div>
                  <div style={{ fontFamily: SANS, fontSize: 11, marginTop: 4, color: low ? DS.error : DS.muted }}>
                    {s.left} kursi tersisa
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// ── Counter control (visitor stepper) ─────────────────────────────────
const Counter = ({ label, sub, count, onDec, onInc, min = 0, max = 99 }) => (
  <div style={{
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '14px 0', borderBottom: `1px solid ${DS.border}`,
  }}>
    <div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 14, color: DS.text }}>{label}</div>
      {sub && <div style={{ fontFamily: SERIF, fontSize: 12, color: DS.muted, marginTop: 2 }}>{sub}</div>}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <button onClick={onDec} disabled={count <= min} style={{
        width: 32, height: 32, border: `1.5px solid ${DS.border}`, background: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: count <= min ? 0.35 : 1, transition: 'opacity 0.2s',
      }}>
        <span className="material-symbols-outlined" style={{ fontSize: 16, color: DS.text }}>remove</span>
      </button>
      <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 20, color: DS.text, minWidth: 24, textAlign: 'center' }}>{count}</span>
      <button onClick={onInc} disabled={count >= max} style={{
        width: 32, height: 32, border: `1.5px solid ${DS.border}`, background: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: count >= max ? 0.35 : 1, transition: 'opacity 0.2s',
      }}>
        <span className="material-symbols-outlined" style={{ fontSize: 16, color: DS.text }}>add</span>
      </button>
    </div>
  </div>
);

// ── Booking underline input ────────────────────────────────────────────
const BInput = ({ label, type = 'text', value, onChange, placeholder, required, textarea }) => (
  <div>
    <label style={{
      display: 'block', fontFamily: SANS, fontSize: 10, fontWeight: 700,
      color: DS.muted, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 7,
    }}>
      {label}{required && <span style={{ color: DS.error }}> *</span>}
    </label>
    {textarea ? (
      <textarea value={value} onChange={onChange} placeholder={placeholder} rows={3} style={{
        width: '100%', border: 'none', borderBottom: `1.5px solid ${DS.border}`,
        background: 'transparent', padding: '6px 0',
        fontFamily: SERIF, fontSize: 15, color: DS.text, outline: 'none', resize: 'none',
        transition: 'border-color 0.2s',
      }}
        onFocus={e => e.target.style.borderBottomColor = DS.red}
        onBlur={e => e.target.style.borderBottomColor = DS.border} />
    ) : (
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} style={{
        width: '100%', border: 'none', borderBottom: `1.5px solid ${DS.border}`,
        background: 'transparent', padding: '6px 0',
        fontFamily: SERIF, fontSize: 15, color: DS.text, outline: 'none',
        transition: 'border-color 0.2s',
      }}
        onFocus={e => e.target.style.borderBottomColor = DS.red}
        onBlur={e => e.target.style.borderBottomColor = DS.border} />
    )}
  </div>
);

// ── Step 3: Visitors + Details ─────────────────────────────────────────
const Step3VisitorsDetails = ({ visitors, details, ticketType, onVisitorsChange, onDetailsChange }) => {
  const maxTotal = ticketType === 'rombongan' ? 100 : ticketType === 'pelajar' ? 30 : 9;
  const total    = visitors.dewasa + visitors.remaja + visitors.anak;
  const updV     = (k, v) => onVisitorsChange({ ...visitors, [k]: v });
  const updD     = (k, v) => onDetailsChange({ ...details, [k]: v });

  return (
    <div className="step-in">
      {/* Visitor counters */}
      <div style={{ marginBottom: 36 }}>
        <h3 style={{ fontFamily: SANS, fontSize: 20, fontWeight: 700, color: DS.text, marginBottom: 6 }}>Jumlah Pengunjung</h3>
        <p style={{ fontFamily: SERIF, fontSize: 15, color: DS.muted, marginBottom: 4 }}>
          Maks. <strong>{maxTotal}</strong> orang · Total saat ini:{' '}
          <strong style={{ color: DS.red }}>{total}</strong>
        </p>
        {ticketType === 'rombongan' && total < 10 && (
          <div style={{
            display: 'flex', gap: 8, alignItems: 'center',
            background: '#fffaeb', border: `1px solid ${DS.gold}`,
            padding: '8px 12px', marginBottom: 16,
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: 15, color: DS.muted }}>warning</span>
            <span style={{ fontFamily: SANS, fontSize: 12, color: DS.muted }}>Rombongan minimal 10 orang.</span>
          </div>
        )}
        <Counter
          label="Dewasa" sub="Usia 18+ tahun" count={visitors.dewasa} min={1}
          max={maxTotal - visitors.remaja - visitors.anak}
          onDec={() => updV('dewasa', Math.max(1, visitors.dewasa - 1))}
          onInc={() => updV('dewasa', Math.min(maxTotal - visitors.remaja - visitors.anak, visitors.dewasa + 1))} />
        <Counter
          label="Remaja" sub="Usia 13 – 17 tahun" count={visitors.remaja} min={0}
          max={maxTotal - visitors.dewasa - visitors.anak}
          onDec={() => updV('remaja', Math.max(0, visitors.remaja - 1))}
          onInc={() => updV('remaja', Math.min(maxTotal - visitors.dewasa - visitors.anak, visitors.remaja + 1))} />
        <Counter
          label="Anak-anak" sub="Usia di bawah 13 tahun" count={visitors.anak} min={0}
          max={maxTotal - visitors.dewasa - visitors.remaja}
          onDec={() => updV('anak', Math.max(0, visitors.anak - 1))}
          onInc={() => updV('anak', Math.min(maxTotal - visitors.dewasa - visitors.remaja, visitors.anak + 1))} />
      </div>

      {/* Personal details form */}
      <div>
        <h3 style={{ fontFamily: SANS, fontSize: 20, fontWeight: 700, color: DS.text, marginBottom: 6 }}>Data Pemesan</h3>
        <p style={{ fontFamily: SERIF, fontSize: 15, color: DS.muted, marginBottom: 26 }}>
          Tiket elektronik dikirimkan ke alamat email yang terdaftar.
        </p>
        <div className="detail-form-grid">
          <div className="detail-full">
            <BInput label="Nama Lengkap" value={details.nama} onChange={e => updD('nama', e.target.value)}
              placeholder="Sesuai kartu identitas" required />
          </div>
          <BInput label="NIK / No. Identitas" value={details.nik} onChange={e => updD('nik', e.target.value)}
            placeholder="16 digit NIK" required />
          <BInput label="No. Telepon" type="tel" value={details.telepon} onChange={e => updD('telepon', e.target.value)}
            placeholder="08xx-xxxx-xxxx" required />
          <div className="detail-full">
            <BInput label="Email" type="email" value={details.email} onChange={e => updD('email', e.target.value)}
              placeholder="Tiket akan dikirim ke sini" required />
          </div>
          {(ticketType === 'pelajar' || ticketType === 'rombongan') && (
            <div className="detail-full">
              <BInput
                label={ticketType === 'pelajar' ? 'Institusi Pendidikan' : 'Nama Institusi / Komunitas'}
                value={details.instansi} onChange={e => updD('instansi', e.target.value)}
                placeholder="Sekolah, universitas, atau komunitas" required />
            </div>
          )}
          <div className="detail-full">
            <BInput label="Catatan Khusus" value={details.catatan} onChange={e => updD('catatan', e.target.value)}
              placeholder="Keperluan aksesibilitas, permintaan pemandu, dsb." textarea />
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Step 4: Konfirmasi ─────────────────────────────────────────────────
const Step4Confirm = ({ data, onGoToStep }) => {
  const { ticketType, date, session, visitors, details } = data;
  const TYPES    = { umum: 'Umum (Perorangan)', pelajar: 'Pelajar / Mahasiswa', rombongan: 'Rombongan' };
  const SESS_LBL = { pagi: 'Sesi Pagi — 09:00 – 11:00', siang: 'Sesi Siang — 11:00 – 13:00', sore: 'Sesi Sore — 13:00 – 15:00', akhir: 'Sesi Akhir — 15:00 – 17:00' };
  const total    = visitors.dewasa + visitors.remaja + visitors.anak;

  const Row = ({ label, value, step }) => (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '12px 0', borderBottom: `1px solid ${DS.border}`,
    }}>
      <div>
        <div style={{ fontFamily: SANS, fontSize: 10, fontWeight: 700, color: DS.muted, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{label}</div>
        <div style={{ fontFamily: SERIF, fontSize: 15, color: DS.text }}>{value}</div>
      </div>
      {step && (
        <button onClick={() => onGoToStep(step)} style={{
          background: 'none', border: `1px solid ${DS.border}`, padding: '4px 12px',
          fontFamily: SANS, fontSize: 10, color: DS.muted, cursor: 'pointer', letterSpacing: '0.05em',
        }}>Edit</button>
      )}
    </div>
  );

  return (
    <div className="step-in">
      <h3 style={{ fontFamily: SANS, fontSize: 20, fontWeight: 700, color: DS.text, marginBottom: 6 }}>Konfirmasi Reservasi</h3>
      <p style={{ fontFamily: SERIF, fontSize: 15, color: DS.muted, marginBottom: 26 }}>
        Periksa kembali data sebelum melanjutkan.
      </p>

      <div style={{ background: DS.parchment, border: `1px solid ${DS.border}`, padding: '4px 24px 0' }}>
        <Row label="Jenis Kunjungan" value={TYPES[ticketType]}  step={1} />
        <Row label="Tanggal" value={date?.toLocaleDateString('id-ID', { weekday:'long', day:'numeric', month:'long', year:'numeric' })} step={2} />
        <Row label="Sesi" value={SESS_LBL[session]} step={2} />
        <Row label="Jumlah Pengunjung"
          value={`${total} orang (${visitors.dewasa} dewasa${visitors.remaja ? `, ${visitors.remaja} remaja` : ''}${visitors.anak ? `, ${visitors.anak} anak` : ''})`}
          step={3} />
        <Row label="Nama Pemesan" value={details.nama} step={3} />
        <Row label="Email Konfirmasi" value={details.email} step={3} />
        <div style={{ padding: '14px 0' }}>
          <div style={{ fontFamily: SANS, fontSize: 10, fontWeight: 700, color: DS.muted, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Biaya</div>
          <div style={{ fontFamily: SANS, fontSize: 24, fontWeight: 800, color: DS.green, letterSpacing: '-0.01em' }}>GRATIS</div>
        </div>
      </div>

      <div style={{
        display: 'flex', gap: 10, alignItems: 'flex-start',
        background: '#f0f9f4', border: '1px solid #a0d3a7', padding: '14px 16px', marginTop: 20,
      }}>
        <span className="material-symbols-outlined" style={{ fontSize: 16, color: DS.green, marginTop: 1, flexShrink: 0 }}>info</span>
        <p style={{ fontFamily: SERIF, fontSize: 14, color: DS.green, lineHeight: 1.65 }}>
          Tiket elektronik akan dikirimkan ke <strong>{details.email}</strong>. Hadir tepat waktu sesuai sesi yang dipilih.
        </p>
      </div>
    </div>
  );
};

// ── QR placeholder ─────────────────────────────────────────────────────
const QRPlaceholder = ({ code }) => {
  // Fixed pattern seeded from code string
  const seed  = code.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const bit   = (i) => ((seed * (i + 13)) % 7) > 3 ? 1 : 0;
  return (
    <svg width="76" height="76" viewBox="0 0 76 76">
      {/* TL finder */}
      <rect x="2" y="2" width="22" height="22" fill="none" stroke={DS.text} strokeWidth="2.5"/>
      <rect x="7" y="7" width="12" height="12" fill={DS.text}/>
      {/* TR finder */}
      <rect x="52" y="2" width="22" height="22" fill="none" stroke={DS.text} strokeWidth="2.5"/>
      <rect x="57" y="7" width="12" height="12" fill={DS.text}/>
      {/* BL finder */}
      <rect x="2" y="52" width="22" height="22" fill="none" stroke={DS.text} strokeWidth="2.5"/>
      <rect x="7" y="57" width="12" height="12" fill={DS.text}/>
      {/* Data cells */}
      {Array.from({length:4}, (_,r) => Array.from({length:5}, (_,c) => {
        const idx = r*5+c;
        return bit(idx) ? <rect key={`a${idx}`} x={28+c*9} y={2+r*9} width={7} height={7} fill={DS.text}/> : null;
      }))}
      {Array.from({length:3}, (_,r) => Array.from({length:3}, (_,c) => {
        const idx = 20+r*3+c;
        return bit(idx) ? <rect key={`b${idx}`} x={28+c*9} y={38+r*9} width={7} height={7} fill={DS.text}/> : null;
      }))}
    </svg>
  );
};

const Barcode = () => {
  const bars = [3,1,2,1,3,1,2,3,1,2,1,3,2,1,2,3,1,3,1,2,1,2,3,1,2,1,3,2,1];
  return (
    <div style={{ display: 'flex', alignItems: 'stretch', height: 38, gap: 2 }}>
      {bars.map((w, i) => (
        <div key={i} style={{
          width: w * 2, flexShrink: 0,
          background: i % 2 === 0 ? DS.text : 'transparent',
        }} />
      ))}
    </div>
  );
};

// ── Step 5: E-Ticket ───────────────────────────────────────────────────
const Step5ETicket = ({ data, onNavigate }) => {
  const { ticketType, date, session, visitors, details, bookingCode } = data;
  const SESS_LBL = { pagi: 'Sesi Pagi — 09:00–11:00', siang: 'Sesi Siang — 11:00–13:00', sore: 'Sesi Sore — 13:00–15:00', akhir: 'Sesi Akhir — 15:00–17:00' };
  const TYPES    = { umum: 'Umum', pelajar: 'Pelajar / Mahasiswa', rombongan: 'Rombongan' };
  const total    = visitors.dewasa + visitors.remaja + visitors.anak;

  return (
    <div className="step-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Success icon */}
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{
          width: 58, height: 58, borderRadius: '50%', background: DS.green,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 14px', animation: 'popIn 0.45s cubic-bezier(0.34,1.56,0.64,1) both',
        }}>
          <span className="material-symbols-outlined"
            style={{ color: '#fff', fontSize: 30, fontVariationSettings: '"FILL" 1' }}>check_circle</span>
        </div>
        <h3 style={{ fontFamily: SANS, fontSize: 22, fontWeight: 700, color: DS.text, marginBottom: 6 }}>Reservasi Berhasil!</h3>
        <p style={{ fontFamily: SERIF, fontSize: 15, color: DS.muted }}>
          Tiket dikirimkan ke <strong>{details.email}</strong>
        </p>
      </div>

      {/* Ticket card */}
      <div style={{ width: '100%', maxWidth: 440, animation: 'ticketIn 0.5s 0.15s ease both' }}>
        {/* Header */}
        <div style={{
          background: DS.red, padding: '18px 22px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="material-symbols-outlined"
              style={{ color: '#fff', fontSize: 22, fontVariationSettings: '"FILL" 1' }}>history_edu</span>
            <div>
              <div style={{ fontFamily: SANS, fontWeight: 800, color: '#fff', fontSize: 13, letterSpacing: '0.04em' }}>
                MUSEUM IBU MARSINAH
              </div>
              <div style={{ fontFamily: SERIF, fontSize: 11, color: 'rgba(255,255,255,0.7)', fontStyle: 'italic' }}>
                Tiket Masuk Digital
              </div>
            </div>
          </div>
          <span style={{
            background: DS.gold, color: DS.goldText,
            fontFamily: SANS, fontWeight: 800, fontSize: 10, padding: '3px 8px', letterSpacing: '0.06em',
          }}>GRATIS</span>
        </div>

        {/* Body */}
        <div style={{ background: '#fff', border: `1px solid ${DS.border}`, borderTop: 'none' }}>
          <div style={{ padding: '20px 22px', display: 'flex', gap: 18, alignItems: 'flex-start' }}>
            {/* Info rows */}
            <div style={{ flex: 1 }}>
              {[
                { l: 'NAMA',        v: details.nama },
                { l: 'TANGGAL',     v: date?.toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' }) },
                { l: 'SESI',        v: SESS_LBL[session] },
                { l: 'JENIS',       v: TYPES[ticketType] },
                { l: 'PENGUNJUNG',  v: `${total} Orang` },
              ].map(({ l, v }) => (
                <div key={l} style={{ marginBottom: 10 }}>
                  <div style={{ fontFamily: SANS, fontSize: 9, fontWeight: 700, color: DS.muted, letterSpacing: '0.12em', marginBottom: 1 }}>{l}</div>
                  <div style={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: DS.text }}>{v}</div>
                </div>
              ))}
            </div>
            {/* QR */}
            <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
              <div style={{ padding: 7, border: `1px solid ${DS.border}`, background: '#fff' }}>
                <QRPlaceholder code={bookingCode} />
              </div>
              <span style={{ fontFamily: SANS, fontSize: 8, color: DS.muted, letterSpacing: '0.08em' }}>SCAN QR</span>
            </div>
          </div>

          {/* Perforation divider */}
          <div style={{ position: 'relative', margin: '0 16px', borderTop: '2px dashed #e0bfbc' }}>
            <div style={{ position: 'absolute', left: -24, top: -9, width: 18, height: 18, borderRadius: '50%', background: DS.bg, border: `1px solid ${DS.border}` }} />
            <div style={{ position: 'absolute', right: -24, top: -9, width: 18, height: 18, borderRadius: '50%', background: DS.bg, border: `1px solid ${DS.border}` }} />
          </div>

          {/* Booking code + barcode */}
          <div style={{ padding: '16px 22px' }}>
            <div style={{ fontFamily: SANS, fontSize: 9, fontWeight: 700, color: DS.muted, letterSpacing: '0.12em', marginBottom: 5 }}>KODE BOOKING</div>
            <div style={{ fontFamily: SANS, fontSize: 20, fontWeight: 800, color: DS.red, letterSpacing: '0.08em', marginBottom: 10 }}>
              {bookingCode}
            </div>
            <Barcode />
          </div>

          {/* Footer note */}
          <div style={{
            background: DS.surface, padding: '10px 22px',
            display: 'flex', gap: 8, alignItems: 'flex-start',
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: 13, color: DS.muted, marginTop: 2, flexShrink: 0 }}>warning</span>
            <p style={{ fontFamily: SERIF, fontSize: 12, color: DS.muted, lineHeight: 1.55 }}>
              Hadir tepat waktu sesuai sesi yang dipilih. Tunjukkan tiket ini di pintu masuk.
            </p>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button style={{
          border: `1.5px solid ${DS.red}`, color: DS.red, background: 'none',
          padding: '12px 24px', fontFamily: SANS, fontSize: 12, fontWeight: 700,
          letterSpacing: '0.06em', display: 'flex', gap: 8, alignItems: 'center',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>download</span>
          Simpan Tiket
        </button>
        <button onClick={() => onNavigate('home')} style={{
          border: 'none', color: '#fff', background: DS.red,
          padding: '12px 24px', fontFamily: SANS, fontSize: 12, fontWeight: 700,
          letterSpacing: '0.06em',
        }}>Kembali ke Beranda</button>
      </div>
    </div>
  );
};

// ── Booking Summary Sidebar ────────────────────────────────────────────
const BookingSidebar = ({ data }) => {
  const { ticketType, date, session, visitors } = data;
  const TYPES = { umum: 'Umum', pelajar: 'Pelajar', rombongan: 'Rombongan' };
  const SESS  = { pagi: '09:00 – 11:00', siang: '11:00 – 13:00', sore: '13:00 – 15:00', akhir: '15:00 – 17:00' };
  const total = visitors.dewasa + visitors.remaja + visitors.anak;
  const rows  = [
    { l: 'Jenis',       v: ticketType ? TYPES[ticketType] : '—', ok: !!ticketType },
    { l: 'Tanggal',     v: date ? date.toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric' }) : '—', ok: !!date },
    { l: 'Sesi',        v: session ? SESS[session] : '—', ok: !!session },
    { l: 'Pengunjung',  v: total > 0 ? `${total} orang` : '—', ok: total > 0 },
  ];

  return (
    <div style={{ background: DS.parchment, border: `1px solid ${DS.border}`, padding: 22, position: 'sticky', top: 84 }}>
      <h4 style={{
        fontFamily: SANS, fontWeight: 700, fontSize: 11, color: DS.text,
        letterSpacing: '0.1em', textTransform: 'uppercase',
        borderBottom: `1px solid ${DS.border}`, paddingBottom: 12, marginBottom: 16,
      }}>Ringkasan</h4>
      {rows.map(({ l, v, ok }) => (
        <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 11, gap: 8 }}>
          <span style={{ fontFamily: SANS, fontSize: 10, fontWeight: 700, color: DS.muted, textTransform: 'uppercase', letterSpacing: '0.07em', flexShrink: 0 }}>{l}</span>
          <span style={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: ok ? DS.text : DS.border, textAlign: 'right' }}>{v}</span>
        </div>
      ))}
      <div style={{ borderTop: `1px solid ${DS.border}`, paddingTop: 12, marginTop: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: SANS, fontWeight: 700, color: DS.text, fontSize: 13 }}>Total</span>
        <span style={{ fontFamily: SANS, fontWeight: 800, color: DS.green, fontSize: 18, letterSpacing: '-0.01em' }}>GRATIS</span>
      </div>
      <div style={{ marginTop: 16, padding: '10px 12px', background: DS.surface, borderLeft: `3px solid ${DS.green}` }}>
        <p style={{ fontFamily: SERIF, fontSize: 12, color: DS.muted, lineHeight: 1.55 }}>
          Reservasi gratis, kapasitas terbatas. Silakan selesaikan pemesanan.
        </p>
      </div>
    </div>
  );
};

// ── BookingPage ────────────────────────────────────────────────────────
const BookingPage = ({ onNavigate, user }) => {
  const [step, setStep] = useBState(1);
  const [dir,  setDir]  = useBState('forward');
  const [data, setData] = useBState({
    ticketType: null,
    date: null, session: null,
    visitors:  { dewasa: 1, remaja: 0, anak: 0 },
    details:   { nama: '', nik: '', email: user?.email || '', telepon: '', instansi: '', catatan: '' },
    bookingCode: null,
  });

  const upd = (patch) => setData(d => ({ ...d, ...patch }));

  const canProceed = () => {
    if (step === 1) return !!data.ticketType;
    if (step === 2) return !!data.date && !!data.session;
    if (step === 3) {
      const total = data.visitors.dewasa + data.visitors.remaja + data.visitors.anak;
      const minOk = data.ticketType === 'rombongan' ? total >= 10 : total >= 1;
      return data.details.nama && data.details.email && data.details.telepon && minOk;
    }
    if (step === 4) return true;
    return false;
  };

  const goNext = () => {
    if (step === 4) {
      const rand = Math.random().toString(36).substr(2, 5).toUpperCase();
      upd({ bookingCode: `MIM-${new Date().getFullYear()}-${rand}` });
      setDir('forward'); setStep(5);
    } else if (canProceed()) {
      setDir('forward'); setStep(s => s + 1);
    }
  };

  const goBack = () => { if (step > 1) { setDir('back'); setStep(s => s - 1); } };

  const STEPS = ['Jenis','Jadwal','Pengunjung','Konfirmasi','Tiket'];

  const renderStep = () => {
    switch (step) {
      case 1: return <Step1TicketType value={data.ticketType} onChange={v => upd({ ticketType: v })} />;
      case 2: return <Step2Schedule date={data.date} session={data.session}
        onDateChange={d => upd({ date: d, session: null })}
        onSessionChange={s => upd({ session: s })} />;
      case 3: return <Step3VisitorsDetails visitors={data.visitors} details={data.details} ticketType={data.ticketType}
        onVisitorsChange={v => upd({ visitors: v })}
        onDetailsChange={d => upd({ details: d })} />;
      case 4: return <Step4Confirm data={data} onGoToStep={n => { setDir('back'); setStep(n); }} />;
      case 5: return <Step5ETicket data={data} onNavigate={onNavigate} />;
      default: return null;
    }
  };

  return (
    <div className="page-in" style={{ minHeight: 'calc(100dvh - 64px)', background: DS.bg }}>
      {/* Page header */}
      <div style={{ background: DS.parchment, borderBottom: `1px solid ${DS.border}`, padding: '20px 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ fontFamily: SANS, fontSize: 22, fontWeight: 700, color: DS.text, marginBottom: 2, letterSpacing: '-0.01em' }}>
            Reservasi Tiket Museum
          </h2>
          <p style={{ fontFamily: SERIF, fontSize: 14, color: DS.muted, marginBottom: 0 }}>
            Museum Ibu Marsinah · Sidoarjo, Jawa Timur · Masuk Gratis
          </p>
          {step < 5 && <BookingProgress currentStep={step} steps={STEPS} />}
        </div>
      </div>

      {/* Content area */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px 96px' }}>
        <div className="booking-grid">
          {/* Main step content */}
          <div key={`step-${step}`} className={dir === 'forward' ? 'step-in' : 'step-back'}>
            {renderStep()}
          </div>

          {/* Sidebar (desktop, steps 1–4) */}
          {step < 5 && (
            <div className="booking-sidebar-wrap">
              <BookingSidebar data={data} />
            </div>
          )}
        </div>

        {/* Navigation footer */}
        {step < 5 && (
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginTop: 40, paddingTop: 24, borderTop: `1px solid ${DS.border}`,
          }}>
            <button onClick={goBack} disabled={step === 1} style={{
              background: 'none', border: `1.5px solid ${DS.border}`,
              padding: '12px 22px', fontFamily: SANS, fontSize: 12, fontWeight: 600,
              color: step === 1 ? DS.border : DS.muted,
              display: 'flex', alignItems: 'center', gap: 6,
              opacity: step === 1 ? 0.4 : 1,
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>arrow_back</span>
              Kembali
            </button>

            <button onClick={goNext} disabled={!canProceed()} style={{
              background: canProceed() ? DS.red : DS.border, color: '#fff',
              border: 'none', padding: '12px 32px',
              fontFamily: SANS, fontSize: 12, fontWeight: 800,
              letterSpacing: '0.07em', textTransform: 'uppercase',
              transition: 'background 0.2s',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              {step === 4 ? 'Pesan Tiket' : 'Lanjutkan'}
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>arrow_forward</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

Object.assign(window, { BookingPage });
