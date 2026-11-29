/** Top-of-page banner used by every inner page. */
export default function PageHeader({ title, intro, art, tone = 'bg-ocean-light', children }) {
  return (
    <section className={`${tone} border-b-2 border-ink/10`}>
      <div className="container-page flex flex-col items-center gap-6 py-10 sm:py-14 md:flex-row">
        {art && <div className="h-28 w-28 shrink-0 sm:h-36 sm:w-36" aria-hidden="true">{art}</div>}
        <div className="text-center md:text-left">
          <h1 className="text-balance text-3xl sm:text-4xl lg:text-5xl">{title}</h1>
          {intro && <p className="mt-3 max-w-3xl text-lg text-ink-soft sm:text-xl">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
