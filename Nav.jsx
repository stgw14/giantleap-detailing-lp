/* global React, Icon, Button */
const { useState: useStateNav, useEffect: useEffectNav } = React;

function Nav() {
  const [open, setOpen] = useStateNav(false);
  const [scrolled, setScrolled] = useStateNav(false);
  useEffectNav(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: '悩み', href: '#problems' },
    { label: '選ばれる理由', href: '#why' },
    { label: '単発洗車', href: '#wash' },
    { label: 'サブスク', href: '#sub' },
    { label: 'コーティング', href: '#coating' },
    { label: '事例', href: '#works' },
    { label: 'FAQ', href: '#faq' },
    { label: '店舗', href: '#store' },
  ];

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(10,13,16,0.82)' : 'rgba(10,13,16,0.4)',
      backdropFilter: 'blur(14px) saturate(120%)',
      WebkitBackdropFilter: 'blur(14px) saturate(120%)',
      borderBottom: `1px solid ${scrolled ? 'var(--ink-3)' : 'transparent'}`,
      transition: 'background 240ms var(--ease-out), border-color 240ms var(--ease-out)',
      color: 'var(--paper)',
    }}>
      <div style={{
        maxWidth: 'var(--container-max)', margin: '0 auto',
        padding: '14px var(--gutter)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
      }}>
        <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <img src="brand/logo_mark.png" alt="Giant Leap" style={{ height: 34, width: 34, borderRadius: '50%' }} />
          <span style={{
            fontFamily: 'Arial, sans-serif', fontSize: 18, fontWeight: 700,
            fontStyle: 'italic', letterSpacing: '-0.01em', color: 'var(--paper)',
          }}>Giant Leap</span>
        </a>
        <nav className="gl-nav-links" style={{ display: 'flex', gap: 24, fontSize: 13, fontWeight: 500 }}>
          {links.map((l) => (
            <a key={l.href} href={l.href}
              style={{ color: 'var(--paper)', opacity: 0.85 }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = 0.85)}
            >{l.label}</a>
          ))}
        </nav>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }} className="gl-nav-cta">
          <Button variant="outline-on-dark" size="sm" href="https://line.me/R/ti/p/@738rzaxj?oat__id=4837380" target="_blank" rel="noopener">LINE相談</Button>
          <Button variant="on-dark" size="sm" icon="arrow-right" href="https://lab.giantleap-intl.com/" target="_blank" rel="noopener">予約する</Button>
        </div>
        <button
          className="gl-nav-burger"
          onClick={() => setOpen(!open)}
          style={{
            display: 'none', background: 'transparent', border: '1px solid var(--silver)',
            color: 'var(--paper)', padding: '8px 10px', cursor: 'pointer',
          }}
          aria-label="menu"
        >
          <Icon name={open ? 'close' : 'menu'} size={20} invert />
        </button>
      </div>
      {open && (
        <div className="gl-nav-mobile" style={{
          borderTop: '1px solid var(--ink-3)', background: 'var(--ink)',
          padding: '16px var(--gutter) 24px',
        }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ display: 'block', padding: '14px 0', color: 'var(--paper)',
                borderBottom: '1px solid var(--ink-3)', fontSize: 15 }}
            >{l.label}</a>
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
            <Button variant="outline-on-dark" style={{ flex: 1 }} href="https://line.me/R/ti/p/@738rzaxj?oat__id=4837380" target="_blank" rel="noopener">LINE相談</Button>
            <Button variant="on-dark" style={{ flex: 1 }} icon="arrow-right" href="https://lab.giantleap-intl.com/" target="_blank" rel="noopener">予約する</Button>
          </div>
        </div>
      )}
    </header>
  );
}

window.Nav = Nav;
