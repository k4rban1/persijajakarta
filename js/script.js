// P14: komentar & variabel
/* Script sederhana Portal Persija Jakarta */
var klub = "Persija Jakarta";

// P15: alert, prompt, confirm
function sapa() {
  var nama = prompt("Siapa namamu?", "Jakmania");
  if (nama != null) { alert("Halo " + nama + ", selamat datang di " + klub + "!"); }
}
function konfirmasi() {
  if (confirm("Yakin ingin menghapus data form?")) { return true; }
  return false;
}

// P16: tipe data & operator
function hitungTiket() {
  var harga = parseInt(document.getElementById("kategori").value);
  var jumlah = parseInt(document.getElementById("jumlah").value);
  var total = harga * jumlah;
  var diskon = 0;
  // P17: struktur kendali if
  if (jumlah >= 5) { diskon = total * 0.1; }
  else if (jumlah >= 3) { diskon = total * 0.05; }
  document.getElementById("hasil").innerHTML =
    "Total: Rp " + total + "<br>Diskon: Rp " + diskon + "<br><b>Bayar: Rp " + (total - diskon) + "</b>";
}

// P17: switch & looping while
function hitungPoin() {
  var m = parseInt(document.getElementById("menang").value);
  var s = parseInt(document.getElementById("seri").value);
  var poin = m * 3 + s;
  var ket;
  switch (true) {
    case poin >= 30: ket = "Papan atas"; break;
    case poin >= 15: ket = "Papan tengah"; break;
    default: ket = "Waspada degradasi";
  }
  document.getElementById("hasil-poin").innerHTML = "Poin: <b>" + poin + "</b> (" + ket + ")";
}
function tampilAngka() {
  var i = 1, teks = "";
  while (i <= 5) { teks += i + " "; i++; }
  alert("Looping while: " + teks);
}

// P18: function dengan return & array
function kali2(a) { return a * 2; }
// Data skuad: [no, nama depan, nama belakang, posisi, umur, foto]
var namaNegara = { id: "Indonesia", rs: "Serbia", hr: "Kroasia", ba: "Bosnia & Herzegovina", jp: "Jepang", br: "Brasil", se: "Swedia", kr: "Korea Selatan" };
var pemain = [
  [1, "Muchamad", "Aqil Savik", "GOALKEEPER", 27, "images/skuad/muchamad-aqil-savik.webp", "id"],
  [22, "Hafizh", "Rizkianur", "GOALKEEPER", 20, "images/skuad/hafizh-rizkianur.webp", "id"],
  [23, "Nadeo", "Argawinata", "GOALKEEPER", 29, "images/skuad/nadeo-argawinata.webp", "id"],
  [26, "Andritany", "Ardhiyasa", "GOALKEEPER", 34, "images/skuad/andritany-ardhiyasa.webp", "id"],
  [2, "Ilham", "Rio Fahmi", "DEFENDER", 25, "images/skuad/ilham-rio-fahmi.webp", "id"],
  [5, "Rizky", "Ridho Ramadhani", "DEFENDER", 25, "images/skuad/rizky-ridho-ramadhani.webp", "id"],
  [6, "Radovan", "Pankov", "DEFENDER", 31, "images/skuad/radovan-pankov.webp", "rs"],
  [18, "Pratama", "Arhan Alif Rifai", "DEFENDER", 24, "images/skuad/pratama-arhan-alif-rifai.webp", "id"],
  [21, "Jordi", "Amat", "DEFENDER", 34, "images/skuad/jordi-amat.webp", "id"],
  [25, "Shayne", "Elian Jay Pattynama", "DEFENDER", 28, "images/skuad/shayne-elian-jay-pattynama.webp", "id"],
  [30, "Denis", "Kolinger", "DEFENDER", 32, "images/skuad/denis-kolinger.webp", "hr"],
  [50, "Kerim", "Memija", "DEFENDER", 30, "images/skuad/kerim-memija.webp", "ba"],
  [56, "Muhammad", "Fajar Fathurrahman", "DEFENDER", 24, "images/skuad/muhammad-fajar-fathurrahman.webp", "id"],
  [77, "Dony", "Tri Pamungkas", "DEFENDER", 21, "images/skuad/dony-tri-pamungkas.webp", "id"],
  [7, "Victor", "Jonson Benjamin Dethan", "MIDFIELDER", 22, "images/skuad/victor-jonson-benjamin-dethan.webp", "id"],
  [8, "Witan", "Sulaeman", "MIDFIELDER", 25, "images/skuad/witan-sulaeman.webp", "id"],
  [10, "Marselino", "Ferdinan", "MIDFIELDER", 22, "images/skuad/marselino-ferdinan.webp", "id"],
  [11, "Arlyansyah", "Abdulmanan", "MIDFIELDER", 20, "images/skuad/arlyansyah-abdulmanan.webp", "id"],
  [27, "Nathan", "Fariel Kusuma", "MIDFIELDER", 21, "images/skuad/nathan-fariel-kusuma.webp", "id"],
  [33, "Stjepan", "Loncar", "MIDFIELDER", 30, "images/skuad/stjepan-loncar.webp", "ba"],
  [44, "Kyohei", "Yoshino", "MIDFIELDER", 32, "images/skuad/kyohei-yoshino.webp", "jp"],
  [47, "Figo", "Dennis", "MIDFIELDER", 20, "images/skuad/figo-dennis.webp", "id"],
  [58, "Muhammad", "Rayhan Hannan", "MIDFIELDER", 22, "images/skuad/muhammad-rayhan-hannan.webp", "id"],
  [97, "Fabio", "Calonego", "MIDFIELDER", 29, "images/skuad/fabio-calonego.webp", "br"],
  [9, "Alexander", "Thomas Jeremejeff", "FORWARD", 33, "images/skuad/alexander-thomas-jeremejeff.webp", "se"],
  [13, "Kwon", "Changhoon", "FORWARD", 32, "images/skuad/kwon-changhoon.webp", "kr"],
  [17, "Ivan", "Mamut", "FORWARD", 29, "images/skuad/ivan-mamut.webp", "hr"],
  [98, "Eksel", "Timothy Joseph Runtukahu", "FORWARD", 28, "images/skuad/eksel-timothy-joseph-runtukahu.webp", "id"]
];

