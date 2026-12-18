
// ===================================
// SMOOTH SCROLL
// ===================================
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });
    }
  });
});

const setupImagePreview = (previewSelector, dialogSelector, closeSelector) => {
  const preview = document.querySelector(previewSelector);
  const dialog = document.querySelector(dialogSelector);
  const closeButton = document.querySelector(closeSelector);

  if (!preview || !dialog || !closeButton) return;

  preview.addEventListener("click", () => dialog.showModal());
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
};

setupImagePreview(
  ".achievement__image-preview",
  ".achievement__dialog",
  ".achievement__dialog-close"
);
setupImagePreview(
  ".certification__image-preview",
  ".certification__dialog",
  ".certification__dialog-close"
);
// ===================================
// NAVBAR ACTIVE STATE
// ===================================
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar__link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;

    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


// ===================================
// MOBILE NAVBAR TOGGLE
// ===================================
const navbarToggle = document.getElementById("navbar-toggle");
const navbarMenu = document.getElementById("navbar-menu");

if (navbarToggle && navbarMenu) {
  navbarToggle.addEventListener("click", () => {
    navbarToggle.classList.toggle("active");
    navbarMenu.classList.toggle("active");

    const isExpanded =
      navbarToggle.getAttribute("aria-expanded") === "true";

    navbarToggle.setAttribute("aria-expanded", String(!isExpanded));

    document.body.classList.toggle("navbar-open", navbarMenu.classList.contains("active"));
  });

  const navbarLinks = navbarMenu.querySelectorAll(".navbar__link");

  navbarLinks.forEach(link => {
    link.addEventListener("click", () => {
      navbarToggle.classList.remove("active");
      navbarMenu.classList.remove("active");
      navbarToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("navbar-open");
    });
  });

  document.addEventListener("click", e => {
    if (
      !navbarToggle.contains(e.target) &&
      !navbarMenu.contains(e.target)
    ) {
      navbarToggle.classList.remove("active");
      navbarMenu.classList.remove("active");
      navbarToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("navbar-open");
    }
  });
}


// ===================================
// DARK MODE TOGGLE
// ===================================
const themeToggleBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
).matches;

if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
  htmlElement.classList.add("dark");
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    htmlElement.classList.toggle("dark");

    localStorage.setItem(
      "theme",
      htmlElement.classList.contains("dark") ? "dark" : "light"
    );
  });
}


