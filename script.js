// 1. Menangkap elemen HTML
const inputTugas = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const daftarTugas = document.querySelector("#daftar-tugas");

// 2. Fungsi untuk menambah tugas baru
btnTambah.addEventListener("click", function () {
    const teksTugas = inputTugas.value.trim();

    // Cek jika input kosong
    if (teksTugas == "") {
        alert("Tulis tugasmu dulu ya!");
        return;
    }


// Membuat elemen <li> baru
const itemTugas = document.createElement("li");

// Membuat teks tugas yang bisa diklik untuk dicoret (selesai)
const spanTeks = document.createElement("span");
spanTeks.textContent = teksTugas;
spanTeks.addEventListener("click", function () {
    spanTeks.classList.toggle("selesai");
});

// Membuat tombol hapus
const btnHapus = document.createElement("button");
btnHapus.textContent = "Hapus";
btnHapus.classList.add("btn-hapus");
btnHapus.addEventListener("click", function () {
    itemTugas.remove();
});

// Memasukkan teks & tombol hapus ke dalam <li>, lalu ke dalam <ul>
itemTugas.appendChild(spanTeks);
itemTugas.appendChild(btnHapus);
daftarTugas.appendChild(itemTugas);

// Mengosongkan kembali kota input
inputTugas.value = "";
});