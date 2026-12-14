import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Bath, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, CookingPot, HandHeart, Headphones, Heart, Instagram, Menu, Minus, Pause, Plane, Play, Plus,
  Search, ShieldCheck, ShoppingBag, Sofa, Sparkles, Star, Truck, UserRound, X, Zap,
} from 'lucide-react'
import { categories, formatPrice, imageUrl, products } from './data'
import { brandLogos, featuredVideos } from './homepageMedia'

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function Brand({ inverse = false }) {
  return <Link className={`brand${inverse ? ' brand-light' : ''}`} to="/" aria-label="it's maxam home">
    <img className="brand-logo" src="/assets/its-maxam-logo.png" alt="it's maxam" />
  </Link>
}

function AnnouncementBar() {
  return <div className="announcement">
    <span><Sparkles size={14} /> New Arrivals Every Week</span><i />
    <span><Truck size={15} /> Free Shipping on Orders Above ₹999</span><i />
    <span><ArrowLeft size={14} /> Easy Returns &amp; Hassle-Free Exchange</span>
  </div>
}

function Header({ cartCount, wishlistCount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const matches = useMemo(() => query.trim()
    ? products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())).slice(0, 4)
    : [], [query])
  const closeMenu = () => setMenuOpen(false)
  const links = [['Shop', '/shop'], ...categories.map(c => [c.name, `/collections/${c.name.toLowerCase()}`])]

  return <>
    <header className="site-header">
      <button className="icon-btn menu-toggle" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu /></button>
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, to]) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(v => !v)}><Search /></button>
        <Link className="icon-btn account-icon" to="/account" aria-label="Account"><UserRound /></Link>
        <Link className="icon-btn" to="/wishlist" aria-label="Wishlist"><Heart />{wishlistCount > 0 && <b className="action-count">{wishlistCount}</b>}</Link>
        <Link className="icon-btn" to="/cart" aria-label="Shopping bag"><ShoppingBag />{cartCount > 0 && <b className="action-count">{cartCount}</b>}</Link>
      </div>
    </header>
    {searchOpen && <div className="search-panel">
      <div className="search-field"><Search size={19} /><input autoFocus value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && navigate(`/shop?search=${encodeURIComponent(query)}`)} placeholder="Search something lovely..." /><button className="icon-btn" onClick={() => { setSearchOpen(false); setQuery('') }} aria-label="Close search"><X size={18} /></button></div>
      {query && <div className="search-results">
        {matches.length ? matches.map(p => <Link key={p.id} to={`/products/${p.id}`} onClick={() => setSearchOpen(false)}><img src={p.image} alt="" /><span>{p.name}<small>{p.category}</small></span><strong>{formatPrice(p.price)}</strong></Link>) : <p>No finds yet. Try another search.</p>}
        <Link className="search-all" to={`/shop?search=${encodeURIComponent(query)}`} onClick={() => setSearchOpen(false)}>See all results <ArrowRight size={15} /></Link>
      </div>}
    </div>}
    <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
      <div className="mobile-menu-head"><Brand /><button className="icon-btn" aria-label="Close menu" onClick={closeMenu}><X /></button></div>
      <nav>{links.map(([label, to]) => <Link key={to} to={to} onClick={closeMenu}>{label}<ArrowUpRight size={17} /></Link>)}</nav>
      <div className="mobile-menu-bottom"><Link to="/about" onClick={closeMenu}>Our story</Link><Link to="/faq" onClick={closeMenu}>Help & FAQs</Link></div>
    </div>
    {menuOpen && <button className="menu-scrim" aria-label="Close menu" onClick={closeMenu} />}
  </>
}

function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div className="footer-brand"><Brand inverse /><p>Good finds for the everyday.<br />A little more joy, wherever life takes you.</p><div className="social-links"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={18} /></a><a href="https://www.facebook.com/" aria-label="Facebook">f</a><a href="https://www.pinterest.com/" aria-label="Pinterest">p</a></div></div>
      <div className="footer-column"><h3>Shop categories</h3><Link to="/shop">All products</Link>{categories.map(c => <Link key={c.name} to={`/collections/${c.name.toLowerCase()}`}>{c.name}</Link>)}</div>
      <div className="footer-column"><h3>Customer support</h3><Link to="/contact">Contact us</Link><Link to="/faq">Customer support</Link><Link to="/policies/shipping">Shipping policy</Link><Link to="/policies/returns">Return policy</Link><Link to="/policies/privacy">Privacy policy</Link></div>
      <div className="footer-column"><h3>The Maxam story</h3><Link to="/about">About us</Link><Link to="/contact">Get in touch</Link><Link to="/policies/terms">Terms & conditions</Link><p className="footer-contact">hello@itsmaxam.com<br />Mon–Sat, 10am–6pm IST</p></div>
    </div>
    <div className="footer-bottom"><span>© 2025 it&apos;s maxam. Made for everyday living.</span><span>Made with a little more meaning <Heart size={13} fill="currentColor" /></span></div>
  </footer>
}

