"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { useCart } from "./components/CartProvider";
import { storeConfig } from "./data/store";

function OfferGroup({ offers }) {
  return (
    <div className="offers">
      {offers.map((offer) => (
        <div className="offer-info" key={offer.text}>
          <img alt="" loading="lazy" width="24" height="24" src={offer.icon} />
          <div>{offer.text}</div>
        </div>
      ))}
    </div>
  );
}

function AnnouncementBar({ announcement, loading }) {
  return (
    <div className={`announcement-bar${loading ? " is-preloading" : ""}`}>
      <span>{announcement.text}</span>
      <Link href={announcement.actionHref}>{announcement.actionLabel}</Link>
    </div>
  );
}

function ProductCard({ product, onAdd, assets, currency }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [showError, setShowError] = useState(false);

  function selectSize(event, size) {
    event.preventDefault();
    event.stopPropagation();
    setSelectedSize(size);
    setShowError(false);
  }

  function addProduct(event) {
    event.preventDefault();
    event.stopPropagation();

    if (!selectedSize) {
      setShowError(true);
      window.setTimeout(() => setShowError(false), 1500);
      return;
    }

    onAdd(product, selectedSize);
  }

  return (
    <Link
      className="product-card-wrapper"
      style={{ width: "calc(33.33vw - (calc(var(--global-padding) * 1.75)))" }}
      href={`/shop/${product.slug}`}
    >
      <div className="image-wrapper">
        <img className="primary-image" src={product.primaryImage} alt={`${product.name} front`} />
        <img className="secondary-image" src={product.secondaryImage} alt={`${product.name} alternate view`} />
        <div className={`action ${product.slug}`}>
          <div className="size-list-btn" aria-label={`Select a size for ${product.name}`}>
            {product.sizes.map((size) => (
              <button
                className={selectedSize === size ? "active" : ""}
                key={size}
                type="button"
                onClick={(event) => selectSize(event, size)}
              >
                {size}
              </button>
            ))}
          </div>
          <button className="add-to-cart" type="button" onClick={addProduct}>
            <span className="cart-text">Add</span>
            <span className="cart-icon">
              <img alt="" loading="lazy" width="18" height="18" src={assets.plus} />
            </span>
            {showError && <span className="size-error">select a size</span>}
          </button>
        </div>
      </div>
      <div className="details">
        <div className="name">{product.name}</div>
        <div className="price">{currency} {product.price}</div>
      </div>
    </Link>
  );
}

