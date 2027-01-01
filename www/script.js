/* ============================================
   KOPI SAJI POS — Application State & Logic
   ============================================ */

const DAILY_REVENUE_TARGET = 500000;
const DAILY_ORDER_TARGET = 20;

const DEFAULT_MENU_ITEMS = [
  {
    id: 'm1',
    name: 'Kopi Saji Aren',
    category: 'Kopi',
    price: 22000,
    stock: 30,
    initialStock: 30,
    icon: 'coffee',
    desc: 'Espresso signature dengan susu creamy & gula aren cair'
  },
  {
    id: 'm2',
    name: 'Americano Dingin',
    category: 'Kopi',
    price: 18000,
    stock: 25,
    initialStock: 25,
    icon: 'cup-soda',
    desc: 'Double shot arabika segar dengan es batu jernih'
  },
  {
    id: 'm3',
    name: 'Café Latte',
    category: 'Kopi',
    price: 25000,
    stock: 22,
    initialStock: 22,
    icon: 'coffee',
    desc: 'Perpaduan espresso halus & steamed milk lembut'
  },
  {
    id: 'm4',
    name: 'Cappuccino',
    category: 'Kopi',
    price: 24000,
    stock: 20,
    initialStock: 20,
    icon: 'coffee',
    desc: 'Espresso seimbang dengan lapisan microfoam tebal'
  },
  {
    id: 'm5',
    name: 'Caramel Macchiato',
    category: 'Kopi',
    price: 28000,
    stock: 18,
    initialStock: 18,
    icon: 'sparkles',
    desc: 'Latte vanila hangat atau dingin saus karamel'
  },
  {
    id: 'm6',
    name: 'Matcha Latte',
    category: 'Non-Kopi',
    price: 26000,
    stock: 20,
    initialStock: 20,
    icon: 'leaf',
    desc: 'Bubuk matcha pilihan berpadu susu segar'
  },
  {
    id: 'm7',
    name: 'Cokelat Klasik',
    category: 'Non-Kopi',
    price: 24000,
    stock: 22,
    initialStock: 22,
    icon: 'flame',
    desc: 'Kakao pekat manis-pahit hangat atau es'
  },
  {
    id: 'm8',
    name: 'Lychee Tea',
    category: 'Non-Kopi',
    price: 19000,
    stock: 25,
    initialStock: 25,
    icon: 'citrus',
    desc: 'Teh melati dingin lengkap dengan buah leci utuh'
  },
  {
    id: 'm9',
    name: 'Lemon Squash',
    category: 'Non-Kopi',
    price: 17000,
    stock: 20,
    initialStock: 20,
    icon: 'droplets',
    desc: 'Soda jeruk segar dengan sentuhan daun mint'
  },
  {
    id: 'm10',
    name: 'Butter Croissant',
    category: 'Pastry',
    price: 20000,
    stock: 12,
    initialStock: 12,
    icon: 'croissant',
    desc: 'Pastry renyah berlapis mentega gurih panggang'
  },
  {
    id: 'm11',
    name: 'Choco Almond Danish',
    category: 'Pastry',
    price: 24000,
    stock: 10,
    initialStock: 10,
    icon: 'cookie',
    desc: 'Danish lembut isi cokelat tabur irisan almond'
  },
  {
    id: 'm12',
    name: 'Cinnamon Roll',
    category: 'Pastry',
    price: 22000,
    stock: 8,
    initialStock: 8,
    icon: 'cake-slice',
    desc: 'Roti gulung kayu manis hangat glaze ringan'
  }
];

/* Central Application State (Real Empty State on Start) */
const state = {
  cashierName: 'Kasir Demo',
  cashierHandle: '@kopisaji_pos',
  activeView: 'pos',
  selectedCategory: 'Semua',
  searchQuery: '',
  historyMethodFilter: 'Semua',
  historySearchQuery: '',
  menuItems: cloneDefaultMenu(),
  cart: [],
  transactions: [],
  taxEnabled: false,
  paymentMethod: 'Tunai',
  cashReceived: '',
  lastReceiptId: null,
  clockTimer: null,
  settings: {
    storeName: 'KOPI SAJI',
    storeAddress: 'Jl. Kopi No. 27',
    storePhone: '0812-0000-0027',
    taxDefaultOn: false,
    revenueTarget: DAILY_REVENUE_TARGET,
    orderTarget: DAILY_ORDER_TARGET
  }
};

/* ---------- Utility Functions ---------- */

function cloneDefaultMenu() {
  return DEFAULT_MENU_ITEMS.map((item) => ({ ...item }));
}

