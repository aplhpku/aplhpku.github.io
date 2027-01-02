(function () {
  // 1. Daftar jadwal hari libur/raya (Format: 'MM-DD')
  const jadwalHariRaya = {
    "01-01": {
      label: "Momen Spesial",
      judul: "Selamat Tahun Baru!",
      pesan: "Semoga tahun ini membawa kebahagiaan, kesehatan, dan kesuksesan dalam setiap langkah Anda."
    },
    "01-02": {
      label: "Momen Spesial",
      judul: "Selamat Tahun Baru!",
      pesan: "Semoga tahun ini membawa kebahagiaan, kesehatan, dan kesuksesan dalam setiap langkah Anda."
    },
    "08-17": {
      label: "Hari Kemerdekaan",
      judul: "Dirgahayu Republik Indonesia!",
      pesan: "Selamat merayakan Hari Kemerdekaan RI. Terus berkarya dan melangkah maju."
    },
    "12-25": {
      label: "Hari Raya",
      judul: "Selamat Hari Natal!",
      pesan: "Semoga damai, kehangatan, dan sukacita senantiasa menyertai Anda dan keluarga."
    }
  };

  const hariIni = new Date();
  const bulan = String(hariIni.getMonth() + 1).padStart(2, "0");
  const tanggal = String(hariIni.getDate()).padStart(2, "0");
  const kunciTanggal = `${bulan}-${tanggal}`;

  // Jika hari ini bukan jadwal hari raya atau sudah ditutup pada sesi ini, hentikan skrip
  if (!jadwalHariRaya[kunciTanggal] || sessionStorage.getItem("welcome_ditutup_" + kunciTanggal)) {
    return;
  }

  function tampilkanModal() {
    if (document.getElementById("holiday-overlay")) return;

    // 2. Style disesuaikan dengan palet warna, border, shadow, dan font website
    const style = document.createElement("style");
    style.textContent = `
      #holiday-overlay {
        position: fixed;
        inset: 0;
        background: rgba(12, 13, 16, 0.85);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        z-index: 999999;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 1.25rem;
        box-sizing: border-box;
        font-family: inherit;
      }

      .holiday-card {
        background: rgba(25, 27, 32, 0.96);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-top: 2px solid #d6a552;
        border-bottom: 2px solid #d6a552;
        border-radius: 8px;
        padding: 2.25rem 2rem;
        max-width: 440px;
        width: 100%;
        text-align: center;
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
        box-sizing: border-box;
        animation: holidayFadeIn 0.25s ease-out;
      }

      .holiday-badge {
        display: inline-block;
        padding: 0.3rem 0.75rem;
        margin-bottom: 1rem;
        border: 1px solid rgba(212, 163, 89, 0.35);
        border-radius: 8px;
        background: rgba(212, 163, 89, 0.08);
        color: var(--accent, #d4a359);
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }

      .holiday-card h2 {
        margin: 0 0 0.75rem;
        color: var(--text-primary, #f3f4f6);
        font-size: 1.35rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        line-height: 1.35;
      }

      .holiday-card p {
        margin: 0 0 1.75rem;
        color: var(--text-secondary, #9ca3af);
        font-size: 0.9rem;
        line-height: 1.65;
      }

      .holiday-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.65rem 1.4rem;
        border: 1px solid rgba(212, 163, 89, 0.45);
        border-radius: 8px;
        background: rgba(212, 163, 89, 0.12);
        color: var(--accent, #d4a359);
        font-family: inherit;
        font-size: 0.88rem;
        font-weight: 600;
        letter-spacing: 0.02em;
        cursor: pointer;
        transition: all 0.25s ease;
      }

      .holiday-btn:hover {
        border-color: #f6d38a;
        background: rgba(212, 163, 89, 0.22);
        color: #f6d38a;
        transform: translateY(-1px);
      }

      @keyframes holidayFadeIn {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @media (max-width: 720px) {
        .holiday-card {
          padding: 1.75rem 1.25rem;
        }
        .holiday-card h2 {
          font-size: 1.15rem;
        }
      }
    `;
    document.head.appendChild(style);

    const data = jadwalHariRaya[kunciTanggal];
    const overlay = document.createElement("div");
    overlay.id = "holiday-overlay";
    overlay.innerHTML = `
      <div class="holiday-card" role="dialog" aria-modal="true" aria-labelledby="holiday-title">
        <span class="holiday-badge">${data.label}</span>
        <h2 id="holiday-title">${data.judul}</h2>
        <p>${data.pesan}</p>
        <button type="button" class="holiday-btn" id="close-holiday-btn">Masuk ke Website</button>
      </div>
    `;
    document.body.appendChild(overlay);

    // Tutup saat tombol diklik atau area gelap di luar kartu diklik
    function tutupModal() {
      overlay.remove();
      sessionStorage.setItem("welcome_ditutup_" + kunciTanggal, "true");
    }

    document.getElementById("close-holiday-btn").addEventListener("click", tutupModal);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) tutupModal();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", tampilkanModal);
  } else {
    tampilkanModal();
  }
})();