function Rating({ rating, reviews }) {
  return <span className="rating"><Star size={13} fill="currentColor" /> {rating}<span>({reviews})</span></span>
}

function ProductCard({ product, onAdd, isWishlisted, onWishlist, onQuickView, compact = false }) {
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)
  return <article className={`product-card${compact ? ' compact-card' : ''}`}>
    <div className="product-photo">
      <Link to={`/products/${product.id}`} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>
      <span className="discount-tag">{discount}% off</span>
      <button className={`wish-btn${isWishlisted ? ' selected' : ''}`} aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => onWishlist(product.id)}><Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} /></button>
      {!compact && <button className="quick-view" onClick={() => onQuickView(product)}>Quick view</button>}
      <button className="quick-add" onClick={() => onAdd(product.id)}><Plus size={16} /><span>Add to bag</span></button>
    </div>
    <div className="product-info">
      <span className="product-category">{product.category}</span>
      <Link to={`/products/${product.id}`} className="product-title">{product.name}</Link>
      <div className="product-meta"><div><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.originalPrice)}</del></div><Rating rating={product.rating} reviews={product.reviews} /></div>
    </div>
  </article>
}

function ProductSection({ title, eyebrow, items, onAdd, wishlist, onWishlist, onQuickView, link = '/shop', carousel = false }) {
  const [slide, setSlide] = useState(0)
  const visible = carousel ? [...items.slice(slide), ...items.slice(0, slide)] : items
  const shift = direction => setSlide(s => (s + direction + items.length) % items.length)
  return <section className={`section product-section${carousel ? ' carousel-section' : ''}`}>
    <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div><div className="section-controls">{carousel && <><button className="round-arrow" aria-label="Previous products" onClick={() => shift(-1)}><ChevronLeft /></button><button className="round-arrow" aria-label="Next products" onClick={() => shift(1)}><ChevronRight /></button></>}<Link className="text-link" to={link}>View all <ArrowUpRight size={16} /></Link></div></div>
    <div className={carousel ? 'product-row' : 'product-grid'}>{visible.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} isWishlisted={wishlist.includes(p.id)} onWishlist={onWishlist} onQuickView={onQuickView} compact={carousel} />)}</div>
  </section>
}

function FeaturedVideoCard({ item }) {
  const product = products.find(candidate => candidate.id === item.productId)
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [nearViewport, setNearViewport] = useState(false)
  const [inViewport, setInViewport] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (!item.videoSrc || !cardRef.current) return undefined

    const card = cardRef.current
    if (!('IntersectionObserver' in window)) {
      setNearViewport(true)
      setInViewport(true)
      return undefined
    }

    const preloadObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearViewport(true)
        preloadObserver.disconnect()
      }
    }, { rootMargin: '120px' })
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      setInViewport(entry.isIntersecting)
    })

    preloadObserver.observe(card)
    visibilityObserver.observe(card)
    return () => {
      preloadObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [item.videoSrc])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (!inViewport || reducedMotion || videoFailed) {
      video.pause()
      return
    }

    video.play().catch(() => setIsPlaying(false))
  }, [inViewport, nearViewport, reducedMotion, videoFailed])

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) video.play().catch(() => setIsPlaying(false))
    else video.pause()
  }

  return <article className="featured-video-card" ref={cardRef}>
    <div className="video-card-media">
      {item.videoSrc && !videoFailed
        ? <video
          ref={videoRef}
          src={nearViewport ? item.videoSrc : undefined}
          poster={product.image}
          muted
          loop
          playsInline
          autoPlay={inViewport && !reducedMotion}
          preload={nearViewport ? 'metadata' : 'none'}
          aria-hidden="true"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setVideoFailed(true)}
        />
        : <div className="video-placeholder">
          <span className="video-placeholder-icon"><Play size={22} fill="currentColor" /></span>
          <strong>{videoFailed ? 'Video unavailable' : 'Video coming soon'}</strong>
          <span>{item.label}</span>
        </div>}
      {item.videoSrc && !videoFailed && <button className="video-toggle" type="button" onClick={togglePlayback} aria-label={`${isPlaying ? 'Pause' : 'Play'} ${product.name} video`}>
        {isPlaying ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
      </button>}
      <span className="video-card-label">{item.label}</span>
      <div className="video-product-overlay">
        <Link className="video-product-link" to={`/products/${product.id}`}>
          <img src={product.image} alt="" loading="lazy" />
          <span className="video-product-copy">
            <strong>{product.name}</strong>
            <span><b>{formatPrice(product.price)}</b><del>{formatPrice(product.originalPrice)}</del></span>
          </span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  </article>
}

