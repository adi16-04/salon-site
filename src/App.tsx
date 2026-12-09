import { useEffect, useState } from 'react'

const services = [
  { name: 'Hair Styling', detail: 'A personalised finish for everyday confidence or a special occasion.', treatments: ['Hair cuts', 'Hair colour', 'Hair styling', 'Hair spa'], icon: '✦' },
  { name: 'Facials', detail: 'Skin-focused care designed to cleanse, hydrate and restore your glow.', treatments: ['Classic facial', 'Hydra facial', 'Skin refresh'], icon: '◌' },
  { name: 'Nail Studio', detail: 'Careful grooming, beautiful colour and a polished finish.', treatments: ['Manicure', 'Pedicure', 'Nail extensions'], icon: '◇' },
  { name: 'Henna Art', detail: 'Traditional artistry expressed through elegant, detailed designs.', treatments: ['Henna design', 'Hair henna', 'Occasion henna'], icon: '⌁' },
  { name: 'Moroccan Bath', detail: 'A deeply cleansing traditional ritual for softer, refreshed skin.', treatments: ['Deep cleansing', 'Body exfoliation', 'Relaxation'], icon: '≈' },
  { name: 'Beauty Essentials', detail: 'The finishing touches that keep you feeling neat and confident.', treatments: ['Waxing', 'Threading', 'Beauty care'], icon: '＋' },
]

const gallery = [
  { src: '/salon/gallery/nail-colour-bar.jpg', title: 'Our nail colour bar and shade fans' },
  { src: '/salon/gallery/blow-dry-styling.jpg', title: 'A blow-dry and finish at the styling chair' },
  { src: '/salon/gallery/pedicure-lounge.jpg', title: 'The pedicure lounge being prepared for a guest' },
  { src: '/salon/gallery/facial-room.jpg', title: 'Our private facial treatment room' },
  { src: '/salon/gallery/manicure-station.jpg', title: 'A marble manicure station with task lighting' },
  { src: '/salon/gallery/hair-colour-foils.jpg', title: 'Foils being placed during a colour service' },
  { src: '/salon/gallery/moroccan-bath-suite.jpg', title: 'The Moroccan bath suite set with candles' },
  { src: '/salon/gallery/linen-amenities.jpg', title: 'Fresh linen and amenities laid out' },
  { src: '/salon/gallery/precision-haircut.jpg', title: 'A precision cut in progress' },
  { src: '/salon/gallery/henna-artistry.jpg', title: 'Henna artistry applied by hand' },
  { src: '/salon/gallery/treatment-suite.jpg', title: 'A private treatment suite' },
  { src: '/salon/gallery/gold-basins.jpg', title: 'Hammered gold pedicure basins' },
  { src: '/salon/gallery/threading-brows.jpg', title: 'Brow shaping by threading' },
  { src: '/salon/gallery/moroccan-bath-ritual.jpg', title: 'Preparing the Moroccan bath ritual' },
  { src: '/salon/gallery/facial-trolley.jpg', title: 'A facial trolley prepared before a treatment' },
  { src: '/salon/gallery/pedicure-window.jpg', title: 'The pedicure lounge beside the window' },
]

