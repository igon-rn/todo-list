// 1. Menangkap elemen HTML
const inputTugas = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const daftarTugas = document.querySelector("#daftar-tugas");

// 2. Mengambil data tugas dari localStorage (jika koosong, buat array kosong [])
let semuaTugas = JSON.parse(localStorage.getItem("daftarTugas")) || [];

// 3. Fungsi untuk menyimpan array semuaTugas ke localStorage
function simpanData() {
    localStorage.setItem("daftarTugas", JSON.stringify(semuaTugas));
}

// 4. Fungsi untuk menampilkan satu tugas ke layar
function tampilkanTugas(tugas, index) {
    const   itemTugas = document.createElement("li");

    const spanTeks = document.createElement("span");
    spanTeks.textContent = tugas.teks;

    // jika statusnya sudah selesai, langsung beri garis coret
    if (tugas.selesai) {
        spanTeks.classList.add("selesai");
    }

    // Saat teks diklik: ubah status selesai & simpan ulang
    spanTeks.addEventListener("click", function () {
        tugas.selesai = !tugas.selesai;
        spanTeks.classList.toggle("selesai");
        simpanData();
    });

    // Tombol hapus
    const   btnHapus = document.createElement("button");
    btnHapus.textContent = "Hapus";
    btnHapus.classList.add("btn-hapus");

    btnHapus.addEventListener("click", function () {
        // Hapus 1 data dari array berdasarkan posisinya (index)
        semuaTugas.splice(index, 1);
        simpanData();
        muatUlangDaftar();
    });

    itemTugas.appendChild(spanTeks);
    itemTugas.appendChild(btnHapus);
    daftarTugas.appendChild(itemTugas);
}

// 5. Fungsi untuk merender ulang seluruh daftar dari array
function muatUlangDaftar() {
    daftarTugas.innerHTML = "";
    semuaTugas.forEach(function (tugas, index) {
        tampilkanTugas(tugas, index);
    });
}

// 6. Event saat tombil "Tambah" diklik
btnTambah.addEventListener("click", function () {
    const teksTugas = inputTugas.value.trim();

    if (teksTugas === "") {
        alert("Tulis tugasmu dulu ya!");
        return;
    }

    // Masukkan tugas baru sebagai object { teks, selesai }
    semuaTugas.push({ teks: teksTugas, selesai: false });
    simpanData();
    muatUlangDaftar();

    inputTugas.value = "";
});

// 7. Jalankan saat halaman pertama kali dibuka
muatUlangDaftar();