import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Products.css'

const products = [
  {
    id:1, name:"Don't Care Tee", price:1199, og:1599,
    category:'Men', type:'Graphic Print', tag:'🔥 Trending',
    img:'/dont_care.png',
    colors:['#ffffff','#1a1a1a','#4a4a4a'],
    sizes:['XS','S','M','L','XL','XXL'],
    desc:'Bold statement oversized tee. 240gsm premium cotton, drop shoulder fit.',
  },
  {
    id:2, name:'Harry Potter Tee', price:1299, og:1799,
    category:'Men', type:'Graphic Print', tag:'⚡ Bestseller',
    img:'/harryporter_tee.png',
    colors:['#ffffff'],
    sizes:['XS','S','M','L','XL','XXL'],
    desc:'Watercolour fantasy print on premium white oversized tee. Magic guaranteed.',
  },
  {
    id:3, name:'Signature Tee', price:999, og:1299,
    category:'Women', type:'Signature', tag:'✦ Signature',
    img:'/signature.png',
    colors:['#ffffff','#e8927c','#a78bfa'],
    sizes:['XS','S','M','L','XL'],
    desc:'The OG House of Miku & Minnie signature tee. Soft cotton, relaxed fit.',
  },
  {
    id:4, name:'Virat Edition — Front', price:1499, og:1999,
    category:'Men', type:'Sports', tag:'🏏 Sports',
    img:'/virat1.jpeg',
    colors:['#1a1a1a'],
    sizes:['S','M','L','XL','XXL'],
    desc:'Premium black oversized tee — front look. Cricket-inspired street art. 240gsm cotton.',
  },
  {
    id:5, name:'Virat Edition — Back Print', price:1499, og:1999,
    category:'Men', type:'Sports', tag:'🔥 New',
    img:'/virat2.jpg',
    colors:['#1a1a1a'],
    sizes:['S','M','L','XL','XXL'],
    desc:'Bold full back street art graphic — the Virat-inspired warrior print. Premium black oversized tee.',
  },
  {
    id:6, name:'Custom Print Tee', price:1599, og:null,
    category:'Men & Women', type:'Custom', tag:'🎨 Custom',
    img:null,
    colors:['#ffffff','#1a1a1a','#4a4a4a','#1e3a5f','#8b0000','#f9a8d4','#a78bfa'],
    sizes:['XS','S','M','L','XL','XXL'],
    desc:'Upload your own design — any artwork, meme, quote or logo. Printed on premium oversized tees in 5-7 days.',
  },
]

const filters = ['All','Men','Women','Graphic Print','Sports','Custom']

