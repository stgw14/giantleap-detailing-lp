/* global React, Icon, Section, Container, SectionHeader, Button, Reveal */

function SingleWash() {
  const menu = [
    {
      name: 'バイク 純水洗車',
      desc: '中性シャンプーと純水仕上げ。まず試すならこれ。',
      price: '3,300',
      time: '約1時間15分',
    },
    {
      name: 'バイク 純水 3PH洗車',
      desc: 'アルカリ性・酸性・中性の三段階洗浄で、頑固な汚れを分解。',
      price: '4,400',
      time: '約1時間15分',
    },
    {
      name: 'コーティングリフレッシュ洗車',
      desc: '既存コーティングの撥水性能を回復させるメンテナンス。',
      price: '4,400',
      time: '約1時間15分',
    },
  ];
  const options = [
    { label: 'トップコート（高級天然WAX）', price: '3,850' },
    { label: '鉄粉除去', price: '3,300〜' },
    { label: '下回り洗浄', price: '3,300' },
  ];

  return (
    <Section id="wash">
      <Container>
        <SectionHeader
          eyebrow="SINGLE WASH · 入口"
          title={<>まずは、<br />違いを確かめてください。</>}
          lead="一回のご利用から。純水と手作業の仕上がりを、実車でご体感ください。"
        />

        <div className="gl-wash-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          border: '1px solid var(--stone)', background: 'var(--paper)',
        }}>
          {menu.map((m, i) => (
            <Reveal key={m.name} delay={i * 100} style={{
              padding: 36,
              borderRight: i < menu.length - 1 ? '1px solid var(--stone)' : 'none',
              display: 'flex', flexDirection: 'column', gap: 16, minHeight: 320,
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.22em', color: 'var(--steel)' }}>
                {String(i + 1).padStart(2, '0')} / {String(menu.length).padStart(2, '0')}
              </div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 20, fontWeight: 600, lineHeight: 1.4, margin: 0 }}>{m.name}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--fg-2)', margin: 0, flex: 1 }}>{m.desc}</p>
              <div style={{ borderTop: '1px solid var(--stone)', paddingTop: 16, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--steel-2)' }}>¥</span>
                  <span className="num" style={{ fontFamily: 'var(--font-display)', fontSize: 36, lineHeight: 1, fontWeight: 600, letterSpacing: '-0.02em' }}>
                    {m.price}
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.16em', color: 'var(--steel-2)' }}>
                  <Icon name="clock" size={12} style={{ marginRight: 4 }} />{m.time}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Options */}
        <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: '220px 1fr', gap: 40 }} className="gl-wash-options">
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--steel)', marginBottom: 8 }}>OPTIONS</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 500, lineHeight: 1.3 }}>追加オプション</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, borderTop: '1px solid var(--stone)' }} className="gl-wash-options-list">
            {options.map((o, i) => (
              <div key={o.label} style={{
                padding: '20px 24px',
                borderBottom: '1px solid var(--stone)',
                borderRight: i < options.length - 1 ? '1px solid var(--stone)' : 'none',
                display: 'flex', flexDirection: 'column', gap: 6,
              }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{o.label}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14 }}>¥{o.price}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

window.SingleWash = SingleWash;