function formatRupiah(amount) {
  const num = Number(amount) || 0;
  return 'Rp ' + num.toLocaleString('id-ID');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getInitials(name) {
  const cleaned = (name || 'KD').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

function makeHandle(name) {
  const slug = (name || 'kopisaji_pos')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  return '@' + (slug || 'kopisaji_pos');
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function getCategoryClass(category) {
  if (category === 'Kopi') return 'cat-kopi';
  if (category === 'Non-Kopi') return 'cat-non-kopi';
  return 'cat-pastry';
}

function getCategoryBadgeClass(category) {
  if (category === 'Kopi') return 'badge-kopi';
  if (category === 'Non-Kopi') return 'badge-lavender';
  return 'badge-blue';
}

function getIconForCategory(category) {
  if (category === 'Kopi') return 'coffee';
  if (category === 'Non-Kopi') return 'cup-soda';
  return 'croissant';
}

function generateTransactionId() {
  const nextNumber = state.transactions.length + 1;
  return 'KS-' + String(nextNumber).padStart(3, '0');
}

function formatDateTime(dateObj) {
  const datePart = dateObj.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
  const timePart = dateObj.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  });
  return `${datePart} • ${timePart} WIB`;
}

function formatShortTime(dateObj) {
  return dateObj.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatIsoDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/* ---------- Toast Notification System ---------- */

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const iconMap = {
    success: 'check-circle-2',
    warning: 'alert-circle',
    info: 'info',
    error: 'x-circle'
  };

  const toast = document.createElement('div');
  toast.className = `toast-item toast-${type}`;
  toast.innerHTML = `
    <i data-lucide="${iconMap[type] || 'info'}" class="w-4 h-4 shrink-0 ${type === 'success' ? 'text-yellow-pastel' : ''}"></i>
    <span>${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);
  refreshIcons();

  setTimeout(() => {
    toast.classList.add('toast-exit');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, 2900);
}

/* ---------- Clock Updater ---------- */

function updateClock() {
  const el = document.getElementById('header-greeting-date');
  if (!el) return;
  const span = el.querySelector('span');
  if (span) {
    span.textContent = formatDateTime(new Date());
  }
}

function startClock() {
  updateClock();
  if (state.clockTimer) clearInterval(state.clockTimer);
  state.clockTimer = setInterval(updateClock, 30000);
}

/* ---------- Calculations ---------- */

function getCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = state.taxEnabled ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + tax;
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  return { subtotal, tax, total, totalQty };
}

function getDailySummary() {
  const totalRevenue = state.transactions.reduce((sum, trx) => sum + trx.total, 0);
  const totalTransactions = state.transactions.length;
  const totalItemsSold = state.transactions.reduce(
    (sum, trx) => sum + trx.items.reduce((s, it) => s + it.qty, 0),
    0
  );
  const avgOrder = totalTransactions > 0 ? Math.round(totalRevenue / totalTransactions) : 0;
  const cashCount = state.transactions.filter((t) => t.paymentMethod === 'Tunai').length;
  const qrisCount = state.transactions.filter((t) => t.paymentMethod === 'QRIS').length;
  const debitCount = state.transactions.filter((t) => t.paymentMethod === 'Debit').length;
  const nonCashCount = totalTransactions - cashCount;

  // Revenue per category
  const categoryRevenue = {};
  state.transactions.forEach((trx) => {
    trx.items.forEach((it) => {
      categoryRevenue[it.category] = (categoryRevenue[it.category] || 0) + it.price * it.qty;
    });
  });

  // Top menu by qty sold
  const menuQty = {};
  state.transactions.forEach((trx) => {
    trx.items.forEach((it) => {
      if (!menuQty[it.name]) menuQty[it.name] = { name: it.name, qty: 0, revenue: 0, category: it.category };
      menuQty[it.name].qty += it.qty;
      menuQty[it.name].revenue += it.price * it.qty;
    });
  });
  const topMenu = Object.values(menuQty).sort((a, b) => b.qty - a.qty).slice(0, 5);

  // Unique menu count sold
  const uniqueMenuCount = Object.keys(menuQty).length;

  return { totalRevenue, totalTransactions, totalItemsSold, avgOrder, cashCount, qrisCount, debitCount, nonCashCount, categoryRevenue, topMenu, uniqueMenuCount };
}

/* ---------- Login & Logout Flow ---------- */

function enterDashboard(usernameInput) {
  const trimmedName = (usernameInput || '').trim();
  state.cashierName = trimmedName || 'Kasir Demo';
  state.cashierHandle = trimmedName ? makeHandle(trimmedName) : '@kopisaji_pos';

  document.getElementById('user-display-name').textContent = state.cashierName;
  document.getElementById('user-display-handle').textContent = state.cashierHandle;
  document.getElementById('user-avatar-initials').textContent = getInitials(state.cashierName);

  const loginScreen = document.getElementById('login-screen');
  const appScreen = document.getElementById('app-screen');

  loginScreen.classList.add('screen-exit');
  setTimeout(() => {
    loginScreen.classList.add('hidden');
    loginScreen.classList.remove('screen-exit');
    appScreen.classList.remove('hidden');
    appScreen.classList.add('screen-enter');
    setTimeout(() => appScreen.classList.remove('screen-enter'), 380);

    startClock();
    renderAll();
    showToast(`Berhasil masuk sebagai ${state.cashierName}. Shift dimulai!`, 'success');
  }, 260);
}

function logoutToLogin() {
  const loginScreen = document.getElementById('login-screen');
  const appScreen = document.getElementById('app-screen');

  appScreen.classList.add('screen-exit');
  setTimeout(() => {
    appScreen.classList.add('hidden');
    appScreen.classList.remove('screen-exit');
    loginScreen.classList.remove('hidden');
    loginScreen.classList.add('screen-enter');
    setTimeout(() => loginScreen.classList.remove('screen-enter'), 380);
    showToast('Anda keluar dari dashboard kasir.', 'info');
  }, 240);
}

/* ---------- View Navigation ---------- */

function switchView(targetView) {
  if (state.activeView === targetView) return;
  state.activeView = targetView;

  document.querySelectorAll('.view-section').forEach((sec) => {
    sec.classList.remove('active');
    sec.classList.add('hidden');
  });

  const nextSection = document.getElementById(`view-${targetView}`);
  if (nextSection) {
    nextSection.classList.remove('hidden');
    // Force reflow so fade-slide animation replays cleanly
    void nextSection.offsetWidth;
    nextSection.classList.add('active');
  }

  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === targetView);
  });

  if (targetView === 'history') renderHistoryView();
  if (targetView === 'menu') renderMenuManageGrid();
  if (targetView === 'pos') renderMenuCatalog();
  if (targetView === 'summary') renderSummaryView();
  if (targetView === 'settings') renderSettingsView();

  refreshIcons();
}

/* ---------- Rendering: KPIs ---------- */

function renderKPIs() {
  const summary = getDailySummary();
  const revTarget = state.settings.revenueTarget || DAILY_REVENUE_TARGET;
  const orderTarget = state.settings.orderTarget || DAILY_ORDER_TARGET;
  const revPct = Math.min(100, Math.round((summary.totalRevenue / revTarget) * 100));
  const trxPct = Math.min(100, Math.round((summary.totalTransactions / orderTarget) * 100));
  const activeMenuCount = state.menuItems.filter((item) => item.stock > 0).length;
  const itemsPct = Math.min(100, summary.totalItemsSold * 5);

  document.getElementById('kpi-revenue').textContent = formatRupiah(summary.totalRevenue);
  document.getElementById('kpi-revenue-pct').textContent = `${revPct}%`;
  document.getElementById('kpi-revenue-bar').style.width = `${revPct}%`;
  document.getElementById('kpi-transactions').textContent = String(summary.totalTransactions);
  document.getElementById('kpi-avg-order').textContent = formatRupiah(summary.avgOrder);
  document.getElementById('kpi-transactions-bar').style.width = `${trxPct}%`;

  document.getElementById('kpi-items-sold').textContent = `${summary.totalItemsSold} pcs`;
  document.getElementById('kpi-active-menus').textContent = `${activeMenuCount} menu aktif`;
  document.getElementById('kpi-items-bar').style.width = `${itemsPct}%`;

  // History View KPIs
  document.getElementById('history-kpi-revenue').textContent = formatRupiah(summary.totalRevenue);
  document.getElementById('history-kpi-count').textContent = `${summary.totalTransactions} transaksi`;
  document.getElementById('history-kpi-cash-ratio').textContent = `Tunai ${summary.cashCount} • Non-Tunai ${summary.nonCashCount}`;
}

/* ---------- Rendering: Menu Catalog ---------- */

function getFilteredMenu() {
  const query = state.searchQuery.trim().toLowerCase();
  return state.menuItems.filter((item) => {
    const matchCategory = state.selectedCategory === 'Semua' || item.category === state.selectedCategory;
    const matchQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });
}

function renderMenuCatalog() {
  const grid = document.getElementById('menu-grid');
  const emptyState = document.getElementById('menu-empty-state');
  const countLabel = document.getElementById('menu-result-count');
  const items = getFilteredMenu();

  countLabel.textContent = `Menampilkan ${items.length} menu`;

  if (items.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    refreshIcons();
    return;
  }

  emptyState.classList.add('hidden');

  // Smart diffing: collect currently rendered menu IDs in order
  const currentCards = Array.from(grid.querySelectorAll('[data-menu-id]'));
  const currentIds = currentCards.map((c) => c.dataset.menuId);
  const newIds = items.map((i) => i.id);

  // If same set and order, skip full re-render (surgical updates handle cart state)
  const sameLayout = currentIds.length === newIds.length && currentIds.every((id, i) => id === newIds[i]);

  if (sameLayout) {
    // Nothing to re-render structurally — surgical updates already handled cart state
    refreshIcons();
    return;
  }

  // Full re-render only when filter/search changes the visible set
  grid.innerHTML = items
    .map((item, idx) => {
      const isOut = item.stock <= 0;
      const isLow = item.stock > 0 && item.stock <= 5;
      const stockLabel = isOut ? 'Habis' : `Stok ${item.stock}`;
      const stockClass = isOut ? 'badge-coral' : isLow ? 'badge-dark' : 'badge-white-outline';
      const inCart = state.cart.find((c) => c.id === item.id);
      const qtyInCart = inCart ? inCart.qty : 0;

      return `
        <article class="menu-card ${getCategoryClass(item.category)} ${isOut ? 'out-of-stock' : ''}" data-menu-id="${escapeHtml(item.id)}" style="animation-delay: ${Math.min(idx * 28, 220)}ms">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="pill-badge ${getCategoryBadgeClass(item.category)}">${escapeHtml(item.category)}</span>
              <span class="pill-badge menu-stock-badge ${stockClass}">${stockLabel}</span>
            </div>

            <div class="flex items-start gap-2.5">
              <div class="w-9 h-9 rounded-xl bg-white border border-ink flex items-center justify-center shrink-0">
                <i data-lucide="${escapeHtml(item.icon)}" class="w-4 h-4 text-ink"></i>
              </div>
              <div class="min-w-0">
                <h3 class="text-[13px] font-extrabold text-ink leading-snug">${escapeHtml(item.name)}</h3>
                <p class="text-[11px] text-muted mt-0.5 leading-relaxed line-clamp-2">${escapeHtml(item.desc)}</p>
              </div>
            </div>
          </div>

          <div class="mt-2 pt-2 border-t border-ink/10 flex items-center justify-between gap-2">
            <div>
              <p class="text-[10px] font-semibold uppercase tracking-wide text-muted">Harga</p>
              <p class="text-sm font-extrabold text-ink">${formatRupiah(item.price)}</p>
            </div>
            <div class="menu-action-area" data-prev-qty="${qtyInCart}">${buildActionMarkup(item)}</div>
          </div>
        </article>
      `;
    })
    .join('');

  refreshIcons();
}

/* ---------- Build Action Markup (shared helper) ---------- */

function buildActionMarkup(item) {
  const inCart = state.cart.find((c) => c.id === item.id);
  const qtyInCart = inCart ? inCart.qty : 0;
  const isOut = item.stock <= 0;

  if (isOut) {
    return `<button type="button" disabled class="btn-outline px-3 py-1.5 text-xs font-bold opacity-50 cursor-not-allowed">Habis</button>`;
  }
  if (qtyInCart > 0) {
    return `<div class="menu-qty-control inline-flex items-center gap-1.5 bg-white border border-ink rounded-full px-1 py-0.5">
               <button type="button" class="btn-dec-card w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center text-ink font-bold" data-id="${escapeHtml(item.id)}" aria-label="Kurangi ${escapeHtml(item.name)}">-</button>
               <span class="menu-qty-value min-w-[18px] text-center text-xs font-extrabold text-ink">${qtyInCart}</span>
               <button type="button" class="btn-add-cart w-6 h-6 rounded-full bg-coral text-white flex items-center justify-center font-bold hover:opacity-90" data-id="${escapeHtml(item.id)}" aria-label="Tambah ${escapeHtml(item.name)}">+</button>
             </div>`;
  }
  return `<button type="button" class="btn-add-cart btn-coral btn-tactile px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1" data-id="${escapeHtml(item.id)}">
               <i data-lucide="plus" class="w-3.5 h-3.5"></i>
               <span>Tambah</span>
             </button>`;
}

/* ---------- Surgical single-card update (no full re-render) ---------- */

function updateMenuCardUI(menuId) {
  const card = document.querySelector(`[data-menu-id="${CSS.escape(menuId)}"]`);
  if (!card) return;

  const item = state.menuItems.find((m) => m.id === menuId);
  if (!item) return;

  // Update stock badge
  const isOut = item.stock <= 0;
  const isLow = item.stock > 0 && item.stock <= 5;
  const stockLabel = isOut ? 'Habis' : `Stok ${item.stock}`;
  const stockClass = isOut ? 'badge-coral' : isLow ? 'badge-dark' : 'badge-white-outline';
  const stockBadge = card.querySelector('.menu-stock-badge');
  if (stockBadge) {
    stockBadge.textContent = stockLabel;
    stockBadge.className = `pill-badge menu-stock-badge ${stockClass}`;
  }

  // Update out-of-stock dim
  card.classList.toggle('out-of-stock', isOut);

  // Update action area
  const actionArea = card.querySelector('.menu-action-area');
  if (!actionArea) return;

  const inCart = state.cart.find((c) => c.id === menuId);
  const qtyInCart = inCart ? inCart.qty : 0;
  const prevQty = Number(actionArea.dataset.prevQty ?? 0);

  const newMarkup = buildActionMarkup(item);
  actionArea.innerHTML = newMarkup;
  actionArea.dataset.prevQty = qtyInCart;
  refreshIcons();

  // Animate feedback on the action area
  if (qtyInCart > prevQty) {
    // Added — bounce the qty badge or button
    const target = actionArea.querySelector('.menu-qty-value') || actionArea.querySelector('.btn-add-cart');
    if (target) {
      target.classList.remove('anim-qty-up');
      void target.offsetWidth;
      target.classList.add('anim-qty-up');
    }
    // Flash the card border green briefly
    card.classList.add('card-flash-add');
    setTimeout(() => card.classList.remove('card-flash-add'), 420);
  } else if (qtyInCart < prevQty && qtyInCart > 0) {
    // Decremented
    const target = actionArea.querySelector('.menu-qty-value');
    if (target) {
      target.classList.remove('anim-qty-down');
      void target.offsetWidth;
      target.classList.add('anim-qty-down');
    }
  } else if (qtyInCart === 0 && prevQty > 0) {
    // Removed from cart — subtle dim flash
    card.classList.add('card-flash-remove');
    setTimeout(() => card.classList.remove('card-flash-remove'), 350);
  }
}

function addToCart(menuId) {
  const product = state.menuItems.find((m) => m.id === menuId);
  if (!product) return;

  if (product.stock <= 0) {
    showToast(`${product.name} sedang habis stok.`, 'warning');
    return;
  }

  const existing = state.cart.find((c) => c.id === menuId);
  if (existing) {
    if (existing.qty >= product.stock) {
      showToast(`Stok maksimum ${product.name} (${product.stock}) sudah di keranjang.`, 'warning');
      return;
    }
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      qty: 1
    });
  }

  renderCart();
  updateMenuCardUI(menuId);
  showToast(`${product.name} ditambahkan ke keranjang.`, 'success');
}

function updateCartQty(menuId, delta) {
  const idx = state.cart.findIndex((c) => c.id === menuId);
  if (idx === -1) return;

  const product = state.menuItems.find((m) => m.id === menuId);
  const newQty = state.cart[idx].qty + delta;

  if (newQty <= 0) {
    const removedName = state.cart[idx].name;
    state.cart.splice(idx, 1);
    showToast(`${removedName} dihapus dari keranjang.`, 'info');
  } else if (product && newQty > product.stock) {
    showToast(`Stok ${product.name} tersisa ${product.stock}.`, 'warning');
    return;
  } else {
    state.cart[idx].qty = newQty;
  }

  renderCart();
  updateMenuCardUI(menuId);
}

function clearCart(silent = false) {
  if (state.cart.length === 0) {
    if (!silent) showToast('Keranjang sudah kosong.', 'info');
    return;
  }
  const clearedIds = state.cart.map((c) => c.id);
  state.cart = [];
  state.cashReceived = '';
  document.getElementById('cash-received-input').value = '';
  document.getElementById('cart-customer-name').value = '';
  renderCart();
  // Update only the cards that were in the cart
  clearedIds.forEach((id) => updateMenuCardUI(id));
  if (!silent) showToast('Keranjang pesanan dikosongkan.', 'info');
}

/* ---------- Rendering: Cart ---------- */

function renderCart() {
  const listEl = document.getElementById('cart-items-list');
  const emptyEl = document.getElementById('cart-empty-state');
  const countBadge = document.getElementById('cart-count-badge');
  const headerBadge = document.getElementById('header-cart-badge');

  const { subtotal, tax, total, totalQty } = getCartTotals();

  countBadge.textContent = `${totalQty} item`;
  if (totalQty > 0) {
    headerBadge.textContent = String(totalQty);
    headerBadge.classList.remove('hidden');
  } else {
    headerBadge.classList.add('hidden');
  }

  if (state.cart.length === 0) {
    listEl.innerHTML = '';
    emptyEl.classList.remove('hidden');
  } else {
    emptyEl.classList.add('hidden');
    listEl.innerHTML = state.cart
      .map(
        (item) => `
        <div class="rounded-2xl bg-white/5 border border-white/10 p-3 flex items-center justify-between gap-2.5">
          <div class="min-w-0 flex-1">
            <p class="text-xs font-bold text-white truncate">${escapeHtml(item.name)}</p>
            <p class="text-[11px] text-gray-400 mt-0.5">${formatRupiah(item.price)} × ${item.qty}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="text-xs font-extrabold text-yellow-pastel">${formatRupiah(item.price * item.qty)}</span>
            <div class="inline-flex items-center gap-1 bg-white/10 rounded-full p-0.5">
              <button type="button" class="cart-qty-btn w-6 h-6 rounded-full hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center" data-id="${escapeHtml(item.id)}" data-delta="-1" aria-label="Kurangi">-</button>
              <span class="min-w-[16px] text-center text-xs font-bold text-white">${item.qty}</span>
              <button type="button" class="cart-qty-btn w-6 h-6 rounded-full bg-coral text-white font-bold text-xs flex items-center justify-center hover:opacity-90" data-id="${escapeHtml(item.id)}" data-delta="1" aria-label="Tambah">+</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  document.getElementById('cart-subtotal').textContent = formatRupiah(subtotal);
  document.getElementById('cart-tax-amount').textContent = formatRupiah(tax);
  document.getElementById('cart-total').textContent = formatRupiah(total);

  renderPaymentSection(total);
  refreshIcons();
}

function renderPaymentSection(total) {
  const cashBox = document.getElementById('cash-payment-box');
  const nonCashBox = document.getElementById('noncash-payment-box');
  const changeLabel = document.getElementById('cash-change-label');
  const changeValue = document.getElementById('cash-change-value');
  const checkoutBtn = document.getElementById('btn-checkout');

  const isCash = state.paymentMethod === 'Tunai';
  cashBox.classList.toggle('hidden', !isCash);
  nonCashBox.classList.toggle('hidden', isCash);

  document.querySelectorAll('.payment-method-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.method === state.paymentMethod);
  });

  if (state.cart.length === 0) {
    changeLabel.textContent = 'Kembalian';
    changeValue.textContent = 'Rp 0';
    changeValue.className = 'text-sm font-extrabold text-yellow-pastel';
    checkoutBtn.disabled = true;
    return;
  }

  if (!isCash) {
    checkoutBtn.disabled = false;
    return;
  }

  const paid = Number(state.cashReceived) || 0;
  const diff = paid - total;

  if (paid === 0) {
    changeLabel.textContent = 'Kembalian';
    changeValue.textContent = 'Isi nominal';
    changeValue.className = 'text-xs font-bold text-gray-400';
    checkoutBtn.disabled = true;
  } else if (diff < 0) {
    changeLabel.textContent = 'Kurang bayar';
    changeValue.textContent = formatRupiah(Math.abs(diff));
    changeValue.className = 'text-sm font-extrabold text-coral';
    checkoutBtn.disabled = true;
  } else {
    changeLabel.textContent = 'Kembalian';
    changeValue.textContent = formatRupiah(diff);
    changeValue.className = 'text-sm font-extrabold text-yellow-pastel';
    checkoutBtn.disabled = false;
  }
}

