"use client";

import { useState } from "react";
import BookingForm from "../components/BookingForm";
import BrandLogo from "../components/BrandLogo";
import {
  ArrowRight, Menu, X, Mountain, BedDouble, Camera, Leaf, MapPin,
  CheckCircle2, Globe2, Instagram, MessageCircle, Compass, CalendarCheck,
} from "lucide-react";

const text = {
  id: {
    nav: ["Beranda", "Tentang", "Layanan", "Destinasi", "Kontak"],
    eyebrow: "TEMUKAN KEINDAHAN LOMBOK",
    hero: "Sembalun, tempat cerita perjalanan dimulai.",
    subtitle: "Temukan penginapan, perjalanan alam, pengalaman lokal, dan dokumentasi wisata dalam satu layanan terpadu.",
    explore: "JELAJAHI PENGALAMAN", book: "Pesan Sekarang", aboutLabel: "TENTANG MOUNJET",
    aboutTitle: "Lebih dekat dengan keindahan Sembalun.",
    aboutText: "Mounjet Sembalun merupakan platform pengelolaan layanan wisata terpadu yang membantu wisatawan merencanakan perjalanan dengan lebih mudah. Kami menghubungkan kebutuhan perjalanan Anda melalui satu pusat layanan, mulai dari tempat menginap hingga pengalaman lokal.",
    serviceLabel: "PILIH PENGALAMAN", serviceTitle: "Satu tempat untuk berbagai pengalaman.",
    services: [
      { title: "Penginapan & Vila", description: "Temukan hotel, vila, dan penginapan yang nyaman untuk menikmati suasana Sembalun.", image: "/BG/Penginapan.jpg", icon: BedDouble, tag: "STAY & RELAX" },
      { title: "Trip & Wisata", description: "Jelajahi bukit, panorama alam, dan destinasi pilihan bersama pengalaman lokal.", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85", icon: Mountain, tag: "EXPLORE NATURE" },
      { title: "Petik Stroberi", description: "Nikmati kegiatan memetik stroberi segar langsung dari kebun di kawasan Sembalun.", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=1000&q=85", icon: Leaf, tag: "LOCAL EXPERIENCE" },
      { title: "Foto & Video", description: "Abadikan momen perjalanan dengan dokumentasi foto dan video wisata.", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85", icon: Camera, tag: "CAPTURE MOMENTS" },
    ],
    destinationLabel: "DESTINASI PILIHAN", destinationTitle: "Keindahan Sembalun menanti untuk dijelajahi.",
    destinationText: "Dikelilingi perbukitan, hamparan kebun, dan lanskap Gunung Rinjani, Sembalun menawarkan pengalaman alam yang berkesan di setiap perjalanan.",
    whyLabel: "MENGAPA MOUNJET?", whyTitle: "Perjalanan lebih mudah, pengalaman lebih bermakna.",
    benefits: [["Layanan Terpadu", "Berbagai kebutuhan wisata dapat diajukan melalui satu pusat layanan."], ["Proses Jelas", "Ajukan permintaan, tunggu pengecekan ketersediaan, lalu terima konfirmasi."], ["Pendampingan Personal", "Tim pengelola membantu mengoordinasikan kebutuhan perjalanan Anda."]],
    stepsLabel: "CARA PEMESANAN", stepsTitle: "Mudah dari awal hingga konfirmasi.",
    steps: [["Pilih layanan", "Tentukan pengalaman yang ingin Anda nikmati."], ["Kirim permintaan", "Isi formulir booking dengan detail perjalanan."], ["Konfirmasi admin", "Tim kami menghubungi Anda untuk ketersediaan, harga, dan pembayaran." ]],
    bookingLabel: "RENCANAKAN PERJALANAN", bookingTitle: "Mulai pengalaman Sembalun Anda.", bookingText: "Ceritakan rencana perjalanan Anda. Tim Mounjet akan menindaklanjuti permintaan dan membantu proses konfirmasi.",
    contactTitle: "Butuh bantuan merencanakan perjalanan?", contactText: "Hubungi tim Mounjet untuk mendapatkan informasi layanan dan pemesanan.",
    footer: "Platform pengelolaan pengalaman wisata terpadu di Sembalun, Lombok.", exploreFooter: "Jelajahi", contact: "Hubungi Kami", rights: "Hak cipta dilindungi.",
    location: "SEMBALUN, LOMBOK, INDONESIA", bookingFormTitle: "Formulir permintaan booking", bookingFormSubtitle: "Tidak ada pembayaran online otomatis. Pembayaran dilakukan setelah admin mengonfirmasi pesanan Anda.",
  },
  en: {
    nav: ["Home", "About", "Services", "Destination", "Contact"],
    eyebrow: "DISCOVER THE BEAUTY OF LOMBOK",
    hero: "Sembalun, where your journey begins.",
    subtitle: "Find accommodation, nature trips, local experiences, and travel documentation through one integrated service.",
    explore: "EXPLORE EXPERIENCES", book: "Book Now", aboutLabel: "ABOUT MOUNJET",
    aboutTitle: "Get closer to the beauty of Sembalun.",
    aboutText: "Mounjet Sembalun is an integrated tourism service platform that helps travellers plan their journeys with ease. We bring your travel needs together through one central service, from accommodation to local experiences.",
    serviceLabel: "CHOOSE YOUR EXPERIENCE", serviceTitle: "One place for many experiences.",
    services: [
      { title: "Accommodation & Villas", description: "Find comfortable hotels, villas, and stays to enjoy the atmosphere of Sembalun.", image: "/BG/Penginapan.jpg", icon: BedDouble, tag: "STAY & RELAX" },
      { title: "Tours & Trips", description: "Explore hills, natural views, and selected destinations through local experiences.", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85", icon: Mountain, tag: "EXPLORE NATURE" },
      { title: "Strawberry Picking", description: "Enjoy picking fresh strawberries directly from a farm in the Sembalun area.", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=1000&q=85", icon: Leaf, tag: "LOCAL EXPERIENCE" },
      { title: "Photo & Video", description: "Capture your journey with travel photography and videography services.", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85", icon: Camera, tag: "CAPTURE MOMENTS" },
    ],
    destinationLabel: "FEATURED DESTINATION", destinationTitle: "Sembalun is waiting to be explored.",
    destinationText: "Surrounded by rolling hills, farms, and the Mount Rinjani landscape, Sembalun offers memorable nature experiences at every turn.",
    whyLabel: "WHY MOUNJET?", whyTitle: "Easier planning, more meaningful experiences.",
    benefits: [["Integrated Services", "Submit different travel needs through one central service."], ["Clear Process", "Send a request, wait for availability checks, and receive confirmation."], ["Personal Assistance", "Our management team helps coordinate your travel needs."]],
    stepsLabel: "HOW TO BOOK", stepsTitle: "Simple from request to confirmation.",
    steps: [["Choose a service", "Select the experience you would like to enjoy."], ["Send a request", "Complete the booking form with your travel details."], ["Admin confirmation", "Our team contacts you about availability, pricing, and payment."]],
    bookingLabel: "PLAN YOUR JOURNEY", bookingTitle: "Start your Sembalun experience.", bookingText: "Tell us about your travel plans. The Mounjet team will follow up and assist with your booking confirmation.",
    contactTitle: "Need help planning your journey?", contactText: "Contact the Mounjet team for service information and bookings.",
    footer: "Your integrated tourism experience platform in Sembalun, Lombok.", exploreFooter: "Explore", contact: "Contact Us", rights: "All rights reserved.",
    location: "SEMBALUN, LOMBOK, INDONESIA", bookingFormTitle: "Booking request form", bookingFormSubtitle: "There is no automatic online payment. Payment is arranged after our admin confirms your request.",
  },
};

const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "";

export default function Home() {
  const [language, setLanguage] = useState("id");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = text[language];
  const navLinks = ["#home", "#about", "#services", "#destination", "#contact"];

  return (
    <main>
      <header className="navbar">
        <BrandLogo href="#home" subtitle="SEMBALUN" priority />
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {t.nav.map((item, index) => <a key={item} href={navLinks[index]} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="language-button" onClick={() => setLanguage(language === "id" ? "en" : "id")} aria-label="Change language"><Globe2 size={16} /> {language.toUpperCase()}</button>
          <a className="nav-book" href="#booking">{t.book} <ArrowRight size={15} /></a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" /><div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.hero}</h1>
          <p>{t.subtitle}</p>
          <a className="gold-button" href="#services">{t.explore} <ArrowRight size={17} /></a>
        </div>
        <div className="hero-bottom"><span>LOMBOK · INDONESIA</span><span>EXPLORE · EXPERIENCE · REMEMBER</span></div>
      </section>

      <section className="about section" id="about">
        <div className="about-image"><img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85" alt="Pemandangan alam pegunungan dan danau" /><div className="image-caption">THE BEAUTY OF NATURE</div></div>
        <div className="about-copy"><span className="section-label">{t.aboutLabel}</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><div className="about-signature">MOUNJET SEMBALUN</div></div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading"><span className="section-label">{t.serviceLabel}</span><h2>{t.serviceTitle}</h2></div>
        <div className="service-grid">
          {t.services.map((service, index) => {
            const Icon = service.icon;
            return <a className="service-card" href="#booking" key={service.title}>
              <div className="service-image"><img src={service.image} alt={service.title} loading="lazy" /><span className="service-number">0{index + 1}</span><span className="service-icon"><Icon size={21} /></span></div>
              <div className="service-info"><span className="service-tag">{service.tag}</span><h3>{service.title}</h3><p>{service.description}</p><span className="text-link">{language === "id" ? "Ajukan pemesanan" : "Request booking"} <ArrowRight size={16} /></span></div>
            </a>;
          })}
        </div>
      </section>

      <section className="destination" id="destination">
        <div className="destination-bg" /><div className="destination-content"><span className="section-label light-label">{t.destinationLabel}</span><h2>{t.destinationTitle}</h2><p>{t.destinationText}</p><span className="destination-location"><MapPin size={16} /> {t.location}</span></div>
      </section>

      <section className="why section">
        <div className="section-heading"><span className="section-label">{t.whyLabel}</span><h2>{t.whyTitle}</h2></div>
        <div className="benefit-grid">{t.benefits.map((benefit, index) => <div className="benefit" key={benefit[0]}><CheckCircle2 size={25} /><span>0{index + 1}</span><h3>{benefit[0]}</h3><p>{benefit[1]}</p></div>)}</div>
      </section>

      <section className="steps-section section">
        <div className="section-heading"><span className="section-label">{t.stepsLabel}</span><h2>{t.stepsTitle}</h2></div>
        <div className="steps-grid">{t.steps.map((step, index) => <article className="step-card" key={step[0]}><span className="step-number">0{index + 1}</span><div className="step-icon">{index === 0 ? <Compass size={22} /> : index === 1 ? <CalendarCheck size={22} /> : <MessageCircle size={22} />}</div><h3>{step[0]}</h3><p>{step[1]}</p></article>)}</div>
      </section>

      <section className="booking-section" id="booking">
        <div className="booking-intro"><span className="section-label light-label">{t.bookingLabel}</span><h2>{t.bookingTitle}</h2><p>{t.bookingText}</p><div className="booking-note"><ShieldCheckIcon /> <span>{language === "id" ? "Data booking tersimpan secara aman di sistem Mounjet dan hanya dapat dikelola oleh admin." : "Booking data is securely stored in Mounjet and can only be managed by an administrator."}</span></div></div>
        <div className="booking-panel"><div className="booking-panel-heading"><h3>{t.bookingFormTitle}</h3><p>{t.bookingFormSubtitle}</p></div><BookingForm language={language} /></div>
      </section>

      <section className="contact-strip" id="contact"><div><span className="section-label">MOUNJET SEMBALUN</span><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div><div className="contact-actions">
        {whatsapp ? <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="contact-button"><MessageCircle size={17} /> WhatsApp <ArrowRight size={15} /></a> : <span className="contact-placeholder">{language === "id" ? "Atur nomor WhatsApp di .env.local" : "Set WhatsApp number in .env.local"}</span>}
        {instagram ? <a href={instagram} target="_blank" rel="noreferrer" className="social-link"><Instagram size={19} /> Instagram</a> : null}
      </div></section>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand"><BrandLogo href="#home" subtitle="SEMBALUN" className="footer-logo" /><p>{t.footer}</p></div>
          <div><h4>{t.exploreFooter}</h4><a href="#services">{t.nav[2]}</a><a href="#destination">{t.nav[3]}</a><a href="#about">{t.nav[1]}</a></div>
          <div><h4>{t.contact}</h4>{whatsapp ? <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a> : <span>WhatsApp: .env.local</span>}{instagram ? <a href={instagram} target="_blank" rel="noreferrer">Instagram</a> : null}<span>Sembalun, Lombok, Indonesia</span><a href="/admin">Admin login</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} MOUNJET SEMBALUN</span><span>{t.rights}</span></div>
      </footer>
    </main>
  );
}

function ShieldCheckIcon() {
  return <CheckCircle2 size={18} aria-hidden="true" />;
}
