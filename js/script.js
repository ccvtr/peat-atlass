
const mountainData = {
    gede: {
        name: "Gunung Gede",
        category: "INDONESIA · JAWA BARAT",
        height: "2.958 mdpl",
        place: "Kabupaten Cianjur dan Sukabumi, Jawa Barat",
        image: "assets/images/gede.jpg",
        description: "Gunung Gede merupakan gunung berapi yang berada di kawasan Taman Nasional Gunung Gede Pangrango, Jawa Barat. Kawasan ini terkenal dengan keanekaragaman hayati, hutan pegunungan, serta jalur pendakian yang menjadi tujuan banyak pencinta alam.",
        character: "Gunung Gede memiliki kawasan hutan hujan pegunungan, sumber air, dan area terbuka seperti Alun-Alun Suryakencana yang dikenal dengan hamparan edelweiss.",
        fact: "Alun-Alun Suryakencana merupakan salah satu kawasan padang edelweiss yang terkenal di Gunung Gede. Bunga edelweiss tidak boleh dipetik karena merupakan bagian dari ekosistem alam.",
        note: "Gunung Gede berada dalam kawasan taman nasional. Pendakian harus mengikuti sistem pendaftaran, kuota, jalur, dan ketentuan resmi pengelola."
    },

    pangrango: {
        name: "Gunung Pangrango",
        category: "INDONESIA · JAWA BARAT",
        height: "3.019 mdpl",
        place: "Kabupaten Cianjur, Sukabumi, dan Bogor, Jawa Barat",
        image: "assets/images/pangrango.jpg",
        description: "Gunung Pangrango merupakan gunung yang berada berdampingan dengan Gunung Gede. Keduanya termasuk dalam kawasan Taman Nasional Gunung Gede Pangrango yang memiliki kekayaan flora dan fauna.",
        character: "Pangrango memiliki hutan pegunungan yang lebat. Salah satu tempat yang dikenal di kawasan ini adalah Alun-Alun Mandalawangi, sebuah area terbuka dekat puncak.",
        fact: "Nama Mandalawangi sering dikaitkan dengan kawasan Gunung Pangrango dan dikenal sebagai tempat dengan pemandangan alam yang khas.",
        note: "Perhatikan ketentuan resmi taman nasional, kondisi cuaca, dan informasi jalur sebelum melakukan kunjungan."
    },

    bromo: {
        name: "Gunung Bromo",
        category: "INDONESIA · JAWA TIMUR",
        height: "2.329 mdpl",
        place: "Jawa Timur, kawasan Taman Nasional Bromo Tengger Semeru",
        image: "assets/images/bromo.jpg",
        description: "Gunung Bromo adalah gunung berapi aktif yang menjadi salah satu tujuan wisata alam terkenal di Indonesia. Bromo berada di kawasan Taman Nasional Bromo Tengger Semeru dan memiliki bentang alam yang sangat khas.",
        character: "Ciri khas Bromo adalah kawah, lautan pasir, kaldera luas, serta pemandangan matahari terbit dari area pandang di sekitarnya.",
        fact: "Gunung Bromo memiliki hubungan erat dengan budaya masyarakat Tengger. Upacara Yadnya Kasada merupakan salah satu tradisi budaya yang dikenal di kawasan ini.",
        note: "Status aktivitas vulkanik dan batas aman kawah dapat berubah. Ikuti informasi resmi dan arahan petugas taman nasional."
    },

    agung: {
        name: "Gunung Agung",
        category: "INDONESIA · BALI",
        height: "3.031 mdpl",
        place: "Kabupaten Karangasem, Bali",
        image: "assets/images/agung.jpg",
        description: "Gunung Agung merupakan gunung tertinggi di Pulau Bali dan termasuk gunung berapi aktif. Gunung ini memiliki peran penting dalam kehidupan alam, budaya, dan kepercayaan masyarakat Bali.",
        character: "Gunung Agung memiliki bentuk kerucut besar dengan lereng yang curam. Pemandangan dari kawasan sekitarnya dapat memperlihatkan bentang alam Pulau Bali.",
        fact: "Pura Besakih, salah satu kompleks pura penting di Bali, berada di lereng Gunung Agung.",
        note: "Gunung Agung merupakan gunung berapi aktif. Periksa status aktivitas dan larangan kawasan dari otoritas resmi sebelum berkunjung."
    },

    everest: {
        name: "Mount Everest",
        category: "WORLDWIDE · HIMALAYA",
        height: "8.848,86 mdpl",
        place: "Perbatasan Nepal dan wilayah Tibet, China",
        image: "assets/images/everest.jpg",
        description: "Mount Everest merupakan gunung tertinggi di dunia jika diukur dari permukaan laut. Gunung ini berada di Pegunungan Himalaya dan menjadi salah satu bentang alam paling dikenal di dunia.",
        character: "Everest memiliki lingkungan pegunungan tinggi dengan suhu sangat dingin, lapisan es, gletser, dan kondisi udara yang semakin tipis pada ketinggian tinggi.",
        fact: "Ketinggian resmi Everest yang disepakati Nepal dan China adalah 8.848,86 meter di atas permukaan laut.",
        note: "Lingkungan Everest memiliki risiko alam yang sangat tinggi. Informasi ini bersifat edukatif, bukan panduan untuk melakukan pendakian."
    },

    ijen: {
        name: "Gunung Ijen",
        category: "INDONESIA · JAWA TIMUR",
        height: "2.769 mdpl",
        place: "Perbatasan Kabupaten Banyuwangi dan Bondowoso, Jawa Timur",
        image: "assets/images/ijen.jpg",
        description: "Gunung Ijen merupakan gunung berapi yang terkenal dengan kawahnya. Kawah Ijen memiliki danau asam berwarna hijau kebiruan yang menjadi salah satu pemandangan alam khas Indonesia.",
        character: "Kawasan Ijen memiliki lanskap vulkanik, dinding kaldera, danau kawah asam, serta aktivitas penambangan belerang.",
        fact: "Fenomena api biru di Ijen berasal dari pembakaran gas belerang yang keluar dari celah-celah di kawasan vulkanik. Fenomena ini terlihat dalam kondisi gelap.",
        note: "Gas vulkanik di kawasan Ijen dapat berbahaya. Periksa informasi resmi, aturan kunjungan, dan arahan petugas sebelum memasuki kawasan."
    },

    kerinci: {
        name: "Gunung Kerinci",
        category: "INDONESIA · SUMATRA",
        height: "3.805 mdpl",
        place: "Perbatasan Provinsi Jambi dan Sumatera Barat",
        image: "assets/images/kerinci.jpg",
        description: "Gunung Kerinci merupakan gunung berapi tertinggi di Indonesia dan berada di kawasan Pegunungan Bukit Barisan. Gunung ini termasuk dalam wilayah Taman Nasional Kerinci Seblat.",
        character: "Kerinci memiliki hutan tropis, kawasan pegunungan, dan ekosistem yang menjadi habitat berbagai satwa liar.",
        fact: "Taman Nasional Kerinci Seblat merupakan salah satu kawasan konservasi penting di Sumatra dan menjadi bagian dari situs Warisan Hutan Hujan Tropis Sumatra.",
        note: "Kawasan Kerinci merupakan habitat satwa liar dan lingkungan konservasi. Patuhi peraturan taman nasional serta informasi aktivitas gunung."
    },

    lawu: {
        name: "Gunung Lawu",
        category: "INDONESIA · JAWA TENGAH",
        height: "3.265 mdpl",
        place: "Perbatasan Jawa Tengah dan Jawa Timur",
        image: "assets/images/lawu.jpg",
        description: "Gunung Lawu merupakan gunung yang berada di perbatasan Jawa Tengah dan Jawa Timur. Kawasan ini dikenal karena pemandangan alam, jalur pendakian, serta peninggalan sejarah di sekitarnya.",
        character: "Lawu memiliki kawasan hutan pegunungan, area terbuka, dan beberapa situs bersejarah yang berkaitan dengan kebudayaan Jawa.",
        fact: "Di kawasan Gunung Lawu terdapat kompleks Candi Sukuh dan Candi Cetho yang menjadi peninggalan sejarah penting di lereng gunung.",
        note: "Kondisi cuaca pegunungan dapat berubah. Gunakan jalur resmi dan ikuti aturan pengelola jalur pendakian."
    },

    merbabu: {
        name: "Gunung Merbabu",
        category: "INDONESIA · JAWA TENGAH",
        height: "3.145 mdpl",
        place: "Kabupaten Magelang, Boyolali, dan Semarang, Jawa Tengah",
        image: "assets/images/merbabu.jpg",
        description: "Gunung Merbabu merupakan gunung yang terkenal dengan pemandangan alam dan padang sabananya. Kawasan ini termasuk dalam Taman Nasional Gunung Merbabu.",
        character: "Merbabu memiliki hutan pegunungan, padang rumput, dan sabana yang menjadi ciri khas beberapa jalur pendakiannya.",
        fact: "Dari sejumlah area terbuka di Merbabu, pengunjung dapat melihat pemandangan beberapa gunung lain di Jawa Tengah saat cuaca cerah.",
        note: "Gunakan jalur yang telah ditetapkan pengelola. Periksa kuota, cuaca, dan ketentuan taman nasional sebelum berkunjung."
    },

    prau: {
        name: "Gunung Prau",
        category: "INDONESIA · JAWA TENGAH",
        height: "2.590 mdpl",
        place: "Kawasan Dataran Tinggi Dieng, Jawa Tengah",
        image: "assets/images/prau.jpg",
        description: "Gunung Prau merupakan salah satu gunung populer di kawasan Dataran Tinggi Dieng. Gunung ini dikenal karena pemandangan matahari terbit dan panorama pegunungan di sekitarnya.",
        character: "Prau memiliki area padang rumput dan bukit-bukit terbuka. Pemandangan dari kawasan puncaknya dapat memperlihatkan sejumlah gunung di Jawa Tengah.",
        fact: "Nama Gunung Prau sering dikaitkan dengan bentuk punggung gunungnya yang terlihat menyerupai perahu dari sudut tertentu.",
        note: "Periksa jadwal buka jalur, cuaca, dan ketentuan pengelola. Jangan meninggalkan sampah di area pendakian."
    },

    rinjani: {
        name: "Gunung Rinjani",
        category: "INDONESIA · NUSA TENGGARA BARAT",
        height: "3.726 mdpl",
        place: "Pulau Lombok, Nusa Tenggara Barat",
        image: "assets/images/rinjani.jpg",
        description: "Gunung Rinjani merupakan gunung berapi besar di Pulau Lombok. Gunung ini menjadi bagian dari Taman Nasional Gunung Rinjani dan dikenal karena pemandangan kaldera yang luas.",
        character: "Salah satu ciri paling terkenal dari Rinjani adalah Danau Segara Anak yang berada di dalam kaldera. Di kawasan danau juga terdapat Gunung Barujari.",
        fact: "Danau Segara Anak terbentuk di dalam kaldera Gunung Rinjani dan memiliki pemandangan alam yang menjadi ikon kawasan tersebut.",
        note: "Kondisi jalur dan status kawasan dapat berubah. Pastikan memeriksa informasi resmi Taman Nasional Gunung Rinjani sebelum berkunjung."
    },

    semeru: {
        name: "Gunung Semeru",
        category: "INDONESIA · JAWA TIMUR",
        height: "3.676 mdpl",
        place: "Kabupaten Lumajang dan Malang, Jawa Timur",
        image: "assets/images/semeru.jpg",
        description: "Gunung Semeru merupakan gunung tertinggi di Pulau Jawa dan berada di kawasan Taman Nasional Bromo Tengger Semeru. Gunung ini merupakan gunung berapi aktif.",
        character: "Semeru memiliki kawasan hutan, danau pegunungan, dan bentang alam vulkanik. Ranu Kumbolo merupakan salah satu lokasi alam yang dikenal di kawasan ini.",
        fact: "Mahameru adalah nama yang dikenal untuk puncak Gunung Semeru. Semeru juga memiliki aktivitas vulkanik yang perlu terus dipantau.",
        note: "Status aktivitas Semeru dan akses kawasan dapat berubah. Patuhi zona bahaya serta seluruh pengumuman resmi dari petugas."
    }
};

