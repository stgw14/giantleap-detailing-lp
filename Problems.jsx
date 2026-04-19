/* global React, Icon, Section, Container, SectionHeader, Reveal */

function Problems() {
  const items = [
    { icon: 'droplet', n: '01', title: 'ツーリング帰りの虫・雨染みが落ちない', body: '高速道路を走った後のフロントマスクやシールド、乾いた雨染み。家庭の水道水とスポンジでは、かえって傷を入れてしまうことも。' },
    { icon: 'sparkle', n: '02', title: '自分で洗うと洗車傷が怖い', body: 'タンクの塗装、メッキパーツの鏡面。素材ごとに適した洗剤と道具がなければ、磨くほどに小傷が蓄積していきます。' },
    { icon: 'wrench', n: '03', title: 'チェーン・足回りの油汚れは限界', body: 'スプロケット周り、リアホイールの飛び散り、キャリパーの焼き付き汚れ。素人作業では届かない、プロの領域があります。' },
    { icon: 'shield', n: '04', title: '冬場の塩害・凍結防止剤で劣化が進む', body: '冬の道路に撒かれた塩分や凍結防止剤は、気づかぬうちに金属部を腐食させます。シーズン前後のメンテが愛車を守ります。' },
  ];

  return (
    <Section id="problems" style={{ background: 'var(--paper-2)' }}>
      <Container>
        <SectionHeader
          eyebrow="PROBLEMS"
          title={<>こんな悩み、<br />ありませんか。</>}
          lead="バイク乗りにしか分からない、繊細な汚れと疲労。"
        />
        <div className="gl-problems-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 0, border: '1px solid var(--stone)', background: 'var(--paper)',
        }}>
          {items.map((p, i) => (
            <Reveal key={p.n} delay={i * 80} style={{
              padding: '40px 36px',
              borderRight: i % 2 === 0 ? '1px solid var(--stone)' : 'none',
              borderBottom: i < 2 ? '1px solid var(--stone)' : 'none',
              display: 'flex', gap: 24, alignItems: 'flex-start',
            }}>
              <div style={{
                flexShrink: 0,
                width: 56, height: 56,
                border: '1px solid var(--ink)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name={p.icon} size={26} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--steel)', marginBottom: 8 }}>
                  CASE {p.n}
                </div>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 600, lineHeight: 1.5, margin: 0 }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--fg-2)', margin: '12px 0 0' }}>
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal style={{ marginTop: 48, textAlign: 'center' }}>
          <blockquote style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(22px, 3.2vw, 32px)',
            lineHeight: 1.55, fontWeight: 500, letterSpacing: '-0.01em',
            color: 'var(--ink)', margin: 0,
            maxWidth: 720, marginLeft: 'auto', marginRight: 'auto',
          }}>
            愛車のバイクは、繊細です。<br />
            <span style={{ color: 'var(--steel-2)' }}>
              プロの手と道具で、今の状態を<br className="gl-show-sm" />もう一段上へ引き上げませんか。
            </span>
          </blockquote>
        </Reveal>
      </Container>
    </Section>
  );
}

window.Problems = Problems;
