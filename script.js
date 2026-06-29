let dataResto = JSON.parse(localStorage.getItem("dataResto")) || [];

const list = document.getElementById("list"),
nama = document.getElementById("nama"),
nomor = document.getElementById("nomor"),
pesan = document.getElementById("pesan");

const format = n => n.startsWith("08") ? "62" + n.slice(1) : n;

// Menyimpan data ke LocalStorage
function simpanData() {
    localStorage.setItem("dataResto", JSON.stringify(dataResto));
}

// Menampilkan data ke tabel
function render() {
    list.innerHTML = "";

    dataResto.forEach((r, i) => {
        list.innerHTML += `
        <tr>
            <td>${r.nama}</td>
            <td>${r.nomor}</td>
            <td>
                <button class="${r.kirim ? 'done' : ''}" onclick="kirim(${i})">
                    ${r.kirim ? 'TERKIRIM' : 'KIRIM'}
                </button>
            </td>
        </tr>`;
    });
}

// Menambahkan target baru
function tambah() {
    if (!nama.value || !nomor.value) return;

    dataResto.push({
        nama: nama.value,
        nomor: format(nomor.value),
        kirim: false
    });

    simpanData(); // Simpan setelah tambah data

    nama.value = "";
    nomor.value = "";

    render();
}

// Mengirim WhatsApp
function kirim(i) {
    let r = dataResto[i];

    if (r.kirim) return;

    let txt = encodeURIComponent(
        pesan.value.replaceAll("(nama Resto)", r.nama)
    );

    window.open(`https://wa.me/${r.nomor}?text=${txt}`, "_blank");

    r.kirim = true;

    simpanData(); // Simpan status TERKIRIM

    render();
}

// Render data saat halaman pertama kali dibuka
render();
