
"use client";
import BookingForm from "../components/BookingForm";
import { useState } from "react";
import {
  ArrowRight,
  Menu,
  X,
  Mountain,
  BedDouble,
  Camera,
  Leaf,
  MapPin,
  CheckCircle2,
  Globe2,
} from "lucide-react";

const content = {
  id: {
    nav: ["Beranda", "Tentang", "Layanan", "Destinasi", "Kontak"],
    eyebrow: "TEMUKAN KEINDAHAN LOMBOK",
    hero: "Sebuah Perjalanan, Pengalaman Tak Terlupakan.",
    subtitle:
      "Jelajahi keindahan Sembalun melalui pengalaman wisata, penginapan, dan layanan lokal terbaik.",
    explore: "JELAJAHI PENGALAMAN",
    aboutLabel: "TENTANG MOUNJET",
    aboutTitle: "Lebih dari Sekadar Perjalanan.",
    aboutText:
      "Mounjet Sembalun hadir sebagai platform wisata terpadu untuk membantu Anda menemukan dan menikmati pengalaman terbaik di Sembalun, Lombok.",
    serviceLabel: "PENGALAMAN KAMI",
    serviceTitle: "Temukan Cara Anda Menjelajahi Sembalun.",
    services: [
      {
        title: "Accommodation",
        description: "Temukan hotel, villa, dan penginapan nyaman dengan pemandangan alam Sembalun.",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
        icon: BedDouble,
        tag: "TEMPAT MENGINAP",
      },
      {
        title: "Tour & Trip",
        description: "Jelajahi destinasi pilihan dan nikmati perjalanan bersama pemandu wisata.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
        icon: Mountain,
        tag: "JELAJAHI ALAM",
      },
      {
        title: "Strawberry Experience",
        description: "Rasakan pengalaman memetik stroberi segar langsung dari kebun.",
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=900",
        icon: Leaf,
        tag: "PENGALAMAN LOKAL",
      },
      {
        title: "Photography",
        description: "Abadikan momen perjalanan Anda bersama layanan foto dan video profesional.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900",
        icon: Camera,
        tag: "ABADIKAN MOMEN",
      },
    ],
    destinationLabel: "DESTINASI PILIHAN",
    destinationTitle: "Sembalun Menunggu untuk Dijelajahi.",
    destinationText:
      "Dari hamparan perbukitan hingga lanskap pegunungan, temukan pesona alam yang menjadikan Sembalun begitu istimewa.",
    whyLabel: "MENGAPA MOUNJET?",
    whyTitle: "Satu Platform, Banyak Pengalaman.",
    benefits: [
      ["Pilihan Terpadu", "Berbagai layanan wisata dalam satu platform."],
      ["Pemesanan Mudah", "Ajukan pesanan dengan proses yang sederhana."],
      ["Layanan Personal", "Dibantu pengelola untuk memastikan kebutuhan perjalanan."],
    ],
    bookingLabel: "MULAI PERJALANAN",
    bookingTitle: "Pengalaman Sembalun Anda Dimulai di Sini.",
    bookingText: "Pilih layanan, kirim permintaan pemesanan, dan tunggu konfirmasi dari tim Mounjet.",
    bookingButton: "MULAI PESAN",
    contact: "Hubungi Kami",
    footer: "Platform pengalaman wisata terpadu di Sembalun, Lombok.",
    links: "Jelajahi",
    rights: "Hak cipta dilindungi.",
  },
  en: {
    nav: ["Home", "About", "Services", "Destinations", "Contact"],
    eyebrow: "DISCOVER THE BEAUTY OF LOMBOK",
    hero: "A Journey, An Unforgettable Experience.",
    subtitle:
      "Explore the beauty of Sembalun through curated travel experiences, accommodation, and local services.",
    explore: "EXPLORE EXPERIENCES",
    aboutLabel: "ABOUT MOUNJET",
    aboutTitle: "More Than Just a Journey.",
    aboutText:
      "Mounjet Sembalun is an integrated tourism platform designed to help you discover and enjoy the finest experiences in Sembalun, Lombok.",
    serviceLabel: "OUR EXPERIENCES",
    serviceTitle: "Discover Your Way to Explore Sembalun.",
    services: [
      {
        title: "Accommodation",
        description: "Discover comfortable hotels, villas, and stays surrounded by Sembalun's natural beauty.",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
        icon: BedDouble,
        tag: "PLACES TO STAY",
      },
      {
        title: "Tour & Trip",
        description: "Explore selected destinations and enjoy memorable journeys with local guides.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
        icon: Mountain,
        tag: "EXPLORE NATURE",
      },
      {
        title: "Strawberry Experience",
        description: "Enjoy the experience of picking fresh strawberries straight from the farm.",
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=900",
        icon: Leaf,
        tag: "LOCAL EXPERIENCE",
      },
      {
        title: "Photography",
        description: "Capture your travel memories with professional photography and videography services.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900",
        icon: Camera,
        tag: "CAPTURE MOMENTS",
      },
    ],
    destinationLabel: "FEATURED DESTINATION",
    destinationTitle: "Sembalun Is Waiting to Be Explored.",
    destinationText:
      "From rolling hills to majestic mountain landscapes, discover the natural beauty that makes Sembalun special.",
    whyLabel: "WHY MOUNJET?",
    whyTitle: "One Platform, Many Experiences.",
    benefits: [
      ["Curated Services", "Discover multiple tourism services in one place."],
      ["Easy Booking", "Submit your booking request through a simple process."],
      ["Personal Assistance", "Our central team helps coordinate your travel needs."],
    ],
    bookingLabel: "START YOUR JOURNEY",
    bookingTitle: "Your Sembalun Experience Starts Here.",
    bookingText: "Choose a service, submit your booking request, and wait for confirmation from the Mounjet team.",
    bookingButton: "BOOK YOUR EXPERIENCE",
    contact: "Contact Us",
    footer: "Your integrated tourism experience platform in Sembalun, Lombok.",
    links: "Explore",
    rights: "All rights reserved.",
  },
};

