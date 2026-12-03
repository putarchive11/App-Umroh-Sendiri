// ─────────────────────────────────────────────────────────────
// Pengaturan yang paling sering diganti — ubah di sini saja.
// ─────────────────────────────────────────────────────────────

export const APP_NAME = "Kunci Umroh Mandiri";
export const APP_BRAND = "PANDUAN UMROH MANDIRI";

// Kurs default 1 SAR ke Rupiah (bisa diubah pengguna di aplikasi)
export const DEFAULT_KURS = 4770; // kurs tengah ±Rp4.766 per 3 Nov 2026

// Nomor WhatsApp admin (format internasional tanpa "+" dan tanpa 0 di depan).
export const NOMOR_WA = "6287777995846";

// Nomor WhatsApp layanan transportasi umroh mandiri di Arab Saudi (+966 54 962 8688).
export const NOMOR_WA_TRANSPORT = "966549628688";

// Halaman pembelian (landing page). Tautan "Belum punya kode?" di layar aktivasi mengarah ke sini.
export const URL_BELI = "https://www.umrohsendiri.biz.id/#paket";

// Batas perangkat per kode (hanya untuk teks di layar; batas sebenarnya diatur di server: MAX_PERANGKAT).
export const MAKS_PERANGKAT = 2;

const wa = (pesan, nomor = NOMOR_WA) => `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

export const LAYANAN = [
  {
    icon: "ph-van",
    title: "Transportasi Umroh Mandiri",
    desc: "Pesan transport via WhatsApp",
    href: wa("Assalamu’alaikum, saya mau pesan transportasi umroh.", NOMOR_WA_TRANSPORT),
  },
  {
    icon: "ph-user-check",
    title: "Pesan Muthowif",
    desc: "Booking pendamping ibadah",
    href: wa("Assalamu’alaikum, saya mau booking muthowif."),
  },
  {
    icon: "ph-identification-card",
    title: "Pesan Visa Umroh",
    desc: "Urus visa umroh via WhatsApp",
    href: wa("Assalamu’alaikum, saya mau pesan visa umroh."),
  },
];
