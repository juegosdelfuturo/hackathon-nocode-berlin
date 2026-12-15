import { ArrowRight, Zap, Users, Trophy, FileText, MapPin, Handshake, ChevronLeft, ChevronRight, X, CalendarDays, Mail, Youtube } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';

type LegalKey = 'privacy' | 'cookies' | 'legal';

// Edition #2 photos (21–22 Nov 2026, CIC Berlin). Files in /public/photos/ed2: <id>.webp (1600px) and <id>-sm.webp (800px).
const HERO_PHOTOS = [
  { id: '00407', caption: 'Edition #2: the full crowd on Sunday evening' },
  { id: '09489', caption: 'Saturday night, every table still building' },
  { id: '09440', caption: 'Robot arms on the hacking floor' },
  { id: '09851', caption: 'The Unitree Go2 EDU, ready for the teams' },
  { id: '09288', caption: 'Assembling a robot hand' },
  { id: '09267', caption: 'Teams debugging together' },
  { id: '08586', caption: 'Saturday 09:00: the queue outside CIC Berlin' },
  { id: '00271', caption: 'First place on stage' },
];

const GALLERY_PHOTOS = [
  { id: '09810', alt: 'A robot gripper holding a can' },
  { id: '09433', alt: 'A team testing their robot arm' },
  { id: '09834', alt: 'A robot arm sorting coloured blocks' },
  { id: '09383', alt: 'Participants taking a break at the table' },
  { id: '09291', alt: 'Two builders calibrating a robot' },
  { id: '09741', alt: 'A participant working next to a robot arm' },
  { id: '09171', alt: 'Opening talk: what will you make a robot do this weekend?' },
  { id: '09213', alt: 'Long tables of participants coding' },
  { id: '09272', alt: 'A team gathered around their hardware' },
  { id: '09557', alt: 'Three participants with their laptop' },
  { id: '00426', alt: 'Organisers in front of the partners screen' },
  { id: '00200', alt: 'A winning team on stage' },
  { id: '09466', alt: 'Robot arms lined up on the table' },
];

const photoSrc = (id: string, small = false) => `/photos/ed2/${id}${small ? '-sm' : ''}.webp`;

const STAY_LINKS = [
  {
    id: 'luma',
    tag: 'EVENTS',
    title: 'Upcoming hackathons',
    desc: 'Every HackLab edition is published on our Luma calendar. Follow it to get new dates first.',
    cta: 'OPEN LUMA CALENDAR',
    href: 'https://luma.com/hacklabrobotics',
  },
  {
    id: 'newsletter',
    tag: 'NEWSLETTER',
    title: 'Physical AI in your inbox',
    desc: 'Event announcements, results and robotics news from the HackLab community.',
    cta: 'SUBSCRIBE',
    href: 'https://hacklabs.beehiiv.com/subscribe',
  },
  {
    id: 'youtube',
    tag: 'YOUTUBE · LAUNCHING SOON',
    title: 'The HackLab channel',
    desc: 'Interviews with robotics founders, hackathon recaps and the builds behind the demos.',
    cta: 'SUBSCRIBE ON YOUTUBE',
    href: 'https://www.youtube.com/@hacklabrobotics',
  },
];

