// Uji pengambilan nama depan untuk sapaan di Beranda.
import test from "node:test";
import assert from "node:assert/strict";
import { namaDepan } from "../src/nama.js";

test("nama depan biasa dirapikan huruf besarnya", () => {
  assert.equal(namaDepan("ahmad fauzi"), "Ahmad");
  assert.equal(namaDepan("AHMAD FAUZI"), "Ahmad");
  assert.equal(namaDepan("  Siti   Aminah "), "Siti");
});

test("sapaan dan gelar di depan dilewati", () => {
  assert.equal(namaDepan("BPK. AHMAD FAUZI"), "Ahmad");
  assert.equal(namaDepan("Ibu Rina"), "Rina");
  assert.equal(namaDepan("Hj. Siti Aminah"), "Siti");
  assert.equal(namaDepan("H. Abdul Somad"), "Abdul");
  assert.equal(namaDepan("Ustadz Hanan"), "Hanan");
  assert.equal(namaDepan("dr. Nadia Putri"), "Nadia");
});

test("inisial dilewati", () => {
  assert.equal(namaDepan("M. Rizky Pratama"), "Rizky");
  assert.equal(namaDepan("m rizky"), "Rizky");
});

test("nama satu kata, berapostrof, dan berhuruf khusus tetap utuh", () => {
  assert.equal(namaDepan("Muhammad"), "Muhammad");
  assert.equal(namaDepan("ma'ruf amin"), "Ma'ruf");
  assert.equal(namaDepan("zainab"), "Zainab");
});

test("angka, emoji, dan simbol dibuang; kosong bila tak ada nama", () => {
  assert.equal(namaDepan("Andi123 🙂"), "Andi");
  assert.equal(namaDepan(""), "");
  assert.equal(namaDepan(null), "");
  assert.equal(namaDepan("Bapak"), "");
  assert.equal(namaDepan("123 456"), "");
});

test("nama sangat panjang dipotong agar tidak merusak tata letak", () => {
  assert.equal(namaDepan("Abdurrahmanabdullahsyah Putra").length, 16);
});
