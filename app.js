// MobilMudah Car Database (P2P / Multi-seller layout)
const CAR_DATABASE = [
  {
    id: 1,
    title: "Toyota Avanza 1.3 G AT 2022",
    make: "Toyota",
    model: "Avanza",
    year: 2022,
    price: 215000000,
    priceStr: "Rp 215 Juta",
    location: "Jabodetabek",
    transmission: "Otomatis",
    color: "Silver",
    fuel: "Bensin",
    kilometer: 25000,
    kilometerStr: "25.000 km",
    image: "assets/avanza_card.png",
    seller: "Budi (Individu)"
  },
  {
    id: 2,
    title: "Honda Brio 1.2 Satya E CVT 2021",
    make: "Honda",
    model: "Brio",
    year: 2021,
    price: 165000000,
    priceStr: "Rp 165 Juta",
    location: "Bandung",
    transmission: "Otomatis",
    color: "Abu-abu",
    fuel: "Bensin",
    kilometer: 35000,
    kilometerStr: "35.000 km",
    image: "assets/brio_card.png",
    seller: "Siti (Individu)"
  },
  {
    id: 3,
    title: "Mitsubishi Xpander 1.5 Ultimate AT 2023",
    make: "Mitsubishi",
    model: "Xpander",
    year: 2023,
    price: 285000000,
    priceStr: "Rp 285 Juta",
    location: "Jabodetabek",
    transmission: "Otomatis",
    color: "Putih",
    fuel: "Bensin",
    kilometer: 12000,
    kilometerStr: "12.000 km",
    image: "assets/xpander_card.png",
    seller: "PT Jaya Motor (Dealer Partner)"
  },
  {
    id: 4,
    title: "Suzuki Ertiga 1.5 GX AT 2021",
    make: "Suzuki",
    model: "Ertiga",
    year: 2021,
    price: 185000000,
    priceStr: "Rp 185 Juta",
    location: "Surabaya",
    transmission: "Otomatis",
    color: "Silver",
    fuel: "Bensin",
    kilometer: 28000,
    kilometerStr: "28.000 km",
    image: "assets/avanza_card.png",
    seller: "Hendra (Individu)"
  },
  {
    id: 5,
    title: "Toyota Raize 1.0 T GR Sport CVT 2022",
    make: "Toyota",
    model: "Raize",
    year: 2022,
    price: 230000000,
    priceStr: "Rp 230 Juta",
    location: "Surabaya",
    transmission: "Otomatis",
    color: "Merah",
    fuel: "Bensin",
    kilometer: 18000,
    kilometerStr: "18.000 km",
    image: "assets/raize_card.png",
    seller: "PT Sahabat Mobil (Dealer Partner)"
  },
  {
    id: 6,
    title: "Honda HR-V 1.5 SE CVT 2022",
    make: "Honda",
    model: "HR-V",
    year: 2022,
    price: 365000000,
    priceStr: "Rp 365 Juta",
    location: "Medan",
    transmission: "Otomatis",
    color: "Hitam",
    fuel: "Bensin",
    kilometer: 22000,
    kilometerStr: "22.000 km",
    image: "assets/hrv_card.png",
    seller: "David (Individu)"
  }
];

// Active State
let activeFilters = {
  lokasi: "Semua",
  merek: "Semua",
  harga: "Semua",
  transmisi: "Semua",
  warna: "Semua",
  bahanBakar: "Semua",
  kilometer: "Semua"
};

// DOM Elements & Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initFilterSystem();
  renderFeaturedInventory(CAR_DATABASE);
  initFinancingCalculator();
  initTradeInWizard();
  initModals();
  initScrollAnimations();
});

// 1. Navigation & Smooth Scroll Highlights
function initNavbarScroll() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollPos = window.scrollY + 120; // offset

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active", "text-cyan-400", "font-semibold");
      link.classList.add("text-slate-300");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active", "text-cyan-400", "font-semibold");
        link.classList.remove("text-slate-300");
      }
    });
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });

    // Close menu when clicking link
    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }
}

