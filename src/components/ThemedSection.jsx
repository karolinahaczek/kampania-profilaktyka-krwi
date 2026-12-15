/**
 * Section with the campaign artwork for its theme as a static background.
 * The image sticks to the viewport while the section scrolls past.
 */
export default function ThemedSection({ id, theme, className = '', labelledBy, children }) {
  return (
    <section id={id} className={`section theme-${theme} ${className}`} aria-labelledby={labelledBy}>
      <div className="section__layer" aria-hidden="true">
        <div className="section__sticky section__bg" />
      </div>
      <div className="section__content">{children}</div>
    </section>
  );
}