const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const mountainCards = document.querySelectorAll(".mountain-card");
const resultCount = document.getElementById("resultCount");
const noResult = document.getElementById("noResult");

let activeFilter = "all";

function filterMountains() {
    const searchValue = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    mountainCards.forEach(card => {
        const mountainName = card.dataset.name;
        const region = card.dataset.region;
        const cardText = card.textContent.toLowerCase();

        const matchesSearch =
            mountainName.includes(searchValue) ||
            cardText.includes(searchValue);

        const matchesFilter =
            activeFilter === "all" || region === activeFilter;

        const shouldShow = matchesSearch && matchesFilter;

        card.style.display = shouldShow ? "" : "none";

        if (shouldShow) {
            visibleCount++;
        }
    });

    resultCount.textContent = visibleCount;
    noResult.style.display = visibleCount === 0 ? "block" : "none";
}

searchInput.addEventListener("input", filterMountains);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => item.classList.remove("active"));

        button.classList.add("active");
        activeFilter = button.dataset.filter;

        filterMountains();
    });
});

const mountainModal = document.getElementById("mountainModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");

const modalImage = document.getElementById("modalImage");
const modalLocation = document.getElementById("modalLocation");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalHeight = document.getElementById("modalHeight");
const modalPlace = document.getElementById("modalPlace");
const modalDescription = document.getElementById("modalDescription");
const modalCharacter = document.getElementById("modalCharacter");
const modalFact = document.getElementById("modalFact");
const modalNote = document.getElementById("modalNote");

