(function () {
  // 1. Daftar jadwal hari libur/raya (Format: 'MM-DD')
  const jadwalHariRaya = {
    "01-01": {
      judul: "Selamat Tahun Baru!",
      pesan: "Semoga tahun ini membawa kebahagiaan dan kesuksesan untuk Anda."
    },
    "08-17": {
      judul: "Dirgahayu Republik Indonesia!",
      pesan: "Selamat merayakan Hari Kemerdekaan RI. Merdeka!"
    },
    "12-25": {
      judul: "Selamat Hari Natal!",
      pesan: "Damai dan sukacita menyertai Anda dan keluarga."
    },
    // Tambahkan tanggal lain di sini, misalnya Idul Fitri atau Imlek
    "01-02": {
      judul: "Selamat Tahun Baru!",
      pesan: "Semoga tahun ini membawa kebahagiaan dan kesuksesan untuk Anda."
  };

  const hariIni = new Date();
  const bulan = String(hariIni.getMonth() + 1).padStart(2, "0");
  const tanggal = String(hariIni.getDate()).padStart(2, "0");
  const kunciTanggal = `${bulan}-${tanggal}`;

  // Jika hari ini bukan hari raya atau sudah ditutup di sesi ini, hentikan skrip
  if (!jadwalHariRaya[kunciTanggal] || sessionStorage.getItem("welcome_ditutup_" + kunciTanggal)) {
    return;
  }

  // 2. Sisipkan CSS otomatis tanpa menyentuh style.css
  const style = document.createElement("style");
  style.textContent = `
    #holiday-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.85);
      z-index: 999999;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
      font-family: sans-serif;
    }
    .holiday-card {
      background: #ffffff;
      padding: 35px 25px;
      border-radius: 16px;
      max-width: 460px;
      width: 100%;
      text-align: center;
      box-shadow: 0 10px 30px rgba(0,0,0,0.4);
      animation: fadeInScale 0.35s ease-out;
    }
    .holiday-card h2 {
      margin: 0 0 12px;
      color: #1b5e20;
      font-size: 24px;
    }
    .holiday-card p {
      color: #444444;
      line-height: 1.6;
      margin: 0 0 24px;
    }
    .holiday-btn {
      background: #1b5e20;
      color: #ffffff;
      border: none;
      padding: 12px 28px;
      font-size: 15px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: bold;
    }
    .holiday-btn:hover { background: #144317; }
    @keyframes fadeInScale {
      from { opacity: 0; transform: scale(0.92); }
      to { opacity: 1; transform: scale(1); }
    }
  `;
  document.head.appendChild(style);

  // 3. Buat dan tampilkan modal setelah halaman selesai dimuat
  window.addEventListener("DOMContentLoaded", function () {
    const data = jadwalHariRaya[kunciTanggal];
    const overlay = document.createElement("div");
    overlay.id = "holiday-overlay";
    overlay.innerHTML = `
      <div class="holiday-card">
        <h2>${data.judul}</h2>
        <p>${data.pesan}</p>
        <button class="holiday-btn" id="close-holiday-btn">Lanjut ke Website</button>
      </div>
    `;
    document.body.appendChild(overlay);

    document.getElementById("close-holiday-btn").addEventListener("click", function () {
      overlay.remove();
      sessionStorage.setItem("welcome_ditutup_" + kunciTanggal, "true");
    });
  });
})();