// ===================================
// PROJECT DATA
// ===================================
const projectData = {

  // ---------------------------------
  // SMART TASK MANAGER
  // ---------------------------------
  "smart-task-manager": {
    category: "Aplikasi Web | Tugas Akhir",

    title: "Smart Task Manager",

    description:
      "Aplikasi web untuk membantu mahasiswa mengelola tugas akademik melalui klasifikasi kategori dan tingkat prioritas berdasarkan deskripsi teks. Sistem menerapkan Natural Language Processing (NLP) menggunakan TF-IDF dan Support Vector Machine (SVM), yang diintegrasikan melalui REST API berbasis FastAPI.",

    image: "assets/img/Screenshot Halaman Logo.webp",

    tech: [
      "Python",
      "FastAPI",
      "Scikit-learn",
      "TF-IDF",
      "SVM",
      "Sastrawi",
      "SQLAlchemy",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript"
    ],

    features: [
      "Klasifikasi kategori tugas akademik, meliputi tugas kuliah, praktikum, ujian, dan organisasi.",
      "Klasifikasi tingkat prioritas tugas menjadi tinggi, sedang, dan rendah.",
      "Preprocessing teks bahasa Indonesia sebelum proses klasifikasi.",
      "Integrasi model machine learning melalui REST API berbasis FastAPI.",
      "Penyimpanan data aplikasi menggunakan SQLite.",
      "Dokumentasi dan pengujian endpoint API."
    ],

    role:
      "Mengembangkan aplikasi web, mulai dari implementasi preprocessing teks, pembangunan model klasifikasi menggunakan TF-IDF dan SVM, pengembangan REST API dengan FastAPI, hingga integrasi backend dengan antarmuka aplikasi.",

    resultTitle: "Hasil Pengujian",

    result: "Pengembangan dan pengujian model menggunakan dataset yang berasal dari dua sumber, yaitu 600 data sintetis dan 86 data hasil survei responden mahasiswa. Kedua sumber data tersebut digabungkan menjadi dataset sebanyak 686 data untuk proses pelatihan dan evaluasi model dengan pembagian data 80:20. Hasil pengujian menunjukkan bahwa model klasifikasi kategori memperoleh akurasi 97,10%, sedangkan model klasifikasi prioritas memperoleh akurasi 89,13%. Pengujian black-box juga menunjukkan bahwa seluruh 13 skenario pengujian berhasil dijalankan. Selain itu, uji coba awal aplikasi kepada 3 mahasiswa memperoleh rata-rata penilaian 4,61 dari skala 5.",

    demo: "",
    github: "https://github.com/hndkdev/Smart-Task-Manager-NLP-Portfolio",

    gallery: [
      {
        src: "assets/img/Screenshot Halaman Login.webp",
        alt: "Halaman Login Smart Task Manager"
      },
      {
        src: "assets/img/Screenshot Halaman Dashboard.webp",
        alt: "Halaman Dashboard Smart Task Manager"
      },
      {
        src: "assets/img/Tampilan Dokumentasi API pada Halaman Swagger UI.webp",
        alt: "Dokumentasi REST API menggunakan Swagger UI",
        isFull: true
      }
    ]
  },


  // ---------------------------------
  // PETUALANGAN KUIS BUDI
  // ---------------------------------
  "kuis-budi": {
    category: "Game Edukasi | Proyek Tugas Akhir",

    title: "Petualangan Kuis Budi",

    description:
      "Game edukasi berbasis petualangan yang menggabungkan eksplorasi dan kuis pembelajaran untuk siswa sekolah dasar. Proyek ini dikembangkan menggunakan GDevelop 5 dan diekspor dalam format HTML5 agar dapat dimainkan melalui web. Game ini sebelumnya menggunakan nama The Budi Quiz Adventure.",

    image: "assets/img/proj-kuis-budi.png",

    tech: [
      "GDevelop 5",
      "HTML5"
    ],

    features: [
      "Terdiri dari 9 level petualangan.",
      "Mekanisme pengumpulan 5 kunci dan penyelesaian 5 pertanyaan kuis.",
      "Materi pembelajaran Matematika, IPA, dan Bahasa Indonesia.",
      "Mode Latihan dengan tambahan materi IPS dan Seni Budaya.",
      "Dapat dimainkan melalui browser dalam format HTML5."
    ],

    role:
      "Mengembangkan game menggunakan GDevelop 5, termasuk penyusunan level petualangan, mekanisme permainan, serta integrasi aktivitas kuis pembelajaran.",

    resultTitle: "Hasil Uji Coba",

    result:
      "Game diuji coba kepada 10 siswa kelas VI di SDN Cimone 6 Kota Tangerang pada 15 Juli 2025. Hasil penilaian memperoleh rata-rata 3,41 dari skala 5.",

    demo: "https://gd.games/hndkdev/petualangan-kuis-budi",

    github: "",

    gallery: [
      {
        src: "assets/img/Tampilan Utama Petualangan Kuis Budi.webp",
        alt: "Tampilan utama Petualangan Kuis Budi",
        isFull: true
      },
      {
        src: "assets/img/kuis-budi-gameplay.webp",
        alt: "Tampilan gameplay Petualangan Kuis Budi"
      },
      {
        src: "assets/img/Tampilan Kuis Budi.webp",
        alt: "Tampilan kuis Petualangan Kuis Budi"
      }
    ]
  },


  // ---------------------------------
  // SIPADUKA
  // ---------------------------------
  "sipaduka": {
    category: "Aplikasi Web | Proyek PKM",

    title: "SIPADUKA",

    description:
      "Aplikasi web yang dikembangkan untuk mendukung proses pendataan penduduk dan keluarga di Kelurahan Panunggangan Barat. Sistem mengintegrasikan Laravel, Google Apps Script, Google Sheets, dan Fonte API untuk mendukung pengelolaan serta pertukaran data.",

    image: "assets/img/proj-sipaduka.jpg",

    tech: [
      "Laravel",
      "Google Apps Script",
      "Google Sheets",
      "Fonte API"
    ],

    features: [
      "Dashboard pengelolaan data.",
      "Input dan pengelolaan data penduduk.",
      "Pencarian data penduduk.",
      "Pembaruan data.",
      "Pelaporan data.",
      "Integrasi layanan API untuk mendukung pertukaran data."
    ],

    role:
      "Berkontribusi dalam pengembangan aplikasi web SIPADUKA, termasuk implementasi fitur pengelolaan data serta integrasi layanan menggunakan Laravel, Google Apps Script, Google Sheets, dan Fonte API.",

    resultTitle: "Konteks Proyek",

    result:
      "SIPADUKA dikembangkan sebagai bagian dari kegiatan Program Kreativitas Mahasiswa (PKM) untuk mendukung proses pendataan penduduk dan keluarga di Kelurahan Panunggangan Barat. Dokumentasi yang ditampilkan merupakan gambaran hasil pengembangan proyek.",

    demo: "",

    github: "https://github.com/hndkdev/sipaduka-portfolio",

    gallery: [
      {
        src: "assets/img/dashboard-sipaduka.webp",
        alt: "Halaman Dashboard SIPADUKA",
        isFull: true
      },
      {
        src: "assets/img/tampilan-data-penduduk.webp",
        alt: "Halaman Data Penduduk SIPADUKA"
      },
      {
        src: "assets/img/tampilan-input-data-penduduk.webp",
        alt: "Halaman Input Data Penduduk SIPADUKA"
      }
    ]
  },


  // ---------------------------------
  // YAUMIAPP
  // ---------------------------------
  "yaumiapp": {
    category: "Proyek Pribadi | Dalam Pengembangan",

    title: "YaumiApp",

    description:
      "Proyek aplikasi web pribadi yang dikembangkan sebagai pendamping aktivitas ibadah harian. YaumiApp dirancang untuk membantu pengguna mencatat dan memantau amal yaumiyah melalui fitur pencatatan aktivitas, checklist, riwayat, dan informasi jadwal salat.",

    image: "assets/img/proj-yaumiapp.webp",

    tech: [
      "HTML",
      "CSS",
      "JavaScript"
    ],

    features: [
      "Pencatatan aktivitas mutaba'ah ibadah harian.",
      "Checklist aktivitas ibadah.",
      "Riwayat aktivitas ibadah.",
      "Manajemen profil pengguna.",
      "Informasi jadwal salat."
    ],

    role:
      "Mengembangkan YaumiApp sebagai inisiatif pribadi, mulai dari penyusunan antarmuka hingga implementasi fitur pencatatan aktivitas ibadah harian.",

    resultTitle: "Status Pengembangan",

    result:
      "Aplikasi masih dalam tahap pengembangan. Beberapa fitur belum selesai dan masih terdapat bug yang perlu diperbaiki. Oleh karena itu, proyek ini belum dinyatakan sebagai aplikasi yang siap digunakan secara penuh.",

    demo: "https://yaumiapp.freedev.app/",

    github: "",

    gallery: [
      {
        src: "assets/img/Halaman-Login-YaumiApp.webp",
        alt: "Halaman Login YaumiApp",
        isFull: true
      },
      {
        src: "assets/img/dashboard-yaumiapp.webp",
        alt: "Halaman Dashboard YaumiApp"
      },
      {
        src: "assets/img/tampilan-jadwal-sholat.webp",
        alt: "Halaman Jadwal Salat YaumiApp"
      }
    ]
  }

};