// P17: looping + P18: array, tampilkan kartu pemain sesuai filter posisi
function renderSkuad(filter) {
  var html = "", jumlah = 0;
  var daftarPosisi = ["GOALKEEPER", "DEFENDER", "MIDFIELDER", "FORWARD"];
  for (var p = 0; p < daftarPosisi.length; p++) {
    if (filter != "SEMUA" && filter != daftarPosisi[p]) { continue; }
    var kartu = "", n = 0;
    for (var i = 0; i < pemain.length; i++) {
      var d = pemain[i];
      if (d[3] == daftarPosisi[p]) {
        kartu += '<div class="kartu-pemain">' +
          '<div class="foto"><img src="' + d[5] + '" alt="' + d[1] + ' ' + d[2] + '">' +
          '<img class="bendera" src="https://flagcdn.com/w40/' + d[6] + '.png" alt="' + namaNegara[d[6]] + '" title="' + namaNegara[d[6]] + '"></div>' +
          '<div class="info"><div class="baris"><span class="no">' + d[0] + '</span>' +
          '<span class="blok"><small>' + d[1] + '</small><b title="' + d[1] + ' ' + d[2] + '">' + d[2] + '</b></span></div>' +
          '<div class="meta">' + d[3] + ' &bull; ' + d[4] + ' YRS</div>' +
          '<button class="btn-profil" onclick="profilPemain(' + i + ')">PLAYER PROFILE <span>&rsaquo;</span></button></div></div>';
        n++;
      }
    }
    jumlah += n;
    html += '<div class="header-posisi"><span class="judul"><i></i>' + daftarPosisi[p] + 'S</span><span class="jumlah">' + n + ' MEMBERS</span></div>' +
            '<div class="grid">' + kartu + '</div>';
  }
  document.getElementById("wadah-skuad").innerHTML = html;
  document.getElementById("info-filter").innerHTML = "Menampilkan " + jumlah + " pemain (" + filter + ")";
}

// P15: alert untuk tombol Player Profile
function profilPemain(i) {
  var d = pemain[i];
  alert("No. " + d[0] + "\n" + d[1] + " " + d[2] + "\nPosisi: " + d[3] + "\nUsia: " + d[4] + " tahun");
  alert("No. " + d[0] + "\n" + d[1] + " " + d[2] + "\nPosisi: " + d[3] + "\nUsia: " + d[4] + " tahun\nNegara: " + namaNegara[d[6]]);
}

