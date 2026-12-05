"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";
import {
  ArrowLeft, LogOut, RefreshCw, Search, CalendarDays, Users, ClipboardList,
  CheckCircle2, Clock3, Wallet, LockKeyhole, AlertCircle,
} from "lucide-react";
import { getSupabaseClient } from "../../lib/supabase";

const bookingStatus = [
  { value: "pending", label: "Menunggu konfirmasi" },
  { value: "confirmed", label: "Dikonfirmasi" },
  { value: "rejected", label: "Ditolak" },
  { value: "completed", label: "Selesai" },
  { value: "cancelled", label: "Dibatalkan" },
];
const paymentStatus = [
  { value: "unpaid", label: "Belum dibayar" },
  { value: "waiting_verification", label: "Menunggu verifikasi" },
  { value: "paid", label: "Lunas" },
  { value: "refunded", label: "Dikembalikan" },
];
const paymentMethods = [
  { value: "not_selected", label: "Belum dipilih" },
  { value: "manual_transfer", label: "Transfer manual" },
  { value: "cash", label: "Tunai" },
  { value: "other", label: "Lainnya" },
];

function formatDate(value) {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}
function formatDateTime(value) {
  if (!value) return "—";
  return new Date(value).toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
function labelFor(options, value) {
  return options.find((option) => option.value === value)?.label || value || "—";
}

export default function AdminPage() {
  const [supabase, setSupabase] = useState(null);
  const [configMissing, setConfigMissing] = useState(false);
  const [user, setUser] = useState(null);
  const [accessState, setAccessState] = useState("checking");
  const [accessMessage, setAccessMessage] = useState("");
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [savingId, setSavingId] = useState("");
  const [draftChanges, setDraftChanges] = useState({});

  useEffect(() => {
    const client = getSupabaseClient();
    if (!client) {
      setConfigMissing(true);
      setAccessState("config");
      return undefined;
    }
    setSupabase(client);

    let mounted = true;
    client.auth.getSession().then(({ data, error: sessionError }) => {
      if (!mounted) return;
      if (sessionError) setError("Sesi login tidak dapat diperiksa. Silakan muat ulang halaman.");
      setUser(data?.session?.user || null);
    });
    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setUser(session?.user || null);
      setError("");
    });

    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const loadBookings = useCallback(async (client) => {
    if (!client) return;
    setLoadingBookings(true);
    setError("");
    const { data, error: queryError } = await client
      .from("bookings")
      .select("id, booking_code, full_name, phone, email, service_type, start_date, end_date, guests, notes, status, payment_status, payment_method, created_at")
      .order("created_at", { ascending: false });
    if (queryError) {
      setError("Data booking gagal dimuat. Periksa SQL Supabase dan kebijakan akses admin.");
    } else {
      setBookings(data || []);
    }
    setLoadingBookings(false);
  }, []);

  useEffect(() => {
    let active = true;
    async function verifyAdmin() {
      if (!supabase) return;
      if (!user) {
        setAccessState("signed_out");
        setBookings([]);
        return;
      }
      setAccessState("checking");
      setAccessMessage("");
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();
      if (!active) return;
      if (profileError || !profile || profile.role !== "admin") {
        setAccessState("denied");
        setAccessMessage("Akun berhasil login, tetapi belum memiliki akses administrator. Tambahkan akun ini ke tabel profiles dengan role admin di Supabase.");
        return;
      }
      setAccessState("admin");
      await loadBookings(supabase);
    }
    verifyAdmin();
    return () => { active = false; };
  }, [supabase, user, loadBookings]);

  async function handleLogin(event) {
    event.preventDefault();
    if (!supabase) return;
    setLoginLoading(true);
    setError("");
    const { error: loginError } = await supabase.auth.signInWithPassword({ email: loginEmail.trim(), password: loginPassword });
    if (loginError) setError("Login gagal. Periksa email dan kata sandi, atau pastikan akun admin sudah dibuat di Supabase Authentication.");
    setLoginLoading(false);
  }

  async function handleLogout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setBookings([]);
    setAccessState("signed_out");
  }

  function stageChange(id, key, value) {
    setDraftChanges((current) => ({ ...current, [id]: { ...(current[id] || {}), [key]: value } }));
  }

  async function saveBooking(id) {
    if (!supabase || !draftChanges[id] || Object.keys(draftChanges[id]).length === 0) return;
    setSavingId(id);
    setError("");
    const changes = draftChanges[id];
    const { error: updateError } = await supabase.from("bookings").update(changes).eq("id", id);
    if (updateError) {
      setError("Perubahan tidak tersimpan. Pastikan akun Anda masih memiliki akses admin.");
    } else {
      setBookings((current) => current.map((booking) => booking.id === id ? { ...booking, ...changes } : booking));
      setDraftChanges((current) => { const next = { ...current }; delete next[id]; return next; });
    }
    setSavingId("");
  }

  async function refresh() {
    if (!supabase) return;
    setRefreshing(true);
    await loadBookings(supabase);
    setRefreshing(false);
  }

  const filteredBookings = useMemo(() => bookings.filter((booking) => {
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter;
    const needle = search.trim().toLowerCase();
    const matchesSearch = !needle || [booking.booking_code, booking.full_name, booking.phone, booking.service_type].some((value) => String(value || "").toLowerCase().includes(needle));
    return matchesStatus && matchesSearch;
  }), [bookings, search, statusFilter]);

  const stats = useMemo(() => ({
    total: bookings.length,
    pending: bookings.filter((item) => item.status === "pending").length,
    confirmed: bookings.filter((item) => item.status === "confirmed").length,
    paid: bookings.filter((item) => item.payment_status === "paid").length,
  }), [bookings]);

  return (
    <main className="admin-page">
      <header className="admin-header">
        <BrandLogo href="/" subtitle="ADMIN CENTER" />
        <Link href="/" className="admin-back"><ArrowLeft size={15} /> Kembali ke website</Link>
      </header>

      <div className="admin-content">
        <div className="admin-eyebrow">CENTRALIZED MANAGEMENT</div>
        <h1>Dashboard <em>Mounjet.</em></h1>
        <p className="admin-lead">Kelola permintaan wisata, status reservasi, dan pencatatan pembayaran manual dalam satu tempat.</p>

        {configMissing ? (
          <div className="admin-login-wrap"><div className="admin-panel"><AlertCircle size={28} color="#a33b32" /><h2>Supabase belum dikonfigurasi</h2><p>Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY pada file .env.local, lalu jalankan ulang server Next.js.</p></div></div>
        ) : null}

        {!configMissing && (accessState === "checking" || !supabase) ? (
          <div className="admin-login-wrap"><div className="admin-panel"><RefreshCw className="spin" size={24} /><p style={{ marginTop: 12, marginBottom: 0 }}>Memeriksa sesi administrator...</p></div></div>
        ) : null}

        {!configMissing && accessState === "signed_out" ? (
          <div className="admin-login-wrap"><form className="admin-panel" onSubmit={handleLogin}>
            <LockKeyhole size={25} color="#b39462" /><h2>Login Administrator</h2><p>Masuk menggunakan akun yang telah dibuat pada Supabase Authentication dan diberi role admin.</p>
            <div className="admin-form">
              <label>Email administrator<input required type="email" autoComplete="username" value={loginEmail} onChange={(event) => setLoginEmail(event.target.value)} placeholder="admin@email.com" /></label>
              <label>Kata sandi<input required type="password" autoComplete="current-password" value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} placeholder="Masukkan kata sandi" /></label>
              <button className="btn btn-primary" type="submit" disabled={loginLoading}>{loginLoading ? "Memeriksa..." : "Masuk ke dashboard"}</button>
            </div>
            {error && <div className="admin-error" role="alert">{error}</div>}
            <div className="admin-hint">Akses admin tidak dibuka untuk pendaftaran umum. Buat akun admin dari Supabase Dashboard, kemudian daftarkan role-nya pada tabel profiles.</div>
          </form></div>
        ) : null}

        {!configMissing && accessState === "denied" ? (
          <div className="admin-login-wrap"><div className="admin-panel"><AlertCircle size={28} color="#a33b32" /><h2>Akses admin belum diberikan</h2><p>{accessMessage}</p><button className="admin-ghost-btn" onClick={handleLogout}><LogOut size={14} /> Keluar dari akun</button></div></div>
        ) : null}

        {accessState === "admin" ? <>
          <div className="admin-top-actions"><button className="admin-ghost-btn" onClick={refresh} disabled={refreshing}><RefreshCw size={14} className={refreshing ? "spin" : ""} /> Muat ulang</button><button className="admin-ghost-btn" onClick={handleLogout}><LogOut size={14} /> Keluar</button></div>
          <div className="admin-stats">
            <div className="admin-stat"><span><ClipboardList size={14} /> Total booking</span><strong>{stats.total}</strong></div>
            <div className="admin-stat"><span><Clock3 size={14} /> Menunggu konfirmasi</span><strong>{stats.pending}</strong></div>
            <div className="admin-stat"><span><CheckCircle2 size={14} /> Dikonfirmasi</span><strong>{stats.confirmed}</strong></div>
            <div className="admin-stat"><span><Wallet size={14} /> Pembayaran lunas</span><strong>{stats.paid}</strong></div>
          </div>

          <div className="admin-toolbar"><h2>Daftar permintaan booking</h2><div className="admin-filters"><div style={{ position: "relative" }}><Search size={14} style={{ position: "absolute", left: 10, top: 11, color: "#8a938a" }} /><input style={{ paddingLeft: 31 }} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama, kode, WhatsApp..." /></div><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="all">Semua status</option>{bookingStatus.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}</select></div></div>

          {error && <div className="admin-error" role="alert">{error}</div>}
          {loadingBookings ? <div className="admin-empty"><RefreshCw className="spin" size={24} /><p style={{ marginTop: 12 }}>Memuat data booking...</p></div> : filteredBookings.length === 0 ? <div className="admin-empty"><ClipboardList size={30} /><h3>Belum ada data booking</h3><p>Permintaan yang masuk dari formulir website akan muncul di sini.</p></div> : (
            <div className="admin-booking-list">
              {filteredBookings.map((booking) => {
                const draft = draftChanges[booking.id] || {};
                const nextStatus = draft.status ?? booking.status;
                const nextPayment = draft.payment_status ?? booking.payment_status;
                const nextMethod = draft.payment_method ?? booking.payment_method;
                const changed = Object.keys(draft).length > 0;
                return <article className="admin-booking" key={booking.id}>
                  <div className="admin-booking-head"><div><strong>{booking.full_name}</strong><small>{booking.booking_code}</small></div><span className="admin-booking-date"><CalendarDays size={13} style={{ verticalAlign: "-2px", marginRight: 5 }} />{formatDateTime(booking.created_at)}</span></div>
                  <div className="admin-booking-details">
                    <span><b>LAYANAN</b>{booking.service_type}</span>
                    <span><b>TANGGAL</b>{formatDate(booking.start_date)}{booking.end_date ? ` – ${formatDate(booking.end_date)}` : ""}</span>
                    <span><b>JUMLAH ORANG</b><Users size={12} style={{ verticalAlign: "-2px", marginRight: 4 }} />{booking.guests}</span>
                    <span><b>KONTAK</b>{booking.phone}{booking.email ? ` · ${booking.email}` : ""}</span>
                  </div>
                  {booking.notes ? <p className="admin-booking-notes">Catatan: {booking.notes}</p> : null}
                  <div className="admin-booking-controls">
                    <label>Status booking<select value={nextStatus} onChange={(event) => stageChange(booking.id, "status", event.target.value)}>{bookingStatus.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}</select></label>
                    <label>Status pembayaran<select value={nextPayment} onChange={(event) => stageChange(booking.id, "payment_status", event.target.value)}>{paymentStatus.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}</select></label>
                    <label>Metode pembayaran<select value={nextMethod} onChange={(event) => stageChange(booking.id, "payment_method", event.target.value)}>{paymentMethods.map((method) => <option key={method.value} value={method.value}>{method.label}</option>)}</select></label>
                    <button type="button" disabled={!changed || savingId === booking.id} onClick={() => saveBooking(booking.id)}>{savingId === booking.id ? "Menyimpan..." : "Simpan perubahan"}</button>
                  </div>
                </article>;
              })}
            </div>
          )}
          <div className="admin-footer-note"><strong>Alur pembayaran manual:</strong> admin menghubungi pelanggan, memberikan instruksi transfer atau menerima pembayaran tunai, lalu memperbarui status pembayaran secara manual setelah memeriksa bukti atau penerimaan dana. Website ini tidak menggunakan payment gateway.</div>
        </> : null}
      </div>
    </main>
  );
}