// ===================================
// LOAD PROJECT DETAIL
// ===================================
function loadProjectDetail() {
  const projectTitle = document.getElementById("project-title");

  // Hanya berjalan pada halaman detail proyek
  if (!projectTitle) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("project");
  const project = projectData[projectId];

  const getElement = id => document.getElementById(id);

  // ---------------------------------
  // PROJECT NOT FOUND
  // ---------------------------------
  if (!project) {
    document.title = "Proyek Tidak Ditemukan | Handika";

    projectTitle.textContent = "Proyek Tidak Ditemukan";

    const category = getElement("project-category");
    const description = getElement("project-description");
    const image = getElement("project-image");

    if (category) category.textContent = "";

    if (description) {
      description.textContent =
        "Proyek yang ingin kamu lihat tidak ditemukan atau tautannya tidak valid.";
    }

    if (image) {
      image.style.display = "none";
    }

    [
      "gallery-section",
      "tech-section",
      "features-section",
      "role-section",
      "result-section",
      "links-section"
    ].forEach(id => {
      const element = getElement(id);
      if (element) element.style.display = "none";
    });

    return;
  }


  // ---------------------------------
  // PROJECT INFORMATION
  // ---------------------------------
  document.title = `${project.title} | Handika`;

  const category = getElement("project-category");
  const description = getElement("project-description");
  const image = getElement("project-image");

  if (category) {
    category.textContent = project.category;
  }

  projectTitle.textContent = project.title;

  if (description) {
    description.textContent = project.description;
  }

  if (image) {
    image.src = project.image;
    image.alt = `Tampilan ${project.title}`;
    image.style.display = "block";
  }


  // ---------------------------------
  // TECHNOLOGIES
  // ---------------------------------
  const techContainer = getElement("project-tech");
  const techSection = getElement("tech-section");

  if (techContainer) {
    techContainer.innerHTML = "";

    if (project.tech && project.tech.length > 0) {
      project.tech.forEach(tech => {
        const span = document.createElement("span");
        span.textContent = tech;
        techContainer.appendChild(span);
      });

      if (techSection) techSection.style.display = "";
    } else {
      if (techSection) techSection.style.display = "none";
    }
  }


  // ---------------------------------
  // PROJECT FEATURES
  // ---------------------------------
  const featuresList = getElement("project-features");
  const featuresSection = getElement("features-section");

  if (featuresList) {
    featuresList.innerHTML = "";

    if (project.features && project.features.length > 0) {
      project.features.forEach(feature => {
        const li = document.createElement("li");
        li.textContent = feature;
        featuresList.appendChild(li);
      });

      if (featuresSection) featuresSection.style.display = "";
    } else {
      if (featuresSection) featuresSection.style.display = "none";
    }
  }


  // ---------------------------------
  // PROJECT ROLE
  // ---------------------------------
  const roleSection = getElement("role-section");
  const roleElement = getElement("project-role");

  if (project.role) {
    if (roleElement) roleElement.textContent = project.role;
    if (roleSection) roleSection.style.display = "";
  } else {
    if (roleSection) roleSection.style.display = "none";
  }


  // ---------------------------------
  // PROJECT RESULT
  // ---------------------------------
  const resultTitle = getElement("result-title");
  const resultElement = getElement("project-result");

  if (resultTitle) {
    resultTitle.textContent = project.resultTitle || "Hasil";
  }

  if (resultElement) {
    resultElement.textContent = project.result || "";
  }


  // ---------------------------------
  // PROJECT GALLERY
  // ---------------------------------
  const gallerySection = getElement("gallery-section");
  const galleryContainer = getElement("project-gallery");
  const galleryDesc = getElement("gallery-description");

  if (gallerySection && galleryContainer) {
    galleryContainer.innerHTML = "";

    if (project.gallery && project.gallery.length > 0) {
      gallerySection.style.display = "block";

      if (galleryDesc) {
        galleryDesc.textContent =
          `Berikut adalah beberapa dokumentasi tampilan dan fitur ${project.title}.`;
      }

      project.gallery.forEach(imgData => {
        const itemDiv = document.createElement("div");

        itemDiv.className =
          `project-page__gallery-item ${
            imgData.isFull
              ? "project-page__gallery-item--full"
              : ""
          }`;

        const img = document.createElement("img");

        img.src = imgData.src;
        img.alt = imgData.alt;
        img.className = "project-page__image";
        img.loading = "lazy";

        itemDiv.appendChild(img);
        galleryContainer.appendChild(itemDiv);
      });

    } else {
      gallerySection.style.display = "none";
    }
  }


  // ---------------------------------
  // PROJECT LINKS
  // ---------------------------------
  const linksSection = getElement("links-section");
  const demoBtn = getElement("project-demo");
  const githubBtn = getElement("project-github");

  let hasLink = false;

  if (demoBtn) {
    if (project.demo) {
      demoBtn.href = project.demo;
      demoBtn.style.display = "inline-flex";
      hasLink = true;
    } else {
      demoBtn.style.display = "none";
      demoBtn.removeAttribute("href");
    }
  }

  if (githubBtn) {
    if (project.github) {
      githubBtn.href = project.github;
      githubBtn.style.display = "inline-flex";
      hasLink = true;
    } else {
      githubBtn.style.display = "none";
      githubBtn.removeAttribute("href");
    }
  }

  if (linksSection) {
    linksSection.style.display = hasLink ? "" : "none";
  }
}


// ===================================
// INITIALIZE PROJECT DETAIL
// ===================================
document.addEventListener("DOMContentLoaded", loadProjectDetail);

// ==================== CERTIFICATION PREVIEW ====================

const certificationPreview = document.querySelector(
    '.certification__image-preview'
);

const certificationDialog = document.querySelector(
    '.certification__dialog'
);

const certificationClose = document.querySelector(
    '.certification__dialog-close'
);

if (certificationPreview && certificationDialog) {
    certificationPreview.addEventListener('click', () => {
        certificationDialog.showModal();
    });

    certificationClose?.addEventListener('click', () => {
        certificationDialog.close();
    });

    certificationDialog.addEventListener('click', (event) => {
        if (event.target === certificationDialog) {
            certificationDialog.close();
        }
    });
}
