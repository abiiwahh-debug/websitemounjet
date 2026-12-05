 "use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, LayoutDashboard, ClipboardList, RefreshCw } from "lucide-react";

export default function AdminPage() {
  const [items, setItems] = useState([]);
  function load() { setItems(JSON.parse(localStorage.getItem("mounjet_bookings") || "[]")); }
  useEffect(() => { load(); }, []);
  function updateStatus(id, status) {
    const next = items.map(x => x.id === id ? {...x, status} : x);
    localStorage.setItem("mounjet_bookings", JSON.stringify(next)); setItems(next);
  }
  return <main className="admin-page">
    <header className="admin-header"><Link href="/" className="brand"><span className="brand-mark">M</span><span>MOUNJET<small>ADMIN PREVIEW</small></span></Link><Link href="/" className="admin-back"><ArrowLeft size={16}/> Kembali ke website</Link></header>
    <div className="admin-content"><div className="eyebrow"><span/> MANAGEMENT</div><h1>Dashboard <em>booking.</em></h1><p className="admin-lead">Pratinjau pengelolaan permintaan booking yang dikirim dari formulir website pada browser ini.</p>
      <div className="admin-stats"><div><span>Total permintaan</span><strong>{items.length}</strong></div><div><span>Menunggu konfirmasi</span><strong>{items.filter(x=>x.status==="Menunggu konfirmasi").length}</strong></div><div><span>Dikonfirmasi</span><strong>{items.filter(x=>x.status==="Dikonfirmasi").length}</strong></div></div>
      <div className="table-heading"><h2><ClipboardList size={20}/> Daftar booking</h2><button className="refresh-btn" onClick={load}><RefreshCw size={15}/> Muat ulang</button></div>
      {items.length === 0 ? <div className="empty-state"><LayoutDashboard size={32}/><h3>Belum ada permintaan booking</h3><p>Data yang dikirim melalui formulir akan muncul di sini pada browser/perangkat yang sama.</p><Link className="btn btn-primary" href="/#booking">Coba formulir booking</Link></div> :
      <div className="booking-list">{items.map(x=><article className="admin-booking" key={x.id}><div className="admin-booking-top"><strong>{x.customer || x.name}</strong><span>{x.id}</span></div><div className="admin-details"><span>{x.service}</span><span>{x.date || "Tanggal belum dipilih"}</span><span>{x.guests} orang</span><span>{x.phone}</span></div><p>{x.notes || "Tidak ada catatan tambahan."}</p><div className="admin-actions"><span className="status-label">{x.status}</span><select value={x.status} onChange={e=>updateStatus(x.id,e.target.value)}><option>Menunggu konfirmasi</option><option>Dikonfirmasi</option><option>Ditolak</option><option>Selesai</option></select></div></article>)}</div>}
      <div className="demo-warning"><strong>Catatan penting:</strong> Ini dashboard demonstrasi, bukan dashboard produksi. Data booking tersimpan di localStorage browser dan belum tersinkron antarperangkat. Sebelum website dipublikasikan, kita perlu menghubungkan Supabase, autentikasi admin, dan aturan keamanan database.</div>
    </div>
  </main>;
}