const PARTNER_LOGOS = [
  { file: 'Logo ITQ con eslogan.webp', name: 'ITQ', width: 120, height: 16, needsBg: false },
  { file: 'apify.svg', name: 'Apify', width: 120, height: 32, needsBg: false },
  { file: 'cic.webp', name: 'CIC', width: 78, height: 40, needsBg: false },
  { file: 'huggingface.webp', name: 'Hugging Face', width: 120, height: 32, needsBg: false },
  { file: 'lovable.webp', name: 'Lovable', width: 120, height: 20, needsBg: false },
  { file: 'migrapreneur-community-logo-black.svg', name: 'Migrapreneur', width: 120, height: 40, needsBg: true },
  { file: 'mybotshop.webp', name: 'MyBotShop', width: 103, height: 40, needsBg: false },
  { file: 'n8nlogo.webp', name: 'n8n', width: 108, height: 40, needsBg: false },
  { file: 'normacore.webp', name: 'Normacore', width: 40, height: 40, needsBg: false, style: { transform: 'scale(1.5)' } },
  { file: 'spiced.webp', name: 'Spiced Academy', width: 40, height: 40, needsBg: false, style: { transform: 'scale(1.5)' } },
  { file: 'redbull.webp', name: 'Red Bull', width: 120, height: 19, needsBg: false },
  { file: 'konvo.webp', name: 'Konvo', width: 120, height: 29, needsBg: false },
  { file: 'basquetrade.webp', name: 'Basquetrade', width: 120, height: 20, needsBg: false, style: { transform: 'scale(1.5)' } },
  { file: 'pdm_gelbe_seiten.webp', name: 'Gelbe Seiten', width: 120, height: 30, needsBg: false },
  { file: 'marso.webp', name: 'Marso', width: 93, height: 40, needsBg: false },
  { file: 'mistral.webp', name: 'Mistral AI', width: 120, height: 27, needsBg: false },
  { file: 'aws_builder_center.webp', name: 'AWS Builder Center', width: 120, height: 19, needsBg: false },
  { file: 'ibc.webp', name: 'IBC', width: 40, height: 40, needsBg: false, style: { transform: 'scale(1.4)' } },
  { file: 'anthropic.svg', name: 'Anthropic', width: 120, height: 13, needsBg: false },
  { file: 'nebius.svg', name: 'Nebius', width: 120, height: 33, needsBg: false },
  { file: 'cognition.svg', name: 'Cognition', width: 120, height: 26, needsBg: false },
  { file: 'xsquare.svg', name: 'X Square Robot', width: 120, height: 23, needsBg: false },
  { file: 'durance.svg', name: 'Durance AI', width: 120, height: 20, needsBg: false },
  { file: 'priorlabs.svg', name: 'Prior Labs', width: 120, height: 22, needsBg: false },
  { file: 'almedia.svg', name: 'Almedia', width: 120, height: 32, needsBg: false },
  { file: 'seeedstudio.png', name: 'Seeed Studio', width: 120, height: 16, needsBg: false },
  { file: 'openelab.png', name: 'OpenELab', width: 120, height: 35, needsBg: false },
  { file: 'linkup.svg', name: 'Linkup', width: 120, height: 30, needsBg: false },
];

// Edition #2 partners, in the order of the official event poster (luma.com/h0mcaqio).
// mono: render as white on the dark card; false keeps the brand colours.
// h: max logo height in px for marks with lots of padding (default 28).
const EDITION2_PARTNERS = [
  { file: 'xsquare.svg', name: 'X Square Robot', mono: false },
  { file: 'durance.svg', name: 'Durance AI', mono: false },
  { file: 'priorlabs.svg', name: 'Prior Labs', mono: false },
  { file: 'normacore.webp', name: 'NormaCore', mono: true, h: 52 },
  { file: 'huggingface.webp', name: 'Hugging Face', mono: false },
  { file: 'cognition.svg', name: 'Cognition', mono: false },
  { file: 'anthropic.svg', name: 'Anthropic', mono: false },
  { file: 'nebius.svg', name: 'Nebius', mono: false },
  { file: 'almedia.svg', name: 'Almedia', mono: false },
  { file: 'seeedstudio.png', name: 'Seeed Studio', mono: true },
  { file: 'openelab.png', name: 'OpenELab', mono: true, h: 40 },
  { file: 'mybotshop.webp', name: 'MyBotShop', mono: false, h: 34 },
  { file: 'linkup.svg', name: 'Linkup', mono: false },
  { file: 'redbull.webp', name: 'Red Bull', mono: false },
];

