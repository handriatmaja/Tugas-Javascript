// main.js

// ========================
// Langkah 2 - Deklarasi Variabel dan Tipe Data
// ========================
const appName = "Electrical Engineering Score Analyzer";
let version = 1.0;
const author = "Kevin";

console.log(`Aplikasi: ${appName} v${version} oleh ${author}`);

// coba ubah let dan const:
// version bisa diubah
version = 1.1;
console.log(`Versi diperbarui: v${version}`);

// contoh error jika mengubah const (baris ini dikomentari karena akan menghentikan script)
// author = "Orang Lain"; // Uncaught TypeError: Assignment to constant variable.

// ========================
// Langkah 3 - Fungsi dan Arrow Function
// ========================
function greet(name) {
  return `Halo, ${name}!`;
}

const sayHello = (name) => `Selamat datang, ${name}!`;

console.log(greet("Rina"));
console.log(sayHello("Doni"));

// ========================
// Langkah 4 - Array dan Object
// ========================
const students = [
  { name: "Rina", score: 88 },
  { name: "Doni", score: 72 },
  { name: "Ayu", score: 95 },
  { name: "Bima", score: 67 },
  { name: "Lala", score: 82 },
];

for (const s of students) {
  console.log(s.name);
}

// ========================
// Langkah 5 - Destructuring & Spread Operator
// ========================
const { name: firstName, score: firstScore } = students[0];
console.log(`Mahasiswa pertama: ${firstName} (${firstScore})`);

const newStudents = [...students, { name: "Eka", score: 90 }];
console.log("newStudents (tanpa mengubah students):", newStudents);
console.log("students tetap:", students);

// ========================
// Langkah 6 - Array Methods: map, filter, reduce
// ========================
const passed = students.filter(s => s.score >= 80);
console.log("Mahasiswa lulus (score >= 80):", passed);

const namesUpper = students.map(s => s.name.toUpperCase());
console.log("Nama (UPPER):", namesUpper);

const avg = students.reduce((acc, s) => acc + s.score, 0) / students.length;
console.log("Rata-rata nilai:", avg.toFixed(2));

// ========================
// Langkah 7 - Fungsi Utility
// ========================
const getAverage = arr => arr.reduce((sum, s) => sum + s.score, 0) / arr.length;
const getPassed = arr => arr.filter(s => s.score >= 80);
const getTopStudent = arr => arr.reduce((best, s) => (best == null || s.score > best.score ? s : best), null);

console.log("Nilai rata-rata:", getAverage(students).toFixed(2));
console.log("Lulus:", getPassed(students).map(s => s.name).join(", "));
console.log("Mahasiswa terbaik:", getTopStudent(students).name);

// ========================
// Langkah 8 - Template Literal dan Output Rapi
// ========================
const avgScore = getAverage(students).toFixed(2);
const topStudent = getTopStudent(students);
console.log(`\nRingkasan Nilai
Rata-rata: ${avgScore}
Terbaik: ${top.name} (${top.score})
Jumlah Lulus: ${getPassed(students).length}/${students.length}`);

// ========================
// Bonus 1 - Fungsi Peringkat (rankStudents)
// ========================
// Mengembalikan array baru yang terurut dari tertinggi ke terendah tanpa mengubah array asli
const rankStudents = (arr) => {
  // copy lalu sort
  return [...arr].sort((a, b) => b.score - a.score);
};

const ranking = rankStudents(students);
console.log("Ranking (terbaik → terendah):", ranking);
console.log("Top 3:", ranking.slice(0, 3).map((s, i) => `${i+1}. ${s.name} (${s.score})`).join(" | "));

// ========================
// Bonus 2 - Tambah Nilai Huruf (toLetter) dan menambahkan properti letter
// ========================
const toLetter = score => {
  if (score >= 85) return "A";
  if (score >= 70) return "B";
  if (score >= 55) return "C";
  if (score >= 40) return "D";
  return "E";
};

// Buat array baru dengan properti letter tanpa mengubah students asli
const studentsWithLetter = students.map(s => ({ ...s, letter: toLetter(s.score) }));
console.log("studentsWithLetter:", studentsWithLetter);

// ========================
// Bonus 3 - Destructuring di getTopStudent
// ========================
// contoh: menerima array dan langsung pakai destructuring
const getTopStudentDestructured = ([first, ...rest]) => {
  // gabungkan first ke array lalu cari terbaik
  const arr = first ? [first, ...rest] : [];
  return arr.reduce((best, s) => (best == null || s.score > best.score ? s : best), null);
};

console.log("Top (destructured):", getTopStudentDestructured(students).name);

// ========================
// Optional Challenge (ESNext) - optional chaining / nullish coalescing
// ========================
const student = { name: "Rina", score: 88 }; // contoh tanpa advisor
console.log(student.advisor?.email ?? "Belum ada pembimbing");

// contoh dengan advisor
const student2 = { name: "Doni", score: 72, advisor: { email: "dosen@univ.ac.id" } };
console.log(student2.advisor?.email ?? "Belum ada pembimbing");
