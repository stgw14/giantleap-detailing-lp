/* global React, Icon, Section, Container, SectionHeader, Button, Photo, Reveal */

function Coating() {
  // Bike size categories from the official price sheet.
  // Last entry (特殊車) has its own column in the sheet.
  const sizes = [
    { label: 'ネイキッド', price: '44,000' },
    { label: 'セミカウル', price: '55,000' },
    { label: 'フルカウル / スクーターS', price: '66,000' },
    { label: 'スクーターL', price: '82,500' },
    { label: '特殊車', price: '82,500' },
  ];

  // Optional polishing stage — proposed based on in-person inspection.
  const polish = [
    {
      tag: 'LIGHT',
      name: 'ライトポリッシュ',
      sub: '1工程磨き',
      target: '登録3ヶ月以上が目安',
      desc: '浅い線傷・くすみを1工程で整えます。納車直後や状態の良い車両の下地作りに。',
      prices: [
        { label: 'ネイキッド', v: '9,350' },
        { label: 'セミカウル', v: '11,000' },
        { label: 'フルカウル / スクーターS', v: '13,200' },
        { label: 'スクーターL', v: '14,300' },
        { label: '特殊車', v: '16,500' },
      ],
    },
    {
      tag: 'MIDDLE',
      name: 'ミドルポリッシュ',
      sub: '2工程磨き',
      target: '登録1年以上が目安',
      desc: '中程度のスクラッチ・水シミに対応。2工程でしっかり下地を作り、コーティングの定着を最大化します。',
      prices: [
        { label: 'ネイキッド', v: '14,850' },
        { label: 'セミカウル', v: '16,500' },
        { label: 'フルカウル / スクーターS', v: '19,800' },
        { label: 'スクーターL', v: '21,450' },
        { label: '特殊車', v: '24,750' },
      ],
    },
  ];

  const helmet = [
    { label: 'フルフェイス', price: '8,800' },
    { label: 'ジェットヘルメット', price: '6,600' },
    { label: 'ハーフキャップ', price: '5,500' },
  ];

  const flow = [
    { n: '01', t: 'まずは実車を拝見', d: 'ご来店いただき、塗装・メッキ・樹脂の状態を一台ずつチェックします。' },
    { n: '02', t: '磨き工程の要否をご提案', d: '傷や水シミの状態を見て、磨きが必要か、必要ならライトかミドルかをその場でご提案。' },
    { n: '03', t: 'お見積り・ご予約', d: 'ONELAPCOAT 本体＋（必要なら）磨きの合計金額で、透明にお見積りします。' },
    { n: '04', t: '施工 → お引渡し', d: '完全予約制・一台ずつ丁寧に施工。仕上げ後、ライト下で最終確認してお引渡し。' },
  ];

  const process = [
    { n: '01', t: '純水シャンプー洗浄', d: 'バイク全体を純水と中性シャンプーで丁寧に手洗い。ホコリ・油膜を除去します。' },
    { n: '02', t: '鉄粉・虫・ピッチ除去', d: 'ブレーキダストや走行後の虫汚れを、素材を傷めない専用剤で一点ずつ。' },
    { n: '03', t: '下地研磨（必要に応じて）', d: '塗装状態を確認し、適切な番手の磨きで下地を整えます。過剰な研磨はしません。' },
    { n: '04', t: '脱脂 → コーティング塗布', d: '表面を完全に脱脂し、均一にコーティング剤を塗布。素材ごとに使い分け。' },
    { n: '05', t: '硬化・最終チェック', d: '指定時間をかけて硬化。ライト下で仕上がりを最終確認して、お引渡し。' },
  ];

  return (
    <Section id="coating">
      <Container>
        <SectionHeader
          eyebrow="COATING · メインメニュー"
          title={<>ONELAPCOAT<br /><span style={{ color: 'var(--fg-2)' }}>ワンラップコーティング</span></>}
          lead="GIANT LEAPのバイク用コーティングは、最上位被膜「ONELAPCOAT」一本。塗装・メッキ・カーボン・樹脂まで、素材ごとに最適化した施工で、長期にわたり愛車を守ります。"
        />

        {/* === Main product: ONELAPCOAT with size matrix === */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1.05fr 1fr',
          border: '1px solid var(--stone)', background: 'var(--paper)',
        }} className="gl-coat-main">
          {/* Left: product description */}
          <div style={{ padding: 48, borderRight: '1px solid var(--stone)', display: 'flex', flexDirection: 'column', gap: 20 }} className="gl-coat-main-left">
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--beading-deep)' }}>
              ONELAPCOAT — 長期保護被膜
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.6vw, 40px)', fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.2, margin: 0 }}>
              一台のバイクに、<br />一枚の本気の被膜を。
            </h3>
            <p style={{ fontSize: 15, lineHeight: 1.85, color: 'var(--fg-2)', margin: 0 }}>
              バイクは、塗装・メッキ・カーボン・樹脂・キャリパーなど、素材が複雑に混在します。ONELAPCOATは部位ごとに被膜を使い分け、一台ごとに最適化して施工します。紫外線・酸性雨・ブレーキダストから、愛車の"本来の色"を長く守ります。
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                '素材ごとに最適化した被膜配合',
                '硬化型で艶・深み・撥水を長期維持',
                '完全予約制・一台ずつ集中施工',
              ].map((t) => (
                <li key={t} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14, color: 'var(--fg-1)' }}>
                  <Icon name="check" size={16} style={{ color: 'var(--beading-deep)', marginTop: 2, flex: 'none' }} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: price matrix */}
          <div style={{ padding: 48, background: 'var(--paper-2)', display: 'flex', flexDirection: 'column', gap: 18 }} className="gl-coat-main-right">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--steel)' }}>
                車種サイズ別 料金表
              </div>
              <div style={{ fontSize: 11, color: 'var(--steel-2)' }}>税込</div>
            </div>
            <div style={{ borderTop: '1px solid var(--stone)' }}>
              {sizes.map((s, i) => (
                <div key={s.label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                  padding: '18px 0',
                  borderBottom: '1px solid var(--stone)',
                }}>
                  <span style={{ fontSize: 15, color: 'var(--ink)' }}>{s.label}</span>
                  <span style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--steel-2)' }}>¥</span>
                    <span className="num" style={{
                      fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600,
                      lineHeight: 1, letterSpacing: '-0.02em',
                      fontVariantNumeric: 'tabular-nums',
                    }}>{s.price}</span>
                  </span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 12.5, lineHeight: 1.75, color: 'var(--fg-2)', marginTop: 4 }}>
              ※ 上記はONELAPCOAT本体の料金です。塗装の状態により、下記の磨き工程を組み合わせてご提案する場合があります。
            </div>
          </div>
        </div>

        {/* === How we quote === */}
        <div style={{ marginTop: 96 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--steel)', marginBottom: 10 }}>
            HOW WE QUOTE · お見積りの流れ
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 3.2vw, 34px)', fontWeight: 600, letterSpacing: '-0.015em', margin: 0, lineHeight: 1.3 }}>
            まずは一度、実車を見せてください。
          </h3>
          <p style={{ marginTop: 14, fontSize: 15, lineHeight: 1.85, color: 'var(--fg-2)', maxWidth: 720 }}>
            バイクの状態は千差万別。写真や口頭では判断できない傷・水シミ・被膜の残り方を、その場で確認してから最適なメニューをご提案します。磨き工程は「必要なら」ご提案するもの。無理に勧めることはありません。
          </p>

          <div style={{
            marginTop: 32,
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            border: '1px solid var(--stone)', background: 'var(--paper)',
          }} className="gl-coat-flow">
            {flow.map((f, i) => (
              <Reveal key={f.n} delay={i * 80} style={{
                padding: 28,
                borderRight: i < flow.length - 1 ? '1px solid var(--stone)' : 'none',
                display: 'flex', flexDirection: 'column', gap: 12,
              }}>
                <div className="num" style={{
                  fontFamily: 'var(--font-display)', fontSize: 32, lineHeight: 1,
                  fontWeight: 500, color: 'var(--stone-2, #A7ADB5)', letterSpacing: '-0.02em',
                }}>{f.n}</div>
                <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.005em' }}>{f.t}</div>
                <p style={{ fontSize: 13.5, lineHeight: 1.75, color: 'var(--fg-2)', margin: 0 }}>{f.d}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* === Polish — OPTIONAL add-on === */}
        <div style={{ marginTop: 96 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--steel)' }}>
              OPTIONAL · 磨き工程
            </div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.18em',
              color: 'var(--beading-deep)',
              border: '1px solid var(--beading)', padding: '4px 10px',
              background: 'var(--paper)',
            }}>
              実車確認後にご提案
            </div>
          </div>
          <h3 style={{
            marginTop: 10,
            fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 3.2vw, 34px)',
            fontWeight: 600, letterSpacing: '-0.015em', margin: 0, lineHeight: 1.3,
          }}>
            必要なときだけ、下地を整える。
          </h3>
          <p style={{ marginTop: 14, fontSize: 15, lineHeight: 1.85, color: 'var(--fg-2)', maxWidth: 720 }}>
            ポリッシュ（磨き）はONELAPCOATの前段に組み合わせる工程です。車両の状態によって「不要 / ライト / ミドル」を判断し、最適な深さだけ施工します。
          </p>

          <div style={{
            marginTop: 32,
            display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
            border: '1px solid var(--stone)', background: 'var(--paper)',
          }} className="gl-coat-polish">
            {polish.map((p, i) => (
              <div key={p.tag} style={{
                padding: 36,
                borderRight: i < polish.length - 1 ? '1px solid var(--stone)' : 'none',
                display: 'flex', flexDirection: 'column', gap: 18,
              }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--steel)' }}>
                      {p.tag}
                    </div>
                    <h4 style={{
                      fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600,
                      letterSpacing: '-0.01em', margin: '6px 0 2px',
                    }}>
                      {p.name}
                    </h4>
                    <div style={{ fontSize: 13, color: 'var(--fg-2)' }}>{p.sub}</div>
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.08em',
                    color: 'var(--steel-2)',
                    border: '1px solid var(--stone)', padding: '4px 8px',
                  }}>
                    {p.target}
                  </div>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--fg-2)', margin: 0 }}>{p.desc}</p>
                <div style={{ borderTop: '1px solid var(--stone)' }}>
                  {p.prices.map((row, ri) => (
                    <div key={row.label} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                      padding: '12px 0',
                      borderBottom: ri < p.prices.length - 1 ? '1px dotted var(--stone)' : 'none',
                    }}>
                      <span style={{ fontSize: 13.5, color: 'var(--fg-1)' }}>{row.label}</span>
                      <span style={{
                        fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--ink)',
                        fontVariantNumeric: 'tabular-nums',
                      }}>¥{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16, fontSize: 12.5, color: 'var(--steel-2)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em' }}>
            ONELAPCOATと同時施工される場合の料金です。ポリッシュ単体でのご依頼は原則承っておりません。
          </div>
        </div>

        {/* === Add-on: Helmet === */}
        <div style={{ marginTop: 72, display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 56, alignItems: 'center' }} className="gl-coat-helmet">
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--steel)', marginBottom: 8 }}>
              ADD-ON
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 2.8vw, 28px)', fontWeight: 600, letterSpacing: '-0.01em', margin: 0 }}>
              ヘルメットコーティング
            </h3>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--fg-2)', marginTop: 14 }}>
              シールド・シェルを保護する撥水被膜。視界の確保と、汚れの付着防止に。
            </p>
          </div>
          <div style={{
            border: '1px solid var(--stone)', background: 'var(--paper)',
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          }} className="gl-coat-helmet-grid">
            {helmet.map((h, i) => (
              <div key={h.label} style={{
                padding: '28px 24px',
                borderRight: i < helmet.length - 1 ? '1px solid var(--stone)' : 'none',
                display: 'flex', flexDirection: 'column', gap: 10,
              }}>
                <div style={{ fontSize: 13, color: 'var(--fg-2)' }}>{h.label}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--steel-2)' }}>¥</span>
                  <span className="num" style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 600, lineHeight: 1, letterSpacing: '-0.02em' }}>{h.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===施工プロセス === */}
        <div style={{ marginTop: 120 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--steel)', marginBottom: 8 }}>
            PROCESS · 施工の流れ
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.6vw, 40px)', fontWeight: 600, letterSpacing: '-0.015em', margin: 0 }}>
            五段階で仕上げます。
          </h3>

          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'flex-start' }} className="gl-coat-proc">
            <div className="gl-coat-proc-media" style={{ position: 'sticky', top: 120 }}>
              <div style={{
                aspectRatio: '4/5',
                backgroundImage: 'url(photos/process_polish.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center 55%',
                backgroundColor: '#14181C',
                border: '1px solid var(--stone)',
              }} />
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em',
                color: 'var(--steel)', marginTop: 12,
              }}>
                バフ掛け — 均一にコーティング剤を塗布
              </div>
            </div>
            <div>
              {process.map((p, i) => (
                <Reveal key={p.n} delay={i * 60} style={{
                  display: 'grid',
                  gridTemplateColumns: '64px 1fr',
                  gap: 24,
                  padding: '28px 0',
                  borderBottom: i < process.length - 1 ? '1px solid var(--stone)' : 'none',
                  borderTop: i === 0 ? '1px solid var(--stone)' : 'none',
                }}>
                  <div className="num" style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 36, lineHeight: 1, fontWeight: 500,
                    color: 'var(--stone)', letterSpacing: '-0.02em',
                  }}>{p.n}</div>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.005em' }}>{p.t}</div>
                    <p style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--fg-2)', margin: '10px 0 0' }}>{p.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

window.Coating = Coating;