// Edition #1 sponsors (8 of the 14).
const EDITION1_PARTNERS = [
  { file: 'normacore.webp', name: 'Norma Core', mono: true, h: 52 },
  { file: 'huggingface.webp', name: 'Hugging Face', mono: false },
  { file: 'n8nlogo.webp', name: 'n8n', mono: true, h: 56 },
  { file: 'lovable.webp', name: 'Lovable', mono: false },
  { file: 'marso.webp', name: 'Marso Robotics', mono: false, h: 40 },
  { file: 'mistral.webp', name: 'Mistral AI', mono: false },
  { file: 'Logo ITQ con eslogan.webp', name: 'ITQ', mono: true, h: 26 },
  { file: 'redbull.webp', name: 'Red Bull', mono: false },
];

const EDITION2_TRACKS = [
  { name: 'AI Infrastructure', desc: 'Agents, pipelines and the infrastructure that connects models to machines.' },
  { name: 'Industrial Robotics Simulation', desc: 'Train and test in simulation, then bring it to real hardware.' },
  { name: 'Autonomous Navigation', desc: 'Perception, mapping and planning with real robots, including a Unitree Go2 EDU.' },
  { name: 'Wildcard / Open Source', desc: 'Your idea, your rules. Build anything at the edge of robotics and AI.' },
];

// Upcoming editions (dates, times and venues from Luma). Partners are not announced yet.
const UPCOMING_EDITIONS = [
  {
    id: 'edition3',
    tag: 'EDITION #3 • 13–14 MARCH 2027 • SAT 09:00 – SUN 19:00 (CET)',
    title: 'AI × Robotics Hackathon III',
    desc: 'The third HackLab edition, back at CIC Berlin. Almost two days of building on real robots and hardware: companies from all over the world bring their hardware, models and real challenges, and builders compete to solve them.',
    venue: 'CIC Berlin',
    venueDetail: 'Lohmühlenstraße 65 · 13 Mar 09:00 – 14 Mar 19:00',
    expected: '250',
    prize: '~€10K',
    prizeLabel: 'Expected Prize Pool',
    luma: 'https://luma.com/raz2cujk',
    collab: null as string | null,
  },
  {
    id: 'munich',
    tag: 'HACKLAB MUNICH • 13–14 MAY 2027 • THU 09:00 – FRI 20:00 (CEST)',
    title: 'Physical AI Hackathon Munich',
    desc: 'The first HackLab hackathon in Munich, in collaboration with GEIA. Almost two days of building on real robots and hardware, with challenges brought by robotics and AI companies.',
    venue: 'Munich',
    venueDetail: 'Holiday Inn Munich – City Centre, Hochstraße 3 · 13 May 09:00 – 14 May 20:00',
    expected: '100',
    prize: '€5K',
    prizeLabel: 'Prize Pool',
    luma: 'https://luma.com/n1lwraai',
    collab: 'GEIA' as string | null,
  },
];

