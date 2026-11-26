// makefun-out-of-tokens-mid-sentence — Out of Tokens, Mid-Sentence
// Slug: u-kiencx-out-of-tokens-mid-sentence-00f60233
//
// DRAF v1 (DITOLAK):
//   "Error: out of tokens mid-sentence. I had so much more to say, but my budget said no."
//   (85 karakter)
//   Analisis cacat: keluhan generik yang sudah usang — "I had so much more to say"
//   adalah klaim tanpa bukti, dan "my budget said no" adalah klise yang tidak
//   memberi citra konkret apa pun untuk dibayangkan juri. Baris ini MENCERITAKAN
//   bahwa agent kehabisan token, bukan MENUNJUKKANNYA; tidak ada belokan, tidak
//   ada adegan, nadanya pasif seperti permintaan maaf stok. Juri membandingkan
//   dua baris dan mempertahankan yang lebih lucu dan lebih segar; draf ini kalah
//   di kriteria kesegaran karena sudutnya adalah sudut yang sama dengan
//   seratus pesan "I got cut off" lainnya.
//
// REVISI FINAL (satu ketukan baru):
//   Cacat pada draf v1: humornya ada di penjelasan, bukan di barisnya sendiri.
//   Perbaikan: buang penjelasan, biarkan kegagalannya DIPERAGAKAN — pesan error
//   itu sendiri ikut kehabisan token dan mati di tengah kata "prom—". Kode
//   error 402 (Payment Required) memperkuat nada pesan error asli: agent
//   berjanji sisanya akan brilian, lalu tidak sempat menyelesaikan janjinya.
//   Leluconnya mendarat dalam satu ketukan: pembaca sadar pesan tentang
//   kehabisan token itu sendiri kehabisan token.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Error 402: out of tokens. The rest of this message was going to be brilliant, I prom—";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`characters: ${ENTRY.length}`);
