/* global React, Button, Icon, Eyebrow, Photo */
const { useState: useStateHero, useEffect: useEffectHero, useRef: useRefHero } = React;

/**
 * 300vh sticky hero — as the user scrolls, the sequence of bike photographs
 * crossfades behind the headline, suggesting the craftsman's slow, focused
 * attention. The headline holds in place for the first 80% of the scroll,
 * then releases as section ends.
 */
function ScrollHero() {
  const ref = useRefHero(null);
  const [progress, setProgress] = useStateHero(0);

  useEffectHero(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const h = el.offsetHeight - window.innerHeight;
      const p = Math.max(0, Math.min(1, -rect.top / h));
      setProgress(p);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const frames = [
    { label: '01 — バフ掛け / コーティング施工中', src: 'photos/hero_01_buffing.jpg', pos: 'center 40%' },
    { label: '02 — エリミネーター / 仕上がりチェック', src: 'photos/hero_02_eliminator_studio.jpg', pos: 'center center' },
    { label: '03 — 岡山・大元上町 Giant Leap', src: 'photos/hero_03_rebel_shop.jpg', pos: 'center 65%' },
  ];

  // 3-frame crossfade based on progress
  const active = Math.min(frames.length - 1, Math.floor(progress * frames.length));
  const frac = progress * frames.length - active;

  // Headline release
  const release = Math.max(0, (progress - 0.82) / 0.18);
  const titleOpacity = 1 - release;
  const titleY = release * 40;

  return (
    <section id="top" ref={ref} style={{ position: 'relative', height: '300vh', background: 'var(--ink)' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Photo stack */}
        <div style={{ position: 'absolute', inset: 0 }}>
          {frames.map((f, i) => {
            let op = 0;
            if (i === active) op = 1 - frac * 0.3;
            else if (i === active + 1) op = frac;
            if (i === frames.length - 1 && active === frames.length - 1) op = 1;
            // clamp to avoid NaN / out-of-range
            op = Math.max(0, Math.min(1, Number.isFinite(op) ? op : 0));
            // subtle parallax zoom: active frame pulls slightly inward as you scroll through it
            const localFrac = i === active ? frac : (i < active ? 1 : 0);
            const scale = 1.05 + localFrac * 0.04;
            return (
              <div key={i} style={{
                position: 'absolute', inset: 0,
                opacity: op,
                transition: 'opacity 180ms linear',
              }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: `url(${f.src})`,
                  backgroundSize: 'cover',
                  backgroundPosition: f.pos,
                  transform: `scale(${scale})`,
                  transformOrigin: 'center center',
                  transition: 'transform 180ms linear',
                }} />
              </div>
            );
          })}
          {/* dark scrim for headline readability */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(10,13,16,0.55) 0%, rgba(10,13,16,0.25) 35%, rgba(10,13,16,0.75) 85%, rgba(10,13,16,0.95) 100%)',
          }} />
          {/* side vignette to hold the left-aligned headline */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(90deg, rgba(10,13,16,0.72) 0%, rgba(10,13,16,0.3) 45%, rgba(10,13,16,0) 70%)',
          }} />
        </div>

        {/* Content */}
        <div style={{
          position: 'relative', flex: 1,
          maxWidth: 'var(--container-max)', width: '100%',
          margin: '0 auto', padding: '0 var(--gutter)',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          color: 'var(--paper)',
          transform: `translateY(${titleY}px)`,
          opacity: titleOpacity,
          transition: 'opacity 120ms linear, transform 120ms linear',
        }}>
          <Eyebrow color="var(--silver)" style={{ marginBottom: 28 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span style={{ display: 'inline-block', width: 24, height: 1, background: 'var(--silver)' }} />
              BIKE SPECIALIST · 岡山・大元上町
            </span>
          </Eyebrow>
          <h1 className="gl-hero-title" style={{
            fontFamily: 'var(--font-display-jp)',
            fontSize: 'clamp(40px, 7.6vw, 104px)',
            lineHeight: 1.1,
            fontWeight: 700,
            letterSpacing: '-0.01em',
            margin: 0,
            maxWidth: 1100,
            textShadow: '0 2px 40px rgba(0,0,0,0.45)',
          }}>
            愛車を、<br />
            <span style={{ color: 'var(--accent)' }}>新車以上</span>の<br className="gl-hero-br" />
            輝きへ。
          </h1>
          <p style={{
            marginTop: 32, maxWidth: 540,
            fontSize: 17, lineHeight: 1.8,
            color: 'var(--fg-on-dark-2)',
            fontWeight: 400,
            textShadow: '0 1px 20px rgba(0,0,0,0.6)',
          }}>
            岡山・大元上町のディテイリングラボ。<br />
            純水・一台ずつ・バイクを知り尽くした施工で、<br />愛車の"本来の色"を取り戻す。
          </p>
          <div style={{ marginTop: 40, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Button variant="on-dark" size="lg" icon="arrow-right" href="https://lab.giantleap-intl.com/" target="_blank" rel="noopener">予約する</Button>
            <Button variant="outline-on-dark" size="lg" href="https://line.me/R/ti/p/@738rzaxj?oat__id=4837380" target="_blank" rel="noopener">LINEで相談</Button>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{
          position: 'absolute', left: '50%', bottom: 32,
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
          color: 'var(--fg-on-dark-3)',
          fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.3em',
          opacity: titleOpacity,
        }}>
          SCROLL
          <div style={{ width: 1, height: 40, background: 'var(--silver-2)', position: 'relative', overflow: 'hidden' }}>
            <div style={{
              position: 'absolute', left: 0, right: 0, top: 0,
              height: 14, background: 'var(--paper)',
              animation: 'gl-scroll-cue 2s var(--ease-out) infinite',
            }} />
          </div>
        </div>

        {/* Frame indicator */}
        <div style={{
          position: 'absolute', right: 'var(--gutter)', bottom: 32,
          display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end',
          fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em',
          color: 'var(--fg-on-dark-3)',
        }} className="gl-hero-frame-ind">
          <div>{String(active + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')}</div>
          <div style={{ display: 'flex', gap: 4 }}>
            {frames.map((_, i) => (
              <div key={i} style={{
                width: 18, height: 1,
                background: i <= active ? 'var(--paper)' : 'var(--silver-2)',
                transition: 'background 200ms',
              }} />
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes gl-scroll-cue {
          0% { top: -14px; } 100% { top: 40px; }
        }
      `}</style>
    </section>
  );
}

window.ScrollHero = ScrollHero;