export default function Products() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)

  const filtered = active === 'All'
    ? products
    : products.filter(p =>
        p.category === active ||
        p.category === 'Men & Women' ||
        p.type === active
      )

  const openModal = (p) => {
    setSelected(p)
    setSelectedSize(null)
    setSelectedColor(null)
  }

  return (
    <main className="products-page page-enter">

      {/* HERO */}
      <section className="shop-hero">
        <div className="shop-hero__bg">
          <div className="shop-hero__blob1"/>
          <div className="shop-hero__blob2"/>
          <div className="shop-hero__dots"/>
        </div>
        <div className="shop-hero__content">
          <div className="shop-hero__badge">
            <span className="shop-hero__badge-dot"/>
            New Drops Every Week
          </div>
          <h1 className="shop-hero__title">
            <span>Shop the</span>
            <em>Collection.</em>
          </h1>
          <p className="shop-hero__sub">
            Graphic tees · Signature fits · Sports edition · Custom prints<br/>
            <strong>For Men &amp; Women</strong> — 240gsm premium cotton.
          </p>
        </div>

        {/* Floating animals */}
        <div className="shop-hero__burst"/>
        <div className="shop-hero__orbit">
          <div className="orbit-ring orbit-ring--1"/>
          <div className="orbit-ring orbit-ring--2"/>
          <div className="orbit-ring orbit-ring--3"/>
        </div>
        <div className="shop-hero__floats">
          <span className="float-item float-item--1">🦋</span>
          <span className="float-item float-item--2">🐼</span>
          <span className="float-item float-item--3">⭐</span>
          <span className="float-item float-item--4">🦄</span>
          <span className="float-item float-item--5">🌸</span>
          <span className="float-item float-item--6">💎</span>
          <span className="float-item float-item--7">🐱</span>
          <span className="float-item float-item--8">✨</span>
          <span className="float-item float-item--9">🌈</span>
          <span className="float-item float-item--10">🦊</span>
          <span className="float-item float-item--11">💜</span>
          <span className="float-item float-item--12">🐾</span>
        </div>
      </section>

      {/* BOGO STRIP */}
      <div className="shop-bogo-strip">
        <div className="shop-bogo-strip__inner">
          <span className="shop-bogo-strip__badge">🎁 Limited Offer</span>
          <p><strong>Buy 1 Get 1 FREE</strong> on all Signature Tees — Use code <strong>B1G1MM</strong></p>
          <Link to="/contact" className="shop-bogo-strip__btn">Claim Offer →</Link>
        </div>
      </div>

      {/* LISTING */}
      <section className="shop-listing">
        <div className="shop-listing__inner">

          <div className="shop-filters">
            <div className="shop-filters__left">
              {filters.map(f => (
                <button
                  key={f}
                  className={`shop-filter-btn ${active===f ? 'shop-filter-btn--active' : ''}`}
                  onClick={() => setActive(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <p className="shop-count">{filtered.length} products</p>
          </div>

          <div className="shop-grid">
            {filtered.map(p => (
              <div className="shop-card" key={p.id} onClick={() => openModal(p)}>
                <div className="shop-card__img">
                  {p.img ? (
                    <img src={p.img} alt={p.name}/>
                  ) : (
                    <div className="shop-card__custom-wrap">
                      <div className="shop-card__custom-icon">🎨</div>
                      <p className="shop-card__custom-text">Your Design Here</p>
                      <p className="shop-card__custom-sub">Any artwork · Any colour · Any size</p>
                      <div className="shop-card__custom-steps">
                        <span>📤 Upload</span>
                        <span className="shop-card__custom-arrow">→</span>
                        <span>👕 Print</span>
                        <span className="shop-card__custom-arrow">→</span>
                        <span>🚚 Deliver</span>
                      </div>
                    </div>
                  )}
                  <span className={`shop-card__tag ${p.type==='Custom' ? 'shop-card__tag--custom' : p.type==='Sports' ? 'shop-card__tag--sports' : ''}`}>
                    {p.tag}
                  </span>
                  <button className="shop-card__wish" onClick={e => e.stopPropagation()}>♡</button>
                  {p.img && (
                    <div className="shop-card__overlay"><span>Quick View →</span></div>
                  )}
                </div>
                <div className="shop-card__info">
                  <div className="shop-card__meta">
                    <span className="shop-card__cat">{p.category}</span>
                    <span className="shop-card__type">{p.type}</span>
                  </div>
                  <h3 className="shop-card__name">{p.name}</h3>
                  <div className="shop-card__colors">
                    {p.colors.map((c,i) => (
                      <span
                        key={i}
                        className="color-dot"
                        style={{background:c, border:c==='#ffffff'?'1.5px solid #ddd':'none'}}
                      />
                    ))}
                  </div>
                  <div className="shop-card__bottom">
                    <div className="shop-card__price-wrap">
                      <span className="shop-card__price">₹{p.price.toLocaleString('en-IN')}</span>
                      {p.og && <span className="shop-card__og">₹{p.og.toLocaleString('en-IN')}</span>}
                    </div>
                    <button
                      className="shop-card__btn"
                      onClick={e => { e.stopPropagation(); openModal(p) }}
                    >
                      {p.type==='Custom' ? 'Enquire →' : 'View Details →'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM CTA */}
      <section className="shop-custom-cta">
        <div className="shop-custom-cta__inner">
          <div className="shop-custom-cta__blob1"/>
          <div className="shop-custom-cta__blob2"/>
          <div className="shop-custom-cta__content">
            <p className="section-eyebrow" style={{color:'var(--yellow)'}}>🎨 Custom Prints</p>
            <h2>Your design.<br/><em>Our tee.</em></h2>
            <p>Send us any artwork, meme, logo or quote — we will print it on a premium oversized tee. Bulk orders welcome.</p>
            <div className="shop-custom-steps">
              <div className="shop-custom-step"><span>01</span><p>Share design</p></div>
              <div className="shop-custom-arrow">→</div>
              <div className="shop-custom-step"><span>02</span><p>Pick tee &amp; size</p></div>
              <div className="shop-custom-arrow">→</div>
              <div className="shop-custom-step"><span>03</span><p>5-7 day delivery</p></div>
            </div>
            <Link to="/contact" className="shop-custom-btn">Start Custom Order</Link>
          </div>
        </div>
      </section>

      {/* MODAL */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal__close" onClick={() => setSelected(null)}>X</button>
            <div className="modal__img">
              {selected.img ? (
                <img src={selected.img} alt={selected.name}/>
              ) : (
                <div className="modal__custom-placeholder">
                  <div style={{fontSize:'3rem'}}>🎨</div>
                  <p style={{color:'var(--purple)',fontWeight:500,marginTop:'1rem',fontFamily:'var(--font-display)',fontSize:'1.3rem'}}>Your Design Here</p>
                  <p style={{color:'var(--muted)',fontSize:'0.82rem',marginTop:'0.4rem',textAlign:'center',lineHeight:1.6}}>Any artwork · Any colour · Any size</p>
                </div>
              )}
              {selected.tag && <span className="modal__tag">{selected.tag}</span>}
            </div>
            <div className="modal__info">
              <div className="modal__meta">
                <span className="shop-card__cat">{selected.category}</span>
                <span className="shop-card__type">{selected.type}</span>
              </div>
              <h2 className="modal__name">{selected.name}</h2>
              <div className="modal__price-row">
                <span className="modal__price">₹{selected.price.toLocaleString('en-IN')}</span>
                {selected.og && <span className="modal__og">₹{selected.og.toLocaleString('en-IN')}</span>}
                {selected.og && (
                  <span className="modal__save">Save ₹{(selected.og - selected.price).toLocaleString('en-IN')}</span>
                )}
              </div>
              <p className="modal__desc">{selected.desc}</p>
              <div className="modal__section">
                <p className="modal__label">Available Colours</p>
                <div className="modal__colors">
                  {selected.colors.map((c,i) => (
                    <span
                      key={i}
                      className={`color-dot color-dot--lg ${selectedColor===i ? 'color-dot--active' : ''}`}
                      style={{background:c, border:c==='#ffffff'?'1.5px solid #ddd':'none'}}
                      onClick={() => setSelectedColor(i)}
                    />
                  ))}
                </div>
              </div>
              <div className="modal__section">
                <p className="modal__label">Select Size</p>
                <div className="modal__sizes">
                  {selected.sizes.map(s => (
                    <button
                      key={s}
                      className={`size-btn ${selectedSize===s ? 'size-btn--active' : ''}`}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <Link to="/contact" className="modal__cta">
                {selected.type==='Custom' ? '🎨 Enquire About Custom Print' : '📩 Enquire Now'}
              </Link>
              <p className="modal__delivery">🚚 Free delivery above 999 · 5-7 day delivery · COD available</p>
            </div>
          </div>
        </div>
      )}

    </main>
  )
}