/* ---------- Checkout & Receipt ---------- */

function processCheckout() {
  if (state.cart.length === 0) {
    showToast('Keranjang masih kosong.', 'warning');
    return;
  }

  const { subtotal, tax, total } = getCartTotals();
  const isCash = state.paymentMethod === 'Tunai';
  const paid = isCash ? Number(state.cashReceived) || 0 : total;

  if (isCash && paid < total) {
    showToast('Nominal uang tunai masih kurang dari total tagihan.', 'error');
    return;
  }

  const customerInput = document.getElementById('cart-customer-name').value.trim();
  const now = new Date();

  const transaction = {
    id: generateTransactionId(),
    dateIso: formatIsoDate(now),
    dateLabel: now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
    timeLabel: formatShortTime(now),
    cashier: state.cashierName,
    customer: customerInput || 'Walk-in',
    paymentMethod: state.paymentMethod,
    items: state.cart.map((item) => ({ ...item })),
    subtotal,
    tax,
    total,
    cashReceived: paid,
    change: isCash ? paid - total : 0
  };

  // Kurangi stok produk
  state.cart.forEach((cartItem) => {
    const prod = state.menuItems.find((m) => m.id === cartItem.id);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - cartItem.qty);
    }
  });

  state.transactions.unshift(transaction);
  state.lastReceiptId = transaction.id;

  // Reset keranjang setelah sukses
  const soldIds = transaction.items.map((i) => i.id);
  clearCart(true);
  renderKPIs();
  renderRecentTransactions();
  renderHistoryView();
  renderMenuManageGrid();
  // Stok berubah di multiple item — update semua kartu yang terdampak
  soldIds.forEach((id) => updateMenuCardUI(id));
  if (state.activeView === 'summary') renderSummaryView();

  openReceiptModal(transaction);
  showToast(`Transaksi ${transaction.id} berhasil (${formatRupiah(transaction.total)}).`, 'success');
}