function FeaturedVideos() {
  const trackRef = useRef(null)
  const scroll = direction => {
    const track = trackRef.current
    if (track) track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' })
  }

  return <section className="section featured-videos">
    <div className="section-heading">
      <div>
        <span className="eyebrow">In real life</span>
        <h2>Caught in Everyday Life</h2>
        <p className="featured-videos-subtitle">Discover how everyday essentials make life better.</p>
      </div>
      <div className="featured-video-controls">
        <button className="round-arrow" type="button" aria-label="Scroll videos left" onClick={() => scroll(-1)}><ChevronLeft /></button>
        <button className="round-arrow" type="button" aria-label="Scroll videos right" onClick={() => scroll(1)}><ChevronRight /></button>
      </div>
    </div>
    <div className="featured-video-track" ref={trackRef}>
      {featuredVideos.map(item => <FeaturedVideoCard key={item.id} item={item} />)}
    </div>
  </section>
}

function BrandTicker() {
  const repeatedLogos = [...brandLogos, ...brandLogos]
  return <section className="brand-ticker" aria-label="Brand and partner logos">
    <div className="brand-ticker-heading">
      <h2>Partner Logos</h2>
      {brandLogos.some(logo => logo.sample) && <p>Demo wordmarks — replace with approved partner logos before publishing.</p>}
    </div>
    <div className="brand-ticker-window">
      <div className="brand-ticker-track">
        {repeatedLogos.map((logo, index) => <div className={`brand-ticker-item${logo.sample ? ' brand-ticker-sample' : ''}`} key={`${logo.id}-${index}`} aria-hidden={index >= brandLogos.length}>
          {logo.src
            ? <img src={logo.src} alt={logo.alt || logo.name} loading="lazy" />
            : <>
              <span className={`brand-sample-mark ${logo.style || ''}`} aria-hidden="true">{logo.mark}</span>
              <span className="brand-sample-name">{logo.name}</span>
            </>}
        </div>)}
      </div>
    </div>
  </section>
}

function CategorySection() {
  const icons = [CookingPot, Plane, Sofa, Sparkles, Headphones, HandHeart, Bath]
  return <section className="section collection-section">
    <div className="section-heading"><div><span className="eyebrow">The everyday, thoughtfully picked</span><h2>Shop by collection</h2></div><Link className="text-link" to="/shop">Explore everything <ArrowUpRight size={16} /></Link></div>
    <div className="category-grid">{categories.map((category, i) => {
      const Icon = icons[i]
      return <Link key={category.name} to={`/collections/${category.name.toLowerCase()}`} className="category-card" style={{ '--category-color': category.color }}>
      <img src={imageUrl(category.image, 640)} alt={`${category.name} collection`} loading="lazy" />
      <div className="category-overlay"><Icon size={20} aria-hidden="true" /><h3>{category.name}</h3><span className="category-cta">Shop Now <ArrowUpRight size={14} /></span></div>
    </Link>
    })}</div>
  </section>
}

function BenefitStrip() {
  const benefits = [[<Sparkles />, 'Wide Range of Everyday Products'], [<ShieldCheck />, 'Quality You Can Trust'], [<Truck />, 'Free Shipping Above ₹999'], [<ArrowLeft />, 'Easy Returns & Exchanges'], [<Zap />, 'Secure Checkout']]
  return <section className="benefit-strip">{benefits.map(([icon, title]) => <div className="benefit" key={title}><span className="benefit-icon">{icon}</span><strong>{title}</strong></div>)}</section>
}

function PromoBanner({ title, copy, button, to, image, tone }) {
  return <article className={`promo-card promo-${tone}`} style={{ '--promo-image': `url(${imageUrl(image, 1200)})` }}>
    <div className="promo-content"><span className="eyebrow">A good place to start</span><h3>{title}</h3><p>{copy}</p><Link className="button button-dark" to={to}>{button}<ArrowRight size={16} /></Link></div>
  </article>
}

function Home({ onAdd, wishlist, onWishlist, onQuickView }) {
  const trending = products.slice(0, 5)
  const arrivals = products.slice(5, 10)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  return <main>
    <section className="hero">
      <video className="hero-video" autoPlay={!reducedMotion} muted loop playsInline preload="metadata" poster={imageUrl('photo-1505740420928-5e560c06d30e', 1600)} aria-hidden="true">
        <source src="/videos/hero-headphones.mp4" type="video/mp4" />
      </video>
      <div className="hero-copy">
        <span className="eyebrow">Everyday Essentials</span>
        <h1>For a Smarter,<br />Simpler Life.</h1>
        <p>Home, Travel, Self-Care and More — All in One Place.</p>
        <Link className="button button-dark" to="/shop">Shop Now <ArrowRight size={17} /></Link>
      </div>
    </section>
    <CategorySection />
    <BenefitStrip />
    <section className="section promo-grid"><PromoBanner title="Refresh Your Home" copy="Smart & stylish essentials for modern living." button="Explore Living" to="/collections/living" image="photo-1616486338812-3dadae4b4ace" tone="green" /><PromoBanner title="Cook. Prep. Store. Repeat." copy="Functional kitchen finds for every home." button="Shop Kitchen" to="/collections/kitchen" image="photo-1556911220-bff31c812dba" tone="red" /></section>
    <ProductSection title="Trending Now" eyebrow="Everyday favourites" items={trending} onAdd={onAdd} wishlist={wishlist} onWishlist={onWishlist} onQuickView={onQuickView} />
    <FeaturedVideos />
    <BrandTicker />
    <section className="travel-banner"><img className="travel-landscape" src={imageUrl('photo-1500530855697-b586d89ba3ee', 1900)} alt="Mountain scenery for the next journey" loading="lazy" /><div className="travel-shade" /><div className="travel-copy"><span className="eyebrow">Pack well. Go further.</span><h2>Travel Essentials for Every Journey</h2><p>Smart, durable and travel-friendly picks for work, trips and weekends.</p><Link className="button button-light" to="/collections/travel">Shop Travel <ArrowRight size={17} /></Link></div><img className="travel-pack" src={imageUrl('photo-1553062407-98eeb64c6a62', 700)} alt="Travel backpack ready for an outdoor trip" loading="lazy" /></section>
    <ProductSection title="New Arrivals" eyebrow="Just landed" items={arrivals} onAdd={onAdd} wishlist={wishlist} onWishlist={onWishlist} onQuickView={onQuickView} carousel />
    <Newsletter />
  </main>
}

