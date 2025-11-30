// --- Daftar section yang akan dimuat ---
const sections = [
  "header",
  "hero",
  "about",
  "services",
  "portfolio",
  "testimonials",
  "contact",
  "footer"
];

// --- Memuat semua section HTML secara dinamis ---
sections.forEach(async (section) => {
  try {
    const res = await fetch(`./sections/${section}.html`);
    const html = await res.text();

    const el = document.getElementById(section);
    if (!el) return;

    el.innerHTML = html;

    // Jalankan fungsi tambahan setelah section dimuat
    if (section === "header") initHeaderMenu();
    if (section === "services") setTimeout(loadServices, 300);

  } catch (err) {
    console.error(`Gagal memuat ${section}:`, err);
  }
});

// --- Fungsi menu responsif header ---
function initHeaderMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("scale-y-100");
    mobileMenu.classList.toggle("hidden", isOpen);
    mobileMenu.classList.toggle("scale-y-100", !isOpen);
    mobileMenu.classList.toggle("opacity-100", !isOpen);
    mobileMenu.classList.toggle("scale-y-0", isOpen);
    mobileMenu.classList.toggle("opacity-0", isOpen);
    hamburger.classList.toggle("open");
  });

  // Tutup menu setelah klik link
  document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden", "scale-y-0", "opacity-0");
      hamburger.classList.remove("open");
    });
  });
}

// --- Fungsi untuk memuat layanan servis elektronik (API eksternal) ---
async function loadServices() {
  const list = document.getElementById('service-list');
  if (!list) {
    console.warn("Elemen #service-list tidak ditemukan di halaman.");
    return;
  }

  // Tampilan loading sementara
  list.innerHTML = `<p class="text-white text-center col-span-3">🔄 Memuat layanan servis elektronik...</p>`;

  try {
    // Ambil data dari Fake Store API (kategori electronics)
    const response = await fetch('https://fakestoreapi.com/products/category/electronics');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();

    // Hapus pesan loading
    list.innerHTML = "";

    // Tampilkan data dari API dalam bentuk card
    data.forEach(item => {
      const card = document.createElement('div');
      card.className = `
        bg-white/90 backdrop-blur-md shadow-lg rounded-2xl p-6 
        hover:-translate-y-2 hover:shadow-2xl transition flex flex-col h-full
      `;

      card.innerHTML = `
        <img src="${item.image}" alt="${item.title}" 
             class="rounded-lg mb-4 w-full h-48 object-contain bg-white p-2">
        <h3 class="text-xl font-semibold text-blue-700 mb-3">${item.title}</h3>
        <p class="text-gray-700 text-sm flex-grow">${item.description.substring(0, 100)}...</p>
        <p class="text-gray-800 font-bold mt-2">
          Perkiraan Biaya Servis: Rp ${(item.price * 15000).toLocaleString()}
        </p>
        <a href="#contact" 
           class="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition self-center">
           Pesan Servis
        </a>
      `;

      list.appendChild(card);
    });

  } catch (err) {
    console.error("Gagal mengambil data API:", err);
    list.innerHTML = `<p class="text-red-200 text-center col-span-3">
      ❌ Gagal memuat data layanan servis elektronik.
    </p>`;
  }
}