function openReceiptModal(trx) {
  const modal = document.getElementById('receipt-modal');
  const content = document.getElementById('receipt-content');

  const itemsHtml = trx.items
    .map(
      (it) => `
      <div class="flex justify-between gap-2 py-1 text-xs">
        <div class="min-w-0">
          <p class="font-bold text-ink truncate">${escapeHtml(it.name)}</p>
          <p class="text-muted">${it.qty} × ${formatRupiah(it.price)}</p>
        </div>
        <span class="font-bold text-ink shrink-0">${formatRupiah(it.qty * it.price)}</span>
      </div>
    `
    )
    .join('');

  content.innerHTML = `
    <div class="text-center pb-3 border-b border-dashed border-ink/40">
      <p class="text-base font-extrabold tracking-tight text-ink">${escapeHtml(state.settings.storeName)}</p>
      <p class="text-[11px] text-muted mt-0.5">${escapeHtml(state.settings.storeAddress)} • Layanan Kasir POS</p>
      <p class="text-[11px] text-muted">Telp: ${escapeHtml(state.settings.storePhone)}</p>
    </div>

    <div class="py-3 border-b border-dashed border-ink/40 space-y-1 text-xs">
      <div class="flex justify-between">
        <span class="text-muted">No. Struk</span>
        <span class="font-bold text-ink">#${escapeHtml(trx.id)}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-muted">Tanggal</span>
        <span class="text-ink">${escapeHtml(trx.dateLabel)} • ${escapeHtml(trx.timeLabel)}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-muted">Kasir</span>
        <span class="text-ink">${escapeHtml(trx.cashier)}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-muted">Pelanggan</span>
        <span class="text-ink">${escapeHtml(trx.customer)}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-muted">Metode</span>
        <span class="font-bold text-ink">${escapeHtml(trx.paymentMethod)}</span>
      </div>
    </div>

    <div class="py-3 border-b border-dashed border-ink/40 space-y-1">
      ${itemsHtml}
    </div>

    <div class="py-3 space-y-1 text-xs">
      <div class="flex justify-between">
        <span class="text-muted">Subtotal</span>
        <span class="text-ink">${formatRupiah(trx.subtotal)}</span>
      </div>
      ${
        trx.tax > 0
          ? `<div class="flex justify-between">
               <span class="text-muted">Pajak PB1 (10%)</span>
               <span class="text-ink">${formatRupiah(trx.tax)}</span>
             </div>`
          : ''
      }
      <div class="flex justify-between text-sm font-extrabold text-ink pt-1 border-t border-ink/15">
        <span>TOTAL</span>
        <span>${formatRupiah(trx.total)}</span>
      </div>
      <div class="flex justify-between pt-1">
        <span class="text-muted">Bayar (${escapeHtml(trx.paymentMethod)})</span>
        <span class="text-ink">${formatRupiah(trx.cashReceived)}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-muted">Kembalian</span>
        <span class="font-bold text-ink">${formatRupiah(trx.change)}</span>
      </div>
    </div>

    <div class="pt-3 border-t border-dashed border-ink/40 text-center text-[11px] text-muted">
      <p class="font-bold text-ink">Terima kasih atas kunjungan Anda!</p>
      <p class="mt-0.5">Simpan struk ini sebagai bukti pembayaran.</p>
    </div>
  `;

  modal.classList.remove('hidden');
  refreshIcons();
}

