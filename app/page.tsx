'use client';

import { FormEvent, useState } from 'react';
import { siteConfig } from '@/site-config';

const photos = {
  hero: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=88',
  kitchen: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
  wardrobe: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85',
  detail: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
  project1: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=85',
  project2: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85',
  project3: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
};

const navItems = [
  ['Kitchens', '#kitchens'], ['Wardrobes', '#wardrobes'], ['Projects', '#projects'], ['About', '#about'], ['Contact', '#contact'],
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

function BrandMark() {
  return <span className="brand-lockup"><svg className="brand-symbol" viewBox="0 0 54 42" role="img" aria-label="SE monogram"><path d="M3 3h22v6H10v9h14v6H10v9h15v6H3z" fill="currentColor"/><path d="M31 3h20v6H38v9h13v6H38v9h13v6H31z" fill="currentColor"/><path d="M27 3v36" stroke="currentColor" strokeWidth="1" opacity=".45"/></svg><span className="brand-type"><span className="brand-name">SIRAVI</span><span className="brand-sub">ENGINEERING</span></span></span>;
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const phone = String(form.get('phone') || '').trim();
    const requirement = String(form.get('requirement') || '').trim();
    if (!name || !phone || !requirement) {
      setFormMessage('Please complete all fields before submitting.');
      return;
    }
    if (!siteConfig.email) {
      setFormMessage('Your enquiry is ready. Add Siravi Engineering’s business email in src/site-config.ts to activate email submission.');
      return;
    }
    const subject = encodeURIComponent(`Website enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nRequirement: ${requirement}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setFormMessage('Your email app should open with the enquiry prepared.');
  }

  const whatsappHref = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Hello Siravi Engineering, I would like to enquire about a stainless steel kitchen/wardrobe.')}`
    : '#contact';

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Siravi Engineering home">
          <BrandMark />
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'CLOSE −' : 'MENU +'}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Start a project <Arrow /></a>
        </nav>
      </header>

      <section className="hero" id="top" style={{ backgroundImage: `linear-gradient(90deg, rgba(14,16,16,.76) 0%, rgba(14,16,16,.36) 48%, rgba(14,16,16,.12) 100%), url(${photos.hero})` }}>
        <div className="hero-content">
          <p className="eyebrow light">BENGALURU · STAINLESS STEEL INTERIORS</p>
          <h1>Precision in steel.<br /><em>Made for living.</em></h1>
          <p className="hero-copy">Stainless steel kitchens and wardrobe systems, designed, supplied and installed for contemporary Bengaluru homes.</p>
          <div className="hero-actions"><a className="button button-light" href="#projects">Explore our work <Arrow /></a><a className="text-link light-link" href="#contact">Talk to our team <Arrow /></a></div>
        </div>
        <div className="hero-foot"><span>01 / 04</span><span>DESIGN · SUPPLY · INSTALLATION</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro section-pad">
        <div className="section-kicker">01 — THE SIRAVI APPROACH</div>
        <div className="intro-grid">
          <h2>Where thoughtful design meets <em>lasting material.</em></h2>
          <div className="intro-text"><p>At Siravi Engineering, we create stainless steel kitchen and wardrobe solutions for contemporary homes. From the first design conversation to supply and installation, every detail is considered around your space, your needs and the way you live.</p><a className="under-link" href="#about">Discover Siravi <Arrow /></a></div>
        </div>
      </section>

      <section className="offerings section-pad" id="kitchens">
        <div className="section-heading"><div><div className="section-kicker">02 — WHAT WE CREATE</div><h2>Made for the way<br /><em>you live.</em></h2></div><p>Purposeful storage. Considered finishes. Clean, confident forms.</p></div>
        <div className="offering-grid">
          <a className="offering-card kitchen-card" href="#contact" style={{ backgroundImage: `linear-gradient(0deg,rgba(0,0,0,.58),transparent 65%),url(${photos.kitchen})` }}><span className="card-number">01 / KITCHENS</span><span className="offering-bottom"><span><strong>Stainless steel<br />kitchens</strong><small>Built around your home and routine.</small></span><span className="round-arrow"><Arrow /></span></span></a>
          <a className="offering-card wardrobe-card" id="wardrobes" href="#contact" style={{ backgroundImage: `linear-gradient(0deg,rgba(0,0,0,.58),transparent 65%),url(${photos.wardrobe})` }}><span className="card-number">02 / WARDROBES</span><span className="offering-bottom"><span><strong>Wardrobes &<br />storage systems</strong><small>Order, access and detail in balance.</small></span><span className="round-arrow"><Arrow /></span></span></a>
        </div>
      </section>

      <section className="material-band">
        <div className="material-image" style={{ backgroundImage: `url(${photos.detail})` }} />
        <div className="material-copy"><div className="section-kicker light">03 — THE MATERIAL</div><h2>Strength in material.<br /><em>Precision in detail.</em></h2><p>Stainless steel offers a durable, hygienic and versatile foundation for modern interiors. We bring the material to life through thoughtful layouts, refined finishes and precise installation.</p><a className="under-link light-link" href="#contact">Explore possibilities <Arrow /></a></div>
      </section>

      <section className="projects section-pad" id="projects">
        <div className="section-heading"><div><div className="section-kicker">04 — SELECTED WORK</div><h2>Spaces that speak<br /><em>for themselves.</em></h2></div><p>A growing collection of spaces, details and ideas from Siravi Engineering.</p></div>
        <div className="project-grid">
          <article className="project project-large"><div className="project-image" style={{ backgroundImage: `url(${photos.project1})` }}><span className="image-label">PROJECT IMAGE PLACEHOLDER</span></div><div className="project-meta"><div><h3>Kitchen project</h3><p>Bengaluru · Residential</p></div><span>01 / 03</span></div></article>
          <article className="project project-small"><div className="project-image" style={{ backgroundImage: `url(${photos.project2})` }}><span className="image-label">PROJECT IMAGE PLACEHOLDER</span></div><div className="project-meta"><div><h3>Wardrobe project</h3><p>Residential · Custom storage</p></div><span>02 / 03</span></div></article>
          <article className="project project-small"><div className="project-image" style={{ backgroundImage: `url(${photos.project3})` }}><span className="image-label">PROJECT IMAGE PLACEHOLDER</span></div><div className="project-meta"><div><h3>Interior details</h3><p>Materials · Finishes</p></div><span>03 / 03</span></div></article>
        </div>
        <p className="portfolio-note">These are temporary visual placeholders, not representations of completed Siravi projects. We will replace them with your approved project photographs.</p>
      </section>

      <section className="process section-pad">
        <div className="section-kicker">05 — FROM IDEA TO INSTALLATION</div><h2>A clear process.<br /><em>Considered at every step.</em></h2>
        <div className="process-grid"><div><span>01</span><h3>Understand</h3><p>We learn about your space, preferences, storage needs and project requirements.</p></div><div><span>02</span><h3>Design</h3><p>We develop a solution around the layout, materials, finishes and practical details.</p></div><div><span>03</span><h3>Supply</h3><p>Approved components and materials are coordinated for your project.</p></div><div><span>04</span><h3>Install</h3><p>Our installation process brings the design together in your home.</p></div></div>
      </section>

      <section className="about section-pad" id="about"><div className="about-left"><div className="section-kicker">06 — ABOUT SIRAVI</div><h2>Engineered with care.<br /><em>Made for everyday life.</em></h2></div><div className="about-right"><p>Siravi Engineering is a Bengaluru-based provider of stainless steel kitchen and wardrobe solutions for residential spaces. We bring design, supply and installation together to help homeowners create interiors that feel considered, functional and enduring.</p><p>Our focus is on understanding each home and delivering a solution that respects its architecture, available space and the people who use it.</p><a className="under-link" href="#contact">Start a conversation <Arrow /></a></div></section>

      <section className="contact section-pad" id="contact"><div className="contact-copy"><div className="section-kicker light">07 — YOUR PROJECT STARTS HERE</div><h2>Have a space<br />in mind? <em>Let's talk.</em></h2><p>Tell us a little about your kitchen or wardrobe requirement. Our team can take it from there.</p><div className="contact-location"><span>BASED IN</span><strong>{siteConfig.location}</strong></div><a className="button button-light" href={whatsappHref} target={siteConfig.whatsappNumber ? '_blank' : undefined} rel="noreferrer">{siteConfig.whatsappNumber ? 'Chat on WhatsApp' : 'Send an enquiry'} <Arrow /></a></div>
        <form className="enquiry-form" onSubmit={handleSubmit}><label>Your name<input name="name" placeholder="Name" required /></label><label>Phone number<input name="phone" type="tel" placeholder="+91" required /></label><label>I'm interested in<select name="requirement" defaultValue=""><option value="" disabled>Select a service</option><option>Stainless steel kitchen</option><option>Wardrobe / storage system</option><option>Kitchen and wardrobe</option><option>Other residential requirement</option></select></label><button className="form-submit" type="submit">Prepare enquiry <Arrow /></button>{formMessage && <p className="form-message" role="status">{formMessage}</p>}</form>
      </section>

      <footer className="site-footer"><a className="brand footer-brand" href="#top"><BrandMark /></a><p>Stainless steel kitchens & wardrobes.<br />Designed for living.</p><div className="footer-links"><a href="#kitchens">Kitchens</a><a href="#wardrobes">Wardrobes</a><a href="#projects">Projects</a><a href="#about">About</a><a href="#contact">Contact</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Siravi Engineering</span><span>{siteConfig.location}</span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
