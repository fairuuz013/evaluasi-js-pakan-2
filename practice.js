let nama = "fairuuz orang suskes dunia akhirat "; // dari variabel   ini guna nya untuk  menampung value agar bisa di gunakaan 
// console.log(nama);   untuk menampilkan variabel di console 

// array
let banyakData = ["udin", "mullyouknow ", "fufufafa", "hidupJowa"];  // ini adalah  array bisa  di liat dia bisa menampung banyak veleu 
// console.log(banyakData);

let orangPertama = banyakData.shift();    // unutk menghapus orang pertama 
// console.log(orangPertama);

let grup1 = ["mullyouknow", "fufufafa"];
let grup2 = [" prawowo ", " mana 19 juta perkerja nya "];
let gabungGrup = grup1.concat(grup2);
// console.log(gabungGrup)

let namaTeman = [" wasa", "nindy ", "prabowo", "nopal ", "nicole "];
// console.log(namaTeman[4])
// console.log(namaTeman[1])
// console.log(namaTeman.length)

// penambah
let mobilI = ["mcleren", "ferrari", "merce ", "aston martin"];
mobilI.push("BMW");
// console.log(mobilI);

//hapus
let governmentShit = [
  "mpr ",
  "mk",
  "presiden",
  "dpr beban isi cuman sampah ngga bisa mikir tolol semua isi nya beban ",
];
governmentShit.pop();
// console.log(governmentShit);

// loop array
let angka = [1, 2, 3, 4, 5];
for (let i = 0; i < angka.length; i++) {
  // console.log('angka ke-' + (i+1) + ': ' + angka[i]);
}

let kota = ["bandung", "bekasi", "jakarta", "yogyakarta"];
let posisi = kota.indexOf("bekasi  ");
// console.log(posisi)

let alfabet1 = ["a", "b", "c", "d", "e"];
urutan = alfabet1.reverse();
// console.log(urutan)

let alfabet2 = ["e", "d", "c", "b", "a"];
urutan = alfabet2.sort();
// console.log(urutan)

let daftarPelajaran = ["pjok", "fisika", "kimia", "sbk"];

function cekMataPelajaran(mataPelajaran) {
  if (mataPelajaran.includes("fisika")) {
    console.log("fisika ada di daftar mata pelajaran");
  } else {
    console.log("fisika tidak ada di daftar mata pelajaran");
  }
}

let hargaBarang = [25000, 15000, 50000, 12000, 30000];
let totalHarga = hargaBarang.reduce(function (total, harga) {
  return total + harga;
}, 0);

// console.log(totalHarga);

let nilaiUjian = [65, 85, 55, 90, 70, 45];
let lulus = nilaiUjian.filter(function (nilai) {
  return nilai >= 70;
});
// console.log(lulus);

let namaTeman1 = ["Budi", "Siti", "Ahmad", "Dewi", "Rina"];
let cariTeman = namaTeman1.find(function (nama) {
  return nama[0] === "A";
});
// console.log(cariTeman);

let dataSiswa = [
  // fillter
  { nama: "minato", nilai: 98, jurusan: "ipa" },
  { nama: "kakashi", nilai: 95, jurusan: "ipa" },
  { nama: "naruto", nilai: 60, jurusan: "ipa" },
];

const data = dataSiswa.filter((j) => j.jurusan === "ipa");
// console.log('jurusan siswa:', data);

const mahasiswa = {
  // untuk
  alice: { math: 85, english: 90, science: 88 },
  bob: { math: 78, english: 85, science: 82 },
  carol: { math: 92, english: 89, science: 94 },
};
const namaMahasiswa = Object.keys(mahasiswa);
//  console.log(namaMahasiswa);

let buah = ["apel", "jeruk"];
let sayur = ["wortel", "bayam"];
// console.log(buah.concat(sayur));

// Gabung pake spread
let gabungan = [...buah, ...sayur];
// console.log(gabungan);



let kalimat = ["halo dunia", "belajar js"];

// Pisahin tiap kata
let hasil = kalimat.flatMap(item => item.split(" "));
console.log(hasil);



let orangGanteng

