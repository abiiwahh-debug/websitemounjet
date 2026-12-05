"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle, ShieldCheck } from "lucide-react";
import { getSupabaseClient } from "../lib/supabase";

const copy = {
  id: {
    name: "Nama lengkap", phone: "Nomor WhatsApp", email: "Email (opsional)", service: "Layanan yang diinginkan",
    date: "Tanggal kunjungan / mulai", endDate: "Tanggal selesai (opsional)", guests: "Jumlah orang", notes: "Catatan tambahan",
    namePlaceholder: "Masukkan nama Anda", phonePlaceholder: "Contoh: 081234567890", emailPlaceholder: "nama@email.com",
    notesPlaceholder: "Ceritakan kebutuhan atau rencana perjalanan Anda", submit: "Kirim permintaan booking",
    disclaimer: "Permintaan ini belum menjadi reservasi final. Tim Mounjet akan memeriksa ketersediaan dan menghubungi Anda untuk konfirmasi harga serta pembayaran.",
    successTitle: "Permintaan berhasil dikirim", successText: "Simpan kode booking ini dan sampaikan kepada admin saat menghubungi Mounjet.",
    another: "Buat permintaan lain", errorConfig: "Koneksi database belum disiapkan. Periksa file .env.local dan pengaturan Supabase.",
    errorGeneric: "Permintaan belum berhasil dikirim. Silakan periksa koneksi internet lalu coba kembali.",
    dateError: "Tanggal selesai tidak boleh lebih awal dari tanggal mulai.",
    services: ["Penginapan & Vila", "Trip & Wisata", "Petik Stroberi", "Foto & Video"],
  },
  en: {
    name: "Full name", phone: "WhatsApp number", email: "Email (optional)", service: "Service you are interested in",
    date: "Visit / start date", endDate: "End date (optional)", guests: "Number of guests", notes: "Additional notes",
    namePlaceholder: "Enter your name", phonePlaceholder: "Example: +6281234567890", emailPlaceholder: "name@email.com",
    notesPlaceholder: "Tell us about your needs or travel plans", submit: "Send booking request",
    disclaimer: "This request is not a confirmed reservation. The Mounjet team will check availability and contact you to confirm the price and payment method.",
    successTitle: "Your request has been sent", successText: "Keep this booking code and share it when contacting the Mounjet team.",
    another: "Create another request", errorConfig: "The database connection is not configured. Check .env.local and your Supabase settings.",
    errorGeneric: "Your request could not be sent. Check your internet connection and try again.",
    dateError: "The end date cannot be earlier than the start date.",
    services: ["Accommodation & Villas", "Tours & Trips", "Strawberry Picking", "Photo & Video"],
  },
};

function getTodayLocal() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

function createBookingCode() {
  const date = new Date();
  const datePart = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `MJT-${datePart}-${randomPart}`;
}

export default function BookingForm({ language = "id" }) {
  const t = copy[language] || copy.id;
  const [form, setForm] = useState({
    full_name: "", phone: "", email: "", service_type: "Penginapan & Vila",
    start_date: "", end_date: "", guests: "2", notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bookingCode, setBookingCode] = useState("");

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (form.end_date && form.end_date < form.start_date) {
      setError(t.dateError);
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError(t.errorConfig);
      return;
    }

    setLoading(true);
    const code = createBookingCode();
    const payload = {
      booking_code: code,
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || null,
      service_type: form.service_type,
      start_date: form.start_date,
      end_date: form.end_date || null,
      guests: Number(form.guests),
      notes: form.notes.trim() || null,
      status: "pending",
      payment_status: "unpaid",
      payment_method: "not_selected",
    };

    try {
      const { error: insertError } = await supabase.from("bookings").insert(payload);
      if (insertError) throw insertError;
      setBookingCode(code);
      setForm({
        full_name: "", phone: "", email: "", service_type: "Penginapan & Vila",
        start_date: "", end_date: "", guests: "2", notes: "",
      });
    } catch (submitError) {
      console.error("Mounjet booking error:", submitError);
      setError(submitError?.message?.includes("Failed to fetch") ? t.errorConfig : t.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  if (bookingCode) {
    return (
      <div className="booking-success" role="status">
        <span className="success-icon"><CheckCircle2 size={27} /></span>
        <h3>{t.successTitle}</h3>
        <p>{t.successText}</p>
        <div className="booking-code">{bookingCode}</div>
        <button className="btn btn-primary" type="button" onClick={() => setBookingCode("")}>{t.another}</button>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>{t.name}<input required minLength={2} maxLength={100} name="full_name" value={form.full_name} onChange={update} placeholder={t.namePlaceholder} autoComplete="name" /></label>
        <label>{t.phone}<input required minLength={8} maxLength={24} name="phone" value={form.phone} onChange={update} placeholder={t.phonePlaceholder} autoComplete="tel" /></label>
        <label>{t.email}<input type="email" maxLength={160} name="email" value={form.email} onChange={update} placeholder={t.emailPlaceholder} autoComplete="email" /></label>
        <label>{t.service}<select name="service_type" value={form.service_type} onChange={update}>{t.services.map((service, index) => <option key={service} value={["Penginapan & Vila", "Trip & Wisata", "Petik Stroberi", "Foto & Video"][index]}>{service}</option>)}</select></label>
        <label>{t.date}<input required type="date" min={getTodayLocal()} name="start_date" value={form.start_date} onChange={update} /></label>
        <label>{t.endDate}<input type="date" min={form.start_date || getTodayLocal()} name="end_date" value={form.end_date} onChange={update} /></label>
        <label>{t.guests}<input required type="number" min="1" max="100" name="guests" value={form.guests} onChange={update} /></label>
        <label className="full">{t.notes}<textarea maxLength={2000} name="notes" rows="4" value={form.notes} onChange={update} placeholder={t.notesPlaceholder} /></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-primary submit-btn" type="submit" disabled={loading}>
        {loading ? <><LoaderCircle className="spin" size={17} /> {language === "id" ? "Mengirim..." : "Sending..."}</> : <>{t.submit} <ArrowRight size={17} /></>}
      </button>
      <p className="fine-print"><ShieldCheck size={15} /> {t.disclaimer}</p>
    </form>
  );
}
