//Memberi tahu bahwa script berhasil di load
alert('Selamat datang di Website UMKM Naturware');

//Menampilkan informasi variabel di console
const namaUMKM = 'Naturware';
console.log('namaUMKM:', namaUMKM);

document.addEventListener("DOMContentLoaded", function (){
const form = document.getElementById("formKontak");
const nama = document.getElementById("nama");
const email = document.getElementById("email");
const hp = document.getElementById("hp");
const pesan = document.getElementById("pesan");
const errorMsg = document.getElementById("errorMsg");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
    e.preventDefault(); //mencegah reload halaman
    if (nama.value === "" || email.value === "" || hp.value === "" || pesan.value  === "") {
        errorMsg.textContent = "Semua field harus diisi.";
        successMsg.textContent = "";
            return;
    }
    if (!/^[0-9]+$/.test(hp.value)) {
        successMsg.textContent = "";
        errorMsg.textContent = "Nomor HP hanya boleh berisi angka!";
        return;
    }

    errorMsg.textContent = "";
    successMsg.textContent = "Pesan berhasil dikirim!";
    
});
});

document.addEventListener("DOMContentLoaded", function () {
    const produkInput = document.getElementById("produkInput");
    const tambahBtn = document.getElementById("tambahBtn");
    const daftarProduk = document.getElementById("daftarProduk");
    const previewProduk = document.getElementById("previewProduk");
    const temaSelect = document.getElementById("temaSelect");

    //Event 1: Tambah produk ke daftar (click)
    tambahBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const namaProduk = produkInput.value.trim();
        if (namaProduk !== "") {
            const li = document.createElement("li");
            li.textContent = namaProduk;

            //Tambah Event Hapus (dblclick)
            li.addEventListener("dblclick", () => {
                if (confirm("Yakin ingin menghapus produk ini?")) {
                    li.remove();
                }
            });

            daftarProduk.appendChild(li);
            produkInput.value = "";
            previewProduk.textContent = "";
             }
    });

            //Event 2: preview input secara langsung (keyup)
            produkInput.addEventListener("keyup", function () {
                previewProduk.textContent = produkInput.value;
            });

            //Event 3: ubah tema background (change)
            temaSelect.addEventListener("change", function () {
                document.body.style.backgroundColor = temaSelect.value;
            });
       });

//VALIDASI SUBMIT
const form = document.getElementById("formKontak");

form.addEventListener("submit", function (event) {
    let valid = true;

    //nama harus diisi
    const nama = document.getElementById("nama");
    const errorNama = document.getElementById("errorNama");
    if (nama.value.trim() === "") {
        errorNama.textContent = "Nama wajib diisi.";
        valid = false;
    } else {
        errorNama.textContent ="";
    }

    //email harus valid dan domain harus @gmail.com
    const email = document.getElementById("email");
    const errorEmail = document.getElementById("errorEmail");
    const emailpattern = /^[^ ]+@gmail\.com$/i;
    if (!emailpattern.test(email.value)) {
        errorEmail.textContent = "Email harus @gmail.com dan format benar.";
        valid = false;
    } else {
        errorEmail.textContent = "";
    }

    //nomor HP hanya angka
    const hp = document.getElementById("hp");
    const errorNomorHP = document.getElementById("errorNomorHP");
    const hpPattern = /^[0-9]+$/;

    if (!hpPattern.test(hp.value.trim())) {
        errorNomorHP.textContent = "Nomor HP hanya boleh berisi angka.";
        valid = false;
    } else {
        errorNomorHP.textContent = "";
    }

    //jenis kelamin harus dipilih
    const jkLaki = document.getElementById("laki");
    const jkPerempuan = document.getElementById("perempuan");
    const errorJenisKelamin = document.getElementById("errorJenisKelamin");

    if (!jkLaki.checked && !jkPerempuan.checked) {
        errorJenisKelamin.textContent = "Pilih jenis kelamin.";
        valid = false;
    } else {
        errorJenisKelamin.textContent = "";
    }

    //kategori harus dipilih
    const kategori = document.getElementById("kategori");
    const errorKategori = document.getElementById("errorKategori");
    if (kategori.value === "") {
        errorKategori.textContent = "Pilih salah satu kategori.";
        valid = false;
    } else {
        errorKategori.textContent = "";
    }

    //tanggal harus diisi
    const tanggal = document.getElementById("tanggal");
    const errorTanggal = document.getElementById("errorTanggal");

    if (tanggal.value === "") {
        errorTanggal.textContent = "Tanggal wajib diisi.";
        valid = false;
    } else {
        errorTanggal.textContent = "";
    }

    //pesan minimal 10 
    const pesan = document.getElementById("pesan");
    const errorPesan = document.getElementById("errorPesan");
    if(pesan.value.trim().length < 10) {
        errorPesan.textContent = "Pesan minimal 10 karakter.";
        valid= false; 
    } else {
        errorPesan.textContent = "";
    }

    if (!valid) {
        event.preventDefault(); //gagalkan submit
    } else {
        alert("Pesan berhasil dikirim!");
        form.reset();
    }
});