function closeReceiptModal() {
  document.getElementById('receipt-modal').classList.add('hidden');
}

/* ---------- Rendering: Recent Transactions Preview (POS) ---------- */

function renderRecentTransactions() {
  const container = document.getElementById('recent-transactions-container');

  if (state.transactions.length === 0) {
    container.innerHTML = `
      <div class="py-9 px-4 text-center rounded-2xl bg-[#F8F9FA] border border-dashed border-ink/25">
        <div class="w-12 h-12 rounded-2xl bg-lavender-pastel border border-ink flex items-center justify-center mx-auto mb-3">
          <i data-lucide="inbox" class="w-6 h-6 text-ink"></i>
        </div>
        <h3 class="text-sm font-extrabold text-ink">Belum Ada Transaksi</h3>
        <p class="text-xs text-muted mt-1 max-w-xs mx-auto">
          Daftar riwayat masih kosong. Selesaikan transaksi pertama Anda untuk melihat rekap di sini.
        </p>
      </div>
    `;
    refreshIcons();
    return;
  }

  const latest = state.transactions.slice(0, 5);
  container.innerHTML = `
    <div class="divide-y divide-gray-100">
      ${latest
        .map((trx) => {
          const itemSummary = trx.items.map((i) => `${i.qty}× ${i.name}`).join(', ');
          return `
            <div class="py-3 flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-9 h-9 rounded-full bg-yellow-pastel border border-ink flex items-center justify-center text-[11px] font-extrabold text-ink shrink-0">
                  ${escapeHtml(trx.id.replace('KS-', ''))}
                </div>
                <div class="min-w-0">
                  <p class="text-sm font-bold text-ink truncate">
                    #${escapeHtml(trx.id)} • ${escapeHtml(trx.customer)}
                  </p>
                  <p class="text-xs text-muted truncate">${escapeHtml(itemSummary)}</p>
                </div>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <div class="text-right hidden sm:block">
                  <p class="text-sm font-extrabold text-ink">${formatRupiah(trx.total)}</p>
                  <p class="text-[11px] text-muted">${escapeHtml(trx.paymentMethod)} • ${escapeHtml(trx.timeLabel)}</p>
                </div>
                <button
                  type="button"
                  class="btn-open-receipt btn-outline btn-tactile px-3 py-1.5 text-[11px] font-bold"
                  data-id="${escapeHtml(trx.id)}"
                >
                  Struk
                </button>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
  refreshIcons();
}

/* ---------- Rendering: History View ---------- */

function renderHistoryView() {
  const wrapper = document.getElementById('history-table-wrapper');
  const tbody = document.getElementById('history-table-body');
  const emptyState = document.getElementById('history-empty-state');

  const query = state.historySearchQuery.trim().toLowerCase();
  const filtered = state.transactions.filter((trx) => {
    const matchMethod = state.historyMethodFilter === 'Semua' || trx.paymentMethod === state.historyMethodFilter;
    const itemText = trx.items.map((i) => i.name).join(' ').toLowerCase();
    const matchQuery =
      !query ||
      trx.id.toLowerCase().includes(query) ||
      trx.customer.toLowerCase().includes(query) ||
      itemText.includes(query);
    return matchMethod && matchQuery;
  });

  if (filtered.length === 0) {
    wrapper.classList.add('hidden');
    emptyState.classList.remove('hidden');
    tbody.innerHTML = '';
    refreshIcons();
    return;
  }

  emptyState.classList.add('hidden');
  wrapper.classList.remove('hidden');

  tbody.innerHTML = filtered
    .map((trx) => {
      const itemSummary = trx.items.map((i) => `${i.qty}× ${i.name}`).join(', ');
      const methodBadgeClass =
        trx.paymentMethod === 'Tunai'
          ? 'badge-kopi'
          : trx.paymentMethod === 'QRIS'
            ? 'badge-lavender'
            : 'badge-blue';

      return `
        <tr class="hover:bg-gray-50/80 transition-colors">
          <td class="py-3.5 pr-4 font-extrabold text-ink whitespace-nowrap">#${escapeHtml(trx.id)}</td>
          <td class="py-3.5 px-4 text-xs text-muted whitespace-nowrap">${escapeHtml(trx.timeLabel)}</td>
          <td class="py-3.5 px-4 font-semibold text-ink whitespace-nowrap">${escapeHtml(trx.customer)}</td>
          <td class="py-3.5 px-4 text-xs text-muted max-w-[260px] truncate" title="${escapeHtml(itemSummary)}">${escapeHtml(itemSummary)}</td>
          <td class="py-3.5 px-4 whitespace-nowrap">
            <span class="pill-badge ${methodBadgeClass}">${escapeHtml(trx.paymentMethod)}</span>
          </td>
          <td class="py-3.5 px-4 text-right font-extrabold text-ink whitespace-nowrap">${formatRupiah(trx.total)}</td>
          <td class="py-3.5 pl-4 text-right whitespace-nowrap">
            <button
              type="button"
              class="btn-open-receipt btn-outline btn-tactile px-3 py-1.5 text-xs font-bold"
              data-id="${escapeHtml(trx.id)}"
            >
              Lihat Struk
            </button>
          </td>
        </tr>
      `;
    })
    .join('');

  refreshIcons();
}

/* ---------- Rendering: Menu Management View ---------- */