// Data staf & ofisial: [nama depan, nama belakang, jabatan, umur, foto, kode negara]
var staf = [
  ["Ardhi", "Tjahjoko", "TEAM MANAGER", null, "images/official/ardhi-tjahjoko.webp", "id"],
  ["Francis", "Wewengkang", "ASSISTANT COACH", 55, "images/official/francis-wewengkang.webp", "id"],
  ["Shin", "Tae Yong", "HEAD COACH", null, "images/official/shin-tae-yong.webp", "kr"],
  ["Seo", "Jeongseok", "TRANSLATOR", null, "images/official/seo-jeongseok.webp", "kr"],
  ["Kim", "Jongjin", "ANALYST", null, "images/official/kim-jongjin.webp", "kr"],
  ["Cho", "Byung Kuk", "ASSISTANT COACH", null, "images/official/cho-byung-kuk.webp", "kr"],
  ["Choi", "In Cheul", "ASSISTANT COACH", null, "images/official/choi-in-cheul.webp", "kr"],
  ["Kim", "Dongki", "ASSISTANT COACH", null, "images/official/kim-dongki.webp", "kr"],
  ["Huh", "Ji Sub", "PHYSICAL COACH", null, "images/official/huh-ji-sub.webp", "kr"],
  ["Hwang", "Jihwan", "PHYSICAL COACH", null, "images/official/hwang-jihwan.webp", "kr"],
  ["Yoo", "Jaehoon", "GK COACH", null, "images/official/yoo-jaehoon.webp", "kr"],
  ["Maman", "Abdurrahman", "ASSISTANT COACH", 44, "images/official/maman-abdurrahman.webp", "id"],
  ["Taji", "Prashetio", "ASSISTANT COACH", 34, "images/official/taji-prashetio.webp", "id"],
  ["Muhammad", "Adeansah", "TEAM DOCTOR", null, "images/official/muhammad-adeansah.webp", "id"],
  ["Jeremia", "Halomoan Simamora", "PHYSIOTHERAPIST", null, "images/official/jeremia-halomoan-simamora.webp", "id"],
  ["Regi", "Hariansyah", "ASSISTANT TEAM MANAGER", null, "images/official/regi-hariansyah.webp", "id"],
  ["Kukuh", "Wahyudi", "MEDIA OFFICER", null, "images/official/kukuh-wahyudi.webp", "id"],
  ["Gusdiartomo", "Tomo", "PHYSIOTHERAPIST", null, "images/official/gusdiartomo-tomo.webp", "id"],
  ["Aditya", "Julistyawan", "MASSEUR", null, "images/official/aditya-julistyawan.webp", "id"],
  ["Muhammad", "Fayyadh F.", "ANALYST", null, "images/official/muhammad-fayyadh-f.webp", "id"],
  ["Paruhum", "Rico Yohanes", "DOCTOR", null, "images/official/paruhum-rico-yohanes.webp", "id"],
  ["Khairul", "Imam", "PHOTOGRAPHER", null, "images/official/khairul-imam.webp", "id"],
  ["Faizal", "Maulana Akbar", "VIDEOGRAPHER", null, "images/official/faizal-maulana-akbar.webp", "id"],
  ["Candra", "Darmawan", "KITMAN", null, "images/official/candra-darmawan.webp", "id"],
  ["Aries", "Tri Kurniawan", "KITMAN", null, "images/official/aries-tri-kurniawan.webp", "id"]
];

function renderStaf() {
  var html = "";
  for (var i = 0; i < staf.length; i++) {
    var s = staf[i];
    var umur = "";
    if (s[3] != null) { umur = " &bull; " + s[3] + " YRS"; }
    html += '<div class="kartu-pemain kartu-staf">' +
      '<div class="foto"><img src="' + s[4] + '" alt="' + s[0] + ' ' + s[1] + '">' +
      '<img class="bendera" src="https://flagcdn.com/w40/' + s[5] + '.png" alt="' + namaNegara[s[5]] + '" title="' + namaNegara[s[5]] + '">' +
      '<span class="lencana">OFFICIAL</span></div>' +
      '<div class="info"><small class="depan">' + s[0] + '</small><b class="belakang">' + s[1] + '</b>' +
      '<div class="jabatan">' + s[2] + umur + '</div>' +
      '<div class="btn-staf">TECHNICAL STAFF <span>&#9737;</span></div></div></div>';
  }
  document.getElementById("wadah-staf").innerHTML = '<div class="grid">' + html + '</div>';
}

// Hanya satu audio yang berbunyi dalam satu waktu
function jagaSatuAudio() {
  var semua = document.getElementsByTagName("audio");
  for (var i = 0; i < semua.length; i++) {
    semua[i].addEventListener("play", function () {
      for (var j = 0; j < semua.length; j++) {
        if (semua[j] != this) { semua[j].pause(); }
      }
    });
  }
}