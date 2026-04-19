/* global React, Icon */

function Footer() {
  const cols = [
    {
      title: 'SERVICE',
      links: [
        { l: '単発洗車', h: '#wash' },
        { l: 'サブスクリプション', h: '#sub' },
        { l: 'コーティング', h: '#coating' },
        { l: '施工事例', h: '#works' },
      ],
    },
    {
      title: 'SHOP',
      links: [
        { l: '店舗情報', h: '#store' },
        { l: 'よくある質問', h: '#faq' },
        { l: '予約フォーム', h: 'https://lab.giantleap-intl.com/' },
      ],
    },
    {
      title: 'CONTACT',
      links: [
        { l: 'LINE公式', h: 'https://line.me/R/ti/p/@738rzaxj?oat__id=4837380' },
        { l: 'Instagram', h: '#' },
        { l: 'X / Twitter', h: '#' },
      ],
    },
  ];

  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--fg-on-dark-2)', padding: '80px 0 32px', borderTop: '1px solid var(--ink-3)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 48, marginBottom: 72 }} className="gl-footer-grid">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
              <img src="brand/logo_mark.png" alt="Giant Leap" style={{ height: 44, width: 44, borderRadius: '50%' }} />
              <span style={{
                fontFamily: 'Arial, sans-serif', fontSize: 24, fontWeight: 700,
                fontStyle: 'italic', color: 'var(--paper)', letterSpacing: '-0.01em',
              }}>Giant Leap</span>
            </div>
            <p style={{ marginTop: 20, fontSize: 13, lineHeight: 1.85, color: 'var(--fg-on-dark-2)', maxWidth: 320 }}>
              バイクに特化した純水手洗い洗車・コーティングラボ。<br />
              岡山市北区大元上町。完全予約制。
            </p>
            <div style={{ marginTop: 20, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', color: 'var(--fg-on-dark-3)' }}>
              <Icon name="map-pin" size={12} invert style={{ opacity: 0.6, marginRight: 6 }} />
              岡山·大元上町 2-13
              <span style={{ margin: '0 10px', opacity: 0.4 }}>·</span>
              <Icon name="clock" size={12} invert style={{ opacity: 0.6, marginRight: 6 }} />
              平日 10:00 – 19:00
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--fg-on-dark-3)', marginBottom: 20 }}>
                {c.title}
              </div>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {c.links.map((l) => {
                  const external = l.h.startsWith('http');
                  return (
                    <li key={l.l}>
                      <a
                        href={l.h}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener' : undefined}
                        style={{ fontSize: 14, color: 'var(--paper)' }}
                      >
                        {l.l}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ height: 1, background: 'var(--ink-3)' }} />

        <div style={{
          marginTop: 28, display: 'flex', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 20, fontSize: 12, color: 'var(--fg-on-dark-3)',
        }}>
          <div>© 2026 GIANT LEAP Auto Detailing Lab — all rights reserved.</div>
          {/* TODO: プライバシーポリシー / 特定商取引法に基づく表記 — 作成次第、表示を戻す
          <div style={{ display: 'flex', gap: 24 }}>
            <a href="#" style={{ color: 'var(--fg-on-dark-3)' }}>プライバシーポリシー</a>
            <a href="#" style={{ color: 'var(--fg-on-dark-3)' }}>特定商取引法に基づく表記</a>
          </div>
          */}
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
