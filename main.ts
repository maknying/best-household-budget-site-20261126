// DompetKeluarga — program penyerahan entry (Node 22, stdlib saja).
//
// Tugas program ini cuma satu: menyalin situs statis di app/ dan tangkapan layar
// di screenshots/ dari repo ini ke direktori keluaran, lalu menulis dossier.json
// di sana memakai buildDossier dari vendor/makefun-frontend.ts. Dossier itulah
// ringkasan yang dibaca juri: tangkapan layar, file first-load beserta ukurannya,
// dan teks sumber situsnya.
//
// Di luar container grader, direktori keluaran diambil dari env
// MAKEFUN_OUTPUT_DIR (default /output):
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Lokasi repo ini (folder tempat main.ts berada) dan direktori keluaran.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Mulai dari keluaran yang bersih supaya tidak ada sisa run sebelumnya.
rmSync(outputDir, { recursive: true, force: true });
mkdirSync(outputDir, { recursive: true });

// Salin situsnya apa adanya — tanpa build step, tanpa perubahan isi.
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

// Salin tangkapan layar bila ada (wajib ada 3–4 file untuk entry yang sah).
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// Tulis dossier persis seperti yang ditulis library make.fun sendiri; jangan
// diotak-atik hasilnya — scorer membandingkan byte per byte dengan salinannya.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(`dossier written to ${join(outputDir, 'dossier.json')}`);
