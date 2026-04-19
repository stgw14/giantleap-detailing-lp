/* global React, Icon, Section, Container, SectionHeader, Photo, Button, Reveal */

function Store() {
  const mapsUrl = 'https://www.google.com/maps/place/%E5%B2%A1%E5%B1%B1%E2%94%82%E6%B4%97%E8%BB%8A%E3%83%BB%E3%82%B3%E3%83%BC%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0%E5%B0%82%E9%96%80%E5%BA%97+GIANT+LEAP+Auto+Detailing+Lab./@34.6482028,133.9019906,20.32z';
  const rows = [
    { k: '店名', v: 'GIANT LEAP Auto Detailing Lab.' },
    { k: 'ジャンル', v: '岡山・洗車／コーティング専門店' },
    { k: '住所', v: '〒700-0925 岡山県岡山市北区大元上町 2-13（県道21号線沿い）' },
    { k: '営業時間', v: '平日 10:00 – 19:00（完全予約制）' },
    { k: '定休日', v: '土曜・日曜' },
    { k: '電話', v: '050-1808-0622' },
    { k: '決済', v: '完全キャッシュレス — クレジットカード各種／交通系IC・iD・QUICPay／PayPay・d払い・auPAY・楽天ペイ（※現金不可）' },
  ];

  return (
    <Section id="store" style={{ background: 'var(--paper-2)' }}>
      <Container>
        <SectionHeader
          eyebrow="STORE · 店舗情報"
          title={<>岡山・大元上町。<br />県道21号線沿い、<br className="gl-show-sm" />車とバイクの工房。</>}
          lead="国道2号線から車で約5分、県道21号線沿いの工房。お車・お気に入りの一台でそのままご来店いただけます。"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 56, alignItems: 'flex-start' }} className="gl-store-grid">
          <div>
            <div style={{
              aspectRatio: '4/3',
              backgroundImage: 'url(photos/hero_02_eliminator_studio.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center center',
              backgroundColor: '#14181C',
              border: '1px solid var(--stone)',
            }} />
            <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={{
                aspectRatio: '4/3',
                backgroundImage: 'url(photos/rebel_outside.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center 55%',
                backgroundColor: '#14181C',
                border: '1px solid var(--stone)',
              }} />
              <div style={{
                aspectRatio: '4/3',
                backgroundImage: 'url(photos/zrx_quarter.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center 60%',
                backgroundColor: '#14181C',
                border: '1px solid var(--stone)',
              }} />
            </div>
          </div>

          <div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.k}>
                    <th style={{
                      textAlign: 'left', verticalAlign: 'top',
                      padding: '18px 20px 18px 0',
                      fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em',
                      color: 'var(--steel)', textTransform: 'uppercase', fontWeight: 500,
                      borderBottom: '1px solid var(--stone)',
                      width: 140,
                    }}>{r.k}</th>
                    <td style={{
                      padding: '18px 0',
                      borderBottom: '1px solid var(--stone)',
                      lineHeight: 1.7,
                    }}>{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Button variant="primary" icon="arrow-right" href={mapsUrl}>地図で見る (Google Maps)</Button>
              <Button variant="outline" icon="phone" href="tel:05018080622" style={{ justifyContent: 'space-between' }}>
                <span>電話で予約する</span>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

window.Store = Store;