// 2. Zone 1: Filter & Advanced Specs Drawer Logic
function initFilterSystem() {
  const advToggle = document.getElementById("adv-toggle");
  const advDrawer = document.getElementById("adv-drawer");
  const advChevron = document.getElementById("adv-chevron");

  if (advToggle && advDrawer && advChevron) {
    advToggle.addEventListener("click", () => {
      const isExpanded = !advDrawer.classList.contains("hidden");
      if (isExpanded) {
        advDrawer.classList.add("hidden");
        advChevron.style.transform = "rotate(0deg)";
      } else {
        advDrawer.classList.remove("hidden");
        advChevron.style.transform = "rotate(180deg)";
      }
    });
  }

  // Setup Basic Filter Controls
  const lokasiSelect = document.getElementById("filter-lokasi");
  const merekSelect = document.getElementById("filter-merek");
  const hargaSelect = document.getElementById("filter-harga");

  // Transmisi Segmented Toggle
  const txButtons = document.querySelectorAll(".tx-filter-btn");
  txButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      txButtons.forEach(b => {
        b.classList.remove("bg-slate-900", "text-white", "border-slate-900");
        b.classList.add("bg-white", "text-slate-700", "border-slate-200");
      });
      btn.classList.add("bg-slate-900", "text-white", "border-slate-900");
      btn.classList.remove("bg-white", "text-slate-700", "border-slate-200");
      activeFilters.transmisi = btn.dataset.value;
    });
  });

  // Warna Chips Selector
  const colorChips = document.querySelectorAll(".color-chip");
  colorChips.forEach(chip => {
    chip.addEventListener("click", () => {
      colorChips.forEach(c => c.classList.remove("ring-4", "ring-cyan-500", "scale-110"));
      if (activeFilters.warna === chip.dataset.value) {
        activeFilters.warna = "Semua";
      } else {
        chip.classList.add("ring-4", "ring-cyan-500", "scale-110");
        activeFilters.warna = chip.dataset.value;
      }
    });
  });

  // Bahan Bakar Selector
  const fuelButtons = document.querySelectorAll(".fuel-filter-btn");
  fuelButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      fuelButtons.forEach(b => {
        b.classList.remove("bg-cyan-500", "text-white", "border-cyan-500");
        b.classList.add("bg-white", "text-slate-700", "border-slate-200");
      });
      if (activeFilters.bahanBakar === btn.dataset.value) {
        activeFilters.bahanBakar = "Semua";
      } else {
        btn.classList.add("bg-cyan-500", "text-white", "border-cyan-500");
        btn.classList.remove("bg-white", "text-slate-700", "border-slate-200");
        activeFilters.bahanBakar = btn.dataset.value;
      }
    });
  });

  // Kilometer Slider/Tiers
  const kmButtons = document.querySelectorAll(".km-filter-btn");
  kmButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      kmButtons.forEach(b => {
        b.classList.remove("bg-cyan-500", "text-white", "border-cyan-500");
        b.classList.add("bg-white", "text-slate-700", "border-slate-200");
      });
      if (activeFilters.kilometer === btn.dataset.value) {
        activeFilters.kilometer = "Semua";
      } else {
        btn.classList.add("bg-cyan-500", "text-white", "border-cyan-500");
        btn.classList.remove("bg-white", "text-slate-700", "border-slate-200");
        activeFilters.kilometer = btn.dataset.value;
      }
    });
  });

  // Reset Filters Button
  const btnReset = document.getElementById("btn-reset-filters");
  if (btnReset) {
    btnReset.addEventListener("click", () => {
      activeFilters = {
        lokasi: "Semua",
        merek: "Semua",
        harga: "Semua",
        transmisi: "Semua",
        warna: "Semua",
        bahanBakar: "Semua",
        kilometer: "Semua"
      };

      if (lokasiSelect) lokasiSelect.value = "Semua";
      if (merekSelect) merekSelect.value = "Semua";
      if (hargaSelect) hargaSelect.value = "Semua";

      txButtons.forEach((b, idx) => {
        b.classList.remove("bg-slate-900", "text-white", "border-slate-900");
        b.classList.add("bg-white", "text-slate-700", "border-slate-200");
        if (b.dataset.value === "Semua") {
          b.classList.add("bg-slate-900", "text-white", "border-slate-900");
        }
      });

      colorChips.forEach(c => c.classList.remove("ring-4", "ring-cyan-500", "scale-110"));

      fuelButtons.forEach(b => {
        b.classList.remove("bg-cyan-500", "text-white", "border-cyan-500");
        b.classList.add("bg-white", "text-slate-700", "border-slate-200");
      });

      kmButtons.forEach(b => {
        b.classList.remove("bg-cyan-500", "text-white", "border-cyan-500");
        b.classList.add("bg-white", "text-slate-700", "border-slate-200");
      });

      performSearch();
    });
  }

  // Search Submit Trigger
  const btnCari = document.getElementById("btn-cari");
  if (btnCari) {
    btnCari.addEventListener("click", (e) => {
      e.preventDefault();
      if (lokasiSelect) activeFilters.lokasi = lokasiSelect.value;
      if (merekSelect) activeFilters.merek = merekSelect.value;
      if (hargaSelect) activeFilters.harga = hargaSelect.value;

      performSearch();
      
      const showroomSec = document.getElementById("showroom");
      if (showroomSec) {
        showroomSec.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

// Perform Filter Operation on Database
function performSearch() {
  const filtered = CAR_DATABASE.filter(car => {
    if (activeFilters.lokasi !== "Semua") {
      if (activeFilters.lokasi === "Jabodetabek") {
        if (car.location !== "Jabodetabek") return false;
      } else {
        if (car.location.toLowerCase() !== activeFilters.lokasi.toLowerCase()) return false;
      }
    }

    if (activeFilters.merek !== "Semua") {
      if (car.make.toLowerCase() !== activeFilters.merek.toLowerCase()) return false;
    }

    if (activeFilters.harga !== "Semua") {
      if (activeFilters.harga === "< 150") {
        if (car.price >= 150000000) return false;
      } else if (activeFilters.harga === "150-300") {
        if (car.price < 150000000 || car.price > 300000000) return false;
      } else if (activeFilters.harga === "> 300") {
        if (car.price <= 300000000) return false;
      }
    }

    if (activeFilters.transmisi !== "Semua") {
      if (car.transmission.toLowerCase() !== activeFilters.transmisi.toLowerCase()) return false;
    }

    if (activeFilters.warna !== "Semua") {
      if (car.color.toLowerCase() !== activeFilters.warna.toLowerCase()) return false;
    }

    if (activeFilters.bahanBakar !== "Semua") {
      if (car.fuel.toLowerCase() !== activeFilters.bahanBakar.toLowerCase()) return false;
    }

    if (activeFilters.kilometer !== "Semua") {
      if (activeFilters.kilometer === "< 20000") {
        if (car.kilometer >= 20000) return false;
      } else if (activeFilters.kilometer === "< 50000") {
        if (car.kilometer >= 50000) return false;
      }
    }

    return true;
  });

  renderFeaturedInventory(filtered);
}

// 3. Zone 2: Render Car Cards to grid (P2P / Multi-seller Layout)
function renderFeaturedInventory(carsList) {
  const showroomGrid = document.getElementById("showroom-grid");
  if (!showroomGrid) return;

  if (carsList.length === 0) {
    showroomGrid.innerHTML = `
      <div class="col-span-full py-16 text-center">
        <svg class="mx-auto h-16 w-16 text-slate-350" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 class="mt-4 text-xl font-bold text-slate-800">Tidak Ada Mobil yang Cocok</h3>
        <p class="mt-2 text-slate-500">Coba ubah filter atau tekan tombol reset di atas.</p>
        <button onclick="document.getElementById('btn-reset-filters').click()" class="mt-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-slate-900 hover:bg-slate-800 transition">
          Reset Semua Filter
        </button>
      </div>
    `;
    return;
  }

  showroomGrid.innerHTML = carsList.map(car => `
    <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 card-zoom flex flex-col h-full">
      <div class="relative overflow-hidden h-48 md:h-52 bg-slate-100">
        <img src="${car.image}" alt="${car.title}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105">
        <div class="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span class="bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-700 shadow-sm border border-slate-100 flex items-center gap-1">
            <svg class="w-3 h-3 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            ${car.location}
          </span>
          <span class="bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] font-extrabold text-cyan-400 tracking-wider uppercase border border-slate-800">
            Penjual: ${car.seller}
          </span>
        </div>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h4 class="font-bold text-slate-900 text-lg line-clamp-2 leading-snug hover:text-cyan-500 transition-colors">${car.title}</h4>
          <div class="mt-3 flex items-center flex-wrap gap-2 text-xs font-medium text-slate-500">
            <span class="bg-slate-100 px-2.5 py-1 rounded-md">${car.transmission}</span>
            <span class="bg-slate-100 px-2.5 py-1 rounded-md">${car.kilometerStr}</span>
            <span class="bg-slate-100 px-2.5 py-1 rounded-md">${car.fuel}</span>
          </div>
        </div>
        <div class="mt-5 pt-4 border-t border-slate-100">
          <div class="flex items-baseline justify-between mb-4">
            <span class="text-xs text-slate-400 font-medium">Harga Cash</span>
            <span class="font-extrabold text-xl text-slate-900">${formatIDR(car.price)}</span>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="openCarDetail(${car.id})" class="px-3 py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition text-center">
              Lihat Detail
            </button>
            <button onclick="contactSeller('${car.title}', ${car.price}, '${car.seller}')" class="px-3 py-2.5 text-xs font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-lg shadow-sm hover:shadow-emerald-500/10 transition text-center flex items-center justify-center gap-1">
              Hubungi Penjual
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

// 4. Zone 3: Simulasi Kredit logic
function initFinancingCalculator() {
  const inputPrice = document.getElementById("sim-price");
  const sliderDP = document.getElementById("sim-dp");
  const displayDPPercent = document.getElementById("sim-dp-percent-val");
  const displayDPAmount = document.getElementById("sim-dp-amount");
  const selectTenor = document.getElementById("sim-tenor");
  
  const resultMonthly = document.getElementById("sim-result-monthly");
  const resultDP = document.getElementById("sim-result-dp");
  const resultLoan = document.getElementById("sim-result-loan");

  if (!inputPrice || !sliderDP || !selectTenor || !resultMonthly) return;

  function calculateKredit() {
    const rawPrice = parseInt(inputPrice.value) || 0;
    const dpPercent = parseInt(sliderDP.value) || 20;
    const tenorMonths = parseInt(selectTenor.value) || 36;

    const dpAmount = Math.round(rawPrice * (dpPercent / 100));
    const loanPrincipal = rawPrice - dpAmount;

    let interestRateYearly = 0.05;
    if (tenorMonths === 12) interestRateYearly = 0.045;
    else if (tenorMonths === 24) interestRateYearly = 0.048;
    else if (tenorMonths === 36) interestRateYearly = 0.050;
    else if (tenorMonths === 48) interestRateYearly = 0.055;
    else if (tenorMonths === 60) interestRateYearly = 0.060;

    const tenorYears = tenorMonths / 12;
    const totalInterest = loanPrincipal * interestRateYearly * tenorYears;
    const totalReturn = loanPrincipal + totalInterest;
    const monthlyInstallment = Math.round(totalReturn / tenorMonths);

    displayDPPercent.textContent = `${dpPercent}%`;
    displayDPAmount.textContent = formatIDR(dpAmount);

    resultMonthly.textContent = formatIDR(monthlyInstallment);
    resultDP.textContent = formatIDR(dpAmount);
    resultLoan.textContent = formatIDR(loanPrincipal);
  }

  inputPrice.addEventListener("input", calculateKredit);
  sliderDP.addEventListener("input", calculateKredit);
  selectTenor.addEventListener("change", calculateKredit);

  calculateKredit();
}

// 5. Zone 3: Pasang Iklan Wizard (Horizontal Slide Transition Engine)
let tradeInStep = 1;
const tradeInData = {
  merek: "",
  model: "",
  tahun: 2018,
  kondisi: "Baik"
};

function initTradeInWizard() {
  const wizardSteps = document.querySelectorAll(".wizard-slide-item");
  const stepIndicators = document.querySelectorAll(".wizard-indicator-step");
  
  const btnNext1 = document.getElementById("wizard-next-1");
  const btnNext2 = document.getElementById("wizard-next-2");
  const btnPrev2 = document.getElementById("wizard-prev-2");
  const btnResetWizard = document.getElementById("wizard-reset");

  if (!btnNext1 || wizardSteps.length === 0) return;

  const selectMerek = document.getElementById("wizard-merek");
  const inputModel = document.getElementById("wizard-model");
  const inputTahun = document.getElementById("wizard-tahun");

  btnNext1.addEventListener("click", () => {
    if (selectMerek.value === "") {
      alert("Silakan pilih merek mobil Anda!");
      return;
    }
    tradeInData.merek = selectMerek.value;
    tradeInData.model = inputModel.value.trim() || "Tipe Standar";
    tradeInData.tahun = parseInt(inputTahun.value) || 2018;
    
    goToStep(2);
  });

  const conditionCards = document.querySelectorAll(".condition-card");
  conditionCards.forEach(card => {
    card.addEventListener("click", () => {
      conditionCards.forEach(c => c.classList.remove("ring-4", "ring-cyan-500", "border-cyan-500", "bg-cyan-50/20"));
      card.classList.add("ring-4", "ring-cyan-500", "border-cyan-500", "bg-cyan-50/20");
      tradeInData.kondisi = card.dataset.condition;
    });
  });

  btnNext2.addEventListener("click", () => {
    goToStep(3);
    calculateTradeInValuation();
  });

  btnPrev2.addEventListener("click", () => {
    goToStep(1);
  });

  if (btnResetWizard) {
    btnResetWizard.addEventListener("click", () => {
      selectMerek.value = "";
      inputModel.value = "";
      inputTahun.value = 2018;
      conditionCards.forEach((c, idx) => {
        c.classList.remove("ring-4", "ring-cyan-500", "border-cyan-500", "bg-cyan-50/20");
        if (idx === 1) c.classList.add("ring-4", "ring-cyan-500", "border-cyan-500", "bg-cyan-50/20");
      });
      tradeInData.kondisi = "Baik";
      goToStep(1);
    });
  }

  function goToStep(step) {
    tradeInStep = step;
    
    // Translate horizontal slider layout (Exactly 200ms horizontal translation)
    const slider = document.getElementById("wizard-slider");
    if (slider) {
      slider.style.transform = `translateX(-${(step - 1) * 33.333}%)`;
    }
    
    // Adjust opacity fading smoothly
    wizardSteps.forEach((panel, idx) => {
      if (idx + 1 === step) {
        panel.style.opacity = "1";
      } else {
        panel.style.opacity = "0";
      }
    });

    // Update Indicators using Smooth Color Transitions
    stepIndicators.forEach((ind, idx) => {
      const stepNum = idx + 1;
      const ring = ind.querySelector(".step-ring");
      const label = ind.querySelector(".step-label");

      if (stepNum < step) {
        // Done State
        ring.className = "step-ring w-8 h-8 rounded-full flex items-center justify-center bg-cyan-500 text-white font-bold text-sm shadow-sm";
        ring.innerHTML = "Done";
        if (stepNum === 1) label.textContent = "Done Detail Mobil";
        else if (stepNum === 2) label.textContent = "Done Kondisi";
        label.className = "step-label hidden md:block text-xs font-semibold text-slate-700";
      } else if (stepNum === step) {
        // Active State
        ring.className = "step-ring w-8 h-8 rounded-full flex items-center justify-center bg-slate-900 text-white font-bold text-sm ring-4 ring-slate-100 shadow-sm";
        ring.innerHTML = stepNum;
        if (stepNum === 1) label.textContent = "Detail Mobil";
        else if (stepNum === 2) label.textContent = "2 Kondisi";
        else if (stepNum === 3) label.textContent = "3 Taksiran";
        label.className = "step-label hidden md:block text-xs font-bold text-slate-900";
      } else {
        // Pending State
        ring.className = "step-ring w-8 h-8 rounded-full flex items-center justify-center bg-slate-200 text-slate-500 font-medium text-sm";
        ring.innerHTML = stepNum;
        if (stepNum === 2) label.textContent = "Kondisi";
        else if (stepNum === 3) label.textContent = "Taksiran";
        label.className = "step-label hidden md:block text-xs font-medium text-slate-400";
      }
    });
  }
}

// Calculate Valuation & Set Sell WhatsApp trigger (No emojis)
function calculateTradeInValuation() {
  const resultTitle = document.getElementById("trade-result-car");
  const resultPriceRange = document.getElementById("trade-result-range");
  const btnWAInspection = document.getElementById("trade-wa-btn");

  if (!resultTitle || !resultPriceRange) return;

  let basePrice = 200000000;
  if (tradeInData.merek === "Toyota") basePrice = 220000000;
  else if (tradeInData.merek === "Honda") basePrice = 190000000;
  else if (tradeInData.merek === "Daihatsu") basePrice = 140000000;
  else if (tradeInData.merek === "Mitsubishi") basePrice = 240000000;
  else if (tradeInData.merek === "Suzuki") basePrice = 180000000;
  else if (tradeInData.merek === "Hyundai") basePrice = 280000000;

  const yearsOld = Math.max(0, 2026 - tradeInData.tahun);
  let depreciatedPrice = basePrice * Math.pow(0.90, yearsOld);

  let conditionFactor = 1.0;
  if (tradeInData.kondisi === "Sangat Baik") conditionFactor = 1.08;
  else if (tradeInData.kondisi === "Butuh Perbaikan") conditionFactor = 0.82;

  const finalEstimatedBase = depreciatedPrice * conditionFactor;
  const priceMin = Math.round((finalEstimatedBase * 0.94) / 1000000) * 1000000;
  const priceMax = Math.round((finalEstimatedBase * 1.05) / 1000000) * 1000000;

  resultTitle.textContent = `${tradeInData.merek} ${tradeInData.model} (${tradeInData.tahun})`;
  resultPriceRange.textContent = `${formatIDR(priceMin)} - ${formatIDR(priceMax)}`;

  if (btnWAInspection) {
    const waText = `Halo Admin MobilMudah, saya ingin menjual mobil saya di marketplace:\n` +
      `- Merek dan Tipe: ${tradeInData.merek} ${tradeInData.model}\n` +
      `- Tahun: ${tradeInData.tahun}\n` +
      `- Kondisi: ${tradeInData.kondisi}\n` +
      `- Taksiran harga pasar: ${formatIDR(priceMin)} - ${formatIDR(priceMax)}\n\n` +
      `Bagaimana prosedur memasukkan iklan unit ini? Terima kasih.`;
    btnWAInspection.href = `https://wa.link/wnrfd0?text=${encodeURIComponent(waText)}`;
  }
}

// Helper: Formatter to Rupiah (IDR)
function formatIDR(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

// 6. Detailed Inventory Modal Trigger
function initModals() {
  const detailModal = document.getElementById("detail-modal");
  const modalClose = document.getElementById("modal-close");

  if (!detailModal || !modalClose) return;

  modalClose.addEventListener("click", () => {
    detailModal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  });

  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) {
      detailModal.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    }
  });
}

function openCarDetail(carId) {
  const car = CAR_DATABASE.find(c => c.id === carId);
  if (!car) return;

  const detailModal = document.getElementById("detail-modal");
  if (!detailModal) return;

  document.getElementById("modal-title").textContent = car.title;
  document.getElementById("modal-price").textContent = formatIDR(car.price);
  document.getElementById("modal-image").src = car.image;
  document.getElementById("modal-location").textContent = car.location;
  document.getElementById("modal-transmisi").textContent = car.transmission;
  document.getElementById("modal-km").textContent = car.kilometerStr;
  document.getElementById("modal-fuel").textContent = car.fuel;
  document.getElementById("modal-color").textContent = car.color;
  document.getElementById("modal-year").textContent = car.year;

  const modalSellerName = document.getElementById("modal-seller-name");
  if (modalSellerName) {
    modalSellerName.textContent = car.seller;
  }

  const modalSimBtn = document.getElementById("modal-sim-btn");
  if (modalSimBtn) {
    modalSimBtn.onclick = () => {
      detailModal.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");

      const simPriceInput = document.getElementById("sim-price");
      if (simPriceInput) {
        simPriceInput.value = car.price;
        simPriceInput.dispatchEvent(new Event('input'));
      }

      const simulasiSec = document.getElementById("simulasi-section");
      if (simulasiSec) {
        simulasiSec.scrollIntoView({ behavior: "smooth" });
      }
    };
  }

  const modalWaBtn = document.getElementById("modal-wa-btn");
  if (modalWaBtn) {
    modalWaBtn.onclick = () => {
      contactSeller(car.title, car.price, car.seller);
    };
  }

  detailModal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

// Dynamic Seller Lead Routing (wa.link Variant)
function contactSeller(carTitle, price, sellerName) {
  // Directly point the redirect endpoint link to the seller wa.link: https://wa.link/wnrfd0
  // javascript appends pre-filled message matching title text:
  const waText = `Halo, saya ingin beli ${carTitle}`;
  const url = `https://wa.link/wnrfd0?text=${encodeURIComponent(waText)}`;
  
  window.open(url, '_blank');
}

// Global hook for Floating WhatsApp Button / Hubungi Admin (Uses hardcoded +62 0821 9998 8685)
function contactGeneralWA() {
  const waText = `Halo Admin MobilMudah, saya butuh bantuan mengenai pendaftaran akun, pemasangan iklan, atau verifikasi unit mobil bekas.`;
  window.open(`https://wa.me/6282199988685?text=${encodeURIComponent(waText)}`, '_blank');
}

// 7. Scroll Entry Animation Observer Engine
function initScrollAnimations() {
  const animateElements = document.querySelectorAll(".scroll-animate");
  if (!animateElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        obs.unobserve(entry.target); // one-shot entrance
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: "0px 0px -40px 0px"
  });

  animateElements.forEach(el => observer.observe(el));
}
