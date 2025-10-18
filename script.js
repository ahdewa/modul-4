 // Ambil elemen form dan ele men pesan error dari HTML
    const form = document.getElementById("myForm");
    const errorMessage = document.getElementById("errorMessage");

    // Tambahkan event listener saat form disubmit
    form.addEventListener("submit", function(event) {
      event.preventDefault(); // hentikan submit default (biar tidak refresh halaman)

      // Ambil nilai dari input form, lalu trim() untuk hapus spasi kosong di awal/akhir
      const nama = document.getElementById("nama").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      // 1. Cek apakah ada field kosong
      if (!nama || !email || !password) {
        errorMessage.textContent = "Semua field harus diisi!";
        return; // hentikan fungsi di sini
      }

      // 2. Validasi email dengan regex
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.match(emailPattern)) {
        errorMessage.textContent = "Format email tidak valid! (contoh: nama@domain.com)";
        return;
      }

      // 3. Validasi password (minimal 8 karakter)
      if (password.length < 8) {
        errorMessage.textContent = "Password minimal 8 karakter!";
        return;
      }

      // Jika semua validasi lolos → hapus pesan error
      errorMessage.textContent = "";
      // Tampilkan popup
      alert("Form berhasil dikirim!");
      // Reset form (kosongkan semua field)
      form.reset();
    });