import { Link } from 'react-router-dom'
import './Home.css'

const features = [
  { icon: '👕', title: 'Men & Women', desc: 'Oversized tees designed for every body. Graphic prints, solids, and limited drops.' },
  { icon: '🎨', title: 'Custom Prints', desc: 'Upload your own design — we print it on premium cotton tees.' },
  { icon: '⭐', title: 'Premium Quality', desc: '240gsm heavyweight cotton. Colours that last. Fits that feel intentional.' },
]

export default function Home() {
  return (
    <main className="home page-enter">

      {/* BOGO TICKER */}
      <div className="bogo-ticker">
        <div className="bogo-ticker__track">
          {Array(12).fill(0).map((_,i) => (
            <span key={i}>✦ BUY 1 GET 1 FREE &nbsp;·&nbsp; SIGNATURE TEE &nbsp;·&nbsp; LIMITED TIME &nbsp;&nbsp;</span>
          ))}
        </div>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__blob hero__blob--1" />
          <div className="hero__blob hero__blob--2" />
          <div className="hero__blob hero__blob--3" />
          <div className="hero__blob hero__blob--4" />
          <div className="hero__dots" />
        </div>

        {/* LEFT */}
        <div className="hero__left">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            ✨ New Drops Every Week
          </div>
          <h1 className="hero__title">
            <span className="hero__line hero__line--small">The House of</span>
            <span className="hero__line hero__line--brand">Miku &amp; Minnie</span>
            <span className="hero__line hero__line--tagline">Wear your <em>vibe.</em></span>
          </h1>
          <p className="hero__subtitle">
            Graphic tees &amp; oversized fits for <strong>men &amp; women</strong>.<br />
            Plus fully <strong>custom prints</strong> — your design, our craft. 🎨
          </p>
          <div className="hero__actions">
            <Link to="/products" className="hero__btn-primary">
              Shop Now <span>→</span>
            </Link>
            <Link to="/contact" className="hero__btn-ghost">
              Custom Order ✦
            </Link>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <strong>500+</strong>
              <span>Happy Customers</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <strong>100%</strong>
              <span>Premium Cotton</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <strong>5–7</strong>
              <span>Day Delivery</span>
            </div>
          </div>
        </div>

        {/* RIGHT — Comic Product Showcase */}
        <div className="hero__right">
          <div className="hero__right-bg" />
          <div className="hero__comic-burst">
            <div className="burst1" />
          </div>

          <div className="hero__showcase">
            {/* Center main card */}
            <div className="hero__main-card">
              <div className="hero__main-card__bar" />
              <div className="hero__main-card__img">
                <img src="/harryporter_tee.png" alt="Harry Potter Tee" />
              </div>
              <div className="hero__main-card__body">
                <span className="hero__main-card__tag">⚡ Bestseller</span>
                <p className="hero__main-card__name">Harry Potter Tee</p>
                <p className="hero__main-card__price">
                  ₹1,299 <s style={{color:'#9ca3af',fontSize:'0.75rem',WebkitTextFillColor:'#9ca3af'}}>₹1,799</s>
                </p>
              </div>
            </div>

            {/* Left dark card - Sports */}
            <div className="hero__side-card hero__side-card--left">
              <div className="hero__side-card__bar" />
              <div className="hero__side-card__img">
                <img src="/virat1.jpeg" alt="Sports Tee" />
              </div>
              <div className="hero__side-card__body">
                <span className="hero__side-card__tag">🏏 New</span>
                <p className="hero__side-card__name">Sports Edition</p>
                <p className="hero__side-card__price">₹1,499</p>
              </div>
            </div>

            {/* Right light card */}
            <div className="hero__side-card hero__side-card--right">
              <div className="hero__side-card__bar" />
              <div className="hero__side-card__img">
                <img src="/dont_care.png" alt="Don't Care Tee" />
              </div>
              <div className="hero__side-card__body">
                <span className="hero__side-card__tag">🔥 Trending</span>
                <p className="hero__side-card__name" style={{color:'#2d1b69'}}>Don't Care Tee</p>
                <p className="hero__side-card__price" style={{color:'#7c3aed'}}>₹1,199</p>
              </div>
            </div>

            {/* Comic badges */}
            <div className="hero__comic-badge hero__comic-badge--new">NEW!</div>
            <div className="hero__comic-badge hero__comic-badge--hot">HOT</div>

            {/* BOGO pill */}
            <div className="hero__bogo-float">🎁 Buy 1 Get 1 FREE</div>
          </div>

          {/* Floating emojis */}
          <div className="hero__emoji hero__emoji--1">💜</div>
          <div className="hero__emoji hero__emoji--2">⭐</div>
          <div className="hero__emoji hero__emoji--3">✨</div>
          <div className="hero__emoji hero__emoji--4">🎨</div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee__track">
          {["BUY 1 GET 1 FREE","✦","Signature Tees","💜","Graphic Prints","⭐","Don't Care Tee","✨","Harry Potter Tee","🎨","Custom Prints","💫","House of Miku & Minnie","✦","BUY 1 GET 1 FREE","💜","Signature Tees","⭐"].map((t,i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      {/* BOGO BANNER */}
      <section className="bogo-banner">
        <div className="bogo-banner__blob1" />
        <div className="bogo-banner__blob2" />
        <div className="bogo-banner__inner">
          <div className="bogo-banner__left">
            <div className="bogo-badge-pill">
              <span className="bogo-badge-pulse" />
              🔥 Limited Time Offer
            </div>
            <h2 className="bogo-title">
              Buy <span className="bogo-num">1</span><br />
              Get <span className="bogo-num bogo-num--free">1 FREE</span>
            </h2>
            <p className="bogo-sub">On our exclusive <strong>Signature Tee</strong> collection.<br />Premium oversized fits. Limited stock.</p>
            <div className="bogo-features">
              <div className="bogo-feature"><span>✦</span>240gsm Premium Cotton</div>
              <div className="bogo-feature"><span>✦</span>Oversized Drop Shoulder</div>
              <div className="bogo-feature"><span>✦</span>Men &amp; Women Cuts</div>
              <div className="bogo-feature"><span>✦</span>Free delivery above ₹999</div>
            </div>
            <div className="bogo-timer-row">
              <span className="bogo-timer-label">Offer ends in:</span>
              <div className="bogo-timer__boxes">
                <div className="bogo-timer__box"><strong>12</strong><span>HRS</span></div>
                <div className="bogo-timer__sep">:</div>
                <div className="bogo-timer__box"><strong>47</strong><span>MIN</span></div>
                <div className="bogo-timer__sep">:</div>
                <div className="bogo-timer__box"><strong>33</strong><span>SEC</span></div>
              </div>
            </div>
            <Link to="/products" className="bogo-cta">Shop Signature Tees 👕</Link>
          </div>
          <div className="bogo-banner__right">
            <div className="bogo-tee-stack">
              <div className="bogo-tee bogo-tee--back">
                <img src="/dont_care.png" alt="Signature Tee" />
                <div className="bogo-tee__label">Tee #2 — FREE 🎁</div>
              </div>
              <div className="bogo-tee bogo-tee--front">
                <img src="/harryporter_tee.png" alt="Harry Potter Tee" />
                <div className="bogo-tee__label bogo-tee__label--main">Tee #1</div>
              </div>
              <div className="bogo-free-tag">FREE</div>
              <div className="bogo-star bogo-star--1">⭐</div>
              <div className="bogo-star bogo-star--2">💫</div>
              <div className="bogo-star bogo-star--3">✨</div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE TEES */}
      <section className="signature-section">
        <div className="signature-section__inner">
          <div className="sig-header">
            <p className="section-eyebrow">✦ Exclusive Drop</p>
            <h2 className="section-title">Signature <em>Tees</em></h2>
            <p className="sig-desc">The tees that started it all. Bold prints on premium oversized cotton.</p>
          </div>
          <div className="sig-grid">
            <div className="sig-card">
              <div className="sig-card__img">
                <img src="/dont_care.png" alt="Don't Care Tee" />
                <span className="sig-tag">🔥 Trending</span>
                <div className="sig-overlay"><span>View Details →</span></div>
              </div>
              <div className="sig-info">
                <h3>Don't Care Tee</h3>
                <div className="sig-price">₹799 <span>₹1,199</span></div>
                <Link to="/products" className="sig-btn">View Details →</Link>
              </div>
            </div>
            <div className="sig-card sig-card--hero">
              <div className="sig-card__bogo">🎉 Buy This + Get One FREE</div>
              <div className="sig-card__img">
                <img src="/harryporter_tee.png" alt="Harry Potter Tee" />
                <span className="sig-tag sig-tag--gold">⚡ Bestseller</span>
                <div className="sig-overlay"><span>View Details →</span></div>
              </div>
              <div className="sig-info">
                <h3>Harry Potter Tee</h3>
                <div className="sig-price">₹799 <span>₹1,199</span></div>
                <Link to="/products" className="sig-btn sig-btn--hero">View Collection 🎁</Link>
              </div>
            </div>
            <div className="sig-card">
              <div className="sig-card__img">
                <img src="/signature.png" alt="Signature Tee" />
                <span className="sig-tag">✦ Signature</span>
                <div className="sig-overlay"><span>View Details →</span></div>
              </div>
              <div className="sig-info">
                <h3>Signature Tee</h3>
                <div className="sig-price">₹999 <span>₹1,299</span></div>
                <Link to="/products" className="sig-btn">View Details →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPORTS SECTION */}
      <section className="sports-section">
        <div className="sports-section__inner">
          <div className="sports-left">
            <p className="section-eyebrow" style={{color:'var(--yellow)'}}>🏏 New Collection</p>
            <h2 className="sports-title">Sports <em>Edition</em></h2>
            <p className="sports-desc">Bold street art meets sporting spirit. The Virat-inspired graphic tee — for those who play hard and dress harder.</p>
            <div className="sports-tags">
              <span>🏏 Cricket Edition</span>
              <span>🔥 Street Art Print</span>
              <span>👕 Oversized Fit</span>
            </div>
            <div className="sports-price-row">
              <div className="sports-price">
                <strong>₹1,499</strong>
                <span>₹1,999</span>
              </div>
              <Link to="/products" className="sports-cta">Shop Sports Edition →</Link>
            </div>
          </div>
          <div className="sports-right">
            <div className="sports-img-wrap">
              <img src="/virat1.jpeg" alt="Sports Edition Tee" />
              <div className="sports-img-badge">NEW 🏏</div>
              <div className="sports-img-tag">Sports Edition</div>
            </div>
            <div className="sports-glow" />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <div className="categories__inner">
          <Link to="/products" className="cat-card cat-card--men">
            <div className="cat-card__bg" />
            <span className="cat-card__icon">👔</span>
            <h3>Men's Tees</h3>
            <p>Oversized fits for him</p>
            <span className="cat-card__arrow">→</span>
          </Link>
          <Link to="/products" className="cat-card cat-card--women">
            <div className="cat-card__bg" />
            <span className="cat-card__icon">👗</span>
            <h3>Women's Tees</h3>
            <p>Soft fits for her</p>
            <span className="cat-card__arrow">→</span>
          </Link>
          <Link to="/contact" className="cat-card cat-card--custom">
            <div className="cat-card__bg" />
            <span className="cat-card__icon">🎨</span>
            <h3>Custom Prints</h3>
            <p>Your design on a tee</p>
            <span className="cat-card__arrow">→</span>
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="features__inner">
          <div className="features__header">
            <p className="section-eyebrow">Why choose us</p>
            <h2 className="section-title">Built different. <em>Worn better.</em></h2>
          </div>
          <div className="features__grid">
            {features.map((f,i) => (
              <div className="feature-card" key={i}>
                <span className="feature-card__icon">{f.icon}</span>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM BANNER */}
      <section className="custom-banner">
        <div className="custom-banner__inner">
          <div className="custom-banner__blob1" />
          <div className="custom-banner__blob2" />
          <div className="custom-banner__content">
            <p className="section-eyebrow" style={{color:'var(--yellow)'}}>🎨 Custom Prints</p>
            <h2>Got an idea?<br /><em>We'll print it.</em></h2>
            <p>Send us your artwork, meme, quote or logo — we'll put it on a premium oversized tee.</p>
            <div className="custom-banner__steps">
              <div className="custom-banner__step"><span>01</span><p>Share design</p></div>
              <div className="custom-banner__step-arrow">→</div>
              <div className="custom-banner__step"><span>02</span><p>Pick tee &amp; size</p></div>
              <div className="custom-banner__step-arrow">→</div>
              <div className="custom-banner__step"><span>03</span><p>Delivered 5–7 days</p></div>
            </div>
            <Link to="/contact" className="btn btn--white">Start Custom Order ✦</Link>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="cta-strip">
        <div className="cta-strip__stars">
          {['⭐','💫','✨','⭐','💫','✨','⭐','💫'].map((s,i) => (
            <span key={i} style={{animationDelay:`${i*0.3}s`}}>{s}</span>
          ))}
        </div>
        <h2 className="cta-strip__heading">Ready to wear something different?</h2>
        <p className="cta-strip__sub">Join 500+ happy customers rocking House of Miku &amp; Minnie.</p>
        <Link to="/products" className="btn btn--cta">Shop the Collection 👕</Link>
      </section>

    </main>
  )
}
