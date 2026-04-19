/* global React, Section, Container, SectionHeader, Reveal, Icon */
const { useState: useStateBA, useRef: useRefBA } = React;

/**
 * Before/After comparison slider — drag the divider to reveal the 'after' image.
 * Features multiple cases with thumbnails to switch between.
 */
function BeforeAfter() {
  const cases = [
    {
      id: 'gixxer',
      bike: 'Suzuki GIXXER SF250',
      job: 'ONELAPCOAT コーティング',
      detail: '走行1年の水垢・飛び石傷を下地処理で整え、被膜で封入。',
      before: 'photos/ba_gixxer_before.jpg',
      after: 'photos/ba_gixxer_after.jpg',
      pos: 'center center',
    },
    {
      id: 'zrx',
      bike: 'Kawasaki ZRX',
      job: 'ミドルポリッシュ + ONELAPCOAT',
      detail: 'カワサキグリーンの深みを引き出し、タンクの艶を復活。',
      before: 'photos/zrx_front.jpg',
      after: 'photos/zrx_tank.jpg',
      pos: 'center 50%',
    },
  ];

  const [idx, setIdx] = useStateBA(0);
  const [pos, setPos] = useStateBA(50);
  const containerRef = useRefBA(null);
  const draggingRef = useRefBA(false);

  const c = cases[idx];

  const handleMove = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  };

  const onPointerDown = (e) => {
    draggingRef.current = true;
    e.target.setPointerCapture?.(e.pointerId);
    handleMove(e.clientX);
  };
  const onPointerMove = (e) => {
    if (!draggingRef.current) return;
    handleMove(e.clientX);
  };
  const onPointerUp = (e) => {
    draggingRef.current = false;
    e.target.releasePointerCapture?.(e.pointerId);
  };

  // reset slider to 50 when switching cases
  const selectCase = (i) => {
    setIdx(i);
    setPos(50);
  };

  return (
    <Section id="before-after" style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
      <Container>
        <SectionHeader
          eyebrow="BEFORE · AFTER"
          title={<>写真では、<br />伝わりきらない差。</>}
          lead="スライダーをドラッグして、施工前と施工後を比べてください。本当の違いは、実物を見たときにさらに広がります。"
          dark
        />

        {/* Slider */}
        <div
          ref={containerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16/10',
            background: '#0a0d10',
            border: '1px solid var(--ink-3)',
            overflow: 'hidden',
            cursor: 'ew-resize',
            userSelect: 'none',
            touchAction: 'none',
          }}
        >
          {/* After (full) */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${c.after})`,
            backgroundSize: 'cover',
            backgroundPosition: c.pos,
          }} />
          {/* Before (clipped) */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${c.before})`,
            backgroundSize: 'cover',
            backgroundPosition: c.pos,
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
          }} />

          {/* Labels */}
          <div style={{
            position: 'absolute', top: 20, left: 20,
            fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.25em',
            padding: '6px 12px', background: 'rgba(10,13,16,0.75)',
            color: 'var(--paper)', border: '1px solid rgba(255,255,255,0.18)',
          }}>BEFORE</div>
          <div style={{
            position: 'absolute', top: 20, right: 20,
            fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.25em',
            padding: '6px 12px', background: 'var(--paper)',
            color: 'var(--ink)',
          }}>AFTER</div>

          {/* Divider line + handle */}
          <div style={{
            position: 'absolute', top: 0, bottom: 0,
            left: `${pos}%`, width: 2,
            background: 'var(--paper)',
            transform: 'translateX(-1px)',
            pointerEvents: 'none',
            boxShadow: '0 0 24px rgba(0,0,0,0.5)',
          }} />
          <div style={{
            position: 'absolute', top: '50%',
            left: `${pos}%`, transform: 'translate(-50%, -50%)',
            width: 52, height: 52,
            borderRadius: '50%',
            background: 'var(--paper)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            pointerEvents: 'none',
            boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
          }}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M8 6 L3 11 L8 16" stroke="#0a0d10" strokeWidth="1.6" strokeLinecap="square" fill="none"/>
              <path d="M14 6 L19 11 L14 16" stroke="#0a0d10" strokeWidth="1.6" strokeLinecap="square" fill="none"/>
            </svg>
          </div>

          {/* Drag hint */}
          <div style={{
            position: 'absolute', bottom: 20, left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.25em',
            color: 'rgba(255,255,255,0.55)',
            pointerEvents: 'none',
          }}>← DRAG →</div>
        </div>

        {/* Case metadata + tabs */}
        <div style={{
          marginTop: 32, display: 'grid', gridTemplateColumns: '1fr auto', gap: 32, alignItems: 'flex-end',
        }} className="gl-ba-meta">
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--silver-2)', marginBottom: 8 }}>
              CASE {String(idx + 1).padStart(2, '0')} · {c.job}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600, letterSpacing: '-0.01em' }}>
              {c.bike}
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--fg-on-dark-2)', margin: '10px 0 0', maxWidth: 560 }}>
              {c.detail}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12 }} className="gl-ba-thumbs">
            {cases.map((cc, i) => (
              <button key={cc.id} onClick={() => selectCase(i)} style={{
                width: 96, height: 72,
                background: 'transparent', padding: 0, cursor: 'pointer',
                border: i === idx ? '2px solid var(--paper)' : '1px solid var(--ink-3)',
                outline: 'none',
                backgroundImage: `url(${cc.after})`,
                backgroundSize: 'cover',
                backgroundPosition: cc.pos,
                position: 'relative',
                opacity: i === idx ? 1 : 0.55,
                transition: 'opacity 180ms, border-color 180ms',
              }} aria-label={cc.bike} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

window.BeforeAfter = BeforeAfter;
