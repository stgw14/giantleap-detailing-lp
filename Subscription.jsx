/* global React, Icon, Section, Container, SectionHeader, Button, Photo, Reveal */

function Subscription() {
  const plans = [
    {
      tag: 'LIGHT',
      name: 'ライト',
      freq: '月1回',
      price: '6,600',
      unit: '/ 月',
      includes: ['純水洗車 × 1', 'トップコート 年1回', 'LINE予約優先'],
    },
    {
      tag: 'STANDARD',
      name: 'スタンダード',
      freq: '月2回',
      price: '11,000',
      unit: '/ 月',
      includes: ['純水洗車 × 2', 'トップコート 年2回', '鉄粉除去 年1回', 'LINE予約優先'],
      featured: true,
    },
    {
      tag: 'PRO',
      name: 'プロ',
      freq: '月3回',
      price: '14,300',
      unit: '/ 月',
      includes: ['純水洗車 × 3', 'トップコート 年3回', '鉄粉除去 年2回', '下回り洗浄 年2回', '最優先予約'],
    },
  ];

  return (
    <Section id="sub" dark>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'url(../../assets/patterns/topography.svg)',
        backgroundSize: '280px', opacity: 0.06, color: '#fff',
      }} />
      <Container>
        <SectionHeader
          dark
          eyebrow="SUBSCRIPTION · 継続メンテ"
          title={<>定期で、いつも<br className="gl-show-sm" />整った一台に。</>}
          lead="一回ごとよりも、継続のほうが愛車にも財布にもやさしい。三つのプランから、走行ペースに合わせて。"
        />

        <div className="gl-sub-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          border: '1px solid var(--ink-3)',
        }}>
          {plans.map((p, i) => (
            <Reveal key={p.tag} delay={i * 120} style={{
              position: 'relative',
              padding: '48px 36px',
              background: p.featured ? 'var(--ink-2)' : 'transparent',
              borderRight: i < plans.length - 1 ? '1px solid var(--ink-3)' : 'none',
              borderTop: p.featured ? '3px solid var(--beading)' : '3px solid transparent',
              marginTop: p.featured ? '-2px' : 0,
              display: 'flex', flexDirection: 'column', gap: 24,
            }}>
              {p.featured && (
                <div style={{
                  position: 'absolute', top: -1, right: 0,
                  background: 'var(--beading)', color: 'var(--ink)',
                  fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em',
                  padding: '4px 10px',
                }}>MOST CHOSEN</div>
              )}
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.22em', color: p.featured ? 'var(--beading)' : 'var(--silver)', marginBottom: 12 }}>
                  {p.tag}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 600, letterSpacing: '-0.015em', margin: 0, color: 'var(--paper)' }}>
                  {p.name}
                </h3>
                <div style={{ marginTop: 4, color: 'var(--fg-on-dark-3)', fontSize: 13 }}>{p.freq}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: 'var(--fg-on-dark-2)' }}>¥</span>
                <span className="num" style={{ fontFamily: 'var(--font-display)', fontSize: 64, lineHeight: 1, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--paper)' }}>
                  {p.price}
                </span>
                <span style={{ fontSize: 13, color: 'var(--fg-on-dark-3)' }}>{p.unit}</span>
              </div>

              <div style={{ height: 1, background: 'var(--ink-3)' }} />

              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                {p.includes.map((inc) => (
                  <li key={inc} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14, color: 'var(--fg-on-dark-2)', lineHeight: 1.55 }}>
                    <Icon name="check" size={16} invert style={{ flexShrink: 0, marginTop: 3, opacity: 0.85 }} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={p.featured ? 'accent' : 'outline-on-dark'}
                icon="arrow-right"
                href="https://lab.giantleap-intl.com/"
                target="_blank"
                rel="noopener"
                style={{ width: '100%' }}
              >
                このプランで始める
              </Button>
            </Reveal>
          ))}
        </div>

        <div style={{ marginTop: 32, fontSize: 12, color: 'var(--fg-on-dark-3)', textAlign: 'center' }}>
          表示価格は税込・自動更新。最低契約期間はありません。いつでも解約可能。
        </div>
      </Container>
    </Section>
  );
}

window.Subscription = Subscription;