const ritual = [
  { src: '/salon/ritual/bath-preparation.jpg', title: 'The bath slab prepared with candles and fresh towels' },
  { src: '/salon/ritual/copper-bowl-pour.jpg', title: 'Warm water poured from a brass jug into a copper bowl' },
  { src: '/salon/ritual/black-soap.jpg', title: 'Traditional black soap ready for the cleanse' },
  { src: '/salon/ritual/exfoliation-glove.jpg', title: 'Exfoliation with a kessa glove' },
  { src: '/salon/ritual/mint-tea-service.jpg', title: 'Mint tea and a warm towel to close the ritual' },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.2 3h3l1.5 4.2-2 1.6a15 15 0 0 0 5.5 5.5l1.6-2L21 13.8v3c0 2.3-1.9 4.2-4.2 4.2C9.2 20.5 3.5 14.8 3 7.2 3 4.9 4.9 3 7.2 3Z" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v15M6 13.5l6 6 6-6" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3 6 9 6.5L21 6" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Zahrat Al Batul home">
          <img src="/salon/logo.png" alt="" />
          <span>
            <strong>Zahrat Al Batul</strong>
            <small>Ladies Beauty Salon</small>
          </span>
        </a>

        <button
          className="menu-button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Our space</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
          <a href="#map" onClick={closeMenu}>Visit us</a>
          <a className="nav-cta" href="https://wa.me/971551259777" target="_blank" rel="noreferrer">
            Book on WhatsApp <ArrowIcon />
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-bg">
          <img src="/salon/gallery/precision-haircut.jpg" alt="" />
        </div>

        <div className="hero-copy">
          <p className="eyebrow"><span /> Zahrat Al Batul · Baniyas East</p>
          <h1>Where beauty<br /><em>meets care.</em></h1>
          <p className="hero-lead">
            A calm, women-only space for hair, skin, nails and time-honoured beauty
            rituals in the heart of Abu Dhabi.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/971551259777" target="_blank" rel="noreferrer">
              Book an appointment
            </a>
            <a className="button button-quiet" href="#services">Explore services</a>
          </div>

          <ul className="hero-points">
            <li><i />Ladies only</li>
            <li><i />Open 7 days</li>
            <li><i />Experienced therapists</li>
            <li><i />10 AM – 9:30 PM</li>
          </ul>
        </div>

        <a className="scroll-cue" href="#services" aria-label="Scroll to services">
          <ChevronDownIcon />
        </a>
      </section>

      <section className="quick-info" aria-label="Salon highlights">
        <div><strong>Women only</strong><span>A private ladies beauty salon</span></div>
        <div><strong>Open 7 days</strong><span>Appointments and walk-ins welcome</span></div>
        <div><strong>One destination</strong><span>Hair, skin, nails and body care</span></div>
        <div><strong>Baniyas East</strong><span>Convenient Abu Dhabi location</span></div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark"><span /> The beauty menu</p>
            <h2>Everything you need<br />to feel <em>your best.</em></h2>
          </div>
          <p>From a quick refresh to a full day of care, choose your ritual and let our team take care of the rest.</p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.name}>
              <div className="service-number">0{index + 1}</div>
              <span className="service-icon">{service.icon}</span>
              <h3>{service.name}</h3>
              <p>{service.detail}</p>
              <ul>
                {service.treatments.map((treatment) => <li key={treatment}>{treatment}</li>)}
              </ul>
              <a href="https://wa.me/971551259777" target="_blank" rel="noreferrer" aria-label={`Enquire about ${service.name}`}>
                Enquire <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
        <p className="service-list">
          Facial <i /> Hydra facial <i /> Waxing <i /> Threading <i /> Hair cuts <i /> Hair colour <i />
          Hair spa <i /> Pedicure <i /> Manicure <i /> Nail extension
        </p>
      </section>

      <section className="about-section" id="about">
        <div className="about-image">
          <img src="/salon/reception.jpeg" alt="The welcoming reception at Zahrat Al Batul salon" />
          <div className="about-badge"><strong>Every day</strong><span>10 AM — 9:30 PM</span></div>
        </div>
        <div className="about-copy">
          <p className="eyebrow dark"><span /> About our salon</p>
          <h2>Beauty care that feels<br /><em>warm and personal.</em></h2>
          <p>
            Zahrat Al Batul is a ladies beauty salon in Baniyas East, Abu Dhabi. We bring
            essential beauty services together in a relaxed environment where every guest can
            feel comfortable, cared for and beautifully herself.
          </p>
          <div className="values-grid">
            <div><b>01</b><strong>Comfort first</strong><span>A welcoming, women-only setting for your personal care.</span></div>
            <div><b>02</b><strong>Complete care</strong><span>Multiple beauty services conveniently available in one salon.</span></div>
            <div><b>03</b><strong>Easy booking</strong><span>Speak directly with our team by WhatsApp or phone.</span></div>
            <div><b>04</b><strong>Open daily</strong><span>Flexible hours from Monday through Sunday.</span></div>
          </div>
        </div>
      </section>

      <section className="gallery-section" id="experience">
        <div className="gallery-head">
          <div>
            <div className="label-row">
              <span className="editorial-rule" />
              <span className="section-label">Gallery</span>
            </div>
            <h2>Our space</h2>
            <p>
              Step away from the pace of the city. Our intimate salon pairs warm hospitality
              with dedicated spaces for every treatment, so your experience feels effortless from
              arrival to finish.
            </p>
            <div className="gallery-stat">
              <strong>7 days</strong>
              <span>of beauty care<br />every week</span>
            </div>
          </div>
          <a
            className="insta-link"
            href="https://www.instagram.com/zahrat_al_batul_beauty_center"
            target="_blank"
            rel="noreferrer"
          >
            <InstagramIcon />
            <div>
              <strong>View Instagram</strong>
              <small>@zahrat_al_batul_beauty_center</small>
            </div>
          </a>
        </div>

        <div className="gallery-masonry">
          {gallery.map((image) => (
            <figure key={image.src}>
              <img src={image.src} alt={image.title} loading="lazy" />
            </figure>
          ))}
        </div>

        <div className="gallery-cta-wrap">
          <a
            className="gallery-cta"
            href="https://www.instagram.com/zahrat_al_batul_beauty_center"
            target="_blank"
            rel="noreferrer"
          >
            <InstagramIcon /> Follow our work
          </a>
        </div>
      </section>

      <section className="ritual-section">
        <div className="ritual-gallery">
          {ritual.map((shot, i) => (
            <figure key={shot.src}>
              <img src={shot.src} alt={shot.title} loading="lazy" />
              {i === 0 && <figcaption>Signature experience</figcaption>}
            </figure>
          ))}
        </div>
        <div className="ritual-copy">
          <p className="eyebrow dark"><span /> Moroccan bath</p>
          <h2>A ritual of<br /><em>renewal.</em></h2>
          <p>
            Unwind with a traditional cleansing ritual designed to leave your skin beautifully
            soft and your body deeply refreshed.
          </p>
          <a className="text-link" href="https://wa.me/971551259777?text=Hello%2C%20I%20would%20like%20to%20book%20a%20Moroccan%20Bath" target="_blank" rel="noreferrer">
            Book this experience <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="booking-section" id="faq">
        <div className="booking-heading">
          <p className="eyebrow dark"><span /> Plan your visit</p>
          <h2>Simple to book.<br /><em>Easy to enjoy.</em></h2>
        </div>
        <div className="booking-steps">
          <article><span>01</span><h3>Choose your service</h3><p>Explore the beauty menu and select the treatment you would like.</p></article>
          <article><span>02</span><h3>Message our team</h3><p>Send your preferred date and time through WhatsApp, or call us directly.</p></article>
          <article><span>03</span><h3>Visit and unwind</h3><p>Come to our Baniyas East salon and let our team take care of you.</p></article>
        </div>
        <div className="faq-wrap">
          <div>
            <p className="eyebrow dark"><span /> Good to know</p>
            <h3>Frequently asked questions</h3>
            <p>Need anything else? Our team is happy to help on WhatsApp.</p>
          </div>
          <div className="faq-list">
            <details>
              <summary>Do I need an appointment?<span>＋</span></summary>
              <p>Walk-ins are welcome, but contacting us before your visit is the best way to secure your preferred time.</p>
            </details>
            <details>
              <summary>What are your opening hours?<span>＋</span></summary>
              <p>We are open Monday to Sunday from 10:00 AM until 9:30 PM.</p>
            </details>
            <details>
              <summary>How can I ask about prices?<span>＋</span></summary>
              <p>Message us on WhatsApp with the service you are interested in and our team will share the latest details.</p>
            </details>
            <details>
              <summary>Where is the salon located?<span>＋</span></summary>
              <p>We are on Muwaiji Street, Street No. 5, Baniyas East, Abu Dhabi. Use the Google Maps link below for directions.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-card">
          <div className="contact-intro">
            <p className="eyebrow"><span /> Visit Zahrat Al Batul</p>
            <h2>Your next beauty<br />moment is <em>waiting.</em></h2>
            <p>Walk in or message us to reserve a time that suits you.</p>
            <div className="contact-actions">
              <a className="button button-light" href="https://wa.me/971551259777" target="_blank" rel="noreferrer">WhatsApp us <ArrowIcon /></a>
              <a className="round-button" href="tel:+97126752595" aria-label="Call the salon"><PhoneIcon /></a>
            </div>
          </div>
          <div className="contact-details">
            <div>
              <span className="detail-icon"><PinIcon /></span>
              <p><small>Our address</small>Muwaiji Street, Street No. 5<br />Baniyas East, Abu Dhabi, UAE</p>
            </div>
            <div>
              <span className="detail-icon"><ClockIcon /></span>
              <p><small>Opening hours</small>Monday — Sunday<br />10:00 AM — 9:30 PM</p>
            </div>
            <div>
              <span className="detail-icon"><PhoneIcon /></span>
              <p><small>Call or WhatsApp</small><a href="tel:+971551259777">+971 55 125 9777</a><br /><a href="tel:+97126752595">+971 2 675 2595</a></p>
            </div>
            <a className="map-link" href="https://maps.app.goo.gl/iMsZke818iF5zLQR8" target="_blank" rel="noreferrer">
              Open in Google Maps <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="map-section" id="map">
        <div className="map-head">
          <div className="label-row">
            <span className="editorial-rule" />
            <span className="section-label">Find us</span>
          </div>
          <h2>Visit the salon</h2>
          <p>
            We are a short drive from the heart of Baniyas East. Tap the map for
            turn-by-turn directions, or call ahead and we will hold your slot.
          </p>
        </div>

        <div className="map-layout">
          <div className="map-frame">
            <iframe
              title="Map showing Zahrat Al Batul Beauty Center in Baniyas East, Abu Dhabi"
              src="https://www.google.com/maps?q=Zahrat%20Al%20Batul%20Beauty%20Center%2C%20Muwaiji%20Street%2C%20Baniyas%20East%2C%20Abu%20Dhabi&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="map-card">
            <h3>Zahrat Al Batul</h3>

            <div className="map-row">
              <span className="mc-pin"><PinIcon /></span>
              <div>
                <small>Address</small>
                <p>
                  Muwaiji Street, Street No. 5,<br />
                  Baniyas East, Abu Dhabi, UAE
                </p>
              </div>
            </div>

            <div className="map-row">
              <span className="mc-clock"><ClockIcon /></span>
              <div>
                <small>Opening hours</small>
                <p>Monday — Sunday<br />10:00 AM — 9:30 PM</p>
              </div>
            </div>

            <div className="map-row">
              <span className="mc-phone"><PhoneIcon /></span>
              <div>
                <small>Call or WhatsApp</small>
                <p>
                  <a href="tel:+971551259777">+971 55 125 9777</a><br />
                  <a href="tel:+97126752595">+971 2 675 2595</a>
                </p>
              </div>
            </div>

            <a
              className="button button-primary"
              href="https://maps.app.goo.gl/iMsZke818iF5zLQR8"
              target="_blank"
              rel="noreferrer"
            >
              Get directions <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-inner">
          <div className="footer-accent" />

          <div className="footer-cols">
            <div className="footer-col">
              <a className="footer-brand" href="#home">
                <img src="/salon/logo.png" alt="" />
                <span>
                  <strong>Zahrat Al Batul</strong>
                  <small>Ladies Beauty Salon</small>
                </span>
              </a>
              <p>
                A calm, women-only salon in Baniyas East offering hair, skin, nail and
                time-honoured beauty care.
              </p>
              <div className="footer-socials">
                <a
                  className="social-rose"
                  href="https://www.instagram.com/zahrat_al_batul_beauty_center"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  className="social-teal"
                  href="https://www.facebook.com/share/1K7qMMCDgx/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
              </div>
            </div>

            <div className="footer-col footer-links">
              <h3 className="fc-gold">Quick Links</h3>
              <ul>
                <li><a href="#services">Services</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#experience">Our space</a></li>
                <li><a href="#faq">FAQs</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#map">Find us</a></li>
              </ul>
            </div>

            <div className="footer-col footer-contact">
              <h3 className="fc-teal">Contact</h3>
              <ul>
                <li><a href="tel:+971551259777"><PhoneIcon /> +971 55 125 9777</a></li>
                <li><a href="tel:+97126752595"><PhoneIcon /> +971 2 675 2595</a></li>
                <li>
                  <a href="https://wa.me/971551259777" target="_blank" rel="noreferrer">
                    <MailIcon /> Book on WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="fc-terra">Visit Us</h3>
              <a
                className="footer-address"
                href="https://maps.app.goo.gl/iMsZke818iF5zLQR8"
                target="_blank"
                rel="noreferrer"
              >
                <PinIcon />
                <span>
                  Muwaiji Street, Street No. 5,<br />
                  Baniyas East,<br />
                  Abu Dhabi, UAE
                </span>
              </a>
              <p className="footer-hours">Monday – Sunday · 10:00 AM – 9:30 PM</p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Zahrat Al Batul Beauty Center. All rights reserved.</p>
            <p>Ladies beauty salon · Abu Dhabi</p>
          </div>
        </div>
      </footer>

      <a className="floating-whatsapp" href="https://wa.me/971551259777" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <span>WhatsApp</span>
        <span className="whatsapp-icon"><img src="/salon/whatsapp.svg" alt="" /></span>
      </a>
    </main>
  )
}
