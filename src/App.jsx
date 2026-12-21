import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight, Heart, HandHeart, GraduationCap, Stethoscope, Utensils,
  Droplets, Users, Menu, X, ChevronRight, MapPin, Phone, Mail,
  Instagram, Facebook, Youtube, CheckCircle2, Send, Sparkles
} from 'lucide-react';

const photo = (id, width=900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const activities = [
  { title: 'Food for every family', category: 'Food support', tag: 'Nourishment', image: photo('photo-1488521787991-ed7bbaae773c'), desc: 'Sharing nourishing meals and essential groceries with families facing difficult times.' },
  { title: 'Learning without limits', category: 'Education', tag: 'Education', image: photo('photo-1509062522246-3755977927d7'), desc: 'Helping children access learning resources, school supplies and brighter opportunities.' },
  { title: 'Care that reaches everyone', category: 'Healthcare', tag: 'Healthcare', image: photo('photo-1576091160399-112ba8d25d1d'), desc: 'Supporting community health through awareness, check-ups and access to care.' },
  { title: 'Warmth in every season', category: 'Community care', tag: 'Community care', image: photo('photo-1489493585363-d69421e0edd3'), desc: 'Providing clothing, blankets and everyday essentials to people who need them.' },
  { title: 'Clean water, healthier lives', category: 'Community care', tag: 'Clean water', image: photo('photo-1548839140-29a749e1cf4d'), desc: 'Promoting access to safe drinking water and better community hygiene.' },
  { title: 'Stronger together', category: 'Community care', tag: 'Community care', image: photo('photo-1559027615-cd4628902d4a'), desc: 'Bringing volunteers and neighbours together to create lasting local change.' },
];

const categories = ['All activities', 'Food support', 'Education', 'Healthcare', 'Community care'];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All activities');
  const [selected, setSelected] = useState(null);
  const [sent, setSent] = useState(false);
  const filtered = useMemo(() => activeCategory === 'All activities' ? activities : activities.filter(a => a.category === activeCategory), [activeCategory]);

  const closeMenu = () => setMenuOpen(false);
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); closeMenu(); };

  const submitContact = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Website enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nMessage: ${data.get('message')}`);
    window.location.href = `mailto:hello@divinehandfoundation.org?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="site-shell">
      <div className="topline"><span>Small acts. Lasting change.</span><span className="topline-right"><MapPin size={13}/> Serving communities with compassion</span></div>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Divine Hand Foundation home">
  <span className="brand-mark">
    <img src="/logo.jpg" alt="Divine Hand Foundation" />
  </span>
  <span className="brand-copy">
    <strong>DIVINE HAND</strong>
    <small>FOUNDATION</small>
  </span>