function renderMenuManageGrid() {
  const grid = document.getElementById('menu-manage-grid');
  grid.innerHTML = state.menuItems
    .map((item) => {
      const maxRef = Math.max(item.initialStock || 20, item.stock, 1);
      const pct = Math.min(100, Math.round((item.stock / maxRef) * 100));
      const isOut = item.stock === 0;
      const isLow = item.stock > 0 && item.stock <= 5;

      return `
        <div class="menu-card ${getCategoryClass(item.category)}">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="pill-badge ${getCategoryBadgeClass(item.category)}">${escapeHtml(item.category)}</span>
              <span class="pill-badge ${isOut ? 'badge-coral' : isLow ? 'badge-dark' : 'badge-white-outline'}">
                ${isOut ? 'Habis' : isLow ? 'Menipis' : 'Tersedia'}
              </span>
            </div>

            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-xl bg-white border border-ink flex items-center justify-center shrink-0">
                <i data-lucide="${escapeHtml(item.icon)}" class="w-4 h-4 text-ink"></i>
              </div>
              <div class="min-w-0">
                <h3 class="text-sm font-extrabold text-ink truncate">${escapeHtml(item.name)}</h3>
                <p class="text-xs font-semibold text-ink/75">${formatRupiah(item.price)}</p>
              </div>
            </div>

            <div class="mt-2">
              <div class="flex justify-between text-[11px] font-bold text-ink/80 mb-1">
                <span>Sisa stok</span>
                <span>${item.stock} pcs</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${pct}%"></div>
              </div>
            </div>
          </div>

          <div class="mt-2 pt-2 border-t border-ink/10 flex items-center justify-between gap-2">
            <button
              type="button"
              class="btn-adjust-stock btn-outline btn-tactile px-3 py-1.5 text-xs font-bold"
              data-id="${escapeHtml(item.id)}"
              data-delta="-1"
            >
              -1 Stok
            </button>
            <button
              type="button"
              class="btn-adjust-stock btn-coral btn-tactile px-3 py-1.5 text-xs font-bold"
              data-id="${escapeHtml(item.id)}"
              data-delta="5"
            >
              +5 Stok
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  refreshIcons();
}

/* ---------- CSV Export ---------- */

function escapeCsvCell(value) {
  const str = String(value ?? '');
  return `"${str.replace(/"/g, '""')}"`;
}

