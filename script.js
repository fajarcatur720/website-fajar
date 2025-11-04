const form = document.getElementById("pesanForm");
const hasil = document.getElementById("hasil");

// Saat form dikirim
form.addEventListener("submit", function(event) {
  event.preventDefault(); // Supaya tidak reload halaman

  const nama = document.getElementById("nama").value;
  const pesan = document.getElementById("pesan").value;

  // Tampilkan hasil ke halaman
  hasil.textContent = `Terima kasih, ${nama}! Pesanmu: "${pesan}" sudah terkirim.`;

  // Simpan ke localStorage (bonus)
  localStorage.setItem("namaTerakhir", nama);

  // Reset form
  form.reset();
});

// Saat halaman dibuka, tampilkan sapaan jika sudah pernah isi
window.addEventListener("load", function() {
  const namaSebelumnya = localStorage.getItem("namaTerakhir");
  if (namaSebelumnya) {
    hasil.textContent = `Halo kembali, ${namaSebelumnya}! 👋`;
  }
});
