/* global React, Icon, Section, Container, SectionHeader, Reveal */
const { useState: useStateFaq } = React;

function Faq() {
  const [open, setOpen] = useStateFaq(0);
  const qs = [
    { q: '予約なしでも受付してもらえますか？', a: '当店は完全予約制です。一台ずつ丁寧に施工するため、飛び込みのご来店はお受けしておりません。LINE または電話から、ご都合の良い時間帯をご相談ください。' },
    { q: '雨の日でも施工できますか？', a: 'はい、店内での作業のため天候に関わらず施工可能です。雨天でもご予約通りお受けいたします。ただし、納車直後のコーティング硬化中（24時間）は屋根付き駐輪を推奨いたします。' },
    { q: '大型バイク・ハーレーなどでも対応できますか？', a: 'クルーザー・アドベンチャー・ネイキッド・スーパースポーツ、全てのカテゴリに対応しております。車格による追加料金は原則発生しません。特殊なカスタム車両については事前にご相談ください。' },
    { q: '作業中はどこで待てばよいですか？', a: '店舗から徒歩圏内にカフェ・コンビニ・書店がございます。作業完了時にLINEでご連絡しますので、その間はお好きにお過ごしください。駅近くのため一度ご帰宅も可能です。' },
    { q: 'コーティング後のメンテナンスは必要ですか？', a: 'はい、被膜の性能維持には定期的な純水洗車が有効です。当店のサブスクリプションプランなら、最適なメンテ頻度で管理できます。単発のメンテ洗車も随時承っております。' },
    { q: 'サブスクはいつでも解約できますか？', a: '最低契約期間はなく、次月からの解約が可能です。LINEで一言お知らせいただくだけで手続きは完了します。再開もいつでも承ります。' },
  ];

  return (
    <Section id="faq">
      <Container narrow>
        <SectionHeader
          eyebrow="FAQ"
          title={<>よくある、<br />ご質問。</>}
          center
        />
        <div style={{ borderTop: '1px solid var(--stone)' }}>
          {qs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderBottom: '1px solid var(--stone)' }}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  style={{
                    width: '100%', padding: '24px 0', background: 'transparent', border: 0,
                    cursor: 'pointer', textAlign: 'left',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24,
                    fontFamily: 'inherit', color: 'var(--ink)',
                  }}
                >
                  <span style={{ display: 'inline-flex', gap: 20, alignItems: 'baseline', flex: 1 }}>
                    <span className="num" style={{
                      fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em',
                      color: 'var(--steel)', flexShrink: 0, minWidth: 32,
                    }}>Q.{String(i + 1).padStart(2, '0')}</span>
                    <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.005em', lineHeight: 1.5 }}>
                      {item.q}
                    </span>
                  </span>
                  <span style={{
                    width: 32, height: 32, flexShrink: 0,
                    border: '1px solid var(--ink)',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 240ms var(--ease-out)',
                    background: isOpen ? 'var(--ink)' : 'transparent',
                  }}>
                    <Icon name={isOpen ? 'minus' : 'plus'} size={14} invert={isOpen} />
                  </span>
                </button>
                <div style={{
                  maxHeight: isOpen ? 360 : 0, overflow: 'hidden',
                  transition: 'max-height 320ms var(--ease-out)',
                }}>
                  <div style={{
                    padding: '0 52px 28px',
                    fontSize: 15, lineHeight: 1.85, color: 'var(--fg-2)',
                  }}>
                    {item.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

window.Faq = Faq;
