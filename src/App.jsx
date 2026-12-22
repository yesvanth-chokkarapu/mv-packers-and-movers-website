import React, { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Bike, Box, Check,
  ChevronRight, Clock3, MapPin, Menu, MessageCircle, MoveUpRight,
  Package, Phone, ShieldCheck, Truck, X
} from 'lucide-react';

const PHONE = '9032485565';
const WA = '919032485565';
const ADDRESS = 'Plot No. 546, Rock Town Colony Road, Sri Laxmi Nagar Colony, Sai Harsa Residency, Rock Town, L.B. Nagar, Hyderabad, Telangana 500068';
const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('MV Packers and Movers, ' + ADDRESS);
const waLink = `https://wa.me/${WA}?text=${encodeURIComponent('Hello MV Packers and Movers, I would like to enquire about a move.')}`;

const slides = [
  { tag: 'MOVING STARTS WITH A BETTER PLAN', title: <>A NEW PLACE.<br/><i>A FRESH START.</i></>, copy: 'From your first packed carton to the final delivery, let’s make the move feel simpler.', image: '/hero-moving.jpeg', cta: 'Plan your move' },
  { tag: 'HYDERABAD TO DESTINATIONS ACROSS INDIA', title: <>GO FURTHER.<br/><i>MOVE EASIER.</i></>, copy: 'Household shifting, packing support and long-distance moving enquiries — all in one place.', image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1800&q=85', cta: 'Explore routes' },
  { tag: 'TWO-WHEELER RELOCATION', title: <>YOUR BIKE.<br/><i>ITS NEXT ROAD.</i></>, copy: 'Need to move your two-wheeler to another city? Talk to our team about your route.', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1800&q=85', cta: 'Ask about bike shifting' }
];

const services = [
  { no: '01', icon: Package, title: 'Home relocation', desc: 'A planned move for your household belongings, furniture and everyday essentials.', detail: 'Discuss packing, loading, transport and delivery requirements for your home move.', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80' },
  { no: '02', icon: Box, title: 'Packing support', desc: 'Packing assistance for cartons, appliances, furniture and other household items.', detail: 'Tell us what needs packing and where it needs to go. We can discuss the right support.', image: 'https://images.unsplash.com/photo-1607166452427-7e4477079cb9?auto=format&fit=crop&w=1000&q=80' },
  { no: '03', icon: Truck, title: 'Loading & unloading', desc: 'Moving-day support at pickup and destination, coordinated around your requirements.', detail: 'Share access details, item sizes and both locations when requesting a quote.', image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80' },
  { no: '04', icon: Bike, title: 'Bike transportation', desc: 'Enquire about shifting your two-wheeler from Hyderabad to another destination.', detail: 'Confirm the destination, preferred date and bike details with the team before booking.', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80' }
];
const destinations = ['Vijayawada','Rajahmundry','Visakhapatnam','Odisha','Puducherry','Chennai','Coimbatore','Mumbai','Pune','Kerala'];
const reviews = [
  'Positive feedback about careful packing and loading of household items.',
  'Customers have highlighted affordable pricing and helpful staff behaviour.',
  'Review examples also mention moving support on Hyderabad-to-Pune and Chennai routes.'
];
const steps = [ ['01','Tell us about your move','Share your pickup city, destination and what needs to be moved.'], ['02','Discuss the details','Confirm the route, schedule, service requirements and quote with the team.'], ['03','Prepare for moving day','Coordinate the packing, loading and transportation arrangements.'], ['04','Reach your destination','Stay connected with the team through your move.'] ];

export default function App() {
  const [slide, setSlide] = useState(0);
  const [service, setService] = useState(0);
  const [review, setReview] = useState(0);
  const [menu, setMenu] = useState(false);
  const [form, setForm] = useState({ name:'', phone:'', service:'House Shifting', from:'Hyderabad', to:'', date:'', details:'' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setSlide(s => (s + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const message = [
      'Hello MV Packers and Movers, I would like a moving quote.',
      `Name: ${form.name}`, `Phone: ${form.phone}`, `Service: ${form.service}`,
      `Moving from: ${form.from}`, `Moving to: ${form.to}`,
      `Preferred date: ${form.date || 'Not decided'}`, `Details: ${form.details || 'None'}`
    ].join('\n');
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };
  const closeMenu = () => setMenu(false);
  const active = slides[slide];

  return <>
    <div className="announcement"><div className="shell announce-inner"><span><i className="live-dot"/> BASED IN HYDERABAD <b>·</b> MOVING ENQUIRIES ACROSS INDIA</span><a href={`tel:${PHONE}`}><Phone size={13}/> +91 {PHONE}</a></div></div>
    <header className="site-header"><div className="shell nav-wrap">
<a className="logo" href="#top" onClick={closeMenu}><img src="/MV%20Packers%20and%20Movers%20Logo.png" alt="MV Packers and Movers" style={{ height: '60px', width: 'auto', objectFit: 'contain' }}/></a>      
      <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button>
      <nav className={menu ? 'nav-links opened' : 'nav-links'}>
        <a href="#services" onClick={closeMenu}>What we move</a><a href="#journey" onClick={closeMenu}>Our process</a><a href="#destinations" onClick={closeMenu}>Destinations</a><a href="#about" onClick={closeMenu}>About</a><a className="nav-cta" href="#contact" onClick={closeMenu}>Get a quote <MoveUpRight size={15}/></a>
      </nav>
    </div></header>

    <main id="top">
      <section className="hero-slider" style={{'--hero-image': `url("${active.image}")`}}>
        <div className="hero-shade"/><div className="shell hero-content">
          <div className="hero-kicker"><span className="kicker-line"/>{active.tag}</div>
          <h1 key={slide}>{active.title}</h1>
          <p key={`copy-${slide}`}>{active.copy}</p>
          <div className="hero-actions"><a className="button button-accent" href={slide === 1 ? '#destinations' : '#contact'}>{active.cta} <ArrowUpRight size={17}/></a><a className="button button-outline" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Chat on WhatsApp</a></div>
          <div className="slider-controls"><div className="slide-count"><b>0{slide + 1}</b><span>/ 0{slides.length}</span></div><div className="slide-progress">{slides.map((s,i)=><button key={s.tag} aria-label={`Show slide ${i+1}`} className={i === slide ? 'active' : ''} onClick={() => setSlide(i)}/>)}</div><div className="slide-arrows"><button onClick={() => setSlide((slide + slides.length - 1) % slides.length)} aria-label="Previous slide"><ArrowLeft/></button><button onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next slide"><ArrowRight/></button></div></div>
        </div>
        <div className="hero-side-label">MV / MOVING SERVICES / HYDERABAD</div>
        <a className="scroll-cue" href="#intro"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-section" id="intro"><div className="shell intro-grid"><div className="eyebrow">01 / THE MOVE, REIMAGINED</div><div className="intro-main"><h2>Moving is more than<br/>getting from <em>A to B.</em></h2><p>It’s your home, your work and the things that matter — headed somewhere new. MV Packers and Movers helps you plan the practical parts, with packing, loading, unloading and relocation support from Hyderabad.</p><a className="under-link" href="#about">Get to know MV <ArrowUpRight size={16}/></a></div><div className="intro-aside"><span className="asterisk">✳</span><p>ONE MOVE AT A TIME.<br/><b>ONE CLEAR PLAN.</b></p></div></div></section>

      <section className="services-section" id="services"><div className="shell"><div className="section-top"><div><div className="eyebrow">02 / WHAT WE DO</div><h2>Make room for<br/><em>what’s next.</em></h2></div><p>Choose the kind of moving support you need. Select a service to see what to discuss with our team.</p></div>
        <div className="service-explorer"><div className="service-list">{services.map((item,i)=><button key={item.no} className={service === i ? 'service-tab selected' : 'service-tab'} onMouseEnter={() => setService(i)} onFocus={() => setService(i)} onClick={() => setService(i)}><span>{item.no}</span><b>{item.title}</b><ChevronRight/></button>)}</div>
          <div className="service-feature" key={service}><img src={services[service].image} alt={services[service].title}/><div className="feature-overlay"/><div className="feature-content"><div className="feature-icon">{React.createElement(services[service].icon)}</div><span>MV SERVICE / {services[service].no}</span><h3>{services[service].title}</h3><p>{services[service].detail}</p><a href="#contact">Enquire about this <ArrowUpRight size={16}/></a></div></div>
        </div>
      </div></section>

      <section className="destination-section" id="destinations"><div className="shell destination-grid"><div className="destination-copy"><div className="eyebrow">03 / WHERE TO NEXT?</div><h2>Hyderabad<br/>is the start.<br/><em>Not the limit.</em></h2><p>The business profile lists routes and destinations across India. Ask the team to confirm availability, schedule and pricing for your city.</p><a className="button button-accent" href="#contact">Check your destination <ArrowUpRight size={17}/></a></div><div className="destination-board"><div className="board-top"><span>DESTINATIONS MENTIONED</span><span>IN / 01—10</span></div><div className="destination-list">{destinations.map((city,i)=><a href="#contact" key={city}><span>0{i+1}</span><b>{city}</b><ArrowUpRight size={17}/></a>)}</div><div className="board-bottom"><MapPin size={16}/> DON’T SEE YOUR CITY? <a href="#contact">ASK ABOUT YOUR ROUTE</a></div></div></div></section>

      <section className="process-section" id="journey"><div className="shell"><div className="section-top process-heading"><div><div className="eyebrow">04 / HOW IT COMES TOGETHER</div><h2>A clearer route<br/><em>from here to there.</em></h2></div><p>Every move is different. Start with a conversation, then confirm the details before you book.</p></div><div className="process-grid">{steps.map(([n,title,desc])=><article className="process-card" key={n}><span className="process-number">{n}</span><div className="process-icon">{n === '01' ? <MessageCircle/> : n === '02' ? <ShieldCheck/> : n === '03' ? <Package/> : <Truck/>}</div><h3>{title}</h3><p>{desc}</p><i/></article>)}</div></div></section>

      <section className="about-section" id="about"><div className="about-photo"><img src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1400&q=85" alt="Bright, carefully arranged living space"/><div className="photo-caption">A NEW CHAPTER STARTS HERE <span>MV / 2026</span></div></div><div className="about-copy"><div className="eyebrow">05 / A LITTLE ABOUT US</div><h2>Rooted in<br/><em>Hyderabad.</em><br/>Ready for the road.</h2><p>MV Packers and Movers is based in Rock Town, L.B. Nagar, Hyderabad. The business profile describes packing, moving, loading, unloading, door-to-door service and bike shifting for customers moving across India.</p><div className="about-facts"><div><span>01</span><b>Local starting point</b><small>Rock Town, L.B. Nagar</small></div><div><span>02</span><b>Moving support</b><small>Home, packing and bike enquiries</small></div></div><a className="under-link" href={MAP} target="_blank" rel="noreferrer">Find our location <ArrowUpRight size={16}/></a></div></section>

      <section className="proof-section"><div className="shell proof-layout"><div><div className="eyebrow">06 / CUSTOMER FEEDBACK</div><h2>Good words.<br/><em>Real moves.</em></h2><p className="proof-intro">Business profile snapshot supplied for this website.</p><div className="rating-block"><strong>4.9<span>★</span></strong><div><b>Google profile rating</b><small>236 reviews listed on the profile</small></div></div><a className="under-link" href={MAP} target="_blank" rel="noreferrer">View business on Google Maps <ArrowUpRight size={16}/></a></div><div className="quote-stage"><div className="quote-mark">“</div><div className="quote-label">REVIEW THEME / 0{review+1}</div><blockquote key={review}>{reviews[review]}</blockquote><div className="quote-controls"><span>0{review+1} <i>/ 0{reviews.length}</i></span><div><button onClick={() => setReview((review + reviews.length - 1) % reviews.length)} aria-label="Previous review"><ArrowLeft/></button><button onClick={() => setReview((review + 1) % reviews.length)} aria-label="Next review"><ArrowRight/></button></div></div><small className="quote-note">Summary of review examples supplied for the website; not verbatim quotations.</small></div></div></section>

      <section className="contact-section" id="contact"><div className="shell contact-layout"><div className="contact-copy"><div className="eyebrow">07 / LET’S GET MOVING</div><h2>Where are you<br/><em>headed?</em></h2><p>Tell us a little about your move. Your details will be prepared in WhatsApp so you can review and send the enquiry to the team.</p><a className="contact-method" href={`tel:${PHONE}`}><span><Phone/></span><div><small>GIVE US A CALL</small><b>+91 {PHONE}</b></div><ArrowUpRight/></a><a className="contact-method" href={waLink} target="_blank" rel="noreferrer"><span><MessageCircle/></span><div><small>MESSAGE THE TEAM</small><b>Continue on WhatsApp</b></div><ArrowUpRight/></a><div className="contact-address"><MapPin/><div><small>VISIT / BUSINESS LOCATION</small><p>{ADDRESS}</p><a href={MAP} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={14}/></a></div></div></div>
        <form className="enquiry-form" onSubmit={submit}><div className="form-heading"><span>MOVE ENQUIRY / 01</span><h3>Let’s plan the details.</h3><p>Share the essentials and we’ll take it from there.</p></div><div className="form-two"><label>Your name *<input name="name" value={form.name} onChange={update} placeholder="Name" required/></label><label>Mobile number *<input name="phone" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" value={form.phone} onChange={update} placeholder="10-digit number" required/></label></div><label>What are you moving? *<select name="service" value={form.service} onChange={update}>{['House Shifting','Packing & Moving','Loading & Unloading','Bike Transportation','Other'].map(x=><option key={x}>{x}</option>)}</select></label><div className="form-two"><label>Moving from *<input name="from" value={form.from} onChange={update} required/></label><label>Moving to *<input name="to" value={form.to} onChange={update} placeholder="Destination city" required/></label></div><label>Preferred moving date<input type="date" name="date" min={new Date().toISOString().split('T')[0]} value={form.date} onChange={update}/></label><label>Anything else we should know?<textarea name="details" rows="3" value={form.details} onChange={update} placeholder="Items, floor number or other requirements"/></label><button className="button button-accent form-submit" type="submit">Send enquiry on WhatsApp <ArrowUpRight size={17}/></button>{sent && <p className="sent-note"><Check size={15}/> WhatsApp opened. Review your enquiry and press Send.</p>}<p className="privacy-note"><ShieldCheck size={14}/> Your enquiry is prepared in WhatsApp. This website does not store submissions.</p></form>
      </div></section>
    </main>

    <footer className="site-footer"><div className="shell footer-main"><div className="footer-brand">
     <a className="logo" href="#top"><img src="/MV%20Packers%20and%20Movers%20Logo.png" alt="MV Packers and Movers" style={{ height: '60px', width: 'auto', objectFit: 'contain' }} /></a><p>Moving support from Rock Town, L.B. Nagar, Hyderabad. Let’s plan the next mile together.</p></div>
<div className="footer-col">
  <span>EXPLORE</span>
  <a href="#services">Services</a>
  <a href="#journey">Our process</a>
  <a href="#destinations">Destinations</a>
  <a href="#about">About MV</a>
  <a href="/packers-and-movers-in-lb-nagar/">Packers and Movers in LB Nagar</a>
</div>      <div className="footer-col"><span>GET IN TOUCH</span><a href={`tel:${PHONE}`}>+91 {PHONE}</a><a href={waLink} target="_blank" rel="noreferrer">WhatsApp</a><a href={MAP} target="_blank" rel="noreferrer">Google Maps</a></div><a className="footer-up" href="#top">BACK TO TOP <ArrowUpRight/></a></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} MV Packers and Movers. All rights reserved.</span><span>MADE FOR THE NEXT MILE <i>✳</i></span></div></footer>
    <div className="floating-actions"><a href={waLink} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a><a href={`tel:${PHONE}`} aria-label="Call"><Phone/></a></div>
  </>;
}