export default function HomePage({ 
  onLegalClick, 
  onRegisterClick
}: { 
  onLegalClick: (key: LegalKey) => void;
  onRegisterClick: () => void;
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const slideCount = HERO_PHOTOS.length;

  const goTo = useCallback((i: number) => setActiveSlide((i + slideCount) % slideCount), [slideCount]);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setActiveSlide(prev => (prev + 1) % slideCount), 5000);
    return () => clearTimeout(timer);
  }, [activeSlide, paused, slideCount]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox(i => (i === null ? i : (i + 1) % GALLERY_PHOTOS.length));
      if (e.key === 'ArrowLeft') setLightbox(i => (i === null ? i : (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length));
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="brutal-wrapper">
      
      {/* ─── HERO & CAROUSEL (MIXED SPLIT) ─── */}
      <section className="brutal-hero-mixed">
        {/* Left: Text Content */}
        <div className="brutal-hero-content">
          <h1 className="brutal-huge-title">
            AI × ROBOTICS<br />
            <span className="brutal-accent-text">HACKATHONS</span><br />
            FOR COMPANIES
          </h1>

          <div className="brutal-hero-bottom">
            <p className="brutal-lead-text">
              HackLab runs one of the largest AI × robotics hackathons in Germany, and likely in Europe. Engineers, researchers and designers spend a weekend solving real-world challenges set by leading tech companies.
            </p>
            <button className="brutal-primary-btn" onClick={onRegisterClick}>
              JOIN THE COMMUNITY <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Right: Slideshow */}
        <div className="brutal-hero-carousel">
          <div
            className="hl-slideshow"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-roledescription="carousel"
            aria-label="Photos from HackLab Edition #2"
          >
            {HERO_PHOTOS.map((photo, i) => (
              <img
                key={photo.id}
                src={photoSrc(photo.id)}
                srcSet={`${photoSrc(photo.id, true)} 800w, ${photoSrc(photo.id)} 1600w`}
                sizes="(max-width: 900px) 100vw, 45vw"
                alt={photo.caption}
                className={`hl-slide ${i === activeSlide ? 'is-active' : ''}`}
                width={1600}
                height={1067}
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
                aria-hidden={i !== activeSlide}
              />
            ))}
            <div className="hl-slide-shade" />
            <div className="hl-slide-caption">
              <span className="hl-slide-count">{pad(activeSlide + 1)} / {pad(slideCount)}</span>
              <span key={activeSlide} className="hl-slide-text">{HERO_PHOTOS[activeSlide].caption}</span>
            </div>
            <button className="hl-slide-arrow hl-prev" onClick={() => goTo(activeSlide - 1)} aria-label="Previous photo">
              <ChevronLeft size={22} />
            </button>
            <button className="hl-slide-arrow hl-next" onClick={() => goTo(activeSlide + 1)} aria-label="Next photo">
              <ChevronRight size={22} />
            </button>
          </div>
          <div className="hl-progress">
            {HERO_PHOTOS.map((photo, i) => (
              <button
                key={photo.id}
                onClick={() => goTo(i)}
                className={`hl-progress-bar ${i === activeSlide ? 'is-active' : ''} ${i < activeSlide ? 'is-done' : ''} ${paused ? 'is-paused' : ''}`}
                aria-label={`Go to photo ${i + 1}: ${photo.caption}`}
              >
                <span key={i === activeSlide ? `a${activeSlide}` : 'x'} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT / CLAIM WIDGET ─── */}
      <section className="about-section" style={{ padding: '4rem 2rem', background: 'var(--card-bg)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="brutal-mono-title" style={{ color: 'var(--accent)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>ABOUT HACKLAB ROBOTICS</h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.25rem', lineHeight: '1.8', color: 'var(--muted)', margin: 0 }}>
            <strong style={{ color: 'var(--fg)' }}>HackLab Robotics</strong> organizes AI × robotics hackathons for companies. Hardware engineers, software developers, researchers and product designers work on real-world physical AI challenges set by industry partners, and go from idea to a working demo in a single weekend.
          </p>
        </div>
      </section>

      {/* ─── EDITIONS WIDGET ─── */}
      <section className="editions-section">
        <h2>EDITIONS</h2>

        {/* Edition #1 */}
        <div className="edition-widget">
          <div className="brutal-stats-grid">
            {/* Main Info */}
            <div className="brutal-stat-cell brutal-col-span-2">
              <span className="brutal-mono-tag">EDITION #1 • 20–21 JUNE 2026</span>
              <h3 className="brutal-stat-title">Berlin Robotics × Agentic AI Hackathon</h3>
              <p className="brutal-stat-desc">
                36 hours of non-stop building at CIC Berlin. Out of 600+ applicants we selected 130 builders: robotics students, ML engineers, robotics professionals and university researchers. Around 20 teams went from idea to a working demo in front of judges and sponsors, and <strong>5 participants were hired by sponsor companies</strong> after the event.
              </p>
            </div>

            {/* Stats */}
            <div className="brutal-stat-cell">
              <FileText size={24} className="brutal-icon" />
              <div className="brutal-stat-val">600+</div>
              <div className="brutal-stat-label">Applications</div>
            </div>
            <div className="brutal-stat-cell">
              <Users size={24} className="brutal-icon" />
              <div className="brutal-stat-val">130</div>
              <div className="brutal-stat-label">Builders Selected</div>
            </div>
            <div className="brutal-stat-cell">
              <Zap size={24} className="brutal-icon" />
              <div className="brutal-stat-val">~20</div>
              <div className="brutal-stat-label">Solutions Demoed</div>
            </div>
            <div className="brutal-stat-cell">
              <Trophy size={24} className="brutal-icon" />
              <div className="brutal-stat-val">5</div>
              <div className="brutal-stat-label">Hires After the Event</div>
            </div>

            {/* Sponsors */}
            <div className="brutal-stat-cell" style={{ gridColumn: '1 / -1', borderBottom: 'none' }}>
              <h4 className="brutal-mono-title">BACKED BY 14 SPONSORS, INCLUDING</h4>
              <ul className="edition-partner-grid">
                {EDITION1_PARTNERS.map(p => (
                  <li key={p.name} title={p.name}>
                    <img
                      src={`/logos/${p.file}`}
                      alt={p.name}
                      className={p.mono ? 'edition-logo-mono' : undefined}
                      style={'h' in p ? { maxHeight: `${p.h}px` } : undefined}
                      loading="lazy"
                      decoding="async"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Edition #2 */}
        <div className="edition-widget edition-upcoming" style={{ marginTop: '2rem', position: 'relative', overflow: 'hidden' }}>
          {/* Upcoming glow badge */}
          <div className="edition-upcoming-badge edition-done-badge">COMPLETED</div>
          <div className="brutal-stats-grid">
            {/* Main Info */}
            <div className="brutal-stat-cell brutal-col-span-2">
              <span className="brutal-mono-tag" style={{ color: 'var(--accent)' }}>EDITION #2 • 21–22 NOVEMBER 2026 • SAT 09:00 – SUN 19:00 (CET)</span>
              <h3 className="brutal-stat-title">AI × Robotics Hackathon II</h3>
              <p className="brutal-stat-desc">
                At CIC Berlin, in collaboration with BRISA. Teams built on robot arms, robot sets and a Unitree Go2 EDU, with free credits from every technology partner and <strong>€10,000+ in prizes</strong> (cash, hardware &amp; more).
              </p>
            </div>
            <div className="brutal-stat-cell">
              <MapPin size={24} className="brutal-icon" />
              <div className="brutal-stat-val">CIC Berlin</div>
              <div className="brutal-stat-label">Lohmühlenstraße 65 · 21 Nov 09:00 – 22 Nov 19:00</div>
            </div>

            {/* Stats */}
            <div className="brutal-stat-cell">
              <FileText size={24} className="brutal-icon" />
              <div className="brutal-stat-val">1,300+</div>
              <div className="brutal-stat-label">Registrations</div>
            </div>
            <div className="brutal-stat-cell">
              <Users size={24} className="brutal-icon" />
              <div className="brutal-stat-val">200</div>
              <div className="brutal-stat-label">Builders Selected</div>
            </div>
            <div className="brutal-stat-cell">
              <Trophy size={24} className="brutal-icon" />
              <div className="brutal-stat-val">€10K+</div>
              <div className="brutal-stat-label">Cash, Hardware & Credits</div>
            </div>

            {/* Tracks */}
            <div className="brutal-stat-cell" style={{ gridColumn: '1 / -1' }}>
              <h4 className="brutal-mono-title">TRACKS</h4>
              <ul className="edition-tracks">
                {EDITION2_TRACKS.map((track, i) => (
                  <li key={track.name}>
                    <span className="edition-track-num">0{i + 1}</span>
                    <strong>{track.name}</strong>
                    <span>{track.desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Partners */}
            <div className="brutal-stat-cell" style={{ gridColumn: '1 / -1' }}>
              <div className="edition-cohost">
                <h4 className="brutal-mono-title" style={{ margin: 0 }}>IN COLLABORATION WITH</h4>
                <img src="/logos/brisa.png" alt="BRISA" className="edition-logo-mono" width={128} height={32} loading="lazy" decoding="async" />
              </div>
              <h4 className="brutal-mono-title">PARTNERS &amp; TECHNOLOGY PROVIDERS</h4>
              <ul className="edition-partner-grid">
                {EDITION2_PARTNERS.map(p => (
                  <li key={p.name} title={p.name}>
                    <img
                      src={`/logos/${p.file}`}
                      alt={p.name}
                      className={p.mono ? 'edition-logo-mono' : undefined}
                      style={'h' in p ? { maxHeight: `${p.h}px` } : undefined}
                      loading="lazy"
                      decoding="async"
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="brutal-stat-cell" style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', borderBottom: 'none' }}>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', margin: 0 }}>
                Edition #2 is over. Thanks to every builder, mentor and partner who made it happen. The next editions are open for applications below.
              </p>
              <a
                href="https://luma.com/h0mcaqio"
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-primary-btn"
                id="signup-edition2"
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                VIEW EVENT ON LUMA <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
        {/* Edition #2 gallery */}
        <div className="hl-gallery-block">
          <div className="hl-gallery-head">
            <span className="brutal-mono-tag">EDITION #2 IN PHOTOS</span>
            <h3 className="brutal-stat-title" style={{ margin: 0 }}>A weekend at CIC Berlin</h3>
          </div>
          <ul className="hl-gallery">
            {GALLERY_PHOTOS.map((photo, i) => (
              <li key={photo.id} className={i === 0 ? 'hl-gallery-big' : undefined}>
                <button onClick={() => setLightbox(i)} aria-label={`Open photo: ${photo.alt}`}>
                  <img src={photoSrc(photo.id, true)} alt={photo.alt} width={800} height={533} loading="lazy" decoding="async" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Upcoming editions */}
        {UPCOMING_EDITIONS.map(ev => (
          <div key={ev.id} className="edition-widget edition-upcoming" style={{ marginTop: '2rem', position: 'relative', overflow: 'hidden' }}>
            <div className="edition-upcoming-badge">APPLICATIONS OPEN</div>
            <div className="brutal-stats-grid">
              {/* Main Info */}
              <div className="brutal-stat-cell brutal-col-span-2">
                <span className="brutal-mono-tag" style={{ color: 'var(--accent)' }}>{ev.tag}</span>
                <h3 className="brutal-stat-title">{ev.title}</h3>
                <p className="brutal-stat-desc">{ev.desc}</p>
              </div>
              <div className="brutal-stat-cell">
                <MapPin size={24} className="brutal-icon" />
                <div className="brutal-stat-val">{ev.venue}</div>
                <div className="brutal-stat-label">{ev.venueDetail}</div>
              </div>

              {/* Stats */}
              <div className="brutal-stat-cell">
                <Users size={24} className="brutal-icon" />
                <div className="brutal-stat-val">{ev.expected}</div>
                <div className="brutal-stat-label">Expected Participants</div>
              </div>
              <div className="brutal-stat-cell">
                <Trophy size={24} className="brutal-icon" />
                <div className="brutal-stat-val">{ev.prize}</div>
                <div className="brutal-stat-label">{ev.prizeLabel}</div>
              </div>
              <div className="brutal-stat-cell">
                <Handshake size={24} className="brutal-icon" />
                <div className="brutal-stat-val">TBA</div>
                <div className="brutal-stat-label">Sponsors &amp; Partners</div>
              </div>

              {/* CTA */}
              <div className="brutal-stat-cell" style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', borderBottom: 'none' }}>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', margin: 0 }}>
                  {ev.collab ? <>In collaboration with {ev.collab}. </> : null}Tracks, challenges and partners will be announced soon. Spots are limited and accepted participants are confirmed by email.
                </p>
                <a
                  href={ev.luma}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-primary-btn"
                  id={`signup-${ev.id}`}
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  APPLY ON LUMA <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ─── PARTNERS MARQUEE ─── */}
      <section className="brutal-marquee-section">
        <h2 className="brutal-marquee-header">TRUSTED BY INNOVATIVE COMPANIES</h2>
        <div className="brutal-marquee-container">
          <div className="brutal-marquee-content">
            {PARTNER_LOGOS.map((logo, i) => (
              <div key={i} className="brutal-partner-item">
                <img 
                  src={`/logos/${logo.file}`} 
                  alt={logo.name} 
                  className={logo.needsBg ? 'logo-needs-bg' : ''}
                  width={logo.width}
                  height={logo.height}
                  loading="lazy"
                  decoding="async"
                  style={logo.style} 
                />
              </div>
            ))}
            {/* Duplicate for infinite scroll */}
            {PARTNER_LOGOS.map((logo, i) => (
              <div key={`dup-${i}`} className="brutal-partner-item">
                <img 
                  src={`/logos/${logo.file}`} 
                  alt={logo.name} 
                  className={logo.needsBg ? 'logo-needs-bg' : ''}
                  width={logo.width}
                  height={logo.height}
                  loading="lazy"
                  decoding="async"
                  style={logo.style} 
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STAY IN THE LOOP ─── */}
      <section className="hl-stay" id="stay">
        <h2>STAY IN THE LOOP</h2>
        <div className="hl-stay-grid">
          {STAY_LINKS.map(link => {
            const Icon = link.id === 'luma' ? CalendarDays : link.id === 'newsletter' ? Mail : Youtube;
            return (
              <a key={link.id} id={`stay-${link.id}`} href={link.href} target="_blank" rel="noopener noreferrer" className="hl-stay-card">
                <Icon size={26} className="brutal-icon" />
                <span className="brutal-mono-tag">{link.tag}</span>
                <h3>{link.title}</h3>
                <p>{link.desc}</p>
                <span className="hl-stay-cta">{link.cta} <ArrowRight size={16} /></span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="hl-lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true" aria-label={GALLERY_PHOTOS[lightbox].alt}>
          <img src={photoSrc(GALLERY_PHOTOS[lightbox].id)} alt={GALLERY_PHOTOS[lightbox].alt} onClick={e => e.stopPropagation()} />
          <button className="hl-lightbox-close" onClick={() => setLightbox(null)} aria-label="Close"><X size={26} /></button>
          <button className="hl-slide-arrow hl-prev" onClick={e => { e.stopPropagation(); setLightbox((lightbox - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length); }} aria-label="Previous photo"><ChevronLeft size={26} /></button>
          <button className="hl-slide-arrow hl-next" onClick={e => { e.stopPropagation(); setLightbox((lightbox + 1) % GALLERY_PHOTOS.length); }} aria-label="Next photo"><ChevronRight size={26} /></button>
          <div className="hl-lightbox-caption">{pad(lightbox + 1)} / {pad(GALLERY_PHOTOS.length)} · {GALLERY_PHOTOS[lightbox].alt}</div>
        </div>
      )}

      {/* Footer */}
      <footer className="brutal-footer">
        <div className="brutal-footer-inner">
          <div className="brutal-footer-links">
            <button onClick={() => onLegalClick('privacy')}>Privacy Policy</button>
            <button onClick={() => onLegalClick('cookies')}>Cookies Policy</button>
            <button onClick={() => onLegalClick('legal')}>Legal Notice</button>
            <a href="https://luma.com/hacklabrobotics" target="_blank" rel="noopener noreferrer">Luma</a>
            <a href="https://hacklabs.beehiiv.com/subscribe" target="_blank" rel="noopener noreferrer">Newsletter</a>
            <a href="https://www.youtube.com/@hacklabrobotics" target="_blank" rel="noopener noreferrer">YouTube</a>
            <a href="mailto:pedro@hacklabrobotics.com?subject=HackLab%20enquiry">Contact</a>
          </div>
          <div className="brutal-footer-copy">
            © 2026 HackLab. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
