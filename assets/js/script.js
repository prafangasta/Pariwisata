"use strict";

document.addEventListener("DOMContentLoaded", () => {

  const wisataData = {
    alam: {
      pantai: [
        {
          nama: "Pantai Goa Cemara",
          kategori: "Wisata Alam",
          rating: 5,
          gambar: "./assets/images/pantai1.jpg",
          deskripsi: "Pantai dengan deretan cemara udang yang sejuk."
        },
        {
          nama: "Pantai Depok",
          kategori: "Wisata Alam",
          rating: 4,
          gambar: "./assets/images/pantai2.jpg",
          deskripsi: "Pantai kuliner seafood khas nelayan."
        },
        {
          nama: "Pantai Parangkusumo",
          kategori: "Wisata Alam",
          rating: 4,
          gambar: "./assets/images/pantai3.jpg",
          deskripsi: "Pantai bernuansa budaya dan spiritual."
        }
      ],
      bukit: [
        {
          nama: "Bukit Panguk",
          kategori: "Wisata Alam",
          rating: 5,
          gambar: "./assets/images/bukit1.jpg",
          deskripsi: "Bukit dengan pemandangan kabut pagi."
        },
        {
          nama: "Bukit Klangon",
          kategori: "Wisata Alam",
          rating: 4,
          gambar: "./assets/images/bukit2.jpg",
          deskripsi: "Spot melihat Gunung Merapi dari dekat."
        },
        {
          nama: "Bukit Bintang",
          kategori: "Wisata Alam",
          rating: 4,
          gambar: "./assets/images/bukit3.jpg",
          deskripsi: "Tempat menikmati city light malam hari."
        }
      ],
      hutan: [
        {
          nama: "Hutan Mangrove Kulon Progo",
          kategori: "Wisata Alam",
          rating: 5,
          gambar: "./assets/images/hutan1.jpg",
          deskripsi: "Hutan mangrove dengan jalur tracking kayu."
        },
        {
          nama: "Hutan Pinus Asri",
          kategori: "Wisata Alam",
          rating: 4,
          gambar: "./assets/images/hutan2.jpg",
          deskripsi: "Tempat sejuk untuk bersantai."
        },
        {
          nama: "Hutan Pinus Pengger",
          kategori: "Wisata Alam",
          rating: 5,
          gambar: "./assets/images/hutan3.jpg",
          deskripsi: "Spot foto ikonik dengan instalasi seni."
        }
      ]
    },

    budaya: {
      candi: [
        {
          nama: "Candi Prambanan",
          kategori: "Wisata Budaya",
          rating: 5,
          gambar: "./assets/images/candi1.jpg",
          deskripsi: "Kompleks candi Hindu terbesar di Indonesia."
        },
        {
          nama: "Candi Ratu Boko",
          kategori: "Wisata Budaya",
          rating: 4,
          gambar: "./assets/images/candi2.jpg",
          deskripsi: "Situs sejarah dengan pemandangan sunset."
        },
        {
          nama: "Candi Sambisari",
          kategori: "Wisata Budaya",
          rating: 4,
          gambar: "./assets/images/candi3.jpg",
          deskripsi: "Candi Hindu yang berada di bawah tanah."
        }
      ],
      keraton: [
        {
          nama: "Keraton Yogyakarta",
          kategori: "Wisata Budaya",
          rating: 5,
          gambar: "./assets/images/keraton1.jpg",
          deskripsi: "Istana resmi Kesultanan Yogyakarta."
        },
        {
          nama: "Taman Sari",
          kategori: "Wisata Budaya",
          rating: 5,
          gambar: "./assets/images/keraton2.jpg",
          deskripsi: "Kompleks pemandian keluarga kerajaan."
        },
        {
          nama: "Puro Pakualaman",
          kategori: "Wisata Budaya",
          rating: 4,
          gambar: "./assets/images/keraton3.jpg",
          deskripsi: "Istana Kadipaten Pakualaman."
        }
      ]
    },

    buatan: {
      taman: [
        {
          nama: "Taman Pintar",
          kategori: "Wisata Buatan",
          rating: 5,
          gambar: "./assets/images/taman1.jpg",
          deskripsi: "Taman edukasi sains untuk semua usia."
        },
        {
          nama: "Taman Pelangi",
          kategori: "Wisata Buatan",
          rating: 4,
          gambar: "./assets/images/taman2.jpg",
          deskripsi: "Taman lampion warna-warni malam hari."
        },
        {
          nama: "XT Square",
          kategori: "Wisata Buatan",
          rating: 4,
          gambar: "./assets/images/taman3.jpg",
          deskripsi: "Pusat seni dan budaya modern."
        }
      ]
    },

    religi: {
      masjid: [
        {
          nama: "Masjid Gedhe Kauman",
          kategori: "Wisata Religi",
          rating: 5,
          gambar: "./assets/images/masjid1.jpg",
          deskripsi: "Masjid bersejarah peninggalan Keraton."
        },
        {
          nama: "Masjid Jogokariyan",
          kategori: "Wisata Religi",
          rating: 5,
          gambar: "./assets/images/masjid2.jpg",
          deskripsi: "Masjid dengan konsep manajemen modern."
        },
        {
          nama: "Masjid Syuhada",
          kategori: "Wisata Religi",
          rating: 4,
          gambar: "./assets/images/masjid3.jpg",
          deskripsi: "Masjid perjuangan di pusat kota."
        }
      ]
    }
  };

  const kategoriSelect = document.getElementById("kategori-wisata");
  const keywordSelect  = document.getElementById("keyword-wisata");
  const btnCari        = document.getElementById("btn-cari-rekomendasi");
  const hasilContainer = document.getElementById("hasil-rekomendasi");

  keywordSelect.disabled = true;
  btnCari.disabled = true;
  hasilContainer.innerHTML = "";

  kategoriSelect.addEventListener("change", () => {
    keywordSelect.innerHTML =
      '<option value="">-- Pilih Kata Kunci --</option>';
    keywordSelect.disabled = true;
    btnCari.disabled = true;
    hasilContainer.innerHTML = "";

    const kategori = kategoriSelect.value;
    if (!kategori || !wisataData[kategori]) return;

    Object.keys(wisataData[kategori]).forEach(key => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = key.toUpperCase();
      keywordSelect.appendChild(option);
    });

    keywordSelect.disabled = false;
  });

  keywordSelect.addEventListener("change", () => {
    btnCari.disabled = keywordSelect.value === "";
  });

  function renderStars(rating) {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += i <= rating ? "★" : "☆";
    }
    return stars;
  }

  function createCard(item) {
    return `
      <li>
        <div class="popular-card">
          <figure class="card-img">
            <img src="${item.gambar}" alt="${item.nama}">
          </figure>
          <div class="card-content">
            <div class="card-rating">${renderStars(item.rating)}</div>
            <p class="card-subtitle">${item.kategori}</p>
            <h3 class="h3 card-title">${item.nama}</h3>
            <p class="card-text">${item.deskripsi}</p>
          </div>
        </div>
      </li>
    `;
  }

  btnCari.addEventListener("click", () => {
    hasilContainer.innerHTML = "";

    const kategori = kategoriSelect.value;
    const keyword  = keywordSelect.value;

    if (!kategori || !keyword) {
      hasilContainer.innerHTML = "<p>Silakan pilih kategori dan kata kunci.</p>";
      return;
    }

    const data = wisataData[kategori][keyword];
    if (!data || data.length === 0) {
      hasilContainer.innerHTML = "<p>Data tidak ditemukan.</p>";
      return;
    }

    data.forEach(item => {
      hasilContainer.innerHTML += createCard(item);
    });

    hasilContainer.scrollIntoView({ behavior: "smooth" });
  });

});