export default function Home() {
  const [language, setLanguage] = useState("id");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[language];

  const navLinks = ["#home", "#about", "#services", "#destination", "#contact"];

  return (
    <main>
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark">M</span>
          <span>
            <strong>MOUNJET</strong>
            <small>SEMBALUN</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {t.nav.map((item, index) => (
            <a key={item} href={navLinks[index]} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="language-button"
            onClick={() => setLanguage(language === "id" ? "en" : "id")}
            aria-label="Change language"
          >
            <Globe2 size={16} />
            {language === "id" ? "ID" : "EN"}
          </button>

          <a className="nav-book" href="#booking">
            {language === "id" ? "Pesan Sekarang" : "Book Now"}
            <ArrowRight size={15} />
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.hero}</h1>
          <p>{t.subtitle}</p>
          <a className="gold-button" href="#services">
            {t.explore} <ArrowRight size={17} />
          </a>
        </div>
        <div className="hero-bottom">
          <span>LOMBOK · INDONESIA</span>
          <span>EXPLORE · EXPERIENCE · REMEMBER</span>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000"
            alt="Natural landscape"
          />
          <div className="image-caption">THE BEAUTY OF NATURE</div>
        </div>
        <div className="about-copy">
          <span className="section-label">{t.aboutLabel}</span>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
          <div className="about-signature">MOUNJET SEMBALUN</div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <span className="section-label">{t.serviceLabel}</span>
          <h2>{t.serviceTitle}</h2>
        </div>

        <div className="service-grid">
          {t.services.map((service, index) => {
            const Icon = service.icon;
            return (
              <a className="service-card" href="#booking" key={service.title}>
                <div className="service-image">
                  <img src={service.image} alt={service.title} />
                  <span className="service-number">0{index + 1}</span>
                  <span className="service-icon"><Icon size={21} /></span>
                </div>
                <div className="service-info">
                  <span className="service-tag">{service.tag}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="text-link">
                    {language === "id" ? "Jelajahi layanan" : "Explore service"}
                    <ArrowRight size={16} />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="destination" id="destination">
        <div className="destination-bg" />
        <div className="destination-content">
          <span className="section-label light-label">{t.destinationLabel}</span>
          <h2>{t.destinationTitle}</h2>
          <p>{t.destinationText}</p>
          <span className="destination-location"><MapPin size={16} /> SEMBALUN, LOMBOK, INDONESIA</span>
        </div>
      </section>

      <section className="why section">
        <div className="section-heading">
          <span className="section-label">{t.whyLabel}</span>
          <h2>{t.whyTitle}</h2>
        </div>
        <div className="benefit-grid">
          {t.benefits.map((benefit, index) => (
            <div className="benefit" key={benefit[0]}>
              <CheckCircle2 size={25} />
              <span>0{index + 1}</span>
              <h3>{benefit[0]}</h3>
              <p>{benefit[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="booking-cta" id="booking">
        
        <span className="section-label light-label">{t.bookingLabel}</span>
        <h2>{t.bookingTitle}</h2>
        <p>{t.bookingText}</p>
        <a className="gold-button" href="#contact">
          {t.bookingButton} <ArrowRight size={17} />
        </a>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand footer-logo">
              <span className="brand-mark">M</span>
              <span><strong>MOUNJET</strong><small>SEMBALUN</small></span>
            </a>
            <p>{t.footer}</p>
          </div>
          <div>
            <h4>{t.links}</h4>
            <a href="#services">{t.nav[2]}</a>
            <a href="#destination">{t.nav[3]}</a>
            <a href="#about">{t.nav[1]}</a>
          </div>
          <div>
            <h4>{t.contact}</h4>
            <a href="https://wa.me/6280000000000" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href="mailto:hello@mounjet.com">Email</a>
            <span>Sembalun, Lombok, Indonesia</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MOUNJET SEMBALUN</span>
          <span>{t.rights}</span>
        </div>
      </footer>
    </main>
  );
}
