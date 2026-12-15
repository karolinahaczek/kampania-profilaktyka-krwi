import { useInView } from '../lib/hooks.js';

/**
 * Display lines that animate in when scrolled into view, like the poster animation:
 *  - "rise": each line slides up from behind a mask
 *  - "wipe": a faint ghost of the line is visible first, then it fills left→right
 * Each line is [text, styleClass] or a plain string.
 */
export default function Reveal({ as: Tag = 'div', lines, effect = 'rise', delay = 0, stagger = 0.12, className = '', ...rest }) {
  const [ref, inView] = useInView();

  return (
    <Tag ref={ref} className={`reveal reveal--${effect} ${inView ? 'is-in' : ''} ${className}`} {...rest}>
      {lines.map((line, i) => {
        const [text, lineClass = ''] = Array.isArray(line) ? line : [line];
        return (
          <span key={i} className={`reveal__line ${lineClass}`} data-text={text} style={{ '--d': `${delay + i * stagger}s` }}>
            <span className="reveal__text">{text}</span>
          </span>
        );
      })}
    </Tag>
  );
}
