'use strict';

(function () {
  const STORAGE_KEYS = {
    PROPERTIES: 'staygrid_properties_v1',
    TENANT_PROFILE: 'staygrid_tenant_profile_v1',
    VISIT_REQUESTS: 'staygrid_visit_requests_v1',
  };

  const ROOM_IMAGES = {
    SINGLE: '/src/assets/images/room_single_studio_1795770515792.jpg',
    TWIN: '/src/assets/images/room_twin_sharing_1795770514641.jpg',
    DELUXE: '/src/assets/images/room_balcony_deluxe_1795770517670.jpg',
    TRIPLE: '/src/assets/images/room_triple_standard_1795770515978.jpg',
  };

  // =========================================================================
  // PRE-SEEDED REALISTIC HOSTEL / PG DATA
  // =========================================================================
  function createSeedProperties() {
    return [
      {
        id: 'prop-cedar-grove',
        ownerName: 'Rajesh Menon',
        phone: '+91 98450 23190',
        email: 'rajesh@cedargrovepg.in',
        propertyName: 'Cedar Grove Student Residency',
        location: 'Koramangala, Bengaluru',
        updatedAt: '2026-11-20T10:30:00.000Z',
        floors: [
          {
            id: 'fl-cg-0',
            name: 'Ground Floor',
            rooms: [
              {
                id: 'rm-cg-g01',
                roomNumber: 'G-101',
                rent: 11500,
                status: 'available',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.SINGLE, ROOM_IMAGES.DELUXE],
                maintenanceNotes:
                  'Single-occupancy corner room with oak study desk, ergonomic chair, and attached bath. Water purifier and solar geyser serviced in November.',
              },
              {
                id: 'rm-cg-g02',
                roomNumber: 'G-102',
                rent: 9200,
                status: 'occupied',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'Twin-sharing room near courtyard entrance. High-speed fiber router mounted in corridor; ceiling fan and LED fixtures replaced recently.',
              },
              {
                id: 'rm-cg-g03',
                roomNumber: 'G-103',
                rent: 9200,
                status: 'available',
                utilities: { electricity: true, water: true, gas: false },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'Airy twin-sharing unit facing garden lane. Individual lockable wardrobes and study lamps provided for each occupant.',
              },
              {
                id: 'rm-cg-g04',
                roomNumber: 'G-104',
                rent: 12000,
                status: 'occupied',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.SINGLE],
                maintenanceNotes:
                  'Quiet single studio on ground level with step-free access. Anti-skid bathroom tiling and freshly painted walls.',
              },
            ],
          },
          {
            id: 'fl-cg-1',
            name: 'Floor 1',
            rooms: [
              {
                id: 'rm-cg-101',
                roomNumber: '101',
                rent: 13500,
                status: 'available',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.DELUXE, ROOM_IMAGES.SINGLE],
                maintenanceNotes:
                  'Private balcony room with sliding glass doors, blackout curtains, and inverter backup. AC filter cleaned last week.',
              },
              {
                id: 'rm-cg-102',
                roomNumber: '102',
                rent: 9500,
                status: 'available',
                utilities: { electricity: true, water: true, gas: true },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'All-inclusive twin sharing room with dual desks, pinboards, and cross-ventilation windows.',
              },
              {
                id: 'rm-cg-103',
                roomNumber: '103',
                rent: 9500,
                status: 'occupied',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'East-facing twin room. Minor wardrobe hinge alignment scheduled for end of month; plumbing in good condition.',
              },
              {
                id: 'rm-cg-104',
                roomNumber: '104',
                rent: 11800,
                status: 'available',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.SINGLE],
                maintenanceNotes:
                  'Single room with built-in bookshelf and under-bed storage drawers. Weekly housekeeping included.',
              },
            ],
          },
          {
            id: 'fl-cg-2',
            name: 'Floor 2',
            rooms: [
              {
                id: 'rm-cg-201',
                roomNumber: '201',
                rent: 14500,
                status: 'available',
                utilities: { electricity: true, water: true, gas: true },
                images: [ROOM_IMAGES.DELUXE],
                maintenanceNotes:
                  'Top-floor sunlit deluxe suite with balcony seating, split AC, and unobstructed neighborhood views. Newly waterproofed terrace ceiling.',
              },
              {
                id: 'rm-cg-202',
                roomNumber: '202',
                rent: 8500,
                status: 'occupied',
                utilities: { electricity: true, water: true, gas: false },
                images: [ROOM_IMAGES.TRIPLE],
                maintenanceNotes:
                  'Organized triple-occupancy student room with individual steel-and-oak lockers and dedicated task lights.',
              },
              {
                id: 'rm-cg-203',
                roomNumber: '203',
                rent: 8500,
                status: 'available',
                utilities: { electricity: true, water: true, gas: true },
                images: [ROOM_IMAGES.TRIPLE],
                maintenanceNotes:
                  'Spacious triple room near rooftop laundry deck. Fresh mattress toppers and new mosquito mesh installed.',
              },
              {
                id: 'rm-cg-204',
                roomNumber: '204',
                rent: 12200,
                status: 'occupied',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.SINGLE],
                maintenanceNotes:
                  'Single study suite with acoustic door seal, ideal for exam preparation. Dedicated sub-meter for electricity.',
              },
            ],
          },
        ],
      },
      {
        id: 'prop-maple-crest',
        ownerName: 'Sunita Kulkarni',
        phone: '+91 98220 77412',
        email: 'sunita@maplecrest.in',
        propertyName: 'Maple Crest Hostel & PG',
        location: 'Hinjewadi, Pune',
        updatedAt: '2026-11-18T14:15:00.000Z',
        floors: [
          {
            id: 'fl-mc-0',
            name: 'Ground Floor',
            rooms: [
              {
                id: 'rm-mc-g01',
                roomNumber: 'G-01',
                rent: 7800,
                status: 'available',
                utilities: { electricity: true, water: true, gas: true },
                images: [ROOM_IMAGES.TRIPLE],
                maintenanceNotes:
                  'Clean 3-bed student room close to common dining hall. RO drinking water station right outside corridor.',
              },
              {
                id: 'rm-mc-g02',
                roomNumber: 'G-02',
                rent: 8900,
                status: 'occupied',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'Twin-sharing room with wooden study desks and power backup sockets. Bathroom fittings checked in October.',
              },
              {
                id: 'rm-mc-g03',
                roomNumber: 'G-03',
                rent: 10800,
                status: 'available',
                utilities: { electricity: false, water: true, gas: false },
                images: [ROOM_IMAGES.SINGLE],
                maintenanceNotes:
                  'Private single room with compact wardrobe and large daylight window. Common pantry access on same floor.',
              },
              {
                id: 'rm-mc-g04',
                roomNumber: 'G-04',
                rent: 8900,
                status: 'occupied',
                utilities: { electricity: true, water: true, gas: true },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'Well-ventilated twin room facing internal courtyard. Pest control treatment completed this quarter.',
              },
            ],
          },
          {
            id: 'fl-mc-1',
            name: 'Floor 1',
            rooms: [
              {
                id: 'rm-mc-101',
                roomNumber: '101',
                rent: 11500,
                status: 'available',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.DELUXE],
                maintenanceNotes:
                  'First-floor private balcony unit with study table, bookshelf, and hot water geyser.',
              },
              {
                id: 'rm-mc-102',
                roomNumber: '102',
                rent: 9000,
                status: 'available',
                utilities: { electricity: true, water: true, gas: true },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'Twin-sharing room with newly polished tiled flooring and dual ceiling fans.',
              },
              {
                id: 'rm-mc-103',
                roomNumber: '103',
                rent: 7500,
                status: 'occupied',
                utilities: { electricity: true, water: true, gas: false },
                images: [ROOM_IMAGES.TRIPLE],
                maintenanceNotes:
                  'Standard triple room with lockable individual lockers. All electrical sockets tested.',
              },
              {
                id: 'rm-mc-104',
                roomNumber: '104',
                rent: 11000,
                status: 'available',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.SINGLE],
                maintenanceNotes:
                  'Quiet single room at far end of corridor. Fresh coat of low-VOC emulsion paint.',
              },
            ],
          },
        ],
      },
      {
        id: 'prop-scholars-courtyard',
        ownerName: 'Vikramaditya Verma',
        phone: '+91 98110 64528',
        email: 'vikram@scholarscourtyard.in',
        propertyName: 'Scholars Courtyard PG',
        location: 'North Campus, Delhi',
        updatedAt: '2026-11-21T09:00:00.000Z',
        floors: [
          {
            id: 'fl-sc-1',
            name: 'Floor 1',
            rooms: [
              {
                id: 'rm-sc-101',
                roomNumber: '101',
                rent: 12800,
                status: 'available',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.SINGLE, ROOM_IMAGES.DELUXE],
                maintenanceNotes:
                  'Single-occupancy room 5 minutes from metro station. Split AC, study lamp, and winter geyser ready.',
              },
              {
                id: 'rm-sc-102',
                roomNumber: '102',
                rent: 9800,
                status: 'occupied',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'Twin room with dual study tables and corkboard wall. Biometric main gate access.',
              },
              {
                id: 'rm-sc-103',
                roomNumber: '103',
                rent: 9800,
                status: 'available',
                utilities: { electricity: true, water: true, gas: true },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'Bright twin room with north-facing windows and insulated curtains.',
              },
              {
                id: 'rm-sc-104',
                roomNumber: '104',
                rent: 8800,
                status: 'occupied',
                utilities: { electricity: true, water: true, gas: false },
                images: [ROOM_IMAGES.TRIPLE],
                maintenanceNotes:
                  'Triple-sharing student room with individual overhead cabinets and reading lamps.',
              },
              {
                id: 'rm-sc-105',
                roomNumber: '105',
                rent: 13800,
                status: 'available',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.DELUXE],
                maintenanceNotes:
                  'Balcony room overlooking quiet tree-lined street. Recently upgraded Wi-Fi mesh node.',
              },
            ],
          },
          {
            id: 'fl-sc-2',
            name: 'Floor 2',
            rooms: [
              {
                id: 'rm-sc-201',
                roomNumber: '201',
                rent: 12500,
                status: 'occupied',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.SINGLE],
                maintenanceNotes:
                  'Single room with full-height wardrobe and ergonomic study setup. Plumbing inspected.',
              },
              {
                id: 'rm-sc-202',
                roomNumber: '202',
                rent: 9600,
                status: 'available',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'Twin room with fresh bed linens and zero dampness. Housekeeping 3x per week.',
              },
              {
                id: 'rm-sc-203',
                roomNumber: '203',
                rent: 9600,
                status: 'occupied',
                utilities: { electricity: true, water: true, gas: true },
                images: [ROOM_IMAGES.TWIN],
                maintenanceNotes:
                  'All-inclusive twin sharing room near common study lounge.',
              },
              {
                id: 'rm-sc-204',
                roomNumber: '204',
                rent: 8600,
                status: 'available',
                utilities: { electricity: true, water: true, gas: false },
                images: [ROOM_IMAGES.TRIPLE],
                maintenanceNotes:
                  'Well-kept triple room with individual lockable storage and bright daylight window.',
              },
              {
                id: 'rm-sc-205',
                roomNumber: '205',
                rent: 13500,
                status: 'occupied',
                utilities: { electricity: false, water: true, gas: true },
                images: [ROOM_IMAGES.DELUXE],
                maintenanceNotes:
                  'Deluxe private balcony room; balcony sliding latch and weatherstrip replaced last month.',
              },
            ],
          },
        ],
      },
    ];
  }

  // =========================================================================
  // APPLICATION STATE & STORAGE HELPERS
  // =========================================================================
  const state = {
    currentView: 'landing', // 'landing' | 'landlord' | 'student'
    properties: [],
    // Landlord workspace draft state
    landlordDraft: {
      id: null,
      ownerName: '',
      phone: '',
      email: '',
      propertyName: '',
      location: '',
      floors: [],
    },
    editingRoomTarget: null, // { floorIndex, roomIndex, images: [] }
    editingRoomStatus: 'available',
    occupancyChart: null,
    // Student workspace state
    tenantProfile: {
      fullName: '',
      phone: '',
      email: '',
      preferredLocation: '',
    },
    hasSearchedTenant: false,
    selectedTenantPropertyId: null,
    activeDetailRoom: null, // { propertyId, floorIndex, roomIndex, selectedImageIndex }
  };

  function loadProperties() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
      if (!raw) {
        const seeded = createSeedProperties();
        localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(seeded));
        return seeded;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        const seeded = createSeedProperties();
        localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(seeded));
        return seeded;
      }
      return parsed;
    } catch (err) {
      console.error('Failed to read properties from localStorage:', err);
      return createSeedProperties();
    }
  }

  function savePropertiesToStorage(properties) {
    try {
      localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(properties));
      return true;
    } catch (err) {
      console.error('Failed to save properties to localStorage:', err);
      showToast(
        'Storage limit reached. Try uploading fewer or smaller room photos.',
        'error'
      );
      return false;
    }
  }

  function loadTenantProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.TENANT_PROFILE);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function saveTenantProfile(profile) {
    try {
      localStorage.setItem(STORAGE_KEYS.TENANT_PROFILE, JSON.stringify(profile));
    } catch {
      // ignore non-critical storage error
    }
  }

  // =========================================================================
  // UTILITY HELPERS
  // =========================================================================
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatINR(amount) {
    const num = Number(amount) || 0;
    return '₹' + num.toLocaleString('en-IN');
  }

  function generateId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
  }

  function isValidPhone(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  }

  function cloneDeep(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getFloorDefaultName(index) {
    return index === 0 ? 'Ground Floor' : `Floor ${index}`;
  }

  function getDefaultRoomNumber(floorIndex, roomIndex) {
    if (floorIndex === 0) {
      return `G-${101 + roomIndex}`;
    }
    return `${floorIndex * 100 + roomIndex + 1}`;
  }

  function getPropertyStats(property) {
    const floors = Array.isArray(property?.floors) ? property.floors : [];
    let totalRooms = 0;
    let available = 0;
    let occupied = 0;
    floors.forEach((fl) => {
      const rooms = Array.isArray(fl.rooms) ? fl.rooms : [];
      totalRooms += rooms.length;
      rooms.forEach((rm) => {
        if (rm.status === 'available') available += 1;
        else occupied += 1;
      });
    });
    return {
      totalFloors: floors.length,
      totalRooms,
      available,
      occupied,
    };
  }

  function getUniqueLocations() {
    const seen = new Map();
    state.properties.forEach((p) => {
      const loc = (p.location || '').trim();
      if (loc && !seen.has(loc.toLowerCase())) {
        seen.set(loc.toLowerCase(), loc);
      }
    });
    return Array.from(seen.values());
  }

  function createFallbackRoomSvg(roomLabel) {
    return `
      <div class="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-4 text-slate-500">
        <svg class="w-10 h-10 mb-2 text-slate-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 10.5L12 4l9 6.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />
        </svg>
        <span class="text-xs font-medium text-slate-600">Room ${escapeHtml(roomLabel || '')}</span>
      </div>
    `;
  }

  // =========================================================================
  // TOAST NOTIFICATIONS
  // =========================================================================
  function showToast(message, variant = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    const isError = variant === 'error';
    const isInfo = variant === 'info';

    let styleClasses = 'bg-slate-900 text-white border-slate-800';
    if (!isError && !isInfo) {
      styleClasses = 'bg-emerald-700 text-white border-emerald-600';
    } else if (isError) {
      styleClasses = 'bg-rose-700 text-white border-rose-600';
    }

    toast.className = `pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-lg border shadow-lg text-sm font-medium transition-all duration-200 translate-y-2 opacity-0 ${styleClasses}`;
    toast.innerHTML = `
      <span>${escapeHtml(message)}</span>
      <button type="button" aria-label="Dismiss notification" class="text-white/80 hover:text-white shrink-0">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    `;

    const dismissBtn = toast.querySelector('button');
    const removeToast = () => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 200);
    };
    dismissBtn.addEventListener('click', removeToast);

    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
    });

    setTimeout(removeToast, 4200);
  }

  // =========================================================================
  // NAVIGATION & VIEW SWITCHING
  // =========================================================================
  function switchView(viewName) {
    state.currentView = viewName;
    const views = ['landing', 'landlord', 'student'];
    views.forEach((v) => {
      const el = document.getElementById(`view-${v}`);
      if (!el) return;
      if (v === viewName) {
        el.classList.remove('hidden-panel');
      } else {
        el.classList.add('hidden-panel');
      }
    });

    // Update top nav active indicator
    document.querySelectorAll('.nav-link').forEach((btn) => {
      const target = btn.getAttribute('data-nav-view');
      if (target === viewName) {
        btn.classList.add('text-indigo-600', 'border-indigo-600');
        btn.classList.remove('text-slate-600', 'border-transparent');
      } else {
        btn.classList.remove('text-indigo-600', 'border-indigo-600');
        btn.classList.add('text-slate-600', 'border-transparent');
      }
    });

    if (viewName === 'landing') {
      renderLandingStats();
    } else if (viewName === 'landlord') {
      populateLocationDatalists();
      populateLandlordPropertySelector();
      renderLandlordFormFromDraft();
      renderFloorsBuilder();
      updateLandlordAnalytics();
    } else if (viewName === 'student') {
      populateLocationDatalists();
      renderQuickLocationButtons();
      renderTenantResults();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderLandingStats() {
    const totalProps = state.properties.length;
    const uniqueLocs = getUniqueLocations().length;
    let totalRooms = 0;
    let totalAvailable = 0;

    state.properties.forEach((prop) => {
      const stats = getPropertyStats(prop);
      totalRooms += stats.totalRooms;
      totalAvailable += stats.available;
    });

    document.getElementById('landing-stat-properties').textContent = String(totalProps);
    document.getElementById('landing-stat-locations').textContent = String(uniqueLocs);
    document.getElementById('landing-stat-rooms').textContent = String(totalRooms);
    document.getElementById('landing-stat-available').textContent = String(totalAvailable);
  }

  function populateLocationDatalists() {
    const locations = getUniqueLocations();
    ['location-suggestions', 'tenant-location-suggestions'].forEach((id) => {
      const dl = document.getElementById(id);
      if (!dl) return;
      dl.innerHTML = locations
        .map((loc) => `<option value="${escapeHtml(loc)}"></option>`)
        .join('');
    });
  }

  // =========================================================================
  // LANDLORD WORKSPACE LOGIC
  // =========================================================================
  function resetLandlordDraftToNew() {
    state.landlordDraft = {
      id: null,
      ownerName: '',
      phone: '',
      email: '',
      propertyName: '',
      location: '',
      floors: [
        {
          id: generateId('fl'),
          name: 'Ground Floor',
          rooms: createGeneratedRooms(0, 4, []),
        },
      ],
    };
    clearFormErrors('ll');
    const select = document.getElementById('ll-property-select');
    if (select) select.value = 'new';
    renderLandlordFormFromDraft();
    renderFloorsBuilder();
    updateLandlordAnalytics();
  }

  function loadPropertyIntoDraft(propertyId) {
    const found = state.properties.find((p) => p.id === propertyId);
    if (!found) {
      resetLandlordDraftToNew();
      return;
    }
    state.landlordDraft = cloneDeep(found);
    clearFormErrors('ll');
    renderLandlordFormFromDraft();
    renderFloorsBuilder();
    updateLandlordAnalytics();
  }

  function populateLandlordPropertySelector() {
    const select = document.getElementById('ll-property-select');
    if (!select) return;
    const currentVal = state.landlordDraft.id || 'new';
    const options = ['<option value="new">+ Create New Property</option>'];
    state.properties.forEach((prop) => {
      options.push(
        `<option value="${escapeHtml(prop.id)}">${escapeHtml(prop.propertyName)} (${escapeHtml(prop.location)})</option>`
      );
    });
    select.innerHTML = options.join('');
    select.value = state.properties.some((p) => p.id === currentVal) ? currentVal : 'new';
  }

  function renderLandlordFormFromDraft() {
    const d = state.landlordDraft;
    document.getElementById('ll-owner-name').value = d.ownerName || '';
    document.getElementById('ll-phone').value = d.phone || '';
    document.getElementById('ll-email').value = d.email || '';
    document.getElementById('ll-property-name').value = d.propertyName || '';
    document.getElementById('ll-location').value = d.location || '';

    const indicator = document.getElementById('ll-editing-indicator');
    if (indicator) {
      indicator.textContent = d.id ? 'Editing saved listing' : 'New listing';
    }
  }

  function syncDraftFromFormInputs() {
    state.landlordDraft.ownerName = document.getElementById('ll-owner-name').value.trim();
    state.landlordDraft.phone = document.getElementById('ll-phone').value.trim();
    state.landlordDraft.email = document.getElementById('ll-email').value.trim();
    state.landlordDraft.propertyName = document.getElementById('ll-property-name').value.trim();
    state.landlordDraft.location = document.getElementById('ll-location').value.trim();
  }

  function createGeneratedRooms(floorIndex, count, existingRooms) {
    const rooms = [];
    for (let i = 0; i < count; i += 1) {
      if (existingRooms && existingRooms[i]) {
        rooms.push(cloneDeep(existingRooms[i]));
      } else {
        rooms.push({
          id: generateId('rm'),
          roomNumber: getDefaultRoomNumber(floorIndex, i),
          rent: 9500,
          status: 'available',
          utilities: {
            electricity: false,
            water: true,
            gas: true,
          },
          images: [],
          maintenanceNotes: 'Standard student room ready for occupancy.',
        });
      }
    }
    return rooms;
  }

  function renderFloorsBuilder() {
    const container = document.getElementById('floors-builder-list');
    if (!container) return;

    const floors = state.landlordDraft.floors;
    if (!floors.length) {
      container.innerHTML = `
        <div class="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p class="font-display text-base font-semibold text-slate-900">No floors added yet</p>
          <p class="mt-1 text-sm text-slate-600">Click "+ Add Floor" above to create Ground Floor and generate your room grid.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = floors
      .map((floor, floorIdx) => {
        const roomCount = floor.rooms.length;
        const availableCount = floor.rooms.filter((r) => r.status === 'available').length;
        const occupiedCount = roomCount - availableCount;

        const roomsHtml = roomCount
          ? floor.rooms
              .map((room, roomIdx) => {
                const isAvail = room.status === 'available';
                const cardClasses = isAvail
                  ? 'bg-emerald-50/60 border-emerald-400 hover:bg-emerald-50 hover:border-emerald-600'
                  : 'bg-rose-50/60 border-rose-400 hover:bg-rose-50 hover:border-rose-600';
                const badgeClasses = isAvail
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : 'bg-rose-100 text-rose-800 border-rose-300';
                const photoCount = Array.isArray(room.images) ? room.images.length : 0;

                return `
                  <button
                    type="button"
                    data-edit-room="true"
                    data-floor-index="${floorIdx}"
                    data-room-index="${roomIdx}"
                    class="text-left p-3 rounded-lg border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${cardClasses}"
                  >
                    <div class="flex items-center justify-between gap-1.5">
                      <span class="font-mono text-sm font-bold text-slate-900 truncate">${escapeHtml(room.roomNumber)}</span>
                      <span class="px-1.5 py-0.5 text-[11px] font-semibold rounded border whitespace-nowrap ${badgeClasses}">
                        ${isAvail ? 'Available' : 'Occupied'}
                      </span>
                    </div>
                    <div class="mt-2 font-mono text-xs font-semibold text-slate-800 tabular-nums">
                      ${formatINR(room.rent)}/mo
                    </div>
                    <div class="mt-1 text-[11px] text-slate-600 truncate">
                      ${photoCount > 0 ? `${photoCount} photo${photoCount > 1 ? 's' : ''}` : 'No photos'} · Edit
                    </div>
                  </button>
                `;
              })
              .join('')
          : `<p class="col-span-full text-sm text-slate-500 py-4 text-center">Enter a room count above and click "Generate Rooms".</p>`;

        return `
          <article class="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-sm" data-floor-index="${floorIdx}">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div class="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  value="${escapeHtml(floor.name)}"
                  data-floor-name-input="${floorIdx}"
                  aria-label="Floor name"
                  class="font-display text-base font-bold text-slate-900 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 w-44"
                />
                <span class="text-xs font-medium text-slate-500 tabular-nums">
                  ${roomCount} room${roomCount === 1 ? '' : 's'} · ${availableCount} available · ${occupiedCount} occupied
                </span>
              </div>

              <div class="flex flex-wrap items-center gap-2.5">
                <label class="text-xs font-medium text-slate-600" for="room-count-${floorIdx}">Rooms:</label>
                <input
                  id="room-count-${floorIdx}"
                  type="number"
                  min="1"
                  max="40"
                  value="${roomCount || 4}"
                  data-floor-count-input="${floorIdx}"
                  class="w-20 px-2.5 py-1.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
                <button
                  type="button"
                  data-generate-rooms="${floorIdx}"
                  class="px-3.5 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors whitespace-nowrap"
                >
                  Generate Rooms
                </button>
                <button
                  type="button"
                  data-remove-floor="${floorIdx}"
                  class="px-3 py-1.5 text-xs font-medium text-rose-700 bg-white border border-rose-200 rounded-lg hover:bg-rose-50 transition-colors whitespace-nowrap"
                >
                  Remove Floor
                </button>
              </div>
            </div>

            <div class="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
              ${roomsHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function updateLandlordAnalytics() {
    const stats = getPropertyStats(state.landlordDraft);

    document.getElementById('stat-total-floors').textContent = String(stats.totalFloors);
    document.getElementById('stat-total-rooms').textContent = String(stats.totalRooms);
    document.getElementById('stat-available-rooms').textContent = String(stats.available);
    document.getElementById('stat-occupied-rooms').textContent = String(stats.occupied);

    const occPct = stats.totalRooms > 0 ? Math.round((stats.occupied / stats.totalRooms) * 100) : 0;
    document.getElementById('ll-occupancy-rate').textContent = `${occPct}% occupied`;

    const canvas = document.getElementById('occupancy-chart');
    const emptyNotice = document.getElementById('occupancy-chart-empty');
    if (!canvas || !emptyNotice) return;

    if (stats.totalRooms === 0) {
      canvas.classList.add('hidden');
      emptyNotice.classList.remove('hidden');
      if (state.occupancyChart) {
        state.occupancyChart.destroy();
        state.occupancyChart = null;
      }
      return;
    }

    canvas.classList.remove('hidden');
    emptyNotice.classList.add('hidden');

    if (typeof window.Chart === 'undefined') return;

    if (state.occupancyChart) {
      state.occupancyChart.data.datasets[0].data = [stats.available, stats.occupied];
      state.occupancyChart.update();
    } else {
      const ctx = canvas.getContext('2d');
      state.occupancyChart = new window.Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Available', 'Occupied'],
          datasets: [
            {
              data: [stats.available, stats.occupied],
              backgroundColor: ['#10b981', '#f43f5e'],
              borderColor: ['#ffffff', '#ffffff'],
              borderWidth: 3,
              hoverOffset: 4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '66%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                boxWidth: 12,
                padding: 16,
                color: '#334155',
                font: {
                  family: '"DM Sans", system-ui, sans-serif',
                  size: 12,
                  weight: '500',
                },
              },
            },
            tooltip: {
              callbacks: {
                label: (context) => {
                  const val = context.parsed || 0;
                  const pct = stats.totalRooms > 0 ? Math.round((val / stats.totalRooms) * 100) : 0;
                  return ` ${context.label}: ${val} rooms (${pct}%)`;
                },
              },
            },
          },
        },
      });
    }
  }

  // =========================================================================
  // LANDLORD ROOM EDITOR MODAL
  // =========================================================================
  function openRoomEditorModal(floorIndex, roomIndex) {
    const floor = state.landlordDraft.floors[floorIndex];
    const room = floor?.rooms?.[roomIndex];
    if (!floor || !room) return;

    state.editingRoomTarget = {
      floorIndex,
      roomIndex,
      images: Array.isArray(room.images) ? [...room.images] : [],
    };

    document.getElementById('re-floor-subtitle').textContent = `${floor.name} · Room Editor`;
    document.getElementById('re-modal-title').textContent = `Edit Room ${room.roomNumber}`;
    document.getElementById('re-room-number').value = room.roomNumber || '';
    document.getElementById('re-rent').value = room.rent || 9000;

    setRoomEditorStatusUI(room.status === 'occupied' ? 'occupied' : 'available');

    document.getElementById('re-util-electricity').checked = Boolean(room.utilities?.electricity);
    document.getElementById('re-util-water').checked = Boolean(room.utilities?.water);
    document.getElementById('re-util-gas').checked = Boolean(room.utilities?.gas);
    document.getElementById('re-maintenance').value = room.maintenanceNotes || '';

    clearFieldError('err-re-room-number');
    clearFieldError('err-re-rent');
    renderRoomEditorImagePreviews();

    openModal('room-editor-modal');
  }

  function setRoomEditorStatusUI(status) {
    state.editingRoomStatus = status;
    const availBtn = document.getElementById('re-status-available');
    const occBtn = document.getElementById('re-status-occupied');

    if (status === 'available') {
      availBtn.className =
        'px-4 py-2.5 text-sm font-semibold rounded-lg border-2 border-emerald-600 bg-emerald-50 text-emerald-800 transition-colors text-center';
      occBtn.className =
        'px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 transition-colors text-center';
    } else {
      occBtn.className =
        'px-4 py-2.5 text-sm font-semibold rounded-lg border-2 border-rose-600 bg-rose-50 text-rose-800 transition-colors text-center';
      availBtn.className =
        'px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 transition-colors text-center';
    }
  }

  function renderRoomEditorImagePreviews() {
    const grid = document.getElementById('re-image-previews');
    if (!grid || !state.editingRoomTarget) return;

    const images = state.editingRoomTarget.images;
    if (!images.length) {
      grid.innerHTML =
        '<p class="col-span-full text-xs text-slate-500">No photos attached yet.</p>';
      return;
    }

    grid.innerHTML = images
      .map(
        (src, idx) => `
        <div class="relative aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-100 group">
          <img
            src="${escapeHtml(src)}"
            alt="Room photo ${idx + 1}"
            referrerpolicy="no-referrer"
            class="w-full h-full object-cover"
          />
          <button
            type="button"
            data-remove-room-image="${idx}"
            aria-label="Remove photo ${idx + 1}"
            class="absolute top-1.5 right-1.5 w-6 h-6 rounded-md bg-slate-900/80 text-white text-xs flex items-center justify-center hover:bg-rose-600 transition-colors"
          >
            &times;
          </button>
        </div>
      `
      )
      .join('');
  }

  function compressImageDataUrl(dataUrl, maxWidth = 900, quality = 0.78) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        if (img.width <= maxWidth && dataUrl.length < 250000) {
          resolve(dataUrl);
          return;
        }
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  }

  function handleRoomImageFiles(files) {
    if (!files || !files.length || !state.editingRoomTarget) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = async (ev) => {
        const rawUrl = ev.target?.result;
        if (typeof rawUrl === 'string' && state.editingRoomTarget) {
          const optimized = await compressImageDataUrl(rawUrl);
          state.editingRoomTarget.images.push(optimized);
          renderRoomEditorImagePreviews();
        }
      };
      reader.readAsDataURL(file);
    });
  }

  function saveRoomEditorChanges(e) {
    e.preventDefault();
    if (!state.editingRoomTarget) return;

    const roomNumInput = document.getElementById('re-room-number');
    const rentInput = document.getElementById('re-rent');
    const roomNum = roomNumInput.value.trim();
    const rent = Number(rentInput.value);

    let valid = true;
    clearFieldError('err-re-room-number');
    clearFieldError('err-re-rent');

    if (!roomNum) {
      showFieldError('err-re-room-number', 'Enter a room number or label.');
      valid = false;
    }
    if (!Number.isFinite(rent) || rent < 500) {
      showFieldError('err-re-rent', 'Enter a valid monthly rent (at least ₹500).');
      valid = false;
    }
    if (!valid) return;

    const { floorIndex, roomIndex, images } = state.editingRoomTarget;
    const room = state.landlordDraft.floors[floorIndex]?.rooms?.[roomIndex];
    if (!room) return;

    room.roomNumber = roomNum;
    room.rent = Math.round(rent);
    room.status = state.editingRoomStatus;
    room.utilities = {
      electricity: document.getElementById('re-util-electricity').checked,
      water: document.getElementById('re-util-water').checked,
      gas: document.getElementById('re-util-gas').checked,
    };
    room.images = [...images];
    room.maintenanceNotes = document.getElementById('re-maintenance').value.trim();

    closeModal('room-editor-modal');
    renderFloorsBuilder();
    updateLandlordAnalytics();
    showToast(`Room ${room.roomNumber} updated. Click "Save Property" to publish changes.`, 'info');
  }

  // =========================================================================
  // SAVE LANDLORD PROPERTY TO LOCALSTORAGE
  // =========================================================================
  function validateAndSaveLandlordProperty(e) {
    e.preventDefault();
    syncDraftFromFormInputs();
    clearFormErrors('ll');

    const floorsErrorEl = document.getElementById('ll-floors-error');
    if (floorsErrorEl) floorsErrorEl.classList.add('hidden');

    let valid = true;
    const d = state.landlordDraft;

    if (!d.ownerName) {
      showFieldError('err-ll-owner-name', 'Owner name is required.');
      valid = false;
    }
    if (!isValidPhone(d.phone)) {
      showFieldError('err-ll-phone', 'Enter a valid 10-digit phone number.');
      valid = false;
    }
    if (!isValidEmail(d.email)) {
      showFieldError('err-ll-email', 'Enter a valid email address.');
      valid = false;
    }
    if (!d.propertyName) {
      showFieldError('err-ll-property-name', 'Hostel / PG property name is required.');
      valid = false;
    }
    if (!d.location) {
      showFieldError('err-ll-location', 'Location is required so students can discover your property.');
      valid = false;
    }

    const stats = getPropertyStats(d);
    if (stats.totalFloors === 0 || stats.totalRooms === 0) {
      if (floorsErrorEl) {
        floorsErrorEl.textContent = 'Please add at least one floor and generate at least one room before saving.';
        floorsErrorEl.classList.remove('hidden');
      }
      valid = false;
    }

    if (!valid) {
      showToast('Please fix the highlighted fields before saving.', 'error');
      return;
    }

    const isUpdate = Boolean(d.id && state.properties.some((p) => p.id === d.id));
    const propertyRecord = cloneDeep(d);
    propertyRecord.updatedAt = new Date().toISOString();

    if (isUpdate) {
      state.properties = state.properties.map((p) => (p.id === propertyRecord.id ? propertyRecord : p));
    } else {
      propertyRecord.id = generateId('prop');
      state.landlordDraft.id = propertyRecord.id;
      state.properties.unshift(propertyRecord);
    }

    if (savePropertiesToStorage(state.properties)) {
      populateLandlordPropertySelector();
      populateLocationDatalists();
      renderLandlordFormFromDraft();
      renderLandingStats();
      showToast(
        `${propertyRecord.propertyName} saved! Now live in Student view for ${propertyRecord.location}.`,
        'success'
      );
    }
  }

  // =========================================================================
  // STUDENT / TENANT INTERFACE LOGIC
  // =========================================================================
  function renderQuickLocationButtons() {
    const container = document.getElementById('tenant-quick-locations');
    if (!container) return;

    const locations = getUniqueLocations();
    if (!locations.length) {
      container.innerHTML = '<span class="text-slate-500">No locations listed yet</span>';
      return;
    }

    container.innerHTML = locations
      .map(
        (loc) => `
        <button
          type="button"
          data-quick-location="${escapeHtml(loc)}"
          class="text-xs font-medium text-indigo-600 hover:text-indigo-800 underline underline-offset-2 whitespace-nowrap transition-colors"
        >
          ${escapeHtml(loc)}
        </button>
      `
      )
      .join('<span class="text-slate-300" aria-hidden="true">·</span>');
  }

  function handleStudentFormSubmit(e) {
    if (e) e.preventDefault();
    clearFormErrors('st');

    const fullName = document.getElementById('st-name').value.trim();
    const phone = document.getElementById('st-phone').value.trim();
    const email = document.getElementById('st-email').value.trim();
    const preferredLocation = document.getElementById('st-location').value.trim();

    let valid = true;
    if (!fullName) {
      showFieldError('err-st-name', 'Please enter your full name.');
      valid = false;
    }
    if (!isValidPhone(phone)) {
      showFieldError('err-st-phone', 'Please enter a valid 10-digit phone number.');
      valid = false;
    }
    if (!isValidEmail(email)) {
      showFieldError('err-st-email', 'Please enter a valid email address.');
      valid = false;
    }
    if (!preferredLocation) {
      showFieldError('err-st-location', 'Enter your preferred city or neighborhood.');
      valid = false;
    }

    if (!valid) return;

    state.tenantProfile = { fullName, phone, email, preferredLocation };
    state.hasSearchedTenant = true;
    state.selectedTenantPropertyId = null;
    saveTenantProfile(state.tenantProfile);
    renderTenantResults();
  }

  function getMatchingPropertiesForLocation(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return [];
    return state.properties.filter((prop) => {
      const loc = (prop.location || '').toLowerCase();
      return loc.includes(q) || q.includes(loc);
    });
  }

  function renderTenantResults() {
    const heading = document.getElementById('tenant-results-heading');
    const subheading = document.getElementById('tenant-results-subheading');
    const emptyState = document.getElementById('tenant-empty-state');
    const grid = document.getElementById('tenant-properties-grid');
    const viewer = document.getElementById('tenant-floor-viewer');

    if (!heading || !subheading || !emptyState || !grid || !viewer) return;

    if (!state.hasSearchedTenant) {
      heading.textContent = 'Hostels & PGs in Preferred Location';
      subheading.textContent =
        'Complete your details above and enter a preferred location to inspect available rooms and floor grids.';
      grid.innerHTML = '';
      viewer.classList.add('hidden');
      emptyState.classList.add('hidden');
      return;
    }

    const queryLoc = state.tenantProfile.preferredLocation;
    const matches = getMatchingPropertiesForLocation(queryLoc);

    heading.textContent = `Hostels & PGs near "${queryLoc}"`;

    if (!matches.length) {
      subheading.textContent = '0 matching properties found';
      grid.innerHTML = '';
      viewer.classList.add('hidden');
      emptyState.classList.remove('hidden');

      document.getElementById('tenant-empty-title').textContent = `No hostels or PGs found in "${queryLoc}"`;
      document.getElementById('tenant-empty-copy').textContent =
        'No landlords have published listings matching that location yet. Select an active location below or try another neighborhood.';

      const suggestionsEl = document.getElementById('tenant-empty-suggestions');
      const activeLocs = getUniqueLocations();
      suggestionsEl.innerHTML = activeLocs
        .map(
          (loc) => `
          <button
            type="button"
            data-quick-location="${escapeHtml(loc)}"
            class="px-3.5 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors"
          >
            Browse ${escapeHtml(loc)}
          </button>
        `
        )
        .join('');
      return;
    }

    emptyState.classList.add('hidden');
    subheading.textContent = `${matches.length} ${matches.length === 1 ? 'property' : 'properties'} available to explore`;

    // Ensure selected property still exists in current matches
    if (
      state.selectedTenantPropertyId &&
      !matches.some((m) => m.id === state.selectedTenantPropertyId)
    ) {
      state.selectedTenantPropertyId = null;
    }

    grid.innerHTML = matches
      .map((prop) => {
        const stats = getPropertyStats(prop);
        const isSelected = state.selectedTenantPropertyId === prop.id;
        return `
          <article
            class="bg-white rounded-xl p-6 transition-all flex flex-col justify-between ${
              isSelected
                ? 'border-2 border-indigo-600 shadow-md'
                : 'border border-slate-200 shadow-sm hover:border-slate-300'
            }"
          >
            <div>
              <p class="text-xs font-medium text-indigo-600">${escapeHtml(prop.location)}</p>
              <h3 class="mt-1 font-display text-lg font-bold text-slate-900">${escapeHtml(prop.propertyName)}</h3>

              <div class="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-sm text-slate-600">
                <p class="font-medium text-slate-800">Owner: ${escapeHtml(prop.ownerName)}</p>
                <p class="font-mono text-xs text-slate-600">${escapeHtml(prop.phone)}</p>
                <p class="text-xs text-slate-500 truncate">${escapeHtml(prop.email)}</p>
              </div>
            </div>

            <div class="mt-5 pt-4 border-t border-slate-100 space-y-4">
              <div class="flex items-center justify-between text-xs font-medium tabular-nums">
                <span class="text-emerald-700 font-semibold">${stats.available} Available</span>
                <span class="text-slate-300" aria-hidden="true">·</span>
                <span class="text-rose-700">${stats.occupied} Occupied</span>
                <span class="text-slate-300" aria-hidden="true">·</span>
                <span class="text-slate-600">${stats.totalRooms} Total Rooms</span>
              </div>

              <button
                type="button"
                data-select-property="${escapeHtml(prop.id)}"
                class="w-full px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-slate-900 text-white hover:bg-slate-800'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }"
              >
                ${isSelected ? 'Viewing 2D Floor Grid' : 'View 2D Floor Grid'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    renderTenantFloorViewer();
  }

  function renderTenantFloorViewer() {
    const viewer = document.getElementById('tenant-floor-viewer');
    if (!viewer) return;

    const prop = state.properties.find((p) => p.id === state.selectedTenantPropertyId);
    if (!prop) {
      viewer.classList.add('hidden');
      return;
    }

    viewer.classList.remove('hidden');
    document.getElementById('viewer-property-location').textContent = prop.location;
    document.getElementById('viewer-property-name').textContent = prop.propertyName;
    document.getElementById('viewer-landlord-contact').textContent =
      `Landlord: ${prop.ownerName} · ${prop.phone} · ${prop.email}`;

    const floorsContainer = document.getElementById('viewer-floors-container');
    floorsContainer.innerHTML = prop.floors
      .map((floor, floorIdx) => {
        const availCount = floor.rooms.filter((r) => r.status === 'available').length;
        const roomsHtml = floor.rooms
          .map((room, roomIdx) => {
            const isAvail = room.status === 'available';
            const boxStyle = isAvail
              ? 'bg-emerald-50/70 border-emerald-400 hover:bg-emerald-50 hover:border-emerald-600'
              : 'bg-rose-50/70 border-rose-400 hover:bg-rose-50 hover:border-rose-600';
            const badgeStyle = isAvail
              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
              : 'bg-rose-100 text-rose-800 border-rose-300';

            return `
              <button
                type="button"
                data-open-room-detail="true"
                data-property-id="${escapeHtml(prop.id)}"
                data-floor-index="${floorIdx}"
                data-room-index="${roomIdx}"
                class="text-left p-3.5 rounded-lg border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${boxStyle}"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-sm font-bold text-slate-900 truncate">${escapeHtml(room.roomNumber)}</span>
                  <span class="px-1.5 py-0.5 text-[11px] font-semibold rounded border whitespace-nowrap ${badgeStyle}">
                    ${isAvail ? 'Available' : 'Occupied'}
                  </span>
                </div>
                <p class="mt-2 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  ${formatINR(room.rent)}<span class="text-xs font-normal text-slate-600">/mo</span>
                </p>
                <p class="mt-1 text-[11px] text-slate-600">Click for photos &amp; details</p>
              </button>
            `;
          })
          .join('');

        return `
          <div class="pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
            <div class="flex items-center justify-between mb-3">
              <h4 class="font-display text-base font-bold text-slate-900">${escapeHtml(floor.name)}</h4>
              <span class="text-xs font-medium text-slate-500 tabular-nums">
                ${availCount} of ${floor.rooms.length} available
              </span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              ${roomsHtml}
            </div>
          </div>
        `;
      })
      .join('');
  }

  // =========================================================================
  // TENANT ROOM DETAIL MODAL
  // =========================================================================
  function openRoomDetailModal(propertyId, floorIndex, roomIndex) {
    const prop = state.properties.find((p) => p.id === propertyId);
    const floor = prop?.floors?.[floorIndex];
    const room = floor?.rooms?.[roomIndex];
    if (!prop || !floor || !room) return;

    state.activeDetailRoom = {
      propertyId,
      floorIndex,
      roomIndex,
      selectedImageIndex: 0,
    };

    const isAvail = room.status === 'available';

    document.getElementById('rd-property-subtitle').textContent =
      `${prop.propertyName} · ${prop.location} · ${floor.name}`;
    document.getElementById('rd-modal-title').textContent = `Room ${room.roomNumber}`;

    const badge = document.getElementById('rd-status-badge');
    if (isAvail) {
      badge.textContent = 'Available';
      badge.className =
        'inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-md border bg-emerald-100 text-emerald-800 border-emerald-300';
    } else {
      badge.textContent = 'Occupied';
      badge.className =
        'inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-md border bg-rose-100 text-rose-800 border-rose-300';
    }

    document.getElementById('rd-rent-value').innerHTML =
      `${formatINR(room.rent)} <span class="text-sm font-normal text-slate-500">/ month</span>`;
    document.getElementById('rd-owner-summary').textContent = `${prop.ownerName} · ${prop.phone}`;

    // Utility breakdown
    const utils = [
      { label: 'Electricity Bill', included: Boolean(room.utilities?.electricity) },
      { label: 'Water Bill', included: Boolean(room.utilities?.water) },
      { label: 'Gas Bill', included: Boolean(room.utilities?.gas) },
    ];
    document.getElementById('rd-utilities-grid').innerHTML = utils
      .map(
        (u) => `
        <div class="p-3 rounded-lg border ${
          u.included ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50 border-slate-200'
        }">
          <p class="text-xs font-semibold text-slate-900">${escapeHtml(u.label)}</p>
          <p class="mt-1 text-xs font-medium ${u.included ? 'text-emerald-700' : 'text-slate-600'}">
            ${u.included ? 'Included in rent' : 'Billed separately'}
          </p>
        </div>
      `
      )
      .join('');

    document.getElementById('rd-maintenance-notes').textContent =
      room.maintenanceNotes || 'No additional maintenance notes provided by the landlord.';

    // Visit request controls
    const confirmationBox = document.getElementById('rd-visit-confirmation');
    confirmationBox.classList.add('hidden');

    const visitBtn = document.getElementById('rd-request-visit-btn');
    const footerNote = document.getElementById('rd-footer-note');
    if (isAvail) {
      visitBtn.classList.remove('hidden');
      visitBtn.disabled = false;
      visitBtn.textContent = 'Request Visit / Contact Landlord';
      footerNote.textContent = 'Direct owner inquiry with zero brokerage.';
    } else {
      visitBtn.classList.add('hidden');
      footerNote.textContent = 'This room is currently occupied.';
    }

    renderRoomDetailGallery();
    openModal('room-detail-modal');
  }

  function renderRoomDetailGallery() {
    const galleryEl = document.getElementById('rd-gallery');
    if (!galleryEl || !state.activeDetailRoom) return;

    const prop = state.properties.find((p) => p.id === state.activeDetailRoom.propertyId);
    const room = prop?.floors?.[state.activeDetailRoom.floorIndex]?.rooms?.[state.activeDetailRoom.roomIndex];
    if (!room) return;

    const images = Array.isArray(room.images) ? room.images : [];
    const activeIdx = Math.min(state.activeDetailRoom.selectedImageIndex, Math.max(0, images.length - 1));

    if (!images.length) {
      galleryEl.innerHTML = `
        <div class="aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-200">
          ${createFallbackRoomSvg(room.roomNumber)}
        </div>
      `;
      return;
    }

    const thumbsHtml =
      images.length > 1
        ? `
        <div class="flex items-center gap-2.5 overflow-x-auto pb-1">
          ${images
            .map(
              (src, idx) => `
              <button
                type="button"
                data-gallery-thumb="${idx}"
                class="w-20 aspect-[4/3] rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                  idx === activeIdx ? 'border-indigo-600' : 'border-slate-200 opacity-75 hover:opacity-100'
                }"
              >
                <img
                  src="${escapeHtml(src)}"
                  alt="Room ${escapeHtml(room.roomNumber)} thumbnail ${idx + 1}"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-cover"
                />
              </button>
            `
            )
            .join('')}
        </div>
      `
        : '';

    galleryEl.innerHTML = `
      <div class="aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 relative" id="rd-main-image-box">
        <img
          src="${escapeHtml(images[activeIdx])}"
          alt="Room ${escapeHtml(room.roomNumber)} preview"
          referrerpolicy="no-referrer"
          class="w-full h-full object-cover"
        />
      </div>
      ${thumbsHtml}
    `;

    const mainImg = galleryEl.querySelector('#rd-main-image-box img');
    if (mainImg) {
      mainImg.addEventListener('error', () => {
        const box = document.getElementById('rd-main-image-box');
        if (box) box.innerHTML = createFallbackRoomSvg(room.roomNumber);
      });
    }
  }

  function handleRequestVisitClick() {
    if (!state.activeDetailRoom) return;
    const prop = state.properties.find((p) => p.id === state.activeDetailRoom.propertyId);
    const floor = prop?.floors?.[state.activeDetailRoom.floorIndex];
    const room = floor?.rooms?.[state.activeDetailRoom.roomIndex];
    if (!prop || !floor || !room) return;

    const confirmationBox = document.getElementById('rd-visit-confirmation');
    const detailsEl = document.getElementById('rd-visit-details');
    const contactEl = document.getElementById('rd-landlord-direct-info');
    const btn = document.getElementById('rd-request-visit-btn');

    const studentName = state.tenantProfile.fullName || 'Prospective Tenant';
    const studentContact = state.tenantProfile.phone || state.tenantProfile.email || '';

    detailsEl.textContent = `Request logged for ${studentName}${studentContact ? ` (${studentContact})` : ''} to inspect Room ${room.roomNumber} (${floor.name}) at ${prop.propertyName}.`;
    contactEl.innerHTML = `
      <p>Owner: ${escapeHtml(prop.ownerName)}</p>
      <p class="font-mono text-xs">Phone: ${escapeHtml(prop.phone)}</p>
      <p>Email: ${escapeHtml(prop.email)}</p>
    `;

    confirmationBox.classList.remove('hidden');
    btn.textContent = 'Visit Request Sent';
    btn.disabled = true;

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.VISIT_REQUESTS) || '[]');
      existing.push({
        id: generateId('req'),
        propertyId: prop.id,
        roomNumber: room.roomNumber,
        studentName,
        studentPhone: state.tenantProfile.phone,
        studentEmail: state.tenantProfile.email,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(STORAGE_KEYS.VISIT_REQUESTS, JSON.stringify(existing));
    } catch {
      // non-fatal
    }

    showToast(`Visit request sent to ${prop.ownerName} for Room ${room.roomNumber}!`, 'success');
  }

  // =========================================================================
  // MODAL & FORM VALIDATION HELPERS
  // =========================================================================
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  function showFieldError(errId, message) {
    const el = document.getElementById(errId);
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
    const input = el.previousElementSibling;
    if (input && input.tagName === 'INPUT') {
      input.classList.add('border-rose-500');
    }
  }

  function clearFieldError(errId) {
    const el = document.getElementById(errId);
    if (!el) return;
    el.textContent = '';
    el.classList.add('hidden');
    const input = el.previousElementSibling;
    if (input && input.tagName === 'INPUT') {
      input.classList.remove('border-rose-500');
    }
  }

  function clearFormErrors(prefix) {
    document.querySelectorAll(`[id^="err-${prefix}-"]`).forEach((el) => {
      clearFieldError(el.id);
    });
  }

  // =========================================================================
  // EVENT WIRING & INITIALIZATION
  // =========================================================================
  function initEventListeners() {
    // Top bar navigation & role switching
    document.getElementById('nav-brand-btn').addEventListener('click', () => switchView('landing'));
    document.getElementById('switch-role-btn').addEventListener('click', () => {
      if (state.currentView === 'landing') {
        const grid = document.getElementById('role-cards-grid');
        grid?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast('Select Student / Tenant or Landlord / Property Owner below.', 'info');
      } else {
        switchView('landing');
      }
    });

    document.querySelectorAll('[data-nav-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-nav-view');
        if (target) switchView(target);
      });
    });

    // Landing Role Cards
    document.getElementById('choose-student-btn').addEventListener('click', () => switchView('student'));
    document.getElementById('choose-landlord-btn').addEventListener('click', () => switchView('landlord'));

    // Landlord property switcher & reset
    document.getElementById('ll-property-select').addEventListener('change', (e) => {
      const val = e.target.value;
      if (val === 'new') {
        resetLandlordDraftToNew();
      } else {
        loadPropertyIntoDraft(val);
      }
    });

    document.getElementById('ll-reset-new-btn').addEventListener('click', () => {
      resetLandlordDraftToNew();
      showToast('Started a fresh property draft.', 'info');
    });

    // Landlord form live input sync + clear field error on type
    ['ll-owner-name', 'll-phone', 'll-email', 'll-property-name', 'll-location'].forEach((id) => {
      document.getElementById(id).addEventListener('input', () => {
        clearFieldError(`err-${id}`);
        syncDraftFromFormInputs();
      });
    });

    document.getElementById('landlord-form').addEventListener('submit', validateAndSaveLandlordProperty);

    // Add floor button
    document.getElementById('add-floor-btn').addEventListener('click', () => {
      const idx = state.landlordDraft.floors.length;
      state.landlordDraft.floors.push({
        id: generateId('fl'),
        name: getFloorDefaultName(idx),
        rooms: createGeneratedRooms(idx, 4, []),
      });
      const floorsErr = document.getElementById('ll-floors-error');
      if (floorsErr) floorsErr.classList.add('hidden');
      renderFloorsBuilder();
      updateLandlordAnalytics();
    });

    // Delegated Floor Builder events
    const floorsContainer = document.getElementById('floors-builder-list');
    floorsContainer.addEventListener('input', (e) => {
      const nameIdx = e.target.getAttribute('data-floor-name-input');
      if (nameIdx !== null) {
        const idx = Number(nameIdx);
        if (state.landlordDraft.floors[idx]) {
          state.landlordDraft.floors[idx].name = e.target.value;
        }
      }
    });

    floorsContainer.addEventListener('click', (e) => {
      const genBtn = e.target.closest('[data-generate-rooms]');
      if (genBtn) {
        const floorIdx = Number(genBtn.getAttribute('data-generate-rooms'));
        const countInput = floorsContainer.querySelector(`[data-floor-count-input="${floorIdx}"]`);
        const desiredCount = Math.max(1, Math.min(40, Number(countInput?.value) || 1));
        if (countInput) countInput.value = String(desiredCount);

        const floor = state.landlordDraft.floors[floorIdx];
        if (floor) {
          floor.rooms = createGeneratedRooms(floorIdx, desiredCount, floor.rooms);
          renderFloorsBuilder();
          updateLandlordAnalytics();
          showToast(`Generated ${desiredCount} room${desiredCount === 1 ? '' : 's'} on ${floor.name}.`, 'info');
        }
        return;
      }

      const removeBtn = e.target.closest('[data-remove-floor]');
      if (removeBtn) {
        const floorIdx = Number(removeBtn.getAttribute('data-remove-floor'));
        state.landlordDraft.floors.splice(floorIdx, 1);
        renderFloorsBuilder();
        updateLandlordAnalytics();
        return;
      }

      const roomBtn = e.target.closest('[data-edit-room]');
      if (roomBtn) {
        const floorIdx = Number(roomBtn.getAttribute('data-floor-index'));
        const roomIdx = Number(roomBtn.getAttribute('data-room-index'));
        openRoomEditorModal(floorIdx, roomIdx);
      }
    });

    // Room Editor Modal events
    document.getElementById('re-status-available').addEventListener('click', () => setRoomEditorStatusUI('available'));
    document.getElementById('re-status-occupied').addEventListener('click', () => setRoomEditorStatusUI('occupied'));

    document.getElementById('re-image-upload').addEventListener('change', (e) => {
      handleRoomImageFiles(e.target.files);
      e.target.value = '';
    });

    document.getElementById('re-image-previews').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-room-image]');
      if (!btn || !state.editingRoomTarget) return;
      const idx = Number(btn.getAttribute('data-remove-room-image'));
      state.editingRoomTarget.images.splice(idx, 1);
      renderRoomEditorImagePreviews();
    });

    document.getElementById('room-editor-form').addEventListener('submit', saveRoomEditorChanges);

    // Student View events
    ['st-name', 'st-phone', 'st-email', 'st-location'].forEach((id) => {
      document.getElementById(id).addEventListener('input', () => clearFieldError(`err-${id}`));
    });

    document.getElementById('student-form').addEventListener('submit', handleStudentFormSubmit);

    // Quick location clicks (both in form bar and empty state)
    document.getElementById('view-student').addEventListener('click', (e) => {
      const locBtn = e.target.closest('[data-quick-location]');
      if (locBtn) {
        const loc = locBtn.getAttribute('data-quick-location') || '';
        document.getElementById('st-location').value = loc;
        clearFieldError('err-st-location');

        // If student fields are already filled or previously saved, run search immediately
        const nameVal = document.getElementById('st-name').value.trim();
        const phoneVal = document.getElementById('st-phone').value.trim();
        const emailVal = document.getElementById('st-email').value.trim();
        if (nameVal && isValidPhone(phoneVal) && isValidEmail(emailVal)) {
          handleStudentFormSubmit();
        } else {
          document.getElementById('st-name').focus();
          showToast(`Selected "${loc}". Enter your contact details and click Find Hostels & PGs.`, 'info');
        }
        return;
      }

      const selectPropBtn = e.target.closest('[data-select-property]');
      if (selectPropBtn) {
        const propId = selectPropBtn.getAttribute('data-select-property');
        state.selectedTenantPropertyId = propId;
        renderTenantResults();
        const viewer = document.getElementById('tenant-floor-viewer');
        if (viewer && !viewer.classList.contains('hidden')) {
          viewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      const openRoomBtn = e.target.closest('[data-open-room-detail]');
      if (openRoomBtn) {
        const propId = openRoomBtn.getAttribute('data-property-id');
        const floorIdx = Number(openRoomBtn.getAttribute('data-floor-index'));
        const roomIdx = Number(openRoomBtn.getAttribute('data-room-index'));
        openRoomDetailModal(propId, floorIdx, roomIdx);
      }
    });

    document.getElementById('close-floor-viewer-btn').addEventListener('click', () => {
      state.selectedTenantPropertyId = null;
      renderTenantResults();
    });

    // Room Detail Modal gallery & visit request
    document.getElementById('rd-gallery').addEventListener('click', (e) => {
      const thumb = e.target.closest('[data-gallery-thumb]');
      if (!thumb || !state.activeDetailRoom) return;
      state.activeDetailRoom.selectedImageIndex = Number(thumb.getAttribute('data-gallery-thumb'));
      renderRoomDetailGallery();
    });

    document.getElementById('rd-request-visit-btn').addEventListener('click', handleRequestVisitClick);

    // Modal close triggers (backdrop + close buttons + Escape key)
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        const modalId = el.getAttribute('data-close-modal');
        if (modalId) closeModal(modalId);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('room-editor-modal');
        closeModal('room-detail-modal');
      }
    });
  }

  function bootstrap() {
    state.properties = loadProperties();

    // Restore any previously saved tenant profile
    const savedTenant = loadTenantProfile();
    if (savedTenant) {
      state.tenantProfile = savedTenant;
      document.getElementById('st-name').value = savedTenant.fullName || '';
      document.getElementById('st-phone').value = savedTenant.phone || '';
      document.getElementById('st-email').value = savedTenant.email || '';
      document.getElementById('st-location').value = savedTenant.preferredLocation || '';
      if (savedTenant.preferredLocation && savedTenant.fullName) {
        state.hasSearchedTenant = true;
      }
    }

    // Initialize Landlord draft with a clean Ground Floor ready to customize
    resetLandlordDraftToNew();

    initEventListeners();
    switchView('landing');
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})();