function exportTransactionsCsv() {
  if (state.transactions.length === 0) {
    showToast('Belum ada transaksi untuk diekspor ke CSV.', 'warning');
    return;
  }

  const headers = [
    'ID Transaksi',
    'Tanggal',
    'Waktu',
    'Kasir',
    'Pelanggan',
    'Metode Pembayaran',
    'Detail Item',
    'Subtotal',
    'Pajak',
    'Total',
    'Uang Diterima',
    'Kembalian'
  ];

  const rows = state.transactions.map((trx) => {
    const itemsText = trx.items.map((i) => `${i.qty}x ${i.name}`).join('; ');
    return [
      trx.id,
      trx.dateIso,
      trx.timeLabel,
      trx.cashier,
      trx.customer,
      trx.paymentMethod,
      itemsText,
      trx.subtotal,
      trx.tax,
      trx.total,
      trx.cashReceived,
      trx.change
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  const csvContent = '\uFEFF' + [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `kopi-saji-transaksi-${formatIsoDate(new Date())}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast(`Berhasil mengekspor ${state.transactions.length} transaksi ke CSV.`, 'success');
}

/* ---------- Reset Shift ---------- */

function resetShiftData() {
  state.transactions = [];
  state.menuItems = cloneDefaultMenu();
  clearCart(true);
  renderAll();
  document.getElementById('confirm-reset-modal').classList.add('hidden');
  showToast('Data shift berhasil direset ke kondisi awal (Rp 0).', 'success');
}

/* ---------- Rendering: Summary View ---------- */

function renderSummaryView() {
  const summary = getDailySummary();
  const revTarget = state.settings.revenueTarget || DAILY_REVENUE_TARGET;

  // KPI strip
  document.getElementById('sum-revenue').textContent = formatRupiah(summary.totalRevenue);
  const revPct = Math.min(100, Math.round((summary.totalRevenue / revTarget) * 100));
  document.getElementById('sum-revenue-target').textContent = `${revPct}% dari target`;
  document.getElementById('sum-trx-count').textContent = String(summary.totalTransactions);
  document.getElementById('sum-avg-order').textContent = `Avg ${formatRupiah(summary.avgOrder)}`;
  document.getElementById('sum-items-sold').textContent = `${summary.totalItemsSold} pcs`;
  document.getElementById('sum-unique-menu').textContent = `${summary.uniqueMenuCount} varian menu`;
  document.getElementById('sum-cash-count').textContent = `Tunai ${summary.cashCount}`;
  document.getElementById('sum-noncash-count').textContent = `QRIS ${summary.qrisCount} • Debit ${summary.debitCount}`;

  // Category breakdown
  const catEl = document.getElementById('sum-category-breakdown');
  const categories = ['Kopi', 'Non-Kopi', 'Pastry'];
  const catColors = { 'Kopi': 'bg-yellow-pastel', 'Non-Kopi': 'bg-lavender-pastel', 'Pastry': 'bg-blue-pastel' };

  if (summary.totalRevenue === 0) {
    catEl.innerHTML = `<p class="text-sm text-muted text-center py-6">Belum ada data penjualan hari ini.</p>`;
  } else {
    catEl.innerHTML = categories.map((cat) => {
      const rev = summary.categoryRevenue[cat] || 0;
      const pct = summary.totalRevenue > 0 ? Math.round((rev / summary.totalRevenue) * 100) : 0;
      return `
        <div class="space-y-1">
          <div class="flex items-center justify-between text-xs font-semibold">
            <span class="text-ink">${escapeHtml(cat)}</span>
            <span class="text-muted">${formatRupiah(rev)} <span class="text-ink font-bold">(${pct}%)</span></span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${catColors[cat] ? '' : ''}" style="width: ${pct}%; background-color: ${cat === 'Kopi' ? 'var(--pastel-yellow)' : cat === 'Non-Kopi' ? 'var(--pastel-lavender)' : 'var(--pastel-blue)'}"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Payment breakdown
  const payEl = document.getElementById('sum-payment-breakdown');
  const methods = [
    { key: 'Tunai', count: summary.cashCount, color: 'var(--pastel-yellow)' },
    { key: 'QRIS', count: summary.qrisCount, color: 'var(--pastel-lavender)' },
    { key: 'Debit', count: summary.debitCount, color: 'var(--pastel-blue)' }
  ];

  if (summary.totalTransactions === 0) {
    payEl.innerHTML = `<p class="text-sm text-muted text-center py-6">Belum ada transaksi hari ini.</p>`;
  } else {
    payEl.innerHTML = methods.map((m) => {
      const pct = summary.totalTransactions > 0 ? Math.round((m.count / summary.totalTransactions) * 100) : 0;
      return `
        <div class="space-y-1">
          <div class="flex items-center justify-between text-xs font-semibold">
            <span class="text-ink">${escapeHtml(m.key)}</span>
            <span class="text-muted">${m.count} transaksi <span class="text-ink font-bold">(${pct}%)</span></span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct}%; background-color: ${m.color}"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Top 5 menu
  const topEl = document.getElementById('sum-top-menu');
  if (summary.topMenu.length === 0) {
    topEl.innerHTML = `<p class="text-sm text-muted text-center py-6">Belum ada menu yang terjual hari ini.</p>`;
  } else {
    const maxQty = summary.topMenu[0]?.qty || 1;
    topEl.innerHTML = summary.topMenu.map((item, idx) => {
      const pct = Math.round((item.qty / maxQty) * 100);
      const badgeClass = item.category === 'Kopi' ? 'badge-kopi' : item.category === 'Non-Kopi' ? 'badge-lavender' : 'badge-blue';
      return `
        <div class="flex items-center gap-3 py-2 ${idx < summary.topMenu.length - 1 ? 'border-b border-gray-100' : ''}">
          <span class="w-6 h-6 rounded-full bg-ink text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">${idx + 1}</span>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1">
              <span class="text-sm font-bold text-ink truncate">${escapeHtml(item.name)}</span>
              <span class="pill-badge ${badgeClass} shrink-0">${escapeHtml(item.category)}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>
          <div class="text-right shrink-0">
            <p class="text-sm font-extrabold text-ink">${item.qty} pcs</p>
            <p class="text-[11px] text-muted">${formatRupiah(item.revenue)}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  refreshIcons();
}

/* ---------- Rendering: Settings View ---------- */

function renderSettingsView() {
  document.getElementById('setting-store-name').value = state.settings.storeName;
  document.getElementById('setting-store-address').value = state.settings.storeAddress;
  document.getElementById('setting-store-phone').value = state.settings.storePhone;
  document.getElementById('setting-cashier-name').value = state.cashierName;
  document.getElementById('setting-tax-default').checked = state.settings.taxDefaultOn;
  document.getElementById('setting-revenue-target').value = state.settings.revenueTarget;
  document.getElementById('setting-order-target').value = state.settings.orderTarget;
  refreshIcons();
}

/* ---------- Save Settings ---------- */

function saveSettings() {
  const storeName = document.getElementById('setting-store-name').value.trim() || 'KOPI SAJI';
  const storeAddress = document.getElementById('setting-store-address').value.trim() || 'Jl. Kopi No. 27';
  const storePhone = document.getElementById('setting-store-phone').value.trim() || '0812-0000-0027';
  const cashierName = document.getElementById('setting-cashier-name').value.trim() || state.cashierName;
  const taxDefaultOn = document.getElementById('setting-tax-default').checked;
  const revenueTarget = Math.max(10000, Number(document.getElementById('setting-revenue-target').value) || DAILY_REVENUE_TARGET);
  const orderTarget = Math.max(1, Number(document.getElementById('setting-order-target').value) || DAILY_ORDER_TARGET);

  state.settings.storeName = storeName;
  state.settings.storeAddress = storeAddress;
  state.settings.storePhone = storePhone;
  state.settings.taxDefaultOn = taxDefaultOn;
  state.settings.revenueTarget = revenueTarget;
  state.settings.orderTarget = orderTarget;

  // Update cashier name if changed
  if (cashierName !== state.cashierName) {
    state.cashierName = cashierName;
    state.cashierHandle = makeHandle(cashierName);
    document.getElementById('user-display-name').textContent = state.cashierName;
    document.getElementById('user-display-handle').textContent = state.cashierHandle;
    document.getElementById('user-avatar-initials').textContent = getInitials(state.cashierName);
  }

  // Apply tax default to current cart if toggled on
  if (taxDefaultOn && !state.taxEnabled) {
    state.taxEnabled = true;
    document.getElementById('cart-tax-toggle').checked = true;
  }

  renderKPIs();
  showToast('Pengaturan berhasil disimpan.', 'success');
}

/* ---------- Master Render ---------- */

function renderAll() {
  renderKPIs();
  // Force full catalog re-render on renderAll (login, reset, add menu)
  const grid = document.getElementById('menu-grid');
  if (grid) grid.innerHTML = '';
  renderMenuCatalog();
  renderCart();
  renderRecentTransactions();
  renderHistoryView();
  renderMenuManageGrid();
  if (state.activeView === 'summary') renderSummaryView();
}

/* ---------- Event Listeners ---------- */

document.addEventListener('DOMContentLoaded', () => {
  refreshIcons();

  // ---- Nav Tooltip (fixed position, instant) ----
  const navTooltipEl = document.getElementById('nav-tooltip');
  let tooltipTimer = null;

  function showNavTooltip(el) {
    const label = el.getAttribute('data-tooltip');
    if (!label || !navTooltipEl) return;
    navTooltipEl.textContent = label;
    navTooltipEl.classList.remove('visible');

    const rect = el.getBoundingClientRect();
    const gap = 10;
    // Position: to the right of the button, vertically centered
    const top = rect.top + rect.height / 2;
    const left = rect.right + gap;

    navTooltipEl.style.left = `${left}px`;
    navTooltipEl.style.top = `${top}px`;
    navTooltipEl.style.transform = `translateY(-50%) translateX(-4px)`;

    // Force reflow then show
    void navTooltipEl.offsetWidth;
    navTooltipEl.style.transform = `translateY(-50%) translateX(0)`;
    navTooltipEl.classList.add('visible');
  }

  function hideNavTooltip() {
    if (navTooltipEl) navTooltipEl.classList.remove('visible');
  }

  document.querySelectorAll('[data-tooltip]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      clearTimeout(tooltipTimer);
      showNavTooltip(el);
    });
    el.addEventListener('mouseleave', () => {
      clearTimeout(tooltipTimer);
      tooltipTimer = setTimeout(hideNavTooltip, 80);
    });
    el.addEventListener('click', hideNavTooltip);
  });

  // Password show/hide
  const togglePwdBtn = document.getElementById('toggle-password');
  const pwdInput = document.getElementById('login-password');
  togglePwdBtn.addEventListener('click', () => {
    const isHidden = pwdInput.type === 'password';
    pwdInput.type = isHidden ? 'text' : 'password';
    togglePwdBtn.innerHTML = `<i data-lucide="${isHidden ? 'eye-off' : 'eye'}" class="w-4 h-4"></i>`;
    refreshIcons();
  });

  // Login Form Submit
  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    enterDashboard(username);
  });

  // One-click Demo Login Button
  document.getElementById('btn-demo-login').addEventListener('click', () => {
    enterDashboard('Kasir Demo');
  });

  // Logout Buttons (Desktop & Mobile)
  document.getElementById('btn-logout').addEventListener('click', logoutToLogin);
  document.getElementById('btn-logout-mobile').addEventListener('click', logoutToLogin);

  // Sidebar & Mobile Navigation
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Header shortcuts
  document.getElementById('header-cart-btn').addEventListener('click', () => {
    switchView('pos');
    document.getElementById('cart-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('btn-notif').addEventListener('click', () => {
    const summary = getDailySummary();
    showToast(
      `Shift aktif: ${summary.totalTransactions} transaksi • Omzet ${formatRupiah(summary.totalRevenue)}.`,
      'info'
    );
  });

  // Global Search
  const globalSearch = document.getElementById('global-search');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  globalSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
    if (state.activeView !== 'pos') switchView('pos');
    renderMenuCatalog();
  });

  clearSearchBtn.addEventListener('click', () => {
    globalSearch.value = '';
    state.searchQuery = '';
    clearSearchBtn.classList.add('hidden');
    renderMenuCatalog();
    globalSearch.focus();
  });

  document.getElementById('btn-reset-search').addEventListener('click', () => {
    state.searchQuery = '';
    state.selectedCategory = 'Semua';
    globalSearch.value = '';
    clearSearchBtn.classList.add('hidden');
    document.querySelectorAll('.category-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.category === 'Semua');
    });
    renderMenuCatalog();
  });

  // Category Filter Pills
  document.getElementById('category-filters').addEventListener('click', (e) => {
    const pill = e.target.closest('.category-pill');
    if (!pill) return;
    state.selectedCategory = pill.dataset.category;
    document.querySelectorAll('.category-pill').forEach((p) => {
      p.classList.toggle('active', p === pill);
    });
    renderMenuCatalog();
  });

  // Menu Catalog Delegation
  document.getElementById('menu-grid').addEventListener('click', (e) => {
    const addBtn = e.target.closest('.btn-add-cart');
    if (addBtn) {
      addToCart(addBtn.dataset.id);
      return;
    }
    const decBtn = e.target.closest('.btn-dec-card');
    if (decBtn) {
      updateCartQty(decBtn.dataset.id, -1);
    }
  });

  // Cart Items Qty Delegation
  document.getElementById('cart-items-list').addEventListener('click', (e) => {
    const btn = e.target.closest('.cart-qty-btn');
    if (!btn) return;
    updateCartQty(btn.dataset.id, Number(btn.dataset.delta));
  });

  // Clear Cart
  document.getElementById('btn-clear-cart').addEventListener('click', () => clearCart(false));

  // Tax Toggle
  document.getElementById('cart-tax-toggle').addEventListener('change', (e) => {
    state.taxEnabled = e.target.checked;
    renderCart();
  });

  // Payment Method Selector
  document.querySelectorAll('.payment-method-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paymentMethod = btn.dataset.method;
      renderCart();
    });
  });

  // Cash Input
  const cashInput = document.getElementById('cash-received-input');
  cashInput.addEventListener('input', (e) => {
    state.cashReceived = e.target.value;
    renderPaymentSection(getCartTotals().total);
  });

  // Quick Cash Buttons
  document.querySelectorAll('.quick-cash-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const { total } = getCartTotals();
      const val = btn.dataset.cash === 'exact' ? total : Number(btn.dataset.cash);
      state.cashReceived = String(val);
      cashInput.value = val > 0 ? String(val) : '';
      renderPaymentSection(total);
    });
  });

  // Checkout
  document.getElementById('btn-checkout').addEventListener('click', processCheckout);

  // Recent & History Links / CSV
  document.getElementById('btn-goto-history').addEventListener('click', () => switchView('history'));
  document.getElementById('btn-history-goto-pos').addEventListener('click', () => switchView('pos'));
  document.getElementById('btn-export-csv-pos').addEventListener('click', exportTransactionsCsv);
  document.getElementById('btn-export-csv-history').addEventListener('click', exportTransactionsCsv);

  // History Filters
  document.getElementById('history-method-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.history-method-btn');
    if (!btn) return;
    state.historyMethodFilter = btn.dataset.method;
    document.querySelectorAll('.history-method-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    renderHistoryView();
  });

  document.getElementById('history-search').addEventListener('input', (e) => {
    state.historySearchQuery = e.target.value;
    renderHistoryView();
  });

  // Reopen Receipt from Recent or History Table
  document.addEventListener('click', (e) => {
    const receiptBtn = e.target.closest('.btn-open-receipt');
    if (!receiptBtn) return;
    const trx = state.transactions.find((t) => t.id === receiptBtn.dataset.id);
    if (trx) openReceiptModal(trx);
  });

  // Receipt Modal Controls
  document.getElementById('btn-close-receipt').addEventListener('click', closeReceiptModal);
  document.getElementById('btn-new-transaction').addEventListener('click', closeReceiptModal);
  document.getElementById('btn-print-receipt').addEventListener('click', () => window.print());

  document.getElementById('receipt-modal').addEventListener('click', (e) => {
    if (e.target.id === 'receipt-modal') closeReceiptModal();
  });

  // Reset Shift Modal Controls
  document.getElementById('btn-reset-shift').addEventListener('click', () => {
    document.getElementById('confirm-reset-modal').classList.remove('hidden');
  });
  document.getElementById('btn-cancel-reset').addEventListener('click', () => {
    document.getElementById('confirm-reset-modal').classList.add('hidden');
  });
  document.getElementById('btn-confirm-reset').addEventListener('click', resetShiftData);
  document.getElementById('confirm-reset-modal').addEventListener('click', (e) => {
    if (e.target.id === 'confirm-reset-modal') {
      document.getElementById('confirm-reset-modal').classList.add('hidden');
    }
  });

  // Menu Management Stock Adjustments
  document.getElementById('menu-manage-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-adjust-stock');
    if (!btn) return;
    const prod = state.menuItems.find((m) => m.id === btn.dataset.id);
    if (!prod) return;

    const delta = Number(btn.dataset.delta);
    const updated = Math.max(0, prod.stock + delta);
    if (updated === prod.stock) return;

    prod.stock = updated;
    if (prod.stock > prod.initialStock) prod.initialStock = prod.stock;

    // Pastikan qty di keranjang tidak melebihi stok baru
    const cartItem = state.cart.find((c) => c.id === prod.id);
    if (cartItem && cartItem.qty > prod.stock) {
      if (prod.stock === 0) {
        state.cart = state.cart.filter((c) => c.id !== prod.id);
      } else {
        cartItem.qty = prod.stock;
      }
      renderCart();
    }

    renderMenuManageGrid();
    renderMenuCatalog();
    renderKPIs();
    showToast(`Stok ${prod.name} diperbarui menjadi ${prod.stock} pcs.`, 'info');
  });

  // Add New Menu Modal Controls
  const addMenuModal = document.getElementById('add-menu-modal');
  const closeAddMenu = () => addMenuModal.classList.add('hidden');

  document.getElementById('btn-open-add-menu').addEventListener('click', () => {
    addMenuModal.classList.remove('hidden');
    document.getElementById('new-menu-name').focus();
  });
  document.getElementById('btn-close-add-menu').addEventListener('click', closeAddMenu);
  document.getElementById('btn-cancel-add-menu').addEventListener('click', closeAddMenu);
  addMenuModal.addEventListener('click', (e) => {
    if (e.target.id === 'add-menu-modal') closeAddMenu();
  });

  document.getElementById('add-menu-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('new-menu-name').value.trim();
    const category = document.getElementById('new-menu-category').value;
    const price = Number(document.getElementById('new-menu-price').value);
    const stock = Number(document.getElementById('new-menu-stock').value);
    const desc =
      document.getElementById('new-menu-desc').value.trim() ||
      `Menu ${category.toLowerCase()} segar pilihan barista`;

    if (!name || price < 1000 || stock < 1) {
      showToast('Periksa kembali nama, harga (min Rp 1.000), dan stok menu.', 'warning');
      return;
    }

    const newItem = {
      id: 'm' + Date.now(),
      name,
      category,
      price,
      stock,
      initialStock: stock,
      icon: getIconForCategory(category),
      desc
    };

    state.menuItems.unshift(newItem);
    e.target.reset();
    document.getElementById('new-menu-stock').value = '20';
    closeAddMenu();
    renderAll();
    showToast(`Menu "${name}" berhasil ditambahkan ke katalog.`, 'success');
  });

  // Save Settings Button
  document.getElementById('btn-save-settings').addEventListener('click', saveSettings);

  // Reset from Settings page
  document.getElementById('btn-open-reset-settings').addEventListener('click', () => {
    document.getElementById('confirm-reset-modal').classList.remove('hidden');
  });

  // Export CSV from Summary view
  document.getElementById('btn-export-csv-summary').addEventListener('click', exportTransactionsCsv);
});