function openMountainDetail(mountainKey) {
    const mountain = mountainData[mountainKey];

    if (!mountain) return;

    modalImage.src = mountain.image;
    modalImage.alt = mountain.name;

    modalLocation.textContent = mountain.place;
    modalCategory.textContent = mountain.category;
    modalTitle.textContent = mountain.name;
    modalHeight.textContent = mountain.height;
    modalPlace.textContent = mountain.place;
    modalDescription.textContent = mountain.description;
    modalCharacter.textContent = mountain.character;
    modalFact.textContent = mountain.fact;
    modalNote.textContent = mountain.note;

    mountainModal.classList.add("show");
    mountainModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    modalClose.focus();
}

function closeMountainDetail() {
    mountainModal.classList.remove("show");
    mountainModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.querySelectorAll(".detail-btn").forEach(button => {
    button.addEventListener("click", () => {
        const mountainKey = button.dataset.mountain;
        openMountainDetail(mountainKey);
    });
});

modalClose.addEventListener("click", closeMountainDetail);
modalBackdrop.addEventListener("click", closeMountainDetail);

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && mountainModal.classList.contains("show")) {
        closeMountainDetail();
    }
});

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");

        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});

filterMountains();

console.log("PEAK ATLAS berhasil dijalankan!");
console.log("Total profil gunung:", Object.keys(mountainData).length);
