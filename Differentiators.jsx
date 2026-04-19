/* global React, Icon, Section, Container, SectionHeader, Photo, Reveal */

function Differentiators() {
  const items = [
    {
      n: '01',
      tag: 'PURE WATER',
      title: '純水手洗い専門',
      body: '水道水に含まれるミネラルがウォータースポットの原因。当店はRO水（純水）による手洗いで、拭き上げ時の水染みリスクを最小化します。',
      src: 'photos/diff_one_at_a_time.jpg',
      pos: 'center center',
    },
    {
      n: '02',
      tag: 'BIKE ONLY',
      title: 'バイク専門の施工経験',
      body: '塗装・メッキ・カーボン・樹脂・キャリパー。複合素材が混在するバイクで、部位ごとに洗剤と手順を切り替える、プロの判断で施工します。',
      src: 'photos/hero_01_buffing.jpg',
      pos: 'center 45%',
    },
    {
      n: '03',
      tag: 'ONE AT A TIME',
      title: '完全予約制・一台ずつ',
      body: '流れ作業ではなく、一台ずつ向き合う施工。作業中はオーナー様のお時間を有効に使っていただけるよう、完全予約制で承ります。',
      src: 'photos/hero_02_eliminator_studio.jpg',
      pos: 'center center',
    },
  ];

  return (
    <Section id="why" dark>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'url(../../assets/patterns/dotgrid.svg)',
        backgroundSize: '16px', opacity: 0.05, color: '#fff',
      }} />
      <Container>
        <SectionHeader
          dark
          eyebrow="WHY GIANT LEAP"
          title={<>当店が選ばれる、<br />三つの理由。</>}
          lead="設備、専門性、時間の使い方。すべて、バイクのためだけに。"
        />

        <div className="gl-diff-grid" style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {items.map((it, i) => (
            <Reveal key={it.n} delay={i * 120}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: i % 2 === 0 ? '1fr 1.1fr' : '1.1fr 1fr',
                gap: 48, alignItems: 'center',
                padding: '56px 0',
                borderTop: '1px solid var(--ink-3)',
                borderBottom: i === items.length - 1 ? '1px solid var(--ink-3)' : 'none',
              }} className="gl-diff-row">
                <div style={{ order: i % 2 === 0 ? 1 : 2 }} className="gl-diff-media">
                  <div style={{
                    aspectRatio: '5/4',
                    backgroundImage: `url(${it.src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: it.pos,
                    backgroundColor: '#14181C',
                    border: '1px solid var(--ink-3)',
                  }} />
                </div>
                <div style={{ order: i % 2 === 0 ? 2 : 1 }} className="gl-diff-body">
                  <div style={{ display: 'flex', gap: 14, alignItems: 'baseline', marginBottom: 20 }}>
                    <div style={{
                      fontFamily: 'var(--font-display)', fontSize: 56, lineHeight: 1,
                      fontWeight: 500, color: 'var(--silver-2)', letterSpacing: '-0.02em',
                    }} className="num">{it.n}</div>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em',
                      color: 'var(--silver)', textTransform: 'uppercase',
                    }}>{it.tag}</div>
                  </div>
                  <h3 style={{
                    fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.2vw, 38px)',
                    lineHeight: 1.25, fontWeight: 600, letterSpacing: '-0.01em',
                    margin: 0, color: 'var(--paper)',
                  }}>{it.title}</h3>
                  <p style={{
                    marginTop: 20, fontSize: 16, lineHeight: 1.85,
                    color: 'var(--fg-on-dark-2)', maxWidth: 520,
                  }}>{it.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

window.Differentiators = Differentiators;
