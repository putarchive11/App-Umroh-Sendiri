// Ambil nama panggilan (nama depan) dari nama lengkap pembeli untuk sapaan di Beranda.
// Contoh: "BPK. AHMAD FAUZI" → "Ahmad", "m. rizky pratama" → "Rizky", "Hj. Siti Aminah" → "Siti".

// Sapaan/gelar di depan nama yang dilewati (dibandingkan tanpa titik, huruf kecil).
const GELAR = new Set([
  "bapak", "bpk", "pak", "ibu", "bu", "sdr", "sdri", "saudara", "saudari",
  "tuan", "nyonya", "ny", "nona", "mas", "mbak", "kak", "bang", "akhi", "ukhti",
  "h", "hj", "haji", "hajjah", "kh", "ust", "ustadz", "ustaz", "ustadzah", "ustazah",
  "dr", "drs", "dra", "ir", "prof", "mr", "mrs", "ms",
]);

const KAPITAL = (k) => k.charAt(0).toLocaleUpperCase("id-ID") + k.slice(1).toLocaleLowerCase("id-ID");

/** Nama depan yang rapi untuk sapaan, atau "" bila tidak ada nama yang layak. */
export function namaDepan(nama) {
  const kata = String(nama || "")
    .normalize("NFC")
    .replace(/[^\p{L}\p{M}'’.\s-]/gu, " ") // buang angka, emoji, dan simbol
    .split(/\s+/)
    .map((k) => k.replace(/^[.'’-]+|[.'’-]+$/g, ""))
    .filter(Boolean);
  for (const k of kata) {
    const polos = k.replace(/\./g, "").toLocaleLowerCase("id-ID");
    if (!polos || GELAR.has(polos)) continue;
    if (polos.length === 1 || /^\p{L}\.$/u.test(k)) continue; // inisial seperti "M." atau "A"
    return KAPITAL(k.replace(/\./g, "")).slice(0, 16);
  }
  return "";
}