function Testimonials() {
  const quotes = [
    { name: 'Ananya M.', city: 'Pune', photo: 'photo-1534528741775-53994a69daeb', text: 'It’s the little details for me. Everything feels thoughtfully picked, and my home has never felt more like me.' },
    { name: 'Rohan S.', city: 'Bengaluru', photo: 'photo-1500648767791-00dcc994a43e', text: 'Found my new travel go-tos in one place. The backpack is great quality and the delivery was so quick.' },
    { name: 'Meera K.', city: 'Mumbai', photo: 'photo-1531123897727-8f129e1688ce', text: 'Finally a store where practical and lovely go together. I came for one thing and left with gifts for everyone.' },
  ]
  return <section className="reviews-section"><div className="section-heading"><div><span className="eyebrow">Kind words, good people</span><h2>A little love from you.</h2></div><div className="review-summary"><strong>4.8</strong><span><span className="stars">★★★★★</span><small>From 800+ happy moments</small></span></div></div><div className="review-grid">{quotes.map(q => <article className="review-card" key={q.name}><span className="review-stars">★★★★★</span><p>“{q.text}”</p><div className="review-person"><img src={imageUrl(q.photo, 100)} alt={q.name} loading="lazy" /><span><strong>{q.name}</strong><small>{q.city} · Verified buyer</small></span><Check size={16} /></div></article>)}</div></section>
}

function InstagramSection() {
  const pics = ['photo-1490481651871-ab68de25d43d', 'photo-1616486338812-3dadae4b4ace', 'photo-1553062407-98eeb64c6a62', 'photo-1608248543803-ba4f8c70ae0b', 'photo-1556911220-bff31c812dba', 'photo-1505740420928-5e560c06d30e']
  return <section className="instagram-section"><div className="instagram-heading"><span className="eyebrow">Life, lately</span><h2>Follow the Maxam moment.</h2><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">@itsmaxam <ArrowUpRight size={16} /></a></div><div className="instagram-grid">{pics.map((pic, i) => <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" key={pic} aria-label={`View Maxam moment ${i + 1}`}><img src={imageUrl(pic, 500)} alt="A little Maxam moment" loading="lazy" /><span><Instagram size={19} /></span></a>)}</div></section>
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const submit = e => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMessage('Pop in a valid email address, please.'); return } setMessage('You’re on the list. Keep an eye on your inbox!'); setEmail('') }
  return <section className="newsletter"><div className="newsletter-icon"><Sparkles /></div><div className="newsletter-copy"><span className="eyebrow">A little note from us</span><h2>Stay Updated!</h2><p>Get new arrivals, special offers and everyday inspiration.</p></div><form className="newsletter-form" onSubmit={submit}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" /><button className="button button-dark" type="submit">Subscribe <ArrowRight size={16} /></button><small>{message || 'By subscribing, you agree to our Privacy Policy.'}</small></form><div className="newsletter-decor" aria-hidden="true"><img src={imageUrl('photo-1616486338812-3dadae4b4ace', 450)} alt="" /></div></section>
}

function PageIntro({ eyebrow, title, copy }) {
  return <div className="page-intro"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{copy && <p>{copy}</p>}</div>
}

