import './About.css'

const values = [
  { num: '01', title: 'Intentional Design', body: 'Every stitch, every seam is placed with purpose. We never rush a collection.' },
  { num: '02', title: 'Ethical Sourcing', body: 'Our fabrics come from certified sustainable mills across India, Japan, and Portugal.' },
  { num: '03', title: 'Slow Fashion', body: 'We produce in limited runs — never overstock, never discount, always honest.' },
  { num: '04', title: 'Community First', body: 'A percentage of every sale goes back to artisan communities that inspire our craft.' },
]

export default function About() {
  return (
    <main className="about page-enter">
      <section className="page-hero">
        <div className="page-hero__inner">
          <p className="page-hero__eyebrow">Our Story</p>
          <h1 className="page-hero__title">Born from a<br /><em>shared obsession</em><br />with beautiful things.</h1>
        </div>
      </section>

      <section className="story">
        <div className="story__inner">
          <div className="story__visual">
            <div className="story__img-placeholder" />
            <div className="story__img-accent" />
          </div>
          <div className="story__text">
            <p className="section-label">How it began</p>
            <h2 className="section-heading">Two names.<br />One vision.</h2>
            <p>House of Miku & Minnie started in a small studio apartment, surrounded by fabric swatches, mood boards, and too much chai. Miku and Minnie — childhood friends turned creative partners — believed that fashion could be both thoughtful and beautiful without compromise.</p>
            <p>What began as weekend sewing sessions evolved into a brand worn by women who refuse to choose between style and substance.</p>
          </div>
        </div>
      </section>

      <section className="values">
        <div className="values__inner">
          <p className="section-label">What drives us</p>
          <h2 className="section-heading">Our principles.</h2>
          <div className="values__grid">
            {values.map(v => (
              <div className="value-item" key={v.num}>
                <span className="value-item__num">{v.num}</span>
                <h3 className="value-item__title">{v.title}</h3>
                <p className="value-item__body">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="team">
        <div className="team__inner">
          <p className="section-label">The Founders</p>
          <h2 className="section-heading">The faces behind the brand.</h2>
          <div className="team__grid">
            {[{name:'Miku',role:'Creative Director',i:'M'},{name:'Minnie',role:'Head of Design',i:'Mi'}].map(t => (
              <div className="team-card" key={t.name}>
                <div className="team-card__avatar"><span>{t.i}</span></div>
                <h3 className="team-card__name">{t.name}</h3>
                <p className="team-card__role">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
