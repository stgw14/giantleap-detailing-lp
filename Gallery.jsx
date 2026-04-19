/* global React, Icon, Section, Container, SectionHeader, Reveal */
const { useState: useStateGallery } = React;

function Gallery() {
  const [filter, setFilter] = useStateGallery('all');

  const works = [
    { id: 1, category: 'coating', bike: 'Kawasaki ZRX', job: 'ONELAPCOAT 施工', date: '2024.10', src: 'photos/zrx_tank.jpg', pos: 'center center', ratio: '4/5' },
    { id: 2, category: 'coating', bike: 'Yamaha 艶仕上げ', job: 'ONELAPCOAT 施工', date: '2024.10', src: 'photos/gallery_yamaha_tank.jpg', pos: 'center 45%', ratio: '4/5' },
    { id: 3, category: 'wash', bike: 'Kawasaki エリミネーター', job: '純水手洗い洗車', date: '2024.09', src: 'photos/gallery_eliminator_side.jpg', pos: 'center center', ratio: '4/5' },
  ];

  const shown = filter === 'all' ? works : works.filter((w) => w.category === filter);

  const tabs = [
    { k: 'all', label: 'すべて', count: works.length },
    { k: 'wash', label: '洗車', count: works.filter((w) => w.category === 'wash').length },
    { k: 'coating', label: 'コーティング', count: works.filter((w) => w.category === 'coating').length },
  ];

  return (
    <Section id="works" style={{ background: 'var(--paper-2)' }}>
      <Container>
        <div style={{ marginBottom: 48 }}>
          <SectionHeader
            eyebrow="RECENT WORKS"
            title={<>最近の、<br />施工事例。</>}
            style={{ margin: 0 }}
          />
        </div>

        <div className="gl-gallery-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16,
        }}>
          {shown.map((w, i) => (
            <Reveal key={w.id} delay={i * 60} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{
                aspectRatio: w.ratio,
                backgroundImage: `url(${w.src})`,
                backgroundSize: 'cover',
                backgroundPosition: w.pos,
                backgroundColor: '#14181C',
                border: '1px solid var(--stone)',
              }} />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--steel)', marginBottom: 6 }}>
                  {w.date} · {w.category === 'wash' ? 'WASH' : 'COATING'}
                </div>
                <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.005em' }}>{w.bike}</div>
                <div style={{ fontSize: 13, color: 'var(--fg-2)', marginTop: 4 }}>{w.job}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

window.Gallery = Gallery;