function Catalog({ onAdd, wishlist, onWishlist, onQuickView, category: fixedCategory }) {
  const params = useParams()
  const navigate = useNavigate()
  const category = fixedCategory || params.category
  const normalized = category && category.toLowerCase()
  const selected = categories.find(c => c.name.toLowerCase() === normalized)
  const [sort, setSort] = useState('featured')
  const [filter, setFilter] = useState(category ? category : 'All')
  const location = useLocation()
  const search = new URLSearchParams(location.search).get('search') || ''
  const list = useMemo(() => {
    let result = products.filter(p => (!selected || p.category === selected.name) && (filter === 'All' || selected || p.category === filter) && `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase()))
    if (sort === 'price-low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'top-rated') result = [...result].sort((a, b) => b.rating - a.rating)
    return result
  }, [selected, filter, search, sort])
  const heading = selected ? `${selected.name}, made better.` : search ? `A little something for “${search}”.` : 'Good finds for everyday.'
  return <main className="catalog-page">
    <PageIntro eyebrow={selected ? `${selected.name} collection` : 'The Maxam edit'} title={heading} copy={selected?.tagline || (search ? 'Here are a few things we think you might love.' : 'Thoughtful little things for all the ways you live, work, rest and play.')} />
    {selected && <div className="collection-hero" style={{ '--collection-color': selected.color }}><img src={imageUrl(selected.image, 1500)} alt={`${selected.name} collection`} /><div><span className="eyebrow">The everyday, reimagined</span><h2>{selected.tagline}</h2><p>Useful, beautiful and made to find a place in your everyday.</p></div></div>}
    <div className="catalog-toolbar"><span>{list.length} considered finds</span><div className="catalog-controls"><label>Category <select value={selected ? selected.name : filter} onChange={e => { setFilter(e.target.value); navigate(e.target.value === 'All' ? '/shop' : `/collections/${e.target.value.toLowerCase()}`) }}><option>All</option>{categories.map(c => <option key={c.name}>{c.name}</option>)}</select><ChevronDown size={14} /></label><label>Sort by <select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="top-rated">Top rated</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select><ChevronDown size={14} /></label></div></div>
    {list.length ? <div className="product-grid catalog-grid">{list.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} isWishlisted={wishlist.includes(p.id)} onWishlist={onWishlist} onQuickView={onQuickView} />)}</div> : <div className="empty-state"><Search size={30} /><h2>No finds this time.</h2><p>Try a different search or browse all of our collections.</p><Link className="button button-dark" to="/shop">Browse the shop</Link></div>}
  </main>
}

function ProductDetails({ onAdd, wishlist, onWishlist, onQuickView }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === id)
  const [quantity, setQuantity] = useState(1)
  if (!product) return <NotFound />
  return <main className="details-page"><div className="breadcrumbs"><Link to="/">Home</Link><ChevronRight size={14} /><Link to={`/collections/${product.category.toLowerCase()}`}>{product.category}</Link><ChevronRight size={14} /><span>{product.name}</span></div>
    <div className="details-layout"><div className="details-image"><img src={product.image.replace('w=900', 'w=1400')} alt={product.name} /><span className="discount-tag">{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span></div><div className="details-copy"><span className="eyebrow">{product.category} / A Maxam favourite</span><h1>{product.name}</h1><Rating rating={product.rating} reviews={product.reviews} /><div className="details-price"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.originalPrice)}</del><span>You save {formatPrice(product.originalPrice - product.price)}</span></div><p className="details-description">{product.description}</p><div className="detail-perks"><span><Check size={15} /> Thoughtfully picked</span><span><Truck size={15} /> Free delivery over ₹999</span></div><div className="purchase-row"><div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus size={15} /></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(q => q + 1)}><Plus size={15} /></button></div><button className="button button-dark add-to-bag" onClick={() => onAdd(product.id, quantity)}>Add to bag <ShoppingBag size={17} /></button><button className={`icon-btn detail-heart${wishlist.includes(product.id) ? ' selected' : ''}`} onClick={() => onWishlist(product.id)} aria-label="Toggle wishlist"><Heart fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} /></button></div><button className="button button-outline buy-now" onClick={() => { onAdd(product.id, quantity); navigate('/cart') }}>Buy it now <ArrowRight size={17} /></button><div className="detail-accordion"><details open><summary>Why you&apos;ll love it <ChevronDown size={16} /></summary><p>{product.description}</p></details><details><summary>Product details <ChevronDown size={16} /></summary><ul>{product.details.map(d => <li key={d}>{d}</li>)}</ul></details><details><summary>Delivery & returns <ChevronDown size={16} /></summary><p>Free shipping on orders over ₹999. Easy returns within 7 days of delivery. We&apos;ll keep you updated every step of the way.</p></details></div></div></div>
    <section className="section related-products"><ProductSection title="Good together." eyebrow="You might also like" items={products.filter(p => p.id !== id).slice(0, 4)} onAdd={onAdd} wishlist={wishlist} onWishlist={onWishlist} onQuickView={onQuickView} /></section>
  </main>
}

function WishlistPage({ wishlist, onAdd, onWishlist, onQuickView }) {
  const saved = products.filter(p => wishlist.includes(p.id))
  return <main className="catalog-page"><PageIntro eyebrow="Your little list" title="Things you love." copy="All your saved finds, right here when you’re ready." />{saved.length ? <div className="product-grid catalog-grid">{saved.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} isWishlisted onWishlist={onWishlist} onQuickView={onQuickView} />)}</div> : <div className="empty-state"><Heart size={31} /><h2>A little space for love.</h2><p>Tap the heart on anything you like and it’ll be waiting here.</p><Link className="button button-dark" to="/shop">Find your favourites</Link></div>}</main>
}

function CartPage({ cart, onQuantity, onRemove }) {
  const [checkoutMessage, setCheckoutMessage] = useState(false)
  const rows = cart.map(item => ({ ...item, product: products.find(p => p.id === item.id) })).filter(item => item.product)
  const subtotal = rows.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 99
  return <main className="cart-page"><PageIntro eyebrow="Your everyday edit" title="Your bag." copy={rows.length ? 'A few good things, all in one place.' : 'It feels a little light in here.'} />{rows.length ? <div className="cart-layout"><div className="cart-items"><div className="cart-table-head"><span>Item</span><span>Quantity</span><span>Total</span></div>{rows.map(({ product, quantity }) => <article className="cart-row" key={product.id}><Link to={`/products/${product.id}`} className="cart-item"><img src={product.image} alt={product.name} /><span><small>{product.category}</small><strong>{product.name}</strong><b>{formatPrice(product.price)}</b><button onClick={e => { e.preventDefault(); onRemove(product.id) }}>Remove</button></span></Link><div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => onQuantity(product.id, quantity - 1)}><Minus size={14} /></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => onQuantity(product.id, quantity + 1)}><Plus size={14} /></button></div><strong className="cart-line-total">{formatPrice(product.price * quantity)}</strong></article>)}<Link className="text-link continue-shopping" to="/shop"><ArrowLeft size={15} /> Keep looking around</Link></div><aside className="order-summary"><h2>Good choice.</h2><p>Order summary</p><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div><span>Shipping</span><strong>{shipping ? formatPrice(shipping) : 'On us'}</strong></div>{subtotal < 999 && <small className="shipping-note">You’re {formatPrice(999 - subtotal)} away from free shipping.</small>}<div className="summary-total"><span>Total</span><strong>{formatPrice(subtotal + shipping)}</strong></div><button className="button button-dark checkout-btn" onClick={() => setCheckoutMessage(true)}>Continue to checkout <ArrowRight size={17} /></button>{checkoutMessage && <p className="checkout-message" role="status">Online payment isn’t connected yet. Email <a href="mailto:hello@itsmaxam.com">hello@itsmaxam.com</a> and we’ll be happy to help.</p>}</aside></div> : <div className="empty-state"><ShoppingBag size={32} /><h2>Let’s find your first good thing.</h2><p>Your bag is waiting for something lovely.</p><Link className="button button-dark" to="/shop">Explore the shop</Link></div>}</main>
}

function AccountPage() {
  return <main className="account-page"><PageIntro eyebrow="Your Maxam corner" title="Good to see you." copy="Your bag and little list are saved on this device, ready when you are." /><div className="account-actions"><Link to="/cart"><ShoppingBag /><span><strong>Your bag</strong><small>Pick up where you left off.</small></span><ArrowRight /></Link><Link to="/wishlist"><Heart /><span><strong>Your little list</strong><small>All the things you’ve saved.</small></span><ArrowRight /></Link><div><UserRound /><span><strong>Need a hand?</strong><small>Account sign-in isn’t available just yet. We’re happy to help by email.</small><a href="mailto:hello@itsmaxam.com">hello@itsmaxam.com</a></span></div></div></main>
}

function About() {
  return <main className="editorial-page"><PageIntro eyebrow="A little about us" title={<>Everyday, with a<br /><em>little more meaning.</em></>} copy="We believe the things you use every day should make you feel something good." /><div className="about-feature"><img src={imageUrl('photo-1616486338812-3dadae4b4ace', 1500)} alt="Warm, thoughtfully designed living room" /><div><span className="eyebrow">A thought behind every find</span><h2>Less scrolling.<br />More finding your thing.</h2><p>it’s maxam is your edit of useful, beautiful and genuinely feel-good finds. From the first coffee of the day to the last little thing you pack for a trip, we bring the good stuff together in one place.</p><p>We’re here for well-made essentials, little daily rituals and the kind of things you’ll reach for again and again. Curated with care, chosen for real life.</p><Link className="button button-dark" to="/shop">Come have a look <ArrowRight size={17} /></Link></div></div><div className="about-values"><div><span>01</span><h3>Thoughtfully picked</h3><p>Useful first. Lovely always. Every find earns its place.</p></div><div><span>02</span><h3>Made for real life</h3><p>Good design should feel as good on a Tuesday as it does on a special day.</p></div><div><span>03</span><h3>A little more joy</h3><p>We’re here to make the everyday feel like something worth noticing.</p></div></div></main>
}

function Contact() {
  const [sent, setSent] = useState(false)
  const submit = e => { e.preventDefault(); setSent(true); e.currentTarget.reset() }
  return <main className="contact-page"><PageIntro eyebrow="We’re all ears" title="Let’s talk." copy="A question, a thought, or just want to say hi? We’d love to hear from you." /><div className="contact-layout"><form className="contact-form" onSubmit={submit}><div className="form-pair"><label>Your name<input required name="name" placeholder="How should we call you?" /></label><label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label></div><label>What’s on your mind?<select name="topic"><option>Product question</option><option>Order & delivery</option><option>Returns & exchange</option><option>Something else</option></select></label><label>Your message<textarea required name="message" rows="5" placeholder="Tell us a little more..." /></label><button className="button button-dark" type="submit">{sent ? 'Message sent' : 'Send a note'} {sent ? <Check size={17} /> : <ArrowRight size={17} />}</button>{sent && <p className="form-success">Thanks for reaching out. We’ll be in touch soon.</p>}</form><aside className="contact-aside"><span className="eyebrow">The human bit</span><h2>Real people.<br />Real replies.</h2><p>We usually get back to you within one business day. No bots, just a friendly human.</p><div><small>Email</small><a href="mailto:hello@itsmaxam.com">hello@itsmaxam.com</a></div><div><small>Hours</small><strong>Mon–Sat, 10am–6pm IST</strong></div><Link to="/faq" className="text-link">Maybe it’s in our FAQs <ArrowUpRight size={15} /></Link></aside></div></main>
}

function FAQ() {
  const faqs = [['How long will my order take to arrive?', 'Orders are usually packed in 1–2 business days and arrive in 3–7 business days, depending on where you are. We’ll send tracking updates as soon as your parcel is on its way.'], ['Is shipping free?', 'Shipping is on us for all orders above ₹999. Orders below that have a flat ₹99 delivery fee.'], ['Can I return or exchange something?', 'Of course. If it’s not quite right, contact us within 7 days of delivery and we’ll help arrange a return or exchange. Items should be unused and in their original packaging.'], ['How do I track my order?', 'Once your order ships, you’ll receive a tracking link by email or SMS. If you need a hand, just drop us a note at hello@itsmaxam.com.'], ['What payment methods can I use?', 'We support the common secure payment methods available at checkout. Your payment details are always handled securely.'], ['How can I get in touch?', 'We’re real people and happy to help. Email hello@itsmaxam.com, or use the contact form and we’ll get back to you within one business day.']]
  return <main className="faq-page"><PageIntro eyebrow="The helpful bits" title="A few good answers." copy="Can’t find what you’re looking for? We’re only a message away." /><div className="faq-layout"><div className="faq-list">{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary><span><b>0{i + 1}</b>{q}</span><Plus size={19} /></summary><p>{a}</p></details>)}</div><aside className="faq-aside"><CircleHelp size={25} /><h2>Still wondering?</h2><p>We’re always happy to help you find an answer.</p><Link className="button button-dark" to="/contact">Talk to us <ArrowRight size={16} /></Link></aside></div></main>
}

function PolicyPage() {
  const { pathname } = useLocation()
  const policy = {
    '/policies/privacy': {
      title: 'Privacy policy',
      intro: 'Your trust matters to us. Here’s how we handle the information you share when you shop with it’s maxam.',
      sections: [
        ['Information we collect', 'When you place an order or contact us, we may collect the details needed to serve you, such as your name, email address, phone number, delivery address and order information. Payment details are processed by the payment provider shown at checkout.'],
        ['How we use it', 'We use your information to process and deliver orders, provide customer support, improve your shopping experience and, if you opt in, send you updates about new arrivals and offers.'],
        ['Sharing and security', 'We share only the information needed with service providers who help us operate the store, such as payment and delivery partners. We take reasonable steps to protect your information and do not sell personal information.'],
        ['Your choices', 'You can unsubscribe from promotional emails at any time. To ask about, update or delete information associated with an order, contact us at hello@itsmaxam.com.'],
      ],
    },
    '/policies/terms': {
      title: 'Terms & conditions',
      intro: 'By using this store, you agree to shop thoughtfully and use the website in a lawful way.',
      sections: [
        ['Products and availability', 'We do our best to show products, descriptions and prices accurately. Product availability may change, and we may correct an error or cancel an order if an item or price was listed incorrectly.'],
        ['Orders and payment', 'An order is confirmed after checkout is completed and you receive an order confirmation. Payment must be completed using an available checkout method. We will contact you if we cannot fulfil an order.'],
        ['Use of this website', 'Website content, photography and brand materials are provided for personal shopping use. Please do not misuse the website, interfere with its operation or use its content without permission.'],
        ['Questions', 'These terms are intended to be read with our shipping, return and privacy policies. For help, write to hello@itsmaxam.com.'],
      ],
    },
    '/policies/returns': {
      title: 'Return & refund policy',
      intro: 'If something is not quite right, get in touch and we’ll help work out the next step.',
      sections: [
        ['Requesting a return or exchange', 'Contact hello@itsmaxam.com within 7 days of delivery with your order details and a quick note about the issue. Items should be unused and returned with their original packaging and accessories. We’ll confirm the available options before you send anything back.'],
        ['Refunds', 'Once an approved return has been received and checked, we’ll let you know the refund status. Approved refunds are sent to the original payment method; processing times can depend on your bank or payment provider.'],
        ['Damaged or incorrect items', 'Please contact us as soon as possible with your order details and photos of the item and packaging, so we can help resolve it.'],
        ['Need help?', 'Our team is available Monday to Saturday, 10am–6pm IST at hello@itsmaxam.com.'],
      ],
    },
    '/policies/shipping': {
      title: 'Shipping policy',
      intro: 'We’ll get your good things packed up and on their way, with updates as your order travels.',
      sections: [
        ['Delivery charges', 'Shipping is free on orders above ₹999. A ₹99 delivery charge applies to orders below that amount.'],
        ['Order processing and delivery', 'Orders are usually processed within 1–2 business days. Delivery typically takes 3–7 business days after dispatch, depending on your location and courier conditions. Remote locations or busy periods may take longer.'],
        ['Tracking', 'When your order is dispatched, we’ll share tracking information using the contact details provided at checkout.'],
        ['Need a hand?', 'If your parcel is delayed or your delivery details need attention, contact hello@itsmaxam.com and include your order number.'],
      ],
    },
  }[pathname]
  if (!policy) return <NotFound />
  return <main className="policy-page"><PageIntro eyebrow="The useful details" title={policy.title} copy={policy.intro} /><article className="policy-content">{policy.sections.map(([title, copy], i) => <section key={title}><span>0{i + 1}</span><div><h2>{title}</h2><p>{copy}</p></div></section>)}<p className="policy-updated">Questions? <Link to="/contact">Get in touch</Link>.</p></article></main>
}

function NotFound() {
  return <main className="empty-state not-found"><span className="eyebrow">A little detour</span><h1>We can’t find that one.</h1><p>Looks like this page took a different turn.</p><Link className="button button-dark" to="/">Back to the good stuff</Link></main>
}

export default function App() {
  const [cart, setCart] = useState(() => readStorage('maxam-cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('maxam-wishlist', []))
  const [toast, setToast] = useState('')
  const [quickProduct, setQuickProduct] = useState(null)
  const notify = message => { setToast(message); window.clearTimeout(notify.timeout); notify.timeout = window.setTimeout(() => setToast(''), 2600) }
  const addToCart = (id, quantity = 1) => {
    const product = products.find(p => p.id === id)
    if (!product) return
    setCart(current => { const found = current.find(item => item.id === id); const next = found ? current.map(item => item.id === id ? { ...item, quantity: item.quantity + quantity } : item) : [...current, { id, quantity }]; localStorage.setItem('maxam-cart', JSON.stringify(next)); return next })
    notify(`${product.name} added to your bag`)
  }
  const toggleWishlist = id => {
    const exists = wishlist.includes(id)
    const next = exists ? wishlist.filter(item => item !== id) : [...wishlist, id]
    setWishlist(next); localStorage.setItem('maxam-wishlist', JSON.stringify(next))
    notify(exists ? 'Removed from your little list' : 'Saved to your little list')
  }
  const updateQuantity = (id, quantity) => {
    const next = quantity < 1 ? cart.filter(item => item.id !== id) : cart.map(item => item.id === id ? { ...item, quantity } : item)
    setCart(next); localStorage.setItem('maxam-cart', JSON.stringify(next))
  }
  const removeFromCart = id => { updateQuantity(id, 0); notify('Item removed from your bag') }
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const productProps = { onAdd: addToCart, wishlist, onWishlist: toggleWishlist, onQuickView: setQuickProduct }

  return <><AnnouncementBar /><Header cartCount={cartCount} wishlistCount={wishlist.length} />
    <Routes>
      <Route path="/" element={<Home {...productProps} />} />
      <Route path="/shop" element={<Catalog {...productProps} />} />
      <Route path="/collections/:category" element={<Catalog {...productProps} />} />
      <Route path="/products/:id" element={<ProductDetails onAdd={addToCart} wishlist={wishlist} onWishlist={toggleWishlist} onQuickView={setQuickProduct} />} />
      <Route path="/wishlist" element={<WishlistPage {...productProps} />} />
      <Route path="/cart" element={<CartPage cart={cart} onQuantity={updateQuantity} onRemove={removeFromCart} />} />
      <Route path="/account" element={<AccountPage />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/policies/:policy" element={<PolicyPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
    {toast && <div className="toast"><Check size={16} />{toast}</div>}
    {quickProduct && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setQuickProduct(null)}><section className="quick-modal" role="dialog" aria-modal="true" aria-label="Quick product view"><button className="icon-btn modal-close" onClick={() => setQuickProduct(null)} aria-label="Close"><X /></button><img src={quickProduct.image} alt={quickProduct.name} /><div><span className="eyebrow">{quickProduct.category}</span><h2>{quickProduct.name}</h2><Rating rating={quickProduct.rating} reviews={quickProduct.reviews} /><p>{quickProduct.description}</p><div className="details-price"><strong>{formatPrice(quickProduct.price)}</strong><del>{formatPrice(quickProduct.originalPrice)}</del></div><button className="button button-dark" onClick={() => { addToCart(quickProduct.id); setQuickProduct(null) }}>Add to bag <ShoppingBag size={16} /></button><Link className="text-link" to={`/products/${quickProduct.id}`} onClick={() => setQuickProduct(null)}>See all the details <ArrowRight size={15} /></Link></div></section></div>}
  </>
}
