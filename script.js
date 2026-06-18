/* =====================================================
   PENGUNCI SCROLL WEBSITE
===================================================== */

// Status apakah scroll masih terkunci
let scrollTerkunci =
    document.body.classList.contains("locked");

/* Tombol Mulai Jelajahi */
const tombolMulai = document.getElementById("btnMulai");

if (tombolMulai) {

    tombolMulai.addEventListener("click", function () {

        /* Membuka kunci scroll */
        scrollTerkunci = false;

        /* Menghapus class locked dari body */
        document.body.classList.remove("locked");

        /* Langsung menuju section Tentang Dayah */
        scrollKe("tentang");
    });
}

/* =====================================================
   MENCEGAH SCROLL MOUSE
===================================================== */

window.addEventListener("wheel", function (e) {

    if (scrollTerkunci) {
        e.preventDefault();
    }

}, { passive: false });

/* =====================================================
   MENCEGAH SCROLL DENGAN KEYBOARD
===================================================== */

window.addEventListener("keydown", function (e) {

    if (!scrollTerkunci) return;

    const tombolScroll = [
        "ArrowDown",
        "ArrowUp",
        "PageDown",
        "PageUp",
        "Home",
        "End",
        " "
    ];

    if (tombolScroll.includes(e.key)) {
        e.preventDefault();
    }

});

/* =====================================================
   MENCEGAH SWIPE PADA HP
===================================================== */

window.addEventListener("touchmove", function (e) {

    if (scrollTerkunci) {
        e.preventDefault();
    }

}, { passive: false });


/* =====================================================
   FUNGSI SCROLL KE SECTION
   Digunakan untuk tombol "Mulai Jelajahi"
   dan tombol "Selengkapnya"
===================================================== */

function scrollKe(idSection) {

    // Mencari section berdasarkan id
    const section = document.getElementById(idSection);

    // Jika section ditemukan
    if (section) {

        // Scroll secara halus ke section tersebut
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


/* =====================================================
   SMOOTH SCROLL PADA MENU NAVBAR
   Agar saat menu navbar diklik, halaman
   berpindah dengan animasi halus
===================================================== */

// Mengambil semua link navbar
const navLinks = document.querySelectorAll('.navbar .nav-link');

// Perulangan setiap menu navbar
navLinks.forEach(function(link) {

    // Menambahkan event klik
    link.addEventListener('click', function(e) {

        // Mengambil nilai href
        const tujuan = this.getAttribute('href');

        // Jika href diawali dengan #
        if (tujuan.startsWith('#')) {

            // Mencegah perpindahan default
            e.preventDefault();

            // Menghapus tanda #
            const idSection = tujuan.substring(1);

            // Memanggil fungsi scroll
            scrollKe(idSection);

            // Menutup navbar ketika mode mobile
            const navbarCollapse =
                document.querySelector('.navbar-collapse');

            if (navbarCollapse.classList.contains('show')) {

                bootstrap.Collapse
                    .getOrCreateInstance(navbarCollapse)
                    .hide();
            }
        }
    });
});


/* =====================================================
   MEMBERIKAN STATUS MENU AKTIF
   Menu navbar akan berubah ketika
   section sedang dibuka
===================================================== */

window.addEventListener('scroll', function() {

    // Mengambil posisi scroll
    let posisi = window.scrollY + 150;

    // Semua section yang terhubung dengan navbar
    const semuaSection = document.querySelectorAll(
        '#tentang, #visi, #program, #kegiatan, #keunggulan, #galeri, #kontak'
    );

    semuaSection.forEach(function(section) {

        const top = section.offsetTop;
        const tinggi = section.offsetHeight;
        const id = section.getAttribute('id');

        // Jika posisi scroll berada pada section
        if (posisi >= top && posisi < top + tinggi) {

            // Menghapus class active dari semua menu
            navLinks.forEach(function(link) {
                link.classList.remove('active');
            });

            // Menambahkan class active pada menu yang sesuai
            const menuAktif = document.querySelector(
                '.navbar .nav-link[href="#' + id + '"]'
            );

            if (menuAktif) {
                menuAktif.classList.add('active');
            }
        }
    });
});


/* =====================================================
   EFEK MUNCUL PADA CARD INFORMASI
   Card akan tampil perlahan saat discroll
===================================================== */

// Mengambil semua card informasi
const cards = document.querySelectorAll('.info-card');

// Membuat observer
const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        // Jika card terlihat di layar
        if (entry.isIntersecting) {

            entry.target.classList.add('show-card');
        }
    });

}, {
    threshold: 0.2
});

// Mengamati setiap card
cards.forEach(function(card) {

    observer.observe(card);
});


/* =====================================================
   EFEK KLIK GAMBAR GALERI
   Menampilkan alert sederhana
===================================================== */

// Mengambil semua gambar galeri
const gambarGaleri = document.querySelectorAll('.galeri-img');

// Event klik gambar
gambarGaleri.forEach(function(gambar) {

    gambar.addEventListener('click', function() {

        alert(
            "Anda dapat mengganti fungsi ini untuk membuka halaman galeri lengkap atau menampilkan gambar dalam ukuran besar."
        );
    });
});


/* =====================================================
   TOMBOL LIHAT SEMUA GALERI
===================================================== */

// Mengambil tombol galeri
const tombolGaleri = document.querySelector(
    '#galeri .btn'
);

// Jika tombol ditemukan
if (tombolGaleri) {

    tombolGaleri.addEventListener('click', function() {

        alert(
            "Silakan hubungkan tombol ini ke halaman galeri lengkap, misalnya galeri.html."
        );

        /*
        Contoh jika ingin pindah halaman:

        window.location.href = "galeri.html";
        */
    });
}


/* =====================================================
   PESAN SAAT WEBSITE BERHASIL DIMUAT
===================================================== */

window.addEventListener('load', function() {

    console.log(
        "Website Dayah Madrasatul Ulum Zawiyah Al-Aziziyah berhasil dimuat."
    );
});