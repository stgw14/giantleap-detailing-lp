/* global React */
const { useState, useEffect, useRef } = React;

function Icon({ name, size = 20, invert = false, style = {}, ...rest }) {
  return (
    <img
      src={`../../assets/icons/${name}.svg`}
      alt=""
      aria-hidden="true"
      style={{
        width: size, height: size,
        display: 'inline-block', verticalAlign: 'middle',
        filter: invert ? 'invert(1)' : 'none',
        ...style,
      }}
      {...rest}
    />
  );
}

function Eyebrow({ children, color, style = {} }) {
  return (
    <div className="eyebrow" style={{ color: color || 'var(--silver-2)', ...style }}>
      {children}
    </div>
  );
}

function Button({ variant = 'primary', size = 'md', icon, children, onClick, style = {}, href }) {
  const base = {
    fontFamily: 'inherit',
    fontWeight: 600,
    letterSpacing: '0.04em',
    border: '1px solid transparent',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    textDecoration: 'none',
    transition:
      'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
    padding: size === 'lg' ? '18px 28px' : size === 'sm' ? '10px 14px' : '15px 24px',
    fontSize: size === 'lg' ? 15 : size === 'sm' ? 13 : 14,
    borderRadius: 0,
  };
  const variants = {
    'on-dark': { background: 'var(--paper)', color: 'var(--ink)', borderColor: 'var(--paper)' },
    'outline-on-dark': { background: 'transparent', color: 'var(--paper)', borderColor: 'var(--silver)' },
    primary: { background: 'var(--ink)', color: 'var(--paper)', borderColor: 'var(--ink)' },
    outline: { background: 'transparent', color: 'var(--ink)', borderColor: 'var(--ink)' },
    accent: { background: 'var(--beading)', color: 'var(--ink)', borderColor: 'var(--beading)' },
    link: {
      background: 'transparent', border: 0, padding: 0, color: 'inherit',
      borderBottom: '1px solid currentColor', paddingBottom: 2, letterSpacing: '0.04em',
    },
  };
  const Tag = href ? 'a' : 'button';
  return (
    <Tag href={href} onClick={onClick} style={{ ...base, ...variants[variant], ...style }}>
      {children}
      {icon && <Icon name={icon} size={16} invert={['primary','on-dark'].includes(variant) ? (variant==='primary') : variant==='outline-on-dark'} />}
    </Tag>
  );
}

function Container({ children, narrow = false, style = {} }) {
  return (
    <div
      style={{
        maxWidth: narrow ? 960 : 'var(--container-max)',
        margin: '0 auto',
        padding: '0 var(--gutter)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Section({ id, children, dark = false, style = {}, padding = 'lg' }) {
  const pad = padding === 'xl' ? '140px' : padding === 'lg' ? '112px' : '80px';
  return (
    <section
      id={id}
      style={{
        padding: `${pad} 0`,
        background: dark ? 'var(--ink)' : 'var(--paper)',
        color: dark ? 'var(--fg-on-dark-1)' : 'var(--fg-1)',
        position: 'relative',
        ...style,
      }}
      className="gl-section"
    >
      {children}
    </section>
  );
}

function SectionHeader({ eyebrow, title, lead, dark = false, center = false, style = {} }) {
  return (
    <div style={{ maxWidth: 760, margin: center ? '0 auto 64px' : '0 0 64px', textAlign: center ? 'center' : 'left', ...style }}>
      {eyebrow && <Eyebrow color={dark ? 'var(--silver)' : 'var(--silver-2)'}>{eyebrow}</Eyebrow>}
      <h2 className="gl-section-title" style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(32px, 5vw, 56px)',
        lineHeight: 1.15,
        fontWeight: 600,
        letterSpacing: '-0.015em',
        margin: '20px 0 0',
        color: dark ? 'var(--paper)' : 'var(--ink)',
      }}>
        {title}
      </h2>
      {lead && (
        <p style={{
          marginTop: 20,
          fontSize: 17, lineHeight: 1.75,
          color: dark ? 'var(--fg-on-dark-2)' : 'var(--fg-2)',
          maxWidth: 640,
          marginLeft: center ? 'auto' : 0,
          marginRight: center ? 'auto' : 0,
        }}>
          {lead}
        </p>
      )}
    </div>
  );
}

/**
 * Photo placeholder tuned for bike LP — near-black placeholder with subtle
 * directional gradient so the viewer feels "image is there" even without art.
 */
function Photo({ label, ratio = '4/5', tone = 'dark', style = {} }) {
  const dark = tone !== 'light';
  return (
    <div
      style={{
        aspectRatio: ratio,
        background: dark
          ? 'linear-gradient(135deg, #14181C 0%, #1E242A 55%, #0A0D10 100%)'
          : 'linear-gradient(135deg, #EDEAE2 0%, #F6F5F1 60%, #E3DED3 100%)',
        border: `1px solid ${dark ? 'var(--ink-3)' : 'var(--stone)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden', ...style,
      }}
    >
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(../../assets/patterns/dotgrid.svg)`,
        backgroundSize: '14px',
        opacity: dark ? 0.07 : 0.06,
        color: dark ? '#fff' : '#000',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: dark
          ? 'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.06) 0%, transparent 50%)'
          : 'radial-gradient(ellipse at 30% 20%, rgba(0,0,0,0.04) 0%, transparent 50%)',
      }} />
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 10,
        letterSpacing: '0.22em', textTransform: 'uppercase',
        color: dark ? 'rgba(181,190,197,0.7)' : 'var(--steel)',
        textAlign: 'center', padding: 20, maxWidth: '90%', lineHeight: 1.7,
      }}>
        {label || 'photograph'}
      </div>
    </div>
  );
}

/**
 * Reveal: on-scroll fade + 8px translate. Used throughout to add the
 * "craftsman's calm" reveal rhythm.
 */
function Reveal({ children, delay = 0, as: As = 'div', style = {} }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { setTimeout(() => setShown(true), delay); io.disconnect(); } });
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <As ref={ref} style={{
      opacity: shown ? 1 : 0,
      transform: shown ? 'translateY(0)' : 'translateY(8px)',
      transition: 'opacity 600ms cubic-bezier(.2,.8,.2,1), transform 600ms cubic-bezier(.2,.8,.2,1)',
      ...style,
    }}>{children}</As>
  );
}

Object.assign(window, { Icon, Eyebrow, Button, Container, Section, SectionHeader, Photo, Reveal });