//VALIDASI REAL-TIME DENGAN EVENT INPUT DAN BLUR
document.getElementById("nama").addEventListener("blur", function () {
    const errorNama = document.getElementById("errorNama");
    if (this.value.trim() === "") {
        errorNama.textContent = "Nama wajib diisi.";
    } else {
        errorNama.textContent = "";
    }
});

document.getElementById("pesan").addEventListener("input", function() {
    const errorPesan = document.getElementById("errorPesan");
    if (this.value.trim().length < 10) {
        errorPesan.textContent = "Pesan minimal 10 karakter."
    } else {
        errorPesan.textContent = "";
    }
});

//VALIDASI CHEKBOX 
document.getElementById("langganan").addEventListener("change", function () 
{
    if (this.checked) {
        alert("Terima kasih telar berlanggan newslatter!");
    }
});

// ============
// FORM WEBINAR 
// ============
formWebinar.addEventListener("submit", function (event) {
    event.preventDefault();
    let valid = true;

    //nama harus lebih dari 3
    const nama = document.getElementById("namaWebinar");
    const errorNama = document.getElementById("errorNamaWebinar");
    if (nama.value.trim().length < 3) {
        errorNama.textContent = "Nama minimal 3 karakter.";
        valid = false;
    } else {
        errorNama.textContent = "";
    }

    //email harus @gmail.com
    const email = document.getElementById("emailWebinar");
    const errorEmail = document.getElementById("errorEmailWebinar");
    const emailpattern = /^[^ ]+@gmail\.com$/i;
    if (!emailpattern.test(email.value)) {
        errorEmail.textContent = "Email harus @gmail.com.";
        valid = false;
    } else {
        errorEmail.textContent = "";
    }

    //no hp harus angka
    const hp = document.getElementById("hpWebinar");
    const errorHP = document.getElementById("errorHpWebinar");
    const hpPattern = /^[0-9]+$/;

    if (!hpPattern.test(hp.value.trim())) {
        errorHP.textContent = "Nomor HP harus angka.";
        valid = false;
    } else {
        errorHP.textContent = "";
    }

    //topik harus dipilih
    const topik = document.getElementById("topikWebinar");
    const errorTopik = document.getElementById("errorTopikWebinar");

    if (topik.value === "") {
        errorTopik.textContent = "Pilih topik webinar.";
        valid = false;
    } else {
        errorTopik.textContent = "";
    }

    //syarat dan ketentuan
    const syarat = document.getElementById("syaratWebinar");
    const errorSyarat = document.getElementById("errorSyaratWebinar");

    if (!syarat.checked) {
        errorSyarat.textContent = "Harus menyetujui syarat & ketentuan.";
        valid = false;
    } else {
        errorSyarat.textContent = "";
    }

    if (valid) {
        alert("Pendaftaran webinar berhasil!");
        formWebinar.reset();
    }
});

//VALIDASI REAL-TIME DENGAN EVENT INPUT DAN BLUR
document.getElementById("nama").addEventListener("blur", function () {
    const errorNama = document.getElementById("errorNama");
    if (this.value.trim() === "") {
        errorNama.textContent = "Nama wajib diisi.";
    } else {
        errorNama.textContent = "";
    }
});

document.getElementById("pesan").addEventListener("input", function() {
    const errorPesan = document.getElementById("errorPesan");
    if (this.value.trim().length < 10) {
        errorPesan.textContent = "Pesan minimal 10 karakter."
    } else {
        errorPesan.textContent = "";
    }
});

// VALIDASI REAL-TIME

//nama(input)
document.getElementById("namaWebinar").addEventListener("input", function () {
    const errorNama = document.getElementById("errorNamaWebinar");

    if (this.value.trim().length < 3) {
        errorNama.textContent = "Nama minimal 3 karakter.";
    } else {
        errorNama.textContent = "";
    }
});

//email(blur)
document.getElementById("emailWebinar").addEventListener("blur", function () {
    const errorEmail = document.getElementById("errorEmailWebinar");

    if (this.value.includes("@yahoo.com")) {
        errorEmail.textContent = "Tidak boleh menggunakan email yahoo.com.";
    } else if (!/^[^ ]+@[^ ]+\.[a-z]{2,}$/i.test(this.value)) {
        errorEmail.textContent = "Gunakan email valid.";
    } else {
        errorEmail.textContent = "";
    }
});

// hp(input)
document.getElementById("hpWebinar").addEventListener("input", function () {
    const errorHP = document.getElementById("errorHpWebinar");

    if (!/^[0-9]*$/.test(this.value)) {
        errorHP.textContent = "Nomor HP hanya boleh angka.";
    } else {
        errorHP.textContent = "";
    }
});

// topik(change)
document.getElementById("topikWebinar").addEventListener("change", function () {
    const errorTopik = document.getElementById("errorTopikWebinar");

    if (this.value === "") {
        errorTopik.textContent = "Pilih topik webinar.";
    } else {
        errorTopik.textContent = "";
    }
});

// syarat (change)
document.getElementById("syaratWebinar").addEventListener("change", function () {
    const errorSyarat = document.getElementById("errorSyaratWebinar");

    if (!this.checked) {
        errorSyarat.textContent = "Harus dicentang.";
    } else {
        errorSyarat.textContent = "";
    }
});