function CollectionCard({ collection, assets }) {
  return (
    <Link
      className="collections-card"
      style={{ aspectRatio: 1.33 }}
      href={collection.href}
    >
      <div className="image-wrapper">
        <img className="image" src={collection.image} alt={collection.title} />
      </div>
      <div className="black-gradient" />
      <div className="details">
        <div className="title">{collection.title}</div>
        <div className="line-break" />
        <div className="tags-group">
          {collection.tags.map((tag) => (
            <div className="tags" key={tag}>
              <span className="title">{tag}</span>
              <span className="icon">
                <img alt="" loading="lazy" width="18" height="18" src={assets.arrow} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}

function EcoAccordionItem({ item }) {
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const contentRef = useRef(null);

  function toggle() {
    if (open) {
      setHeight(0);
    } else {
      setHeight(contentRef.current?.scrollHeight || 0);
    }
    setOpen((current) => !current);
  }

  return (
    <div className="accordion-item">
      <button className="accordion-header" type="button" onClick={toggle} aria-expanded={open}>
        {item.title}
      </button>
      <div
        className="accordion-content"
        ref={contentRef}
        style={{ height: `${height}px`, opacity: open ? 1 : 0 }}
      >
        <p>{item.description}</p>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ transform: `scaleX(${open ? 1 : 0})` }} />
      </div>
    </div>
  );
}

export default function HomePage() {
  const { announcement, assets, bestsellers, brand, collections, currency, footer, hero, navigation, offers, products, social, sustainability } = storeConfig;
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const offerRef = useRef(null);
  const socialRef = useRef(null);
  const cardListRef = useRef(null);
  const { addItem, itemCount, openCart } = useCart();

  useEffect(() => {
    document.body.classList.add("no-scroll");
    let timer;
    const interval = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(100, current + Math.random() * 18);
        if (next >= 100) {
          window.clearInterval(interval);
          timer = window.setTimeout(() => {
            setLoading(false);
            document.body.classList.remove("no-scroll");
          }, 400);
          return 100;
        }
        return Math.floor(next);
      });
    }, 180);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
      document.body.classList.remove("no-scroll");
    };
  }, []);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const inner = offerRef.current;
    const firstGroup = inner?.querySelector(".offers");
    if (!inner || !firstGroup) return undefined;

    const distance = firstGroup.offsetWidth + 64;
    let position = 0;
    let previousTime;
    let animationFrame;

    function animate(time) {
      if (previousTime === undefined) previousTime = time;
      position -= (40 * (time - previousTime)) / 1000;
      previousTime = time;
      if (Math.abs(position) >= distance) position += distance;
      inner.style.transform = `translateX(${position}px)`;
      animationFrame = window.requestAnimationFrame(animate);
    }

    animationFrame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(animationFrame);
  }, []);

  useEffect(() => {
    const marquee = socialRef.current;
    const firstCard = marquee?.querySelector(".social-card");
    if (!marquee || !firstCard) return undefined;

    const cardWidth = firstCard.offsetWidth;
    const socialPostCount = social.posts.length;
    const block = (cardWidth + 16) * socialPostCount;
    let position = 0;
    let previousTime;
    let animationFrame;

    function animate(time) {
      if (previousTime === undefined) previousTime = time;
      position -= (30 * (time - previousTime)) / 1000;
      previousTime = time;
      if (Math.abs(position) >= block) position += block;
      marquee.style.transform = `translateX(${position}px)`;
      animationFrame = window.requestAnimationFrame(animate);
    }

    animationFrame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [social.posts.length]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % hero.slides.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [hero.slides.length]);

  function scrollSlides(direction) {
    const list = cardListRef.current;
    const slide = list?.querySelector(".swiper-slide");
    if (!list || !slide) return;
    list.scrollBy({ left: direction * (slide.offsetWidth + 16), behavior: "smooth" });
  }

  function subscribe(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <>
      <AnnouncementBar announcement={announcement} loading={loading} />
      <nav className={`nav-bar${scrolled ? " scrolling" : ""}${loading ? " is-preloading" : ""}`}>
        <div className="menu-item"><Link href="#collections">{navigation.menu}</Link></div>
        <div className="menu-item"><Link href="/shop">{navigation.shop}</Link></div>
        <div className="menu-item"><Link href="/shop#catalog">{navigation.search}</Link></div>
        <Link className={`nav-logo${scrolled ? " scrolling" : ""}`} href="/" aria-label={brand}>
          <img className="nav-logo-mark" src={assets.heroLogo} alt={brand} />
        </Link>
        <div className="menu-item"><span>{navigation.profile}</span></div>
        <div className="menu-item"><button className="cart-trigger" type="button" onClick={openCart}>{navigation.cart} ({itemCount})</button></div>
      </nav>

      {loading && (
        <div className="loader">
          <div className="progress-container">
            <div className="progress">{progress}%</div>
            <div className="progress-bar" style={{ "--progress-percent": `${progress}%` }} />
          </div>
        </div>
      )}

      <main className="page-wrapper">
        <div className="hero-section">
          <div className="hero-copy">
            <div className="hero-copy-main">
              <h1 className="hero-title">
                {hero.title[0]}
                <br />
                <em>{hero.title[1]}</em>
              </h1>
              <p className="hero-summary">{hero.summary}</p>
              <Link className="hero-action" href={hero.actionHref}>
                <span>{hero.actionLabel}</span>
                <span className="hero-action-icon"><img alt="" width="18" height="18" src={assets.arrow} /></span>
              </Link>
            </div>
          </div>
          <div className="image-container hero-media">
            {hero.slides[activeHeroSlide].type === "video" ? (
              <video
                className="video-background hero-slide-media"
                key={hero.slides[activeHeroSlide].src}
                src={hero.slides[activeHeroSlide].src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <img
                className="video-background hero-slide-media"
                key={hero.slides[activeHeroSlide].src}
                src={hero.slides[activeHeroSlide].src}
                alt={hero.slides[activeHeroSlide].alt}
              />
            )}
            <div className="hero-media-shade" />
            <div className="hero-media-controls">
              <button
                type="button"
                aria-label="Previous hero slide"
                onClick={() => setActiveHeroSlide((current) => (current - 1 + hero.slides.length) % hero.slides.length)}
              >
                <img alt="" src={assets.arrow} style={{ transform: "rotate(-135deg)" }} />
              </button>
              <div className="hero-dots" aria-label="Hero slides">
                {hero.slides.map((slide, index) => (
                  <button
                    className={index === activeHeroSlide ? "active" : ""}
                    type="button"
                    aria-label={`Show hero slide ${index + 1}`}
                    aria-current={index === activeHeroSlide ? "true" : undefined}
                    key={slide.src}
                    onClick={() => setActiveHeroSlide(index)}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next hero slide"
                onClick={() => setActiveHeroSlide((current) => (current + 1) % hero.slides.length)}
              >
                <img alt="" src={assets.arrow} style={{ transform: "rotate(45deg)" }} />
              </button>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", placeItems: "center" }}>
          <div className="offer-marquee">
            <div className="marquee-inner">
              <div className="elements" ref={offerRef}>
                <OfferGroup offers={offers} />
                <OfferGroup offers={offers} />
              </div>
            </div>
            <div className="bottom-line" />
          </div>
        </div>

        <div className="best-seller-wrapper">
          <div className="info-wrapper">
            <div className="info-section-1">
              <h2 className="heading">{bestsellers.title}</h2>
              <p className="paragraph">{bestsellers.description}</p>
              <Link className="primary-btn" href={bestsellers.actionHref}>
                <div className="text-wrpr" style={{ overflow: "hidden" }}><div className="btn-text">{bestsellers.actionLabel}</div></div>
                <div className="btn-icon"><img alt="" loading="lazy" width="28" height="28" src={assets.arrow} /></div>
              </Link>
            </div>
            <div className="info-section-2">
              <button className="left-slide-btn" type="button" onClick={() => scrollSlides(-1)} aria-label="Previous products">
                <img alt="" loading="lazy" width="28" height="28" src={assets.arrow} style={{ transform: "rotate(-135deg)" }} />
              </button>
              <button className="right-slide-btn" type="button" onClick={() => scrollSlides(1)} aria-label="Next products">
                <img alt="" loading="lazy" width="28" height="28" src={assets.arrow} style={{ transform: "rotate(45deg)" }} />
              </button>
            </div>
          </div>
          <div className="card-list-wrapper" ref={cardListRef}>
            <div className="swiper">
              <div className="swiper-wrapper">
                {products.map((product) => (
                  <div className="swiper-slide" key={product.slug}>
                    <ProductCard
                      product={product}
                      assets={assets}
                      currency={currency}
                      onAdd={addItem}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="collections" id="collections">
          <div className="header">
            <div />
            <div className="title">{collections.title}</div>
            <div />
          </div>
          <div className="cards">
            <div className="left-col">
              <CollectionCard collection={collections.items[0]} assets={assets} />
              <CollectionCard collection={collections.items[1]} assets={assets} />
              <CollectionCard collection={collections.items[2]} assets={assets} />
            </div>
            <div className="right-col">
              <CollectionCard collection={collections.items[3]} assets={assets} />
            </div>
          </div>
        </div>

        <div className="eco-section">
          <div className="info-container">
            <img className="image" src={assets.sustainability} alt={sustainability.imageAlt} />
            <img className="image" src={assets.sustainability} alt="" aria-hidden="true" />
            <div className="detail-accordian">
              <div className="accordion-wrapper">
                {sustainability.items.map((item) => <EcoAccordionItem item={item} key={item.title} />)}
              </div>
            </div>
            <div className="black-shade" />
          </div>
        </div>

        <div className="social-media-highlights">
          <div className="heading">{social.title}</div>
          <div className="marquee">
            <div className="showcase" ref={socialRef}>
              {[...social.posts, ...social.posts].map(({ image, hashtags }, index) => (
                <div className="social-card" key={`${image}-${index}`}>
                  <div className="image-wrapper"><img src={image} alt={social.imageAlt} /></div>
                  <div className="hashtags">{hashtags}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="join-community">
            <div className={subscribed ? "heading success-message" : "heading"}>
              {subscribed ? footer.subscribedMessage : footer.newsletterTitle}
            </div>
            {!subscribed && (
              <>
                <div className="description">{footer.newsletterDescription}</div>
                <form className="subscribe-form" onSubmit={subscribe}>
                  <input
                    className="email"
                    type="email"
                    placeholder="Your email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                  <button className="submit" type="submit" aria-label="Subscribe">
                    <img alt="" loading="lazy" width="18" height="18" src={assets.submitArrow} />
                  </button>
                </form>
              </>
            )}
          </div>
          <div />
          <div className="global-links">
            <div className="link-row-1">
              {footer.primaryLinks.map((link) => <div key={link}>{link}</div>)}
            </div>
            <div className="link-row-2">
              {footer.secondaryLinks.map((link) => <div key={link}>{link}</div>)}
              <div style={{ opacity: 0.5 }}>{footer.copyright}</div>
            </div>
          </div>
        </div>
        <div className="footer-logo-wrapper">
          <div className="footer-logo"><img src={assets.footerLogo} alt={brand} /></div>
        </div>
      </footer>
    </>
  );
}
