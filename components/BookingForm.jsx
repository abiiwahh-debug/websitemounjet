 "use client";
import { useState } from "react";

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", service: "Penginapan", date: "", endDate: "", guests: "2", notes: ""
  });
  const [message, setMessage] = useState("");
  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  function submit(e) {
    e.preventDefault();
    const booking = {
      ...form, id: "MJT-" + Date.now().toString().slice(-7),
      createdAt: new Date().toISOString(), status: "Menunggu konfirmasi", paymentStatus: "Belum dibayar"
    };
    const current = JSON.parse(localStorage.getItem("mounjet_bookings") || "[]");
    localStorage.setItem("mounjet_bookings", JSON.stringify([booking, ...current]));
    setMessage("Permintaan booking berhasil disimpan pada perangkat ini. Tim Mounjet perlu menghubungi Anda untuk konfirmasi.");
    setForm({ name: "", phone: "", email: "", service: "Penginapan", date: "", endDate: "", guests: "2", notes: "" });
  }
  return <form className="booking-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Nama lengkap<input required name="name" value={form.name} onChange={update} placeholder="Nama Anda" /></label>
      <label>Nomor WhatsApp<input required name="phone" value={form.phone} onChange={update} placeholder="08xxxxxxxxxx" /></label>
      <label>Email (opsional)<input type="email" name="email" value={form.email} onChange={update} placeholder="nama@email.com" /></label>
      <label>Layanan<select name="service" value={form.service} onChange={update}><option>Penginapan</option><option>Trip Wisata</option><option>Petik Stroberi</option><option>Foto & Video</option></select></label>
      <label>Tanggal mulai / kunjungan<input required type="date" name="date" value={form.date} onChange={update} /></label>
      <label>Tanggal selesai (jika perlu)<input type="date" name="endDate" value={form.endDate} onChange={update} /></label>
      <label>Jumlah orang<input required min="1" type="number" name="guests" value={form.guests} onChange={update} /></label>
      <label className="full">Catatan tambahan<textarea name="notes" rows="3" value={form.notes} onChange={update} placeholder="Pilihan lokasi, kebutuhan, atau pertanyaan..." /></label>
    </div>
    <button className="btn btn-primary submit-btn" type="submit">Kirim permintaan booking <span>↗</span></button>
    {message && <p className="success-message" role="status">{message}</p>}
    <p className="fine-print">Pengajuan ini belum menjadi reservasi final. Admin akan menghubungi Anda untuk mengecek ketersediaan, harga, dan metode pembayaran.</p>
  </form>;
}