</a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About us</a>
          <a href="#work" onClick={closeMenu}>Our work</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <button className="nav-donate" onClick={() => scrollTo('donate')}>Donate <ArrowUpRight size={16}/></button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow light"><span/> COMPASSION IN ACTION</div>
            <h1>A little help.<br/><em>A lot of hope.</em></h1>
            <p>We believe every person deserves dignity, care and the chance to build a better tomorrow. Let’s make that possible, together.</p>
            <div className="hero-actions">
              <button className="button button-lime" onClick={() => scrollTo('work')}>Explore our work <ArrowUpRight size={17}/></button>
              <button className="text-link light-link" onClick={() => scrollTo('about')}>Our story <ChevronRight size={17}/></button>
            </div>
            <div className="hero-note"><span className="note-line"/> Every helping hand matters.</div>
          </div>
          <div className="hero-stamp"><Heart size={17} fill="currentColor"/><span>GIVE<br/>WITH<br/>HEART</span></div>
        </section>

        <section className="intro-strip">
          <div className="intro-label">OUR BELIEF</div>
          <p>When we care for one another, <strong>communities grow stronger.</strong></p>
          <button className="round-arrow" onClick={() => scrollTo('about')} aria-label="Read about us"><ArrowUpRight/></button>
        </section>

        <section className="section about-section" id="about">
          <div className="about-photo-wrap">
            <img src={photo('photo-1469571486292-0ba58a3f068b', 1000)} alt="Volunteers coming together to help their community"/>
            <div className="photo-caption"><Sparkles size={17}/><span>Kindness is a powerful beginning.</span></div>
          </div>
          <div className="about-copy">
            <div className="eyebrow"><span/> WHO WE ARE</div>
            <h2>Hands that serve.<br/><em>Hearts that care.</em></h2>
            <p className="lead">Divine Hand Foundation is built on a simple belief: meaningful change begins when people choose to care.</p>
            <p>We aim to bring people together to support children, families, older people and communities through practical acts of kindness. From food and education to health and essential care, every effort begins with listening and respect.</p>
            <button className="button button-dark" onClick={() => scrollTo('contact')}>Get to know us <ArrowUpRight size={17}/></button>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section section-inner">
            <div className="section-heading">
              <div><div className="eyebrow"><span/> WHAT WE DO</div><h2>Care that makes<br/><em>a difference.</em></h2></div>
              <p>We focus on practical support that meets real needs and helps people move forward with confidence.</p>
            </div>
            <div className="focus-grid">
              <article className="focus-card"><span className="focus-icon"><Utensils/></span><h3>Food & essentials</h3><p>Sharing meals, groceries, clothing and daily necessities with families.</p></article>
              <article className="focus-card"><span className="focus-icon"><GraduationCap/></span><h3>Education support</h3><p>Encouraging children through learning materials and educational support.</p></article>
              <article className="focus-card"><span className="focus-icon"><Stethoscope/></span><h3>Health & wellbeing</h3><p>Promoting awareness, community health initiatives and access to care.</p></article>
              <article className="focus-card"><span className="focus-icon"><HandHeart/></span><h3>Community care</h3><p>Standing beside older people, vulnerable families and neighbours in need.</p></article>
            </div>
          </div>
        </section>

        <section className="gallery-section section" id="gallery">
          <div className="section-heading gallery-heading">
            <div><div className="eyebrow"><span/> MOMENTS OF KINDNESS</div><h2>Our work, <em>in action.</em></h2></div>
            <p>Every photograph tells a story of people showing up for one another. These sample images can be replaced with your foundation’s real activity photos.</p>
          </div>
          <div className="filters" role="group" aria-label="Filter gallery">
            {categories.map(c => <button key={c} className={activeCategory === c ? 'filter active' : 'filter'} onClick={() => setActiveCategory(c)}>{c}</button>)}
          </div>
          <div className="gallery-grid">
            {filtered.map((item, i) => <button className={`gallery-card gallery-card-${i % 3}`} key={item.title} onClick={() => setSelected(item)}>
              <img src={item.image} alt={item.title}/>
              <span className="gallery-overlay"><span className="gallery-tag">{item.tag}</span><strong>{item.title}</strong><span className="gallery-open"><ArrowUpRight size={19}/></span></span>
            </button>)}
          </div>
          {filtered.length === 0 && <p className="empty-state">More stories coming soon.</p>}
        </section>

        <section className="quote-band">
          <div className="quote-mark">“</div>
          <blockquote>Alone we can do so little;<br/>together we can do so much.</blockquote>
          <span className="quote-rule"/>
          <span className="quote-credit">THE POWER OF COMMUNITY</span>
        </section>

        <section className="donate-section" id="donate">
          <div className="donate-image"/>
          <div className="donate-content">
            <div className="eyebrow light"><span/> BE PART OF THE CHANGE</div>
            <h2>Your kindness<br/>can <em>open doors.</em></h2>
            <p>Your time, skills, encouragement or contribution can help create meaningful opportunities. Join us in building a kinder community.</p>
            <div className="donate-actions">
              <a className="button button-lime" href="#contact">Become a volunteer <ArrowUpRight size={17}/></a>
              <a className="donate-outline" href="#contact">Ask about donating <ChevronRight size={17}/></a>
            </div>
            <small className="donate-note">Donation details will be published here once the foundation’s verified payment information is available.</small>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="contact-intro">
            <div className="eyebrow"><span/> LET’S CONNECT</div>
            <h2>Good things<br/>start with <em>hello.</em></h2>
            <p>Want to volunteer, partner with us or learn more about our work? We’d love to hear from you.</p>
            <div className="contact-details">
              <div><span className="contact-icon"><Mail size={18}/></span><span><small>EMAIL</small><strong>hello@divinehandfoundation.org</strong></span></div>
              <div><span className="contact-icon"><Phone size={18}/></span><span><small>PHONE</small><strong>Add your official phone number</strong></span></div>
              <div><span className="contact-icon"><MapPin size={18}/></span><span><small>LOCATION</small><strong>Add your foundation address</strong></span></div>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <h3>Send us a message</h3>
            <p>Tell us how we can help or how you’d like to get involved.</p>
            <label>Your name<input name="name" placeholder="Enter your name" required/></label>
            <label>Email address<input name="email" type="email" placeholder="you@example.com" required/></label>
            <label>Your message<textarea name="message" rows="4" placeholder="Write your message..." required/></label>
            <button className="button button-dark submit-button" type="submit">Send message <Send size={16}/></button>
            {sent && <span className="form-hint"><CheckCircle2 size={15}/> Your email app should open with your message ready to send.</span>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a className="brand brand-footer" href="#home"><span className="brand-mark"><HandHeart size={25}/></span><span className="brand-copy"><strong>DIVINE HAND</strong><small>FOUNDATION</small></span></a>
          <p>Compassion in action.<br/>Hope in every helping hand.</p>
          <div className="socials"><a href="#contact" aria-label="Facebook"><Facebook/></a><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="YouTube"><Youtube/></a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Divine Hand Foundation. All rights reserved.</span><span>Made with care <Heart size={13} fill="currentColor"/></span></div>
      </footer>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)} role="presentation"><div className="gallery-modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X/></button><img src={selected.image} alt={selected.title}/><div className="modal-copy"><span className="gallery-tag">{selected.tag}</span><h3>{selected.title}</h3><p>{selected.desc}</p></div></div></div>}
    </div>
  );
}

export default App;
