(function () {
  // 1. Daftar jadwal hari libur/raya (Format: 'MM-DD')
  const jadwalHariRaya = {
    "01-01": {
      label: "Momen Spesial",
      judul: "Selamat Tahun Baru!",
      pesan: "Semoga tahun ini membawa kebahagiaan, kesehatan, dan kesuksesan dalam setiap langkah kita."
    },
    "01-02": {
      label: "Momen Spesial",
      judul: "Selamat Tahun Baru!",
      pesan: "Semoga tahun ini membawa kebahagiaan, kesehatan, dan kesuksesan dalam setiap langkah kita."
    },
    "01-05": {
      label: "Momen Spesial",
      judul: "Isra Mi'raj Nabi Muhammad SAW",
      pesan: "Selamat Memperingati Isra Mi'raj Nabi Muhammad SAW. Semoga momentum penuh hikmah ini membawa keberkahan, kedamaian, dan semangat untuk terus menebar kebaikan dalam setiap langkah kita."
    },
    "02-06": {
      label: "Momen Spesial",
      judul: "Tahun Baru Imlek",
      pesan: "Gong Xi Fa Cai! Selamat Tahun Baru Imlek. Semoga di tahun ini, segala usaha senantiasa dilancarkan, serta kesehatan, kedamaian, dan kemakmuran menyertai Anda dan keluarga."
    },
    "03-08": {
      label: "Momen Spesial",
      judul: "Hari Suci Nyepi",
      pesan: "Selamat Hari Suci Nyepi. Mari jadikan momentum keheningan ini sebagai ruang untuk menenangkan hati, menyucikan diri, dan menyambut lembaran baru dengan penuh kedamaian."
    },
    "03-10": {
      label: "Momen Spesial",
      judul: "Hari Raya Idul Fitri",
      pesan: "Selamat Merayakan Hari Raya Idul Fitri. Di hari kemenangan yang suci ini, mari saling memaafkan dan membuka lembaran baru dengan hati yang bersih. Mohon maaf lahir dan batin."
    },
    "03-11": {
      label: "Momen Spesial",
      judul: "Hari Raya Idul Fitri",
      pesan: "Selamat Merayakan Hari Raya Idul Fitri. Di hari kemenangan yang suci ini, mari saling memaafkan dan membuka lembaran baru dengan hati yang bersih. Mohon maaf lahir dan batin."
    },
    "03-26": {
      label: "Momen Spesial",
      judul: "Memperingati Wafat Yesus Kristus",
      pesan: "Selamat Memperingati Wafat Yesus Kristus. Semoga pengorbanan dan kasih-Nya yang agung senantiasa membawa kedamaian, pengharapan baru, serta kekuatan bagi Anda dan keluarga.
."
    },
    "03-28": {
      label: "Momen Spesial",
      judul: "Selamat Hari Paskah",
      pesan: "Selamat Hari Paskah! Semoga cahaya kebangkitan Yesus Kristus membawa harapan baru, kedamaian, serta sukacita yang melimpah dalam setiap langkah Anda dan keluarga."
    },
    "05-01": {
      label: "Momen Spesial",
      judul: "Selamat Hari Buruh",
      pesan: "Selamat Hari Buruh 1 Mei. Menghargai setiap peluh, ketekunan, dan semangat berkarya yang tak pernah padam. Semoga setiap usaha hari ini membuahkan hasil terbaik di masa depan."
    },
    "05-06": {
      label: "Momen Spesial",
      judul: "Selamat Memperingati Kenaikan Yesus Kristus",
      pesan: "Semoga kasih, pengharapan, dan damai sejahtera dari-Nya senantiasa menyertai serta menguatkan setiap langkah Anda."
    },
    "05-17": {
      label: "Momen Spesial",
      judul: "Idul Adha 1448 H",
      pesan: "Selamat Merayakan Idul Adha 1448 H. Di hari yang penuh makna ini, semoga setiap niat tulus dan kebaikan kita diterima oleh Allah SWT serta menghadirkan kebahagiaan bagi orang-orang di sekitar kita."
    },
    "05-20": {
      label: "Momen Spesial",
      judul: "Memperingati Hari Raya Waisak",
      pesan: "Selamat Memperingati Hari Raya Waisak. Mari tebarkan cinta kasih, ketulusan, dan kedamaian dalam setiap pikiran, ucapan, maupun perbuatan."
    },
    "06-01": {
      label: "Momen Spesial",
      judul: "Hari Lahir Pancasila",
      pesan: "Selamat Hari Lahir Pancasila. Beda suku, budaya, dan bahasa, namun tetap satu tujuan dalam semangat Bhinneka Tunggal Ika."
    },
    "06-06": {
      label: "Momen Spesial",
      judul: "Tahun Baru Islam",
      pesan: "Selamat Menyambut Tahun Baru Islam. Mari jadikan momentum 1 Muharram ini sebagai awal langkah yang penuh kebaikan, kedamaian hati, dan keberkahan bagi kita beserta keluarga."
    },
    "08-15": {
      label: "Momen Spesial",
      judul: "Maulid Nabi Muhammad SAW",
      pesan: "Selamat Merayakan Maulid Nabi Muhammad SAW. Di hari kelahiran Baginda Rasul yang penuh berkah ini, semoga hati kita senantiasa dipenuhi cinta kasih, kedamaian, serta syafaat-Nya kelak."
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
    },
    "12-26": {
      label: "Momen Spesial",
      judul: "Isra Mi'raj Nabi Muhammad SAW",
      pesan: "Selamat Memperingati Isra Mi'raj Nabi Muhammad SAW. Semoga momentum penuh hikmah ini membawa keberkahan, kedamaian, dan semangat untuk terus menebar kebaikan dalam setiap langkah kita."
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
