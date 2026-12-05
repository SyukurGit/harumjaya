/**
 * PT Harum Jaya — Corporate Website Interactive Controller
 * Lightweight vanilla JS respecting progressive enhancement & prefers-reduced-motion
 */

(function () {
  "use strict";

  const root = document.documentElement;
  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  root.classList.add("js-ready");
  if (!prefersReduced) {
    root.classList.add("page-animating");
  }

  function triggerPageEntrance() {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        root.classList.remove("page-animating");
        root.classList.add("is-entered");
      });
    });
  }

  // Failsafe so content never remains hidden even if RAF timing slips
  setTimeout(function () {
    root.classList.remove("page-animating");
    root.classList.add("is-entered");
  }, 260);

  /* --- 1. Sticky Header Scroll Elevation --- */
  function initStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    function updateHeader() {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* --- 2. Mobile Navigation Drawer --- */
  function initMobileDrawer() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const closeBtn = document.getElementById("mobile-drawer-close");
    if (!toggle || !drawer || !closeBtn) return;

    let lastFocused = null;

    function openDrawer() {
      lastFocused = document.activeElement;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
      closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    toggle.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* --- 4. Scroll Mask & Typography Reveal Observer --- */
  function initScrollReveals() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    if (prefersReduced || typeof IntersectionObserver !== "function") {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    targets.forEach(function (el) {
      const delay = el.getAttribute("data-delay");
      if (delay) {
        el.style.setProperty("--stagger-delay", delay);
      }
      observer.observe(el);
    });
  }

  /* --- 5. Interactive Service Specification Ledger (index.html) --- */
  function initServiceLedger() {
    const buttons = document.querySelectorAll("[data-service-key]");
    const stageImg = document.getElementById("service-stage-img");
    const stageScope = document.getElementById("service-stage-scope");
    const stageRef = document.getElementById("service-stage-ref");
    const stageTitle = document.getElementById("service-stage-title");
    const stageDesc = document.getElementById("service-stage-desc");
    const stageLink = document.getElementById("service-stage-link");

    if (!buttons.length || !stageImg || !stageTitle) return;

    const servicesData = {
      gedung: {
        title: "Kontraktor Gedung",
        scope: "Pekerjaan Gedung Bertingkat & Fasilitas Publik",
        ref: "Ref: Gedung Gudang Garam & Kampus IAIN/STAIN",
        desc: "Pelaksanaan pembangunan gedung kuliah, perkantoran komersial, gedung ma'had/asrama, serta rehabilitasi ruang kelas dengan pengendalian mutu beton, arsitektur fasad, dan ketepatan jadwal.",
        img: "assets/images/project-tarbiyah-iain.jpg",
        alt: "Gedung Kuliah Jurusan Tarbiyah IAIN Lhokseumawe hasil pekerjaan konstruksi gedung PT Harum Jaya",
        href: "projects.html?kategori=gedung#portofolio"
      },
      sipil: {
        title: "Kontraktor Sipil",
        scope: "Prasarana Sipil, Drainase & Fasilitas Olahraga",
        ref: "Ref: Praslat Yonif 116/GS & Komplek KAJATI Aceh",
        desc: "Konstruksi prasarana sipil meliputi pekerjaan talut penahan tanah, pengaspalan akses kawasan, kolam renang standar pelatihan, serta pembangunan gelanggang olahraga eksterior.",
        img: "assets/images/project-kolam-yonif.jpg",
        alt: "Pembangunan Shuttle Ban, Lanjutan Kolam Renang dan Talut di Praslat Yonif 116/GS Meulaboh",
        href: "projects.html?kategori=sipil#portofolio"
      },
      rancang: {
        title: "Rancang & Bangun",
        scope: "Perencanaan Arsitektur, Eksterior & Interior Terpadu",
        ref: "Ref: Gedung Gudang Garam Lhokseumawe & Desain Bangunan",
        desc: "Solusi terintegrasi dari penyusunan konsep arsitektur, gambar kerja teknis, penataan interior maupun eksterior, hingga eksekusi fisik konstruksi dalam satu sistem kendali mutu.",
        img: "assets/images/service-design-build.jpg",
        alt: "Desain arsitektur bangunan Rancang dan Bangun PT Harum Jaya",
        href: "projects.html?kategori=rancang-bangun#portofolio"
      },
      umum: {
        title: "Kontraktor Umum",
        scope: "Konstruksi Umum, Rehabilitasi & Prasarana Wilayah",
        ref: "Ref: KODAM Kota Bakti & POP-15 Sekolah Aceh",
        desc: "Menangani paket pekerjaan konstruksi umum lintas kabupaten di Aceh, mencakup pembangunan fasilitas instansi serta rehabilitasi dan renovasi prasarana sekolah secara serentak.",
        img: "assets/images/project-kodam-kobak.jpg",
        alt: "Pekerjaan konstruksi umum dan pengaspalan jalan kawasan KODAM Kota Bakti Kab. Pidie",
        href: "projects.html?kategori=umum#portofolio"
      }
    };

    function activateService(key) {
      const data = servicesData[key];
      if (!data) return;

      buttons.forEach(function (btn) {
        const active = btn.getAttribute("data-service-key") === key;
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (prefersReduced) {
        stageImg.src = data.img;
        stageImg.alt = data.alt;
      } else {
        stageImg.style.opacity = "0.25";
        stageImg.src = data.img;
        stageImg.alt = data.alt;
        requestAnimationFrame(function () {
          stageImg.style.opacity = "1";
        });
      }

      if (stageScope) stageScope.textContent = data.scope;
      if (stageRef) stageRef.textContent = data.ref;
      stageTitle.textContent = data.title;
      if (stageDesc) stageDesc.textContent = data.desc;
      if (stageLink) stageLink.setAttribute("href", data.href);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateService(btn.getAttribute("data-service-key"));
        if (window.innerWidth <= 768 && typeof btn.scrollIntoView === "function") {
          btn.scrollIntoView({
            behavior: prefersReduced ? "auto" : "smooth",
            inline: "center",
            block: "nearest"
          });
        }
      });
    });
  }

  /* --- 6. Portfolio Category Filter & Accessible Project Dossier (projects.html) --- */
  function initProjectsPage() {
    const filterButtons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-categories]");
    const countLabel = document.getElementById("portfolio-count");
    const drawerBackdrop = document.getElementById("project-dossier");

    if (filterButtons.length && cards.length) {
      function applyFilter(category) {
        let visibleCount = 0;

        cards.forEach(function (card) {
          const cats = (card.getAttribute("data-categories") || "").split(/\s+/);
          const match = category === "all" || cats.indexOf(category) !== -1;
          card.hidden = !match;
          if (match) visibleCount += 1;
        });

        filterButtons.forEach(function (btn) {
          const active = btn.getAttribute("data-filter") === category;
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        });

        if (countLabel) {
          countLabel.textContent = "Menampilkan " + visibleCount + " dari " + cards.length + " proyek terdokumentasi";
        }
      }

      filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyFilter(btn.getAttribute("data-filter"));
        });
      });

      const params = new URLSearchParams(window.location.search);
      const initialCategory = params.get("kategori");
      if (initialCategory) {
        const hasMatch = Array.from(filterButtons).some(function (b) {
          return b.getAttribute("data-filter") === initialCategory;
        });
        if (hasMatch) applyFilter(initialCategory);
      }
    }

    if (!drawerBackdrop) return;

    const projectDetails = {
      "gudang-garam": {
        title: "Gedung Gudang Garam",
        year: "2016",
        location: "Lhokseumawe",
        category: "Eksterior, Interior, Pekerjaan Gedung, Pekerjaan Rancang Bangun",
        summary: "Pembangunan menyeluruh Gedung Gudang Garam di Lhokseumawe yang mengintegrasikan pekerjaan rancang dan bangun, struktur bangunan gedung utama, penataan fasad eksterior, serta penyelesaian ruang interior.",
        gallery: [
          {
            src: "assets/images/project-gudang-garam.jpg",
            alt: "Fasad utama Gedung Gudang Garam Lhokseumawe"
          },
          {
            src: "assets/images/project-gudang-garam-2.jpg",
            alt: "Tampak perspektif halaman depan dan pagar Gedung Gudang Garam Lhokseumawe"
          }
        ],
        evidence: "Tercatat pada arsip portofolio resmi PT Harum Jaya lengkap dengan Surat Referensi Kerja dan dokumentasi lapangan."
      },
      "tarbiyah-iain": {
        title: "Gedung Kuliah Jurusan Tarbiyah (IAIN Lhokseumawe)",
        year: "2017",
        location: "IAIN Lhokseumawe",
        category: "Pekerjaan Gedung",
        summary: "Pembangunan gedung perkuliahan bertingkat bagi Jurusan Tarbiyah IAIN Lhokseumawe, menghadirkan ruang pembelajaran berkapasitas besar dengan tata fasad berkarakter arsitektur kampus.",
        gallery: [
          {
            src: "assets/images/hero-tarbiyah-lowangle.jpg",
            alt: "Tampak arsitektur fasad Gedung Kuliah Jurusan Tarbiyah IAIN Lhokseumawe"
          },
          {
            src: "assets/images/project-tarbiyah-iain.jpg",
            alt: "Tampak menyeluruh area depan Gedung Kuliah Jurusan Tarbiyah IAIN Lhokseumawe"
          }
        ],
        evidence: "Diselesaikan pada tahun anggaran 2017 sesuai standar pelaksanaan konstruksi gedung pendidikan tinggi."
      },
      "stain-meulaboh": {
        title: "Gedung Kuliah Jurusan Tarbiyah & Keguruan",
        year: "2018",
        location: "STAIN Teungku Dirundeng Meulaboh",
        category: "Pekerjaan Gedung",
        summary: "Pelaksanaan pembangunan Gedung Kuliah Jurusan Tarbiyah & Keguruan di STAIN Teungku Dirundeng Meulaboh sebagai bagian dari kegiatan peningkatan akses, mutu, relevansi, dan daya saing pendidikan tinggi.",
        gallery: [
          {
            src: "assets/images/project-stain-meulaboh.jpg",
            alt: "Gedung Kuliah Jurusan Tarbiyah & Keguruan STAIN Meulaboh"
          }
        ],
        evidence: "Rampung pada 2018 dengan konstruksi gedung kuliah bertingkat tiga dan koridor terbuka."
      },
      "mahad-aly": {
        title: "Pembangunan Gedung Mahad Aly (Lanjutan)",
        year: "2015",
        location: "Lhokseumawe",
        category: "Pekerjaan Gedung",
        summary: "Pekerjaan lanjutan pembangunan kompleks Gedung Mahad Aly di Lhokseumawe untuk menunjang fasilitas pendidikan dan pembinaan mahasiswa secara terpadu.",
        gallery: [
          {
            src: "assets/images/project-mahad-aly.jpg",
            alt: "Gedung Mahad Aly Lhokseumawe"
          }
        ],
        evidence: "Tercatat dalam arsip portofolio pekerjaan gedung PT Harum Jaya tahun 2015."
      },
      "pop-15": {
        title: "Pekerjaan POP-15 Rehab dan Renov Sarana dan Prasarana Sekolah",
        year: "2020",
        location: "Kab. Pidie, Kab. Bireuen, dan Kab. Aceh Utara",
        category: "Pekerjaan Umum",
        summary: "Program rehabilitasi dan renovasi sarana serta prasarana ruang belajar sekolah yang tersebar di tiga kabupaten sekaligus — Pidie, Bireuen, dan Aceh Utara — dengan koordinasi lintas lokasi secara simultan.",
        gallery: [
          {
            src: "assets/images/project-pop15-sekolah.jpg",
            alt: "Hasil rehabilitasi sarana dan prasarana sekolah POP-15 di Aceh"
          }
        ],
        evidence: "Dilengkapi Surat Referensi Kerja resmi pada arsip proyek PT Harum Jaya tahun 2020."
      },
      "kodam-kobak": {
        title: "KODAM Kota Bakti",
        year: "2018",
        location: "Kota Bakti, Kab. Pidie",
        category: "Pekerjaan Sipil, Pekerjaan Umum",
        summary: "Pekerjaan sipil dan konstruksi umum penataan kawasan serta peningkatan jalur jalan aspal internal di lingkungan KODAM Kota Bakti, Kabupaten Pidie.",
        gallery: [
          {
            src: "assets/images/project-kodam-kobak.jpg",
            alt: "Jalan akses dan lingkungan kawasan KODAM Kota Bakti Kab. Pidie"
          }
        ],
        evidence: "Dokumentasi penyelesaian jalan lingkungan dan prasarana kawasan tahun 2018."
      },
      "kolam-yonif": {
        title: "Shuttle Ban, Lanjutan Kolam Renang dan Talut",
        year: "2017",
        location: "Praslat Yonif 116/GS Meulaboh",
        category: "Pekerjaan Sipil, Pekerjaan Umum",
        summary: "Pekerjaan lanjutan pembangunan kolam renang standar pembinaan jasmani, lintasan shuttle run, serta konstruksi struktur talut pengaman di kawasan Praslat Yonif 116/GS Meulaboh.",
        gallery: [
          {
            src: "assets/images/project-kolam-yonif.jpg",
            alt: "Fasilitas kolam renang dan tribun Praslat Yonif 116/GS Meulaboh"
          }
        ],
        evidence: "Diselesaikan pada 2017 di wilayah Aceh Barat sebagai bagian dari portofolio pekerjaan sipil."
      },
      "futsal-kajati": {
        title: "Lapangan Futsal — Adhyaksa Sport Center",
        year: "2018",
        location: "Komplek KAJATI Aceh",
        category: "Eksterior, Pekerjaan Sipil",
        summary: "Pembangunan fasilitas olahraga lapangan futsal beratap rangka baja di Komplek Kejaksaan Tinggi (KAJATI) Aceh, meliputi pekerjaan sipil lantai lapangan, struktur atap bentang lebar, dan penataan eksterior.",
        gallery: [
          {
            src: "assets/images/project-futsal-kajati.jpg",
            alt: "Adhyaksa Sport Center Lapangan Futsal di Komplek KAJATI Aceh"
          }
        ],
        evidence: "Tercatat dalam portofolio pekerjaan sipil & eksterior PT Harum Jaya tahun 2018."
      }
    };

    const closeBtn = document.getElementById("dossier-close-btn");
    const mainImg = document.getElementById("dossier-main-img");
    const thumbsWrap = document.getElementById("dossier-thumbs");
    const titleEl = document.getElementById("dossier-title");
    const yearEl = document.getElementById("dossier-year");
    const locEl = document.getElementById("dossier-location");
    const catEl = document.getElementById("dossier-category");
    const sumEl = document.getElementById("dossier-summary");
    const evEl = document.getElementById("dossier-evidence");
    let triggerEl = null;

    function openDossier(id, sourceBtn) {
      const item = projectDetails[id];
      if (!item) return;

      triggerEl = sourceBtn || null;
      titleEl.textContent = item.title;
      yearEl.textContent = item.year;
      locEl.textContent = item.location;
      catEl.textContent = item.category;
      sumEl.textContent = item.summary;
      evEl.textContent = item.evidence;

      const first = item.gallery[0];
      mainImg.src = first.src;
      mainImg.alt = first.alt;

      thumbsWrap.innerHTML = "";
      if (item.gallery.length > 1) {
        thumbsWrap.style.display = "flex";
        item.gallery.forEach(function (photo, idx) {
          const thumbBtn = document.createElement("button");
          thumbBtn.type = "button";
          thumbBtn.className = "dossier-thumb" + (idx === 0 ? " is-active" : "");
          thumbBtn.setAttribute("aria-label", "Lihat foto " + (idx + 1) + ": " + photo.alt);

          const thumbImg = document.createElement("img");
          thumbImg.src = photo.src;
          thumbImg.alt = "";
          thumbBtn.appendChild(thumbImg);

          thumbBtn.addEventListener("click", function () {
            mainImg.src = photo.src;
            mainImg.alt = photo.alt;
            thumbsWrap.querySelectorAll(".dossier-thumb").forEach(function (t) {
              t.classList.remove("is-active");
            });
            thumbBtn.classList.add("is-active");
          });

          thumbsWrap.appendChild(thumbBtn);
        });
      } else {
        thumbsWrap.style.display = "none";
      }

      drawerBackdrop.classList.add("is-open");
      drawerBackdrop.setAttribute("aria-hidden", "false");
      document.body.classList.add("drawer-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeDossier() {
      drawerBackdrop.classList.remove("is-open");
      drawerBackdrop.setAttribute("aria-hidden", "true");
      document.body.classList.remove("drawer-open");
      if (triggerEl && typeof triggerEl.focus === "function") {
        triggerEl.focus();
      }
    }

    document.querySelectorAll("[data-project-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openDossier(btn.getAttribute("data-project-id"), btn);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeDossier);
    }

    drawerBackdrop.addEventListener("click", function (event) {
      if (event.target === drawerBackdrop) {
        closeDossier();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawerBackdrop.classList.contains("is-open")) {
        closeDossier();
      }
    });

    const params = new URLSearchParams(window.location.search);
    const initialProject = params.get("proyek");
    if (initialProject && projectDetails[initialProject]) {
      const matchingBtn = document.querySelector('[data-project-id="' + initialProject + '"]');
      openDossier(initialProject, matchingBtn);
    }
  }

  /* --- 7. Consultation Form Validation & Direct Email Dispatch --- */
  function initInquiryForm() {
    const form = document.getElementById("inquiry-form");
    const status = document.getElementById("form-status");
    if (!form || !status) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const nama = (form.elements["nama"]?.value || "").trim();
      const instansi = (form.elements["instansi"]?.value || "").trim();
      const kontak = (form.elements["kontak"]?.value || "").trim();
      const layanan = (form.elements["layanan"]?.value || "").trim();
      const pesan = (form.elements["pesan"]?.value || "").trim();

      status.className = "form-status is-visible";
      status.textContent = "";

      if (!nama || !kontak || !layanan || !pesan) {
        status.classList.add("is-error");
        status.textContent = "Mohon lengkapi nama, kontak yang dapat dihubungi, bidang layanan, dan ringkasan kebutuhan proyek.";
        return;
      }

      const subject = "Permohonan Konsultasi Proyek — " + layanan + " (" + nama + ")";
      const bodyLines = [
        "Yth. Tim Manajemen PT Harum Jaya,",
        "",
        "Nama: " + nama,
        "Instansi / Perusahaan: " + (instansi || "-"),
        "Kontak: " + kontak,
        "Bidang Layanan: " + layanan,
        "",
        "Ringkasan Kebutuhan Proyek:",
        pesan
      ];
      const mailtoHref =
        "mailto:pt.harumjaya@yahoo.co.id?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyLines.join("\n"));

      status.classList.add("is-success");

      const msgP = document.createElement("p");
      msgP.textContent =
        "Terima kasih, " +
        nama +
        ". Ringkasan permohonan konsultasi untuk layanan " +
        layanan +
        " telah siap diteruskan ke tim PT Harum Jaya.";
      status.appendChild(msgP);

      const actionsDiv = document.createElement("div");
      actionsDiv.className = "form-status-actions";

      const mailLink = document.createElement("a");
      mailLink.className = "form-status-link";
      mailLink.href = mailtoHref;
      mailLink.textContent = "Kirim via Aplikasi Email Resmi →";
      actionsDiv.appendChild(mailLink);

      const telLink = document.createElement("a");
      telLink.className = "form-status-link tabular";
      telLink.href = "tel:+626518016088";
      telLink.textContent = "Hubungi (0651) 8016088";
      actionsDiv.appendChild(telLink);

      status.appendChild(actionsDiv);
      form.reset();
    });
  }

  /* --- 8. Mobile Progressive Disclosure Form Toggle --- */
  function initMobileFormToggle() {
    const toggle = document.getElementById("mobile-form-toggle");
    const form = document.getElementById("inquiry-form");
    if (!toggle || !form) return;

    toggle.addEventListener("click", function () {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      const nextExpanded = !isExpanded;
      toggle.setAttribute("aria-expanded", nextExpanded ? "true" : "false");
      form.classList.toggle("is-mobile-open", nextExpanded);

      if (nextExpanded) {
        const firstInput = document.getElementById("input-nama");
        if (firstInput && typeof firstInput.focus === "function") {
          try {
            firstInput.focus({ preventScroll: true });
          } catch (err) {
            firstInput.focus();
          }
        }
      }
    });
  }

  /* --- Boot --- */
  document.addEventListener("DOMContentLoaded", function () {
    triggerPageEntrance();
    initStickyHeader();
    initMobileDrawer();
    initScrollReveals();
    initServiceLedger();
    initProjectsPage();
    initInquiryForm();
    initMobileFormToggle();
  });
})();
