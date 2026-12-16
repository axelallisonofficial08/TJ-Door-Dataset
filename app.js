(() => {
  const FLEET_STORAGE_KEY = "tj_fleet_tracker_v1";
  const CATALOG_STORAGE_KEY = "tj_fleet_catalog_v1";
  const FLEET_INIT_KEY = "tj_fleet_initialized_v2";
  const CATALOG_INIT_KEY = "tj_catalog_initialized_v1";
  const CATALOG_SYNC_V3_KEY = "tj_catalog_sync_v3";
  const MAIN_CORRIDORS = Array.from({ length: 14 }, (_, idx) => String(idx + 1));

  // Katalog batch referensi berdasarkan Wikipedia (Armada Transjakarta), Wikimedia Commons & busdotid.com.
  // Sepenuhnya bisa diedit/dihapus pengguna di tab "Katalog Batch".
  const DEFAULT_CATALOG = [
    {
      id: "cat-tj-k320ia-1",
      prefix: "TJ",
      start: 188,
      end: 238,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Scania K320IA (Bus Gandeng)",
      doors: 3,
      passengerType: "all",
      note: "Sumber Wiki: Bus gandeng BRT (2014–2015)",
    },
    {
      id: "cat-tj-oh1526-1",
      prefix: "TJ",
      start: 247,
      end: 262,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz OH 1526 (Laksana Cityline 2)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus 2016 (TJ-262 juga pernah terdokumentasi sebagai Bus Pink)",
    },
    {
      id: "cat-tj-oh1526-pink",
      prefix: "TJ",
      start: 263,
      end: 271,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz OH 1526 (Laksana Cityline 2)",
      doors: 2,
      passengerType: "women",
      note: "Sumber Wiki/Wikimedia: Seri Bus Pink / Khusus Wanita (mis. TJ-270); unit bisa dirotasi",
    },
    {
      id: "cat-tj-oh1526-2",
      prefix: "TJ",
      start: 272,
      end: 272,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz OH 1526 (Laksana Cityline 2)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus 2016",
    },
    {
      id: "cat-tj-oh1526-3",
      prefix: "TJ",
      start: 273,
      end: 297,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz OH 1526 (Tri Sakti Transliner)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus 2016",
    },
    {
      id: "cat-tj-oh1526-4",
      prefix: "TJ",
      start: 298,
      end: 321,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz OH 1526 (Tentrem Velocity)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus 2016",
    },
    {
      id: "cat-tj-oh1626-1",
      prefix: "TJ",
      start: 322,
      end: 334,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz OH 1526 / OH 1626 (Rahayu Santosa Cityliner)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus BRT",
    },
    {
      id: "cat-tj-oh1526-5",
      prefix: "TJ",
      start: 335,
      end: 346,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz OH 1526 (Laksana Cityline 2)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus 2016",
    },
    {
      id: "cat-tj-oh1626-2",
      prefix: "TJ",
      start: 388,
      end: 408,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz OH 1626 (Laksana Cityline 2)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus BRT / Metrotrans (2017)",
    },
    {
      id: "cat-tj-hino-rk1",
      prefix: "TJ",
      start: 409,
      end: 468,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Hino RK1 JSNL (New Armada Citouro BBG)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus BBG 11m",
    },
    {
      id: "cat-tj-o500u-1",
      prefix: "TJ",
      start: 483,
      end: 531,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz O500U 1726 (Nusantara Gemilang)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Low Entry",
    },
    {
      id: "cat-tj-of917",
      prefix: "TJ",
      start: 532,
      end: 631,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz OF 917 RF (Bus Sedang)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Bus sedang / Minitrans",
    },
    {
      id: "cat-tj-k250ub",
      prefix: "TJ",
      start: 632,
      end: 781,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Scania K250UB",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Low Entry 12m (2016)",
    },
    {
      id: "cat-tj-o500u-2",
      prefix: "TJ",
      start: 782,
      end: 871,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz O500U 1726 (Nusantara Gemilang)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Low Entry",
    },
    {
      id: "cat-tj-oh1626-3",
      prefix: "TJ",
      start: 871,
      end: 880,
      operator: "PT Transportasi Jakarta (Swakelola)",
      model: "Mercedes-Benz OH 1626",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus BRT",
    },
    {
      id: "cat-mb-k310ib",
      prefix: "MB",
      start: 1601,
      end: 1656,
      operator: "PT Mayasari Bakti",
      model: "Scania K310IB (Maxi)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Bus Maxi single (2017–2018)",
    },
    {
      id: "cat-mys-oh1626-1",
      prefix: "MYS",
      start: 18151,
      end: 18202,
      operator: "PT Mayasari Bakti",
      model: "Mercedes-Benz OH 1626 (Laksana Cityline / Tri Sakti)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Pengadaan 2018",
    },
    {
      id: "cat-mys-oh1626-2",
      prefix: "MYS",
      start: 19203,
      end: 19223,
      operator: "PT Mayasari Bakti",
      model: "Mercedes-Benz OH 1626 (Laksana Cityline)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Pengadaan 2019",
    },
    {
      id: "cat-mys-oh1626-3",
      prefix: "MYS",
      start: 21224,
      end: 21333,
      operator: "PT Mayasari Bakti",
      model: "Mercedes-Benz OH 1626L AT (Laksana Cityline 3)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Pengadaan 2021",
    },
    {
      id: "cat-mys-byd-1",
      prefix: "MYS",
      start: 22334,
      end: 22385,
      operator: "PT Mayasari Bakti",
      model: "BYD / VKTR Carstenz LF-12 (Listrik)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Bus listrik Low Entry (2022)",
    },
    {
      id: "cat-mys-byd-2",
      prefix: "MYS",
      start: 23364,
      end: 23385,
      operator: "PT Mayasari Bakti",
      model: "BYD / VKTR Carstenz LF-12 (Listrik)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Bus listrik Low Entry (2023)",
    },
    {
      id: "cat-dmr-zhongtong-cng",
      prefix: "DMR",
      start: 705,
      end: 760,
      operator: "Perum DAMRI",
      model: "Zhongtong LCK6180GC (Bus Gandeng CNG)",
      doors: 3,
      passengerType: "all",
      note: "Sumber Wiki: Bus gandeng gas CNG (3 pintu)",
    },
    {
      id: "cat-dmr-zhongtong-ev-1",
      prefix: "DMR",
      start: 240125,
      end: 240154,
      operator: "Perum DAMRI",
      model: "Zhongtong N12 / LCK6126EVGRA1 (Listrik)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Bus listrik CBU 2024",
    },
    {
      id: "cat-dmr-zhongtong-ev-2",
      prefix: "DMR",
      start: 250155,
      end: 250224,
      operator: "Perum DAMRI",
      model: "Zhongtong N12 / LCK6126EVGRA1 (Listrik)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Bus listrik 2025",
    },
    {
      id: "cat-dmr-tidar-ev",
      prefix: "DMR",
      start: 250275,
      end: 250354,
      operator: "Perum DAMRI",
      model: "VKTR Tidar HF-12 / BYD (Laksana Cityline 3)",
      doors: 3,
      passengerType: "all",
      note: "Sumber Wiki: Bus listrik High-Deck 2025 (periksa 2/3 pintu di lapangan)",
    },
    {
      id: "cat-saf-volvo",
      prefix: "SAF",
      start: 1,
      end: 119,
      operator: "PT Steady Safe Tbk",
      model: "Volvo B11R (Laksana Cityline 2)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Bus Maxi High-Floor 6x2",
    },
    {
      id: "cat-bmp-oh1626-1",
      prefix: "BMP",
      start: 242,
      end: 251,
      operator: "PT Bianglala Metropolitan",
      model: "Mercedes-Benz OH 1626",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus",
    },
    {
      id: "cat-bmp-oh1626-2",
      prefix: "BMP",
      start: 220252,
      end: 220299,
      operator: "PT Bianglala Metropolitan",
      model: "Mercedes-Benz OH 1626",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Pengadaan 2022",
    },
    {
      id: "cat-sjm-tidar",
      prefix: "SJM",
      start: 240001,
      end: 240020,
      operator: "PT Sinar Jaya Megah Langgeng",
      model: "VKTR Tidar HF-12 / BYD (Laksana Cityline 3)",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Bus listrik High-Deck 2024 (periksa 2/3 pintu di lapangan)",
    },
    {
      id: "cat-pkt-oh1626",
      prefix: "PKT",
      start: 101,
      end: 115,
      operator: "PT Pahala Kencana Transport",
      model: "Mercedes-Benz OH 1626",
      doors: 2,
      passengerType: "all",
      note: "Sumber Wiki: Single bus",
    },
  ];

  // Unit awal representatif dari katalog Wiki/busdotid agar user bisa langsung lihat & edit.
  const DEFAULT_FLEET = [
    {
      id: "seed-tj-270",
      tailNumber: "TJ-270",
      model: "Mercedes-Benz OH 1526 (Laksana Cityline 2)",
      operator: "PT Transportasi Jakarta (Swakelola)",
      doors: 2,
      passengerType: "women",
      corridors: [],
      note: "Sumber Wiki/Wikimedia: Unit Bus Pink (Khusus Wanita)",
      updatedAt: "2026-12-16T08:00:00.000Z",
    },
    {
      id: "seed-tj-205",
      tailNumber: "TJ-205",
      model: "Scania K320IA (Bus Gandeng)",
      operator: "PT Transportasi Jakarta (Swakelola)",
      doors: 3,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki (silakan edit koridor/pintu sesuai lapangan)",
      updatedAt: "2026-12-04T08:00:00.000Z",
    },
    {
      id: "seed-tj-420",
      tailNumber: "TJ-420",
      model: "Hino RK1 JSNL (New Armada Citouro BBG)",
      operator: "PT Transportasi Jakarta (Swakelola)",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki (Single bus BBG 11m)",
      updatedAt: "2026-12-16T08:02:00.000Z",
    },
    {
      id: "seed-tj-540",
      tailNumber: "TJ-540",
      model: "Mercedes-Benz OF 917 RF (Bus Sedang)",
      operator: "PT Transportasi Jakarta (Swakelola)",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki (Bus sedang)",
      updatedAt: "2026-12-16T08:04:00.000Z",
    },
    {
      id: "seed-tj-632",
      tailNumber: "TJ-632",
      model: "Scania K250UB",
      operator: "PT Transportasi Jakarta (Swakelola)",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki (Low Entry 12m)",
      updatedAt: "2026-12-04T08:05:00.000Z",
    },
    {
      id: "seed-mb-1610",
      tailNumber: "MB-1610",
      model: "Scania K310IB (Maxi)",
      operator: "PT Mayasari Bakti",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki (silakan assign koridor)",
      updatedAt: "2026-12-04T08:10:00.000Z",
    },
    {
      id: "seed-mys-21224",
      tailNumber: "MYS-21224",
      model: "Mercedes-Benz OH 1626L AT (Laksana Cityline 3)",
      operator: "PT Mayasari Bakti",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki",
      updatedAt: "2026-12-04T08:15:00.000Z",
    },
    {
      id: "seed-mys-22350",
      tailNumber: "MYS-22350",
      model: "BYD / VKTR Carstenz LF-12 (Listrik)",
      operator: "PT Mayasari Bakti",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki (Bus listrik Low Entry)",
      updatedAt: "2026-12-04T08:20:00.000Z",
    },
    {
      id: "seed-dmr-720",
      tailNumber: "DMR-720",
      model: "Zhongtong LCK6180GC (Bus Gandeng CNG)",
      operator: "Perum DAMRI",
      doors: 3,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki (Bus gandeng 3 pintu)",
      updatedAt: "2026-12-04T08:25:00.000Z",
    },
    {
      id: "seed-dmr-240130",
      tailNumber: "DMR-240130",
      model: "Zhongtong N12 / LCK6126EVGRA1 (Listrik)",
      operator: "Perum DAMRI",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki (Bus listrik 2024)",
      updatedAt: "2026-12-04T08:30:00.000Z",
    },
    {
      id: "seed-dmr-250280",
      tailNumber: "DMR-250280",
      model: "VKTR Tidar HF-12 / BYD (Laksana Cityline 3)",
      operator: "Perum DAMRI",
      doors: 3,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki (periksa 2/3 pintu di lapangan)",
      updatedAt: "2026-12-04T08:35:00.000Z",
    },
    {
      id: "seed-saf-044",
      tailNumber: "SAF-044",
      model: "Volvo B11R (Laksana Cityline 2)",
      operator: "PT Steady Safe Tbk",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki",
      updatedAt: "2026-12-04T08:40:00.000Z",
    },
    {
      id: "seed-bmp-245",
      tailNumber: "BMP-245",
      model: "Mercedes-Benz OH 1626",
      operator: "PT Bianglala Metropolitan",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki",
      updatedAt: "2026-12-04T08:45:00.000Z",
    },
    {
      id: "seed-sjm-240005",
      tailNumber: "SJM-240005",
      model: "VKTR Tidar HF-12 / BYD (Laksana Cityline 3)",
      operator: "PT Sinar Jaya Megah Langgeng",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki",
      updatedAt: "2026-12-04T08:50:00.000Z",
    },
    {
      id: "seed-pkt-105",
      tailNumber: "PKT-105",
      model: "Mercedes-Benz OH 1626",
      operator: "PT Pahala Kencana Transport",
      doors: 2,
      passengerType: "all",
      corridors: [],
      note: "Data awal Wiki",
      updatedAt: "2026-12-04T08:55:00.000Z",
    },
  ];

  // App state
  let vehicles = [];
  let catalog = [];
  let selectedCorridors = [];
  let activeView = "fleet";
  let activeDoorFilter = "all";
  let activePassengerFilter = "all";
  let activeCorridorFilter = "all";
  let activeOperatorFilter = "all";
  let searchQuery = "";
  let catalogSearchQuery = "";
  let currentMatchedBatch = null;
  let toastTimer = null;

  // Navigation refs
  const viewTabBtns = Array.from(document.querySelectorAll("[data-view-tab]"));
  const viewFleetEl = document.getElementById("view-fleet");
  const viewCatalogEl = document.getElementById("view-catalog");
  const tabFleetCountEl = document.getElementById("tab-fleet-count");
  const tabCatalogCountEl = document.getElementById("tab-catalog-count");

  // Fleet Form refs
  const form = document.getElementById("vehicle-form");
  const editingIdInput = document.getElementById("editing-id");
  const formModeTag = document.getElementById("form-mode-tag");
  const formTitle = document.getElementById("form-title");
  const btnCancelEdit = document.getElementById("btn-cancel-edit");
  const btnSubmit = document.getElementById("btn-submit");
  const tailNumberInput = document.getElementById("tail-number");
  const modelInput = document.getElementById("vehicle-model");
  const operatorInput = document.getElementById("vehicle-operator");
  const catalogMatchBox = document.getElementById("catalog-match-box");
  const matchBoxTitle = document.getElementById("match-box-title");
  const matchBoxDetail = document.getElementById("match-box-detail");
  const btnApplyMatch = document.getElementById("btn-apply-match");
  const customCorridorInput = document.getElementById("custom-corridor");
  const btnAddCorridor = document.getElementById("btn-add-corridor");
  const presetGrid = document.getElementById("corridor-presets");
  const selectedChipsEl = document.getElementById("selected-corridors");
  const selectedCorridorCountEl = document.getElementById("selected-corridor-count");
  const noteInput = document.getElementById("vehicle-note");
  const formErrorEl = document.getElementById("form-error");

  // Fleet Registry refs
  const statTotalEl = document.getElementById("stat-total");
  const statTwoDoorEl = document.getElementById("stat-two-door");
  const statThreeDoorEl = document.getElementById("stat-three-door");
  const statWomenOnlyEl = document.getElementById("stat-women-only");
  const statCorridorsEl = document.getElementById("stat-corridors");
  const searchInput = document.getElementById("search-input");
  const doorFilterBtns = Array.from(document.querySelectorAll("[data-door-filter]"));
  const passengerFilterBtns = Array.from(document.querySelectorAll("[data-passenger-filter]"));
  const corridorFilterSelect = document.getElementById("corridor-filter");
  const operatorFilterSelect = document.getElementById("operator-filter");
  const resultSummaryEl = document.getElementById("result-summary");
  const fleetListEl = document.getElementById("fleet-list");
  const btnSeedSample = document.getElementById("btn-seed-sample");
  const btnClearAll = document.getElementById("btn-clear-all");

  // Catalog Form & List refs
  const catalogForm = document.getElementById("catalog-form");
  const catalogEditingIdInput = document.getElementById("catalog-editing-id");
  const catalogFormTag = document.getElementById("catalog-form-tag");
  const catalogFormTitle = document.getElementById("catalog-form-title");
  const btnCatalogCancel = document.getElementById("btn-catalog-cancel");
  const btnCatalogSubmit = document.getElementById("btn-catalog-submit");
  const catPrefixInput = document.getElementById("cat-prefix");
  const catStartInput = document.getElementById("cat-start");
  const catEndInput = document.getElementById("cat-end");
  const catOperatorInput = document.getElementById("cat-operator");
  const catModelInput = document.getElementById("cat-model");
  const catNoteInput = document.getElementById("cat-note");
  const catalogFormErrorEl = document.getElementById("catalog-form-error");
  const catalogSearchInput = document.getElementById("catalog-search-input");
  const catalogSummaryEl = document.getElementById("catalog-summary");
  const catalogListEl = document.getElementById("catalog-list");
  const btnResetCatalog = document.getElementById("btn-reset-catalog");

  // Global IO refs
  const btnExport = document.getElementById("btn-export");
  const inputImport = document.getElementById("input-import");
  const toastEl = document.getElementById("toast");

  function normalizeTailNumber(raw) {
    return String(raw || "")
      .trim()
      .replace(/\s+/g, "-")
      .toUpperCase();
  }

  function normalizeCorridor(raw) {
    return String(raw || "")
      .trim()
      .toUpperCase()
      .replace(/^KORIDOR\s*/i, "")
      .replace(/^K-?/i, (match, offset, str) => {
        const rest = str.slice(match.length);
        return /^\d/.test(rest) ? "" : match;
      });
  }

  function compareCorridors(a, b) {
    const parse = (val) => {
      const m = val.match(/^(\d+)([A-Z]*)$/);
      if (m) return { num: Number(m[1]), suffix: m[2] };
      return { num: Number.MAX_SAFE_INTEGER, suffix: val };
    };
    const pa = parse(a);
    const pb = parse(b);
    if (pa.num !== pb.num) return pa.num - pb.num;
    return pa.suffix.localeCompare(pb.suffix, "id");
  }

  function generateId(prefix = "tj") {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function normalizePassengerType(raw) {
    return raw === "women" ? "women" : "all";
  }

  function getCheckedRadioValue(container, name, fallback) {
    const radio = container.querySelector(`input[name="${name}"]:checked`);
    return radio ? radio.value : fallback;
  }

  function setCheckedRadioValue(container, name, value) {
    const radio = container.querySelector(`input[name="${name}"][value="${value}"]`);
    if (radio) radio.checked = true;
  }

  function sanitizeVehicle(item) {
    if (!item || typeof item !== "object") return null;
    const tailNumber = normalizeTailNumber(item.tailNumber);
    if (!tailNumber) return null;
    const doors = Number(item.doors) === 3 ? 3 : 2;
    const passengerType = normalizePassengerType(item.passengerType);
    const corridors = Array.from(
      new Set(
        (Array.isArray(item.corridors) ? item.corridors : [])
          .map(normalizeCorridor)
          .filter(Boolean)
      )
    ).sort(compareCorridors);

    return {
      id: String(item.id || generateId("veh")),
      tailNumber,
      model: String(item.model || "").trim(),
      operator: String(item.operator || "").trim(),
      doors,
      passengerType,
      corridors,
      note: String(item.note || "").trim(),
      updatedAt: item.updatedAt || new Date().toISOString(),
    };
  }

  function sanitizeCatalogBatch(item) {
    if (!item || typeof item !== "object") return null;
    const prefix = String(item.prefix || "")
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
    const start = Number(item.start);
    const end = Number(item.end);
    const operator = String(item.operator || "").trim();
    const model = String(item.model || "").trim();
    const doors = Number(item.doors) === 3 ? 3 : 2;
    const passengerType = normalizePassengerType(item.passengerType);

    if (!prefix || !Number.isFinite(start) || !Number.isFinite(end) || !operator || !model) {
      return null;
    }

    return {
      id: String(item.id || generateId("cat")),
      prefix,
      start: Math.min(start, end),
      end: Math.max(start, end),
      operator,
      model,
      doors,
      passengerType,
      note: String(item.note || "").trim(),
    };
  }

  function loadCatalog() {
    try {
      const initialized = localStorage.getItem(CATALOG_INIT_KEY);
      const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
      if (!initialized && !raw) {
        catalog = DEFAULT_CATALOG.map((b) => ({ ...b }));
        localStorage.setItem(CATALOG_SYNC_V3_KEY, "1");
        saveCatalog();
        return;
      }
      const parsed = JSON.parse(raw || "[]");
      catalog = Array.isArray(parsed) ? parsed.map(sanitizeCatalogBatch).filter(Boolean) : [];

      // Sinkronisasi satu kali untuk menambah batch Wiki baru tanpa menimpa editan pengguna
      if (!localStorage.getItem(CATALOG_SYNC_V3_KEY)) {
        const existingIds = new Set(catalog.map((b) => b.id));
        DEFAULT_CATALOG.forEach((b) => {
          if (!existingIds.has(b.id)) {
            catalog.push({ ...b });
          }
        });
        localStorage.setItem(CATALOG_SYNC_V3_KEY, "1");
        saveCatalog();
      }
    } catch {
      catalog = DEFAULT_CATALOG.map((b) => ({ ...b }));
    }
  }

  function loadVehicles() {
    try {
      const initialized = localStorage.getItem(FLEET_INIT_KEY);
      const raw = localStorage.getItem(FLEET_STORAGE_KEY);
      if (!initialized) {
        // Migrasi lembut bila sebelumnya ada data v1, atau muat data awal Wiki
        const existing = JSON.parse(raw || "[]");
        if (Array.isArray(existing) && existing.length > 0) {
          vehicles = existing.map(sanitizeVehicle).filter(Boolean);
        } else {
          vehicles = DEFAULT_FLEET.map((v) => ({ ...v, corridors: [...v.corridors] }));
        }
        saveVehicles();
        return;
      }
      const parsed = JSON.parse(raw || "[]");
      vehicles = Array.isArray(parsed) ? parsed.map(sanitizeVehicle).filter(Boolean) : [];
    } catch {
      vehicles = [];
    }
  }

  function saveCatalog() {
    localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(catalog));
    localStorage.setItem(CATALOG_INIT_KEY, "1");
  }

  function saveVehicles() {
    localStorage.setItem(FLEET_STORAGE_KEY, JSON.stringify(vehicles));
    localStorage.setItem(FLEET_INIT_KEY, "1");
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  function setError(el, message) {
    if (!message) {
      el.textContent = "";
      el.hidden = true;
      return;
    }
    el.textContent = message;
    el.hidden = false;
  }

  function createBusSvg(doors) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 88 28");
    svg.setAttribute("class", "door-badge__svg");
    svg.setAttribute("aria-hidden", "true");

    const addRect = (x, y, w, h, rx, attrs = {}) => {
      const r = document.createElementNS(svgNS, "rect");
      r.setAttribute("x", String(x));
      r.setAttribute("y", String(y));
      r.setAttribute("width", String(w));
      r.setAttribute("height", String(h));
      r.setAttribute("rx", String(rx));
      Object.entries(attrs).forEach(([k, v]) => r.setAttribute(k, String(v)));
      svg.appendChild(r);
    };

    addRect(2, 4, 84, 20, 4, {
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
    });

    if (doors === 3) {
      addRect(7, 8, 9, 14, 1.5, { fill: "currentColor" });
      addRect(19, 8, 16, 7, 1.5, { fill: "currentColor", opacity: "0.22" });
      addRect(38, 8, 9, 14, 1.5, { fill: "currentColor" });
      addRect(50, 8, 17, 7, 1.5, { fill: "currentColor", opacity: "0.22" });
      addRect(70, 8, 9, 14, 1.5, { fill: "currentColor" });
    } else {
      addRect(7, 8, 14, 7, 1.5, { fill: "currentColor", opacity: "0.22" });
      addRect(24, 8, 11, 14, 1.5, { fill: "currentColor" });
      addRect(38, 8, 14, 7, 1.5, { fill: "currentColor", opacity: "0.22" });
      addRect(55, 8, 11, 14, 1.5, { fill: "currentColor" });
      addRect(69, 8, 12, 7, 1.5, { fill: "currentColor", opacity: "0.22" });
    }

    return svg;
  }

  function buildDoorBadge(doors, labelText) {
    const badge = document.createElement("div");
    badge.className = `door-badge door-badge--${doors === 3 ? "three" : "two"}`;
    badge.appendChild(createBusSvg(doors));
    const label = document.createElement("span");
    label.className = "door-badge__label";
    label.textContent = labelText || `${doors} Pintu`;
    badge.appendChild(label);
    return badge;
  }

  function buildPassengerTag(passengerType) {
    const isWomen = passengerType === "women";
    const tag = document.createElement("span");
    tag.className = `passenger-tag passenger-tag--${isWomen ? "women" : "general"}`;

    const dot = document.createElement("span");
    dot.className = "passenger-tag__dot";
    dot.setAttribute("aria-hidden", "true");
    tag.appendChild(dot);

    tag.appendChild(
      document.createTextNode(isWomen ? "Khusus Wanita (TJ Pink)" : "Bisa Semua")
    );
    return tag;
  }

  // Pencocokan nomor ekor terhadap Katalog Batch (misal SAF-044, DMR-240130, TJ 205)
  function findCatalogMatch(rawTail) {
    const cleaned = String(rawTail || "").trim().toUpperCase();
    const match = cleaned.match(/^([A-Z]+)[-\s]?(\d+)$/);
    if (!match) return null;
    const prefix = match[1];
    const num = Number(match[2]);
    if (!Number.isFinite(num)) return null;

    return (
      catalog.find(
        (b) => b.prefix === prefix && num >= b.start && num <= b.end
      ) || null
    );
  }

  function updateCatalogMatchUI(autoFillEmpty = false) {
    const batch = findCatalogMatch(tailNumberInput.value);
    currentMatchedBatch = batch;

    if (!batch) {
      catalogMatchBox.hidden = true;
      return;
    }

    const passengerLabel = batch.passengerType === "women" ? "Khusus Wanita" : "Bisa Semua";
    matchBoxTitle.textContent = `Cocok: ${batch.model} (${batch.doors} Pintu)`;
    matchBoxDetail.textContent = `${batch.operator} • ${passengerLabel} • Batch ${batch.prefix} ${batch.start}–${batch.end}`;
    catalogMatchBox.hidden = false;

    if (autoFillEmpty && !editingIdInput.value) {
      if (!modelInput.value.trim()) modelInput.value = batch.model;
      if (!operatorInput.value.trim()) operatorInput.value = batch.operator;
      setCheckedRadioValue(form, "door-count", String(batch.doors));
      setCheckedRadioValue(form, "passenger-type", normalizePassengerType(batch.passengerType));
    }
  }

  function applyMatchedBatch() {
    if (!currentMatchedBatch) return;
    modelInput.value = currentMatchedBatch.model;
    operatorInput.value = currentMatchedBatch.operator;
    setCheckedRadioValue(form, "door-count", String(currentMatchedBatch.doors));
    setCheckedRadioValue(
      form,
      "passenger-type",
      normalizePassengerType(currentMatchedBatch.passengerType)
    );
    showToast("Detail model, operator, pintu & tipe penumpang diterapkan.");
  }

  // View Switching
  function switchView(viewName) {
    activeView = viewName === "catalog" ? "catalog" : "fleet";
    viewFleetEl.hidden = activeView !== "fleet";
    viewCatalogEl.hidden = activeView !== "catalog";
    viewTabBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.viewTab === activeView);
    });
  }

  // Corridor Controls
  function toggleCorridor(code) {
    const normalized = normalizeCorridor(code);
    if (!normalized) return;
    if (selectedCorridors.includes(normalized)) {
      selectedCorridors = selectedCorridors.filter((c) => c !== normalized);
    } else {
      selectedCorridors = [...selectedCorridors, normalized].sort(compareCorridors);
    }
    renderCorridorControls();
    setError(formErrorEl, "");
  }

  function addCustomCorridorsFromInput() {
    const raw = customCorridorInput.value;
    if (!raw.trim()) return;
    const parts = raw
      .split(/[,;]+/)
      .map(normalizeCorridor)
      .filter(Boolean);

    if (parts.length === 0) return;
    const next = new Set(selectedCorridors);
    parts.forEach((p) => next.add(p));
    selectedCorridors = Array.from(next).sort(compareCorridors);
    customCorridorInput.value = "";
    renderCorridorControls();
    setError(formErrorEl, "");
  }

  function renderCorridorControls() {
    presetGrid.textContent = "";
    MAIN_CORRIDORS.forEach((num) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `preset-btn${selectedCorridors.includes(num) ? " is-active" : ""}`;
      btn.textContent = num;
      btn.setAttribute("aria-pressed", String(selectedCorridors.includes(num)));
      btn.addEventListener("click", () => toggleCorridor(num));
      presetGrid.appendChild(btn);
    });

    selectedChipsEl.textContent = "";
    selectedCorridorCountEl.textContent = `${selectedCorridors.length} dipilih`;

    if (selectedCorridors.length === 0) {
      const empty = document.createElement("span");
      empty.className = "selected-chips__empty";
      empty.textContent = "Pilih satu atau lebih koridor (opsional jika belum diketahui)";
      selectedChipsEl.appendChild(empty);
      return;
    }

    selectedCorridors.forEach((code) => {
      const chip = document.createElement("span");
      chip.className = "chip-selected";
      chip.appendChild(document.createTextNode(`Koridor ${code}`));

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "chip-selected__remove";
      removeBtn.setAttribute("aria-label", `Hapus Koridor ${code}`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => toggleCorridor(code));

      chip.appendChild(removeBtn);
      selectedChipsEl.appendChild(chip);
    });
  }

  // Fleet Form CRUD
  function resetFleetForm() {
    editingIdInput.value = "";
    form.reset();
    setCheckedRadioValue(form, "door-count", "2");
    setCheckedRadioValue(form, "passenger-type", "all");
    selectedCorridors = [];
    customCorridorInput.value = "";
    formModeTag.textContent = "Tambah Unit";
    formModeTag.classList.remove("is-editing");
    formTitle.textContent = "Catat Nomor Ekor Baru";
    btnSubmit.textContent = "Simpan Nomor Ekor";
    btnCancelEdit.hidden = true;
    catalogMatchBox.hidden = true;
    currentMatchedBatch = null;
    setError(formErrorEl, "");
    renderCorridorControls();
  }

  function startFleetEdit(vehicleId) {
    const target = vehicles.find((v) => v.id === vehicleId);
    if (!target) return;

    editingIdInput.value = target.id;
    tailNumberInput.value = target.tailNumber;
    modelInput.value = target.model || "";
    operatorInput.value = target.operator || "";
    setCheckedRadioValue(form, "door-count", String(target.doors));
    setCheckedRadioValue(form, "passenger-type", normalizePassengerType(target.passengerType));
    selectedCorridors = [...target.corridors].sort(compareCorridors);
    noteInput.value = target.note || "";

    formModeTag.textContent = "Mode Edit";
    formModeTag.classList.add("is-editing");
    formTitle.textContent = `Edit ${target.tailNumber}`;
    btnSubmit.textContent = "Simpan Perubahan";
    btnCancelEdit.hidden = false;
    setError(formErrorEl, "");
    renderCorridorControls();
    updateCatalogMatchUI(false);
    switchView("fleet");
    tailNumberInput.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteVehicle(vehicleId) {
    const target = vehicles.find((v) => v.id === vehicleId);
    if (!target) return;
    vehicles = vehicles.filter((v) => v.id !== vehicleId);
    if (editingIdInput.value === vehicleId) {
      resetFleetForm();
    }
    saveVehicles();
    renderAll();
    showToast(`${target.tailNumber} dihapus dari daftar.`);
  }

  function handleFleetFormSubmit(event) {
    event.preventDefault();
    setError(formErrorEl, "");

    if (customCorridorInput.value.trim()) {
      addCustomCorridorsFromInput();
    }

    const tailNumber = normalizeTailNumber(tailNumberInput.value);
    const model = modelInput.value.trim();
    const operator = operatorInput.value.trim();
    const doors = getCheckedRadioValue(form, "door-count", "2") === "3" ? 3 : 2;
    const passengerType = normalizePassengerType(
      getCheckedRadioValue(form, "passenger-type", "all")
    );
    const note = noteInput.value.trim();
    const editingId = editingIdInput.value;

    if (!tailNumber) {
      setError(formErrorEl, "Nomor ekor / kendaraan wajib diisi (contoh: TJ-0412).");
      tailNumberInput.focus();
      return;
    }

    const duplicate = vehicles.find(
      (v) => v.tailNumber === tailNumber && v.id !== editingId
    );
    if (duplicate) {
      setError(
        formErrorEl,
        `Nomor ekor ${tailNumber} sudah tercatat. Klik tombol Edit pada daftar untuk mengubahnya.`
      );
      return;
    }

    const nowIso = new Date().toISOString();

    if (editingId) {
      vehicles = vehicles.map((v) =>
        v.id === editingId
          ? {
              ...v,
              tailNumber,
              model,
              operator,
              doors,
              passengerType,
              corridors: [...selectedCorridors].sort(compareCorridors),
              note,
              updatedAt: nowIso,
            }
          : v
      );
      saveVehicles();
      resetFleetForm();
      renderAll();
      showToast(`Perubahan untuk ${tailNumber} tersimpan.`);
      return;
    }

    const newVehicle = {
      id: generateId("veh"),
      tailNumber,
      model,
      operator,
      doors,
      passengerType,
      corridors: [...selectedCorridors].sort(compareCorridors),
      note,
      updatedAt: nowIso,
    };

    vehicles = [newVehicle, ...vehicles];
    saveVehicles();
    resetFleetForm();
    renderAll();
    showToast(`${tailNumber} (${doors} Pintu) ditambahkan.`);
  }

  // Fleet Stats, Filters & List
  function populateSelect(selectEl, defaultLabel, options, currentVal) {
    selectEl.textContent = "";
    const defOpt = document.createElement("option");
    defOpt.value = "all";
    defOpt.textContent = defaultLabel;
    selectEl.appendChild(defOpt);

    options.forEach(({ value, label }) => {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = label;
      selectEl.appendChild(opt);
    });

    if (currentVal !== "all" && options.some((o) => o.value === currentVal)) {
      selectEl.value = currentVal;
      return currentVal;
    }
    selectEl.value = "all";
    return "all";
  }

  function renderFleetStatsAndFilters() {
    const total = vehicles.length;
    const twoDoor = vehicles.filter((v) => v.doors === 2).length;
    const threeDoor = vehicles.filter((v) => v.doors === 3).length;
    const womenOnly = vehicles.filter((v) => v.passengerType === "women").length;

    const allCorridors = Array.from(
      new Set(vehicles.flatMap((v) => v.corridors))
    ).sort(compareCorridors);

    const hasUnassigned = vehicles.some((v) => v.corridors.length === 0);
    const corridorOptions = [
      ...(hasUnassigned ? [{ value: "unassigned", label: "Belum Ada Koridor" }] : []),
      ...allCorridors.map((c) => ({ value: c, label: `Koridor ${c}` })),
    ];

    const allOperators = Array.from(
      new Set(vehicles.map((v) => v.operator).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b, "id"));

    statTotalEl.textContent = String(total);
    statTwoDoorEl.textContent = String(twoDoor);
    statThreeDoorEl.textContent = String(threeDoor);
    statWomenOnlyEl.textContent = String(womenOnly);
    statCorridorsEl.textContent = String(allCorridors.length);
    tabFleetCountEl.textContent = String(total);

    activeCorridorFilter = populateSelect(
      corridorFilterSelect,
      "Semua Koridor",
      corridorOptions,
      activeCorridorFilter
    );

    activeOperatorFilter = populateSelect(
      operatorFilterSelect,
      "Semua Operator",
      allOperators.map((op) => ({ value: op, label: op })),
      activeOperatorFilter
    );
  }

  function getFilteredVehicles() {
    const query = searchQuery.trim().toUpperCase();
    return vehicles.filter((v) => {
      if (activeDoorFilter !== "all" && String(v.doors) !== activeDoorFilter) {
        return false;
      }
      if (activePassengerFilter === "women" && v.passengerType !== "women") {
        return false;
      }
      if (activePassengerFilter === "general" && v.passengerType === "women") {
        return false;
      }
      if (activeCorridorFilter === "unassigned" && v.corridors.length > 0) {
        return false;
      }
      if (
        activeCorridorFilter !== "all" &&
        activeCorridorFilter !== "unassigned" &&
        !v.corridors.includes(activeCorridorFilter)
      ) {
        return false;
      }
      if (activeOperatorFilter !== "all" && v.operator !== activeOperatorFilter) {
        return false;
      }
      if (query) {
        const matchesTail = v.tailNumber.includes(query);
        const matchesModel = (v.model || "").toUpperCase().includes(query);
        const matchesOperator = (v.operator || "").toUpperCase().includes(query);
        const matchesNote = (v.note || "").toUpperCase().includes(query);
        const passengerText =
          v.passengerType === "women" ? "KHUSUS WANITA TJ PINK PEREMPUAN" : "BISA SEMUA NORMAL UMUM";
        const matchesPassenger = passengerText.includes(query);
        const matchesCorridor = v.corridors.some(
          (c) => c.includes(query) || `KORIDOR ${c}`.includes(query)
        );
        return (
          matchesTail ||
          matchesModel ||
          matchesOperator ||
          matchesNote ||
          matchesPassenger ||
          matchesCorridor
        );
      }
      return true;
    });
  }

  function formatTimestamp(isoString) {
    try {
      const d = new Date(isoString);
      return new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(d);
    } catch {
      return "";
    }
  }

  function renderFleetList() {
    const filtered = getFilteredVehicles();
    resultSummaryEl.textContent = `Menampilkan ${filtered.length} dari ${vehicles.length} kendaraan`;
    fleetListEl.textContent = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const title = document.createElement("h3");
      title.className = "empty-state__title";
      title.textContent =
        vehicles.length === 0
          ? "Belum ada nomor ekor tercatat"
          : "Tidak ada armada yang cocok dengan filter";
      const desc = document.createElement("p");
      desc.className = "empty-state__desc";
      desc.textContent =
        vehicles.length === 0
          ? "Catat nomor ekor di panel kiri, atau klik 'Muat Data Awal (Wiki)' untuk memuat unit contoh."
          : "Coba ubah kata kunci pencarian, pilihan pintu, koridor, atau operator.";
      empty.appendChild(title);
      empty.appendChild(desc);
      fleetListEl.appendChild(empty);
      return;
    }

    filtered.forEach((v) => {
      const card = document.createElement("article");
      card.className = `vehicle-card vehicle-card--${v.doors === 3 ? "three" : "two"}`;

      const badge = buildDoorBadge(v.doors);

      const info = document.createElement("div");
      info.className = "vehicle-info";

      const topRow = document.createElement("div");
      topRow.className = "vehicle-info__top";

      const plate = document.createElement("span");
      plate.className = "tail-plate";
      plate.textContent = v.tailNumber;
      topRow.appendChild(plate);

      if (v.model) {
        const modelTag = document.createElement("span");
        modelTag.className = "model-tag";
        modelTag.textContent = v.model;
        topRow.appendChild(modelTag);
      }

      if (v.operator) {
        const opTag = document.createElement("span");
        opTag.className = "operator-tag";
        opTag.textContent = v.operator;
        topRow.appendChild(opTag);
      }

      topRow.appendChild(buildPassengerTag(v.passengerType));

      info.appendChild(topRow);

      const corridorList = document.createElement("div");
      corridorList.className = "corridor-list";
      if (v.corridors.length === 0) {
        const unassigned = document.createElement("span");
        unassigned.className = "corridor-unassigned";
        unassigned.textContent = "Belum di-assign koridor (klik Edit untuk isi)";
        corridorList.appendChild(unassigned);
      } else {
        v.corridors.forEach((code) => {
          const pill = document.createElement("span");
          pill.className = "corridor-pill";
          const prefix = document.createElement("span");
          prefix.className = "corridor-pill__prefix";
          prefix.textContent = "Kor";
          pill.appendChild(prefix);
          pill.appendChild(document.createTextNode(code));
          corridorList.appendChild(pill);
        });
      }
      info.appendChild(corridorList);

      if (v.note) {
        const note = document.createElement("div");
        note.className = "vehicle-note";
        note.textContent = v.note;
        info.appendChild(note);
      }

      const timeEl = document.createElement("div");
      timeEl.className = "vehicle-meta-time";
      timeEl.textContent = `Diperbarui: ${formatTimestamp(v.updatedAt)} • ${v.corridors.length} koridor`;
      info.appendChild(timeEl);

      const actions = document.createElement("div");
      actions.className = "vehicle-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn-action";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => startFleetEdit(v.id));

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn-action btn-action--delete";
      deleteBtn.textContent = "Hapus";
      deleteBtn.addEventListener("click", () => deleteVehicle(v.id));

      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      card.appendChild(badge);
      card.appendChild(info);
      card.appendChild(actions);
      fleetListEl.appendChild(card);
    });
  }

  // Catalog Form & List (Editable Wiki / busdotid Reference)
  function resetCatalogForm() {
    catalogEditingIdInput.value = "";
    catalogForm.reset();
    setCheckedRadioValue(catalogForm, "cat-doors", "2");
    setCheckedRadioValue(catalogForm, "cat-passenger-type", "all");
    catalogFormTag.textContent = "Tambah Batch";
    catalogFormTag.classList.remove("is-editing");
    catalogFormTitle.textContent = "Edit / Tambah Katalog Batch";
    btnCatalogSubmit.textContent = "Simpan Batch Katalog";
    btnCatalogCancel.hidden = true;
    setError(catalogFormErrorEl, "");
  }

  function startCatalogEdit(batchId) {
    const target = catalog.find((b) => b.id === batchId);
    if (!target) return;
    catalogEditingIdInput.value = target.id;
    catPrefixInput.value = target.prefix;
    catStartInput.value = String(target.start);
    catEndInput.value = String(target.end);
    catOperatorInput.value = target.operator;
    catModelInput.value = target.model;
    catNoteInput.value = target.note || "";
    setCheckedRadioValue(catalogForm, "cat-doors", String(target.doors));
    setCheckedRadioValue(
      catalogForm,
      "cat-passenger-type",
      normalizePassengerType(target.passengerType)
    );

    catalogFormTag.textContent = "Mode Edit Batch";
    catalogFormTag.classList.add("is-editing");
    catalogFormTitle.textContent = `Edit ${target.prefix} ${target.start}–${target.end}`;
    btnCatalogSubmit.textContent = "Simpan Perubahan Batch";
    btnCatalogCancel.hidden = false;
    setError(catalogFormErrorEl, "");
    catModelInput.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteCatalogBatch(batchId) {
    const target = catalog.find((b) => b.id === batchId);
    if (!target) return;
    catalog = catalog.filter((b) => b.id !== batchId);
    if (catalogEditingIdInput.value === batchId) {
      resetCatalogForm();
    }
    saveCatalog();
    renderCatalog();
    showToast(`Batch ${target.prefix} ${target.start}–${target.end} dihapus.`);
  }

  function prefillFleetFromBatch(batch) {
    resetFleetForm();
    tailNumberInput.value = `${batch.prefix}-`;
    modelInput.value = batch.model;
    operatorInput.value = batch.operator;
    setCheckedRadioValue(form, "door-count", String(batch.doors));
    setCheckedRadioValue(form, "passenger-type", normalizePassengerType(batch.passengerType));
    switchView("fleet");
    tailNumberInput.focus();
    tailNumberInput.setSelectionRange(tailNumberInput.value.length, tailNumberInput.value.length);
    showToast(`Template ${batch.model} disiapkan. Lengkapi angkanya lalu simpan.`);
  }

  function handleCatalogFormSubmit(event) {
    event.preventDefault();
    setError(catalogFormErrorEl, "");

    const prefix = catPrefixInput.value
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
    const start = Number(catStartInput.value);
    const end = Number(catEndInput.value);
    const operator = catOperatorInput.value.trim();
    const model = catModelInput.value.trim();
    const note = catNoteInput.value.trim();
    const doors = getCheckedRadioValue(catalogForm, "cat-doors", "2") === "3" ? 3 : 2;
    const passengerType = normalizePassengerType(
      getCheckedRadioValue(catalogForm, "cat-passenger-type", "all")
    );
    const editingId = catalogEditingIdInput.value;

    if (!prefix || !Number.isFinite(start) || !Number.isFinite(end)) {
      setError(catalogFormErrorEl, "Kode prefix serta nomor awal & akhir wajib diisi.");
      return;
    }
    if (!operator || !model) {
      setError(catalogFormErrorEl, "Operator dan Model Bus wajib diisi.");
      return;
    }

    const payload = {
      id: editingId || generateId("cat"),
      prefix,
      start: Math.min(start, end),
      end: Math.max(start, end),
      operator,
      model,
      doors,
      passengerType,
      note,
    };

    if (editingId) {
      catalog = catalog.map((b) => (b.id === editingId ? payload : b));
      showToast(`Batch ${payload.prefix} ${payload.start}–${payload.end} diperbarui.`);
    } else {
      catalog = [payload, ...catalog];
      showToast(`Batch ${payload.prefix} ${payload.start}–${payload.end} ditambahkan.`);
    }

    saveCatalog();
    resetCatalogForm();
    renderCatalog();
    updateCatalogMatchUI(false);
  }

  function renderCatalog() {
    tabCatalogCountEl.textContent = String(catalog.length);
    const q = catalogSearchQuery.trim().toUpperCase();
    const filtered = catalog.filter((b) => {
      if (!q) return true;
      const rangeStr = `${b.prefix}-${b.start} ${b.prefix}-${b.end} ${b.prefix} ${b.start} ${b.end}`;
      return (
        rangeStr.includes(q) ||
        b.model.toUpperCase().includes(q) ||
        b.operator.toUpperCase().includes(q) ||
        (b.note || "").toUpperCase().includes(q)
      );
    });

    catalogSummaryEl.textContent = `Menampilkan ${filtered.length} dari ${catalog.length} batch`;
    catalogListEl.textContent = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const title = document.createElement("h3");
      title.className = "empty-state__title";
      title.textContent = "Tidak ada batch yang cocok";
      const desc = document.createElement("p");
      desc.className = "empty-state__desc";
      desc.textContent = "Ubah kata kunci pencarian atau tambah batch baru di panel kiri.";
      empty.appendChild(title);
      empty.appendChild(desc);
      catalogListEl.appendChild(empty);
      return;
    }

    filtered.forEach((b) => {
      const card = document.createElement("article");
      card.className = `vehicle-card vehicle-card--${b.doors === 3 ? "three" : "two"}`;

      const badge = buildDoorBadge(b.doors, `${b.doors} Pintu`);

      const info = document.createElement("div");
      info.className = "vehicle-info";

      const topRow = document.createElement("div");
      topRow.className = "vehicle-info__top";

      const rangePlate = document.createElement("span");
      rangePlate.className = "tail-plate";
      rangePlate.textContent = `${b.prefix} ${b.start}–${b.end}`;
      topRow.appendChild(rangePlate);

      const modelTag = document.createElement("span");
      modelTag.className = "model-tag";
      modelTag.textContent = b.model;
      topRow.appendChild(modelTag);

      const opTag = document.createElement("span");
      opTag.className = "operator-tag";
      opTag.textContent = b.operator;
      topRow.appendChild(opTag);

      topRow.appendChild(buildPassengerTag(b.passengerType));

      info.appendChild(topRow);

      if (b.note) {
        const note = document.createElement("div");
        note.className = "vehicle-note";
        note.textContent = b.note;
        info.appendChild(note);
      }

      const actions = document.createElement("div");
      actions.className = "vehicle-actions";

      const useBtn = document.createElement("button");
      useBtn.type = "button";
      useBtn.className = "btn-action btn-action--accent";
      useBtn.textContent = "+ Catat Unit";
      useBtn.addEventListener("click", () => prefillFleetFromBatch(b));

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn-action";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => startCatalogEdit(b.id));

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn-action btn-action--delete";
      deleteBtn.textContent = "Hapus";
      deleteBtn.addEventListener("click", () => deleteCatalogBatch(b.id));

      actions.appendChild(useBtn);
      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      card.appendChild(badge);
      card.appendChild(info);
      card.appendChild(actions);
      catalogListEl.appendChild(card);
    });
  }

  function renderAll() {
    renderFleetStatsAndFilters();
    renderFleetList();
    renderCatalog();
  }

  // Export / Import / Reset
  function handleExportJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: "transjakarta-fleet-tracker",
      version: 2,
      vehicles,
      catalog,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `armada-transjakarta-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("File JSON armada & katalog berhasil diunduh.");
  }

  function handleImportJson(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        const rawVehicles = Array.isArray(parsed) ? parsed : parsed.vehicles;
        const rawCatalog = !Array.isArray(parsed) ? parsed.catalog : null;

        let importedVehCount = 0;
        if (Array.isArray(rawVehicles)) {
          const imported = rawVehicles.map(sanitizeVehicle).filter(Boolean);
          const byTail = new Map(vehicles.map((v) => [v.tailNumber, v]));
          imported.forEach((v) => byTail.set(v.tailNumber, v));
          vehicles = Array.from(byTail.values());
          importedVehCount = imported.length;
          saveVehicles();
        }

        let importedCatCount = 0;
        if (Array.isArray(rawCatalog)) {
          const importedCat = rawCatalog.map(sanitizeCatalogBatch).filter(Boolean);
          if (importedCat.length > 0) {
            const byId = new Map(catalog.map((b) => [b.id, b]));
            importedCat.forEach((b) => byId.set(b.id, b));
            catalog = Array.from(byId.values());
            importedCatCount = importedCat.length;
            saveCatalog();
          }
        }

        renderAll();
        showToast(
          `Impor selesai: ${importedVehCount} unit armada${importedCatCount ? ` & ${importedCatCount} batch katalog` : ""}.`
        );
      } catch {
        showToast("Gagal membaca file JSON.");
      } finally {
        inputImport.value = "";
      }
    };
    reader.readAsText(file);
  }

  function handleSeedSample() {
    const byTail = new Map(vehicles.map((v) => [v.tailNumber, v]));
    DEFAULT_FLEET.forEach((s) => {
      if (!byTail.has(s.tailNumber)) {
        byTail.set(s.tailNumber, { ...s, id: generateId("veh"), corridors: [...s.corridors] });
      }
    });
    vehicles = Array.from(byTail.values());
    saveVehicles();
    renderAll();
    showToast("Data awal unit Transjakarta (Wiki) dimuat.");
  }

  function handleClearAll() {
    if (vehicles.length === 0) {
      showToast("Daftar sudah kosong.");
      return;
    }
    if (!window.confirm("Hapus semua catatan armada di browser ini?")) {
      return;
    }
    vehicles = [];
    resetFleetForm();
    saveVehicles();
    renderAll();
    showToast("Semua catatan armada telah dihapus.");
  }

  function handleResetCatalog() {
    if (!window.confirm("Kembalikan katalog batch ke daftar bawaan Wikipedia & busdotid?")) {
      return;
    }
    catalog = DEFAULT_CATALOG.map((b) => ({ ...b }));
    resetCatalogForm();
    saveCatalog();
    renderCatalog();
    updateCatalogMatchUI(false);
    showToast("Katalog batch dikembalikan ke data bawaan.");
  }

  // Event bindings
  viewTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.viewTab));
  });

  form.addEventListener("submit", handleFleetFormSubmit);
  btnCancelEdit.addEventListener("click", resetFleetForm);
  btnAddCorridor.addEventListener("click", addCustomCorridorsFromInput);
  btnApplyMatch.addEventListener("click", applyMatchedBatch);

  tailNumberInput.addEventListener("input", () => updateCatalogMatchUI(true));

  customCorridorInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addCustomCorridorsFromInput();
    }
  });

  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderFleetList();
  });

  doorFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDoorFilter = btn.dataset.doorFilter || "all";
      doorFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderFleetList();
    });
  });

  passengerFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activePassengerFilter = btn.dataset.passengerFilter || "all";
      passengerFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderFleetList();
    });
  });

  corridorFilterSelect.addEventListener("change", (event) => {
    activeCorridorFilter = event.target.value;
    renderFleetList();
  });

  operatorFilterSelect.addEventListener("change", (event) => {
    activeOperatorFilter = event.target.value;
    renderFleetList();
  });

  catalogForm.addEventListener("submit", handleCatalogFormSubmit);
  btnCatalogCancel.addEventListener("click", resetCatalogForm);
  catalogSearchInput.addEventListener("input", (event) => {
    catalogSearchQuery = event.target.value;
    renderCatalog();
  });
  btnResetCatalog.addEventListener("click", handleResetCatalog);

  btnExport.addEventListener("click", handleExportJson);
  inputImport.addEventListener("change", handleImportJson);
  btnSeedSample.addEventListener("click", handleSeedSample);
  btnClearAll.addEventListener("click", handleClearAll);

  // Boot
  loadCatalog();
  loadVehicles();
  renderCorridorControls();
  renderAll();
})();
