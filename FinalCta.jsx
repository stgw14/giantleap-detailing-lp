/* global React, Icon, Section, Container, Button, Reveal, Photo */

function FinalCta() {
  return (
    <section id="book" style={{ position: 'relative', background: 'var(--ink)', color: 'var(--paper)', padding: '140px 0', overflow: 'hidden' }}>
      {/* Backing photo */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{
          width: '100%', height: '100%',
          backgroundImage: 'url(photos/gallery_yamaha_logo.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 55%',
          opacity: 0.5,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(10,13,16,0.55) 0%, rgba(10,13,16,0.8) 100%)',
        }} />
      </div>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'url(../../assets/patterns/dotgrid.svg)',
        backgroundSize: '18px', opacity: 0.08, color: '#fff',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,13,16,0.6), rgba(10,13,16,0.9))' }} />

      <Container style={{ position: 'relative', textAlign: 'center' }}>
        <Reveal>
          <div className="eyebrow" style={{ color: 'var(--beading)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span style={{ display: 'inline-block', width: 24, height: 1, background: 'var(--beading)' }} />
              BOOK A SLOT
              <span style={{ display: 'inline-block', width: 24, height: 1, background: 'var(--beading)' }} />
            </span>
          </div>
          <h2 style={{
            marginTop: 28,
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(44px, 7vw, 96px)',
            lineHeight: 1.1, fontWeight: 600, letterSpacing: '-0.02em',
            color: 'var(--paper)',
          }}>
            次のツーリングは、<br />
            整えた一台で。
          </h2>
          <p style={{
            marginTop: 28, fontSize: 17, lineHeight: 1.85,
            color: 'var(--fg-on-dark-2)',
            maxWidth: 560, marginLeft: 'auto', marginRight: 'auto',
          }}>
            まずはLINEで気軽にご相談ください。車種・状態をお聞かせいただければ、最適なプランをお見積もりします。
          </p>
          <div style={{ marginTop: 40, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button variant="accent" size="lg" icon="arrow-right" href="https://lab.giantleap-intl.com/" target="_blank" rel="noopener">予約フォームへ</Button>
            <Button variant="outline-on-dark" size="lg" href="https://line.me/R/ti/p/@738rzaxj?oat__id=4837380" target="_blank" rel="noopener">LINEで相談する</Button>
          </div>
          <div style={{ marginTop: 32, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.22em', color: 'var(--fg-on-dark-3)' }}>
            RESPONSE WITHIN 24 HOURS · 24時間以内にご返信
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

window.FinalCta = FinalCta;
