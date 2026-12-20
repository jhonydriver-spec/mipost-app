import './style.css';
import { supabase } from './supabase.js';

// Cambia a false cuando ya tengas usuarios reales y quieras ocultar los de ejemplo
const SHOW_DEMO_POSTS = true;

const THEMES = [
  { id: 'crema', label: 'Crema Clásico' },
  { id: 'noche', label: 'Noche Cálida' },
  { id: 'salvia', label: 'Bosque Salvia' },
  { id: 'indigo', label: 'Medianoche Índigo' },
  { id: 'durazno', label: 'Atardecer Durazno' },
  { id: 'lavanda', label: 'Lavanda' },
  { id: 'espresso', label: 'Café Espresso' },
  { id: 'oceano', label: 'Océano Nórdico' }
];

const ACCENTS = ['#E45735', '#2A6F5B', '#D98A1F', '#3B6E8C', '#C83E6B', '#6D4AFF', '#1F9D8B', '#B84A27'];

const CARD_STYLES = [
  '',
  'paper-cream',
  'paper-sage',
  'linear-gradient(135deg,#E07A18,#F2994A)',
  'linear-gradient(135deg,#2A6F5B,#52B788)',
  'linear-gradient(135deg,#3B6E8C,#6CA6CD)',
  'linear-gradient(135deg,#6D4AFF,#C83E6B)',
  'linear-gradient(135deg,#1F1B18,#594A42)'
];

const CATEGORIES = ['Todos', 'Ofertas', 'Almacén', 'Ropería', 'Bazar', 'Frutas y Verduras', 'Lácteos', 'Bebidas', 'Carne', 'Panadería', 'Limpieza y Hogar', 'Electrónica', 'Otros'];



const minutesAgo = (m) => new Date(Date.now() - m * 60000).toISOString();

const DEMO_PROFILES = [
  { id: 'demo-sofia', username: 'sofia_b', full_name: 'Sofía Benítez', initials: 'SB', color: '#E45735', workplace: 'Panadería Masa Madre', status_text: 'Desayuno de croissants recién salidos', place_now: 'Café del Centro', status_at: minutesAgo(18) },
  { id: 'demo-valen', username: 'valen_nunez', full_name: 'Valentina Núñez', initials: 'VN', color: '#2A6F5B', workplace: 'Librería El Lector Sur', status_text: 'Mate cocido tibio detrás del mostrador', place_now: 'Barrio Las Mercedes', status_at: minutesAgo(45) },
  { id: 'demo-marcos', username: 'marcos_v', full_name: 'Marcos Villalba', initials: 'MV', color: '#3B6E8C', workplace: 'Estudio Creativo Nexo', status_text: 'Almorzando con Sofía y el equipo', place_now: 'Bistró Villa Morra', status_at: minutesAgo(95) },
  { id: 'demo-lucia', username: 'lucia_c', full_name: 'Lucía Cáceres', initials: 'LC', color: '#6D4AFF', workplace: 'Emprendimiento Cerámica Viva', status_text: 'Armando mesa para la feria', place_now: 'Feria del Parque', status_at: minutesAgo(260) },
  { id: 'demo-tomas', username: 'tomas_g', full_name: 'Tomás Galeano', initials: 'TG', color: '#D98A1F', workplace: 'Arquitectura Taller Sur', status_text: 'Revisando planos frente al lago', place_now: 'San Bernardino', status_at: minutesAgo(390) }
];

const DEMO_POSTS = [
  {
    id: 'demo-post-1',
    user_id: 'demo-sofia',
    profiles: DEMO_PROFILES[0],
    content: 'Salió la primera tanda de croissants de manteca y nos sentamos diez minutos en la vereda a desayunar tranquilos antes de abrir la panadería.',
    place: 'Café del Centro',
    ate_with: 'Desayunando con Marcos y Lucía',
    workplace: 'Panadería Masa Madre',
    category: 'Café',
    image_url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
    card_style: '',
    created_at: minutesAgo(24),
    base_likes: 4,
    demo_comments: [
      { username: 'marcos_v', content: 'Los mejores croissants del centro, sin discusión.' },
      { username: 'valen_nunez', content: 'Guárdame dos para la tarde por favor.' }
    ]
  },
  {
    id: 'demo-post-2',
    user_id: 'demo-valen',
    profiles: DEMO_PROFILES[1],
    content: 'Mañana de lluvia suave, olor a libros recién desempaquetados en la vidriera y un termo de mate cocido tibio detrás del mostrador.',
    place: 'Barrio Las Mercedes',
    ate_with: 'Merienda con lectores habituales',
    workplace: 'Librería El Lector Sur',
    category: 'Trabajo',
    image_url: '',
    card_style: 'paper-cream',
    created_at: minutesAgo(62),
    base_likes: 3,
    demo_comments: [
      { username: 'lucia_c', content: 'Qué plan perfecto para este clima.' }
    ]
  },
  {
    id: 'demo-post-3',
    user_id: 'demo-marcos',
    profiles: DEMO_PROFILES[2],
    content: 'Pausa del mediodía después de cerrar el diseño de la campaña. Menú ejecutivo impecable y sobremesa larga.',
    place: 'Bistró Villa Morra',
    ate_with: 'Almorzando con Sofía y el equipo',
    workplace: 'Estudio Creativo Nexo',
    category: 'Comida',
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
    card_style: '',
    created_at: minutesAgo(125),
    base_likes: 6,
    demo_comments: [
      { username: 'sofia_b', content: 'Repetimos la semana que viene.' }
    ]
  },
  {
    id: 'demo-post-4',
    user_id: 'demo-lucia',
    profiles: DEMO_PROFILES[3],
    content: 'Después de una jornada intensa en el taller, caminar por la Costanera mirando caer el sol naranja te reinicia la semana entera.',
    place: 'Costanera',
    ate_with: 'Café frío con Fer',
    workplace: 'Emprendimiento Cerámica Viva',
    category: 'Salida',
    image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    card_style: '',
    created_at: minutesAgo(290),
    base_likes: 5,
    demo_comments: []
  },
  {
    id: 'demo-post-5',
    user_id: 'demo-tomas',
    profiles: DEMO_PROFILES[4],
    content: 'Escapada temprana a San Bernardino para revisar los planos de la galería frente al lago. A la noche cerramos con un asado familiar.',
    place: 'San Bernardino',
    ate_with: 'Cena familiar de fin de semana',
    workplace: 'Arquitectura Taller Sur',
    category: 'Viaje',
    image_url: '',
    card_style: 'linear-gradient(135deg,#E07A18,#F2994A)',
    created_at: minutesAgo(420),
    base_likes: 2,
    demo_comments: []
  }
];

let currentUser = null;
let currentProfile = null;
let activeFeed = 'foryou';
let activeCategory = 'Todos';
let realPosts = [];
let realProfiles = [];
let allMessages = [];
let followingIds = new Set();
let activeCommentPostId = null;
let activeChatPartner = null;
let messagesChannel = null;
let selectedCardStyle = '';
let isSignupMode = false;
let deferredPrompt = null;

// Estado local para posts/chats de ejemplo y guardados
const loadJSON = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
let demoLikes = new Set(loadJSON('post_demo_likes', []));
let demoFollows = new Set(loadJSON('post_demo_follows', ['demo-sofia', 'demo-valen']));
let savedPosts = new Set(loadJSON('post_saved', []));
let localDemoComments = loadJSON('post_demo_comments', {});
let localDemoMessages = loadJSON('post_demo_messages', {});

const saveLocalState = () => {
  localStorage.setItem('post_demo_likes', JSON.stringify([...demoLikes]));
  localStorage.setItem('post_demo_follows', JSON.stringify([...demoFollows]));
  localStorage.setItem('post_saved', JSON.stringify([...savedPosts]));
  localStorage.setItem('post_demo_comments', JSON.stringify(localDemoComments));
  localStorage.setItem('post_demo_messages', JSON.stringify(localDemoMessages));
};

const $ = (s) => document.querySelector(s);
const esc = (s = '') => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isVideoUrl = (url = '') => /\.(mp4|webm|mov|m4v|ogg)(\?|$)/i.test(url);
const formatGs = (n = 0) => `Gs. ${Number(n || 0).toLocaleString('es-PY')}`;
let cart = loadJSON('post_cart', []); // [{ post_id, store_id, store_name, whatsapp, title, price, qty }]
let activeStoreFilter = null; // null = todas las tiendas

function saveCart() {
  localStorage.setItem('post_cart', JSON.stringify(cart));
  renderCartFab();
}

function renderCartFab() {
  let fab = $('#cartFab');
  if (!fab) {
    fab = document.createElement('button');
    fab.id = 'cartFab';
    fab.className = 'cart-fab hidden';
    fab.type = 'button';
    fab.addEventListener('click', openCartModal);
    document.body.appendChild(fab);
  }
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  fab.classList.toggle('hidden', count === 0);
  fab.innerHTML = `🛒 ${count} · ${formatGs(total)}`;
}

function addToCart(postId) {
  const p = getAllPosts().find((x) => x.id === postId);
  if (!p) return;
  const store = p.profiles || {};
  const existing = cart.find((i) => i.post_id === postId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      post_id: p.id,
      store_id: p.user_id,
      store_name: store.store_name || store.full_name || 'Tienda',
      whatsapp: (store.whatsapp || '').replace(/\D/g, ''),
      title: (p.content || p.category || 'Producto').slice(0, 60),
      price: Number(p.price || 0),
      qty: 1
    });
  }
  saveCart();
}

function openCartModal() {
  let modal = $('#cartModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'cartModal';
    modal.className = 'modal hidden';
    modal.innerHTML = `
      <div class="modal-card">
        <div class="modal-head">
          <h2>Tu pedido</h2>
          <button type="button" class="icon-btn" data-close="cartModal">✕</button>
        </div>
        <div id="cartItemsList" style="display:flex;flex-direction:column;gap:8px;max-height:52vh;overflow-y:auto"></div>
        <div class="cart-total-box">
          <span>Total</span>
          <span id="cartTotalText">Gs. 0</span>
        </div>
        <button type="button" class="wa-btn" id="btnSendWhatsApp">Enviar pedido por WhatsApp</button>
      </div>`;
    document.body.appendChild(modal);
    $('#btnSendWhatsApp').addEventListener('click', sendCartByWhatsApp);
  }
  renderCartModal();
  openModal('cartModal');
}

function renderCartModal() {
  const list = $('#cartItemsList');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  $('#cartTotalText').textContent = formatGs(total);
  $('#btnSendWhatsApp').disabled = cart.length === 0;
  list.innerHTML = cart.length
    ? cart.map((i, idx) => `
        <div class="cart-item-row">
          <div style="min-width:0;flex:1">
            <strong style="display:block;font-size:14px">${esc(i.title)}</strong>
            <small class="muted">${esc(i.store_name)} · ${formatGs(i.price)}</small>
          </div>
          <div class="cart-qty-btns">
            <button type="button" class="btn-outline sm" data-cart-dec="${idx}">−</button>
            <strong>${i.qty}</strong>
            <button type="button" class="btn-outline sm" data-cart-inc="${idx}">+</button>
          </div>
        </div>`).join('')
    : '<div class="muted sm">Tu carrito está vacío.</div>';
}

function sendCartByWhatsApp() {
  if (!cart.length) return;
  const store = cart[0];
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const lines = cart.map((i) => `• ${i.qty}x ${i.title} (${formatGs(i.price * i.qty)})`).join('\n');
  const msg = `Hola ${store.store_name}, quiero hacer este pedido:\n\n${lines}\n\nTotal: ${formatGs(total)}`;
  const phone = store.whatsapp || '';
  const url = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`
    : `https://wa.me/?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}


function getAllPosts() {
  return SHOW_DEMO_POSTS ? [...realPosts, ...DEMO_POSTS] : realPosts;
}
function getAllProfiles() {
  return SHOW_DEMO_POSTS ? [...realProfiles, ...DEMO_PROFILES] : realProfiles;
}
function findProfileById(id) {
  return getAllProfiles().find((p) => p.id === id)
    || realPosts.find((p) => p.user_id === id)?.profiles
    || null;
}

function timeAgo(iso) {
  const diffMin = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (diffMin < 60) return `hace ${diffMin} min`;
  const h = Math.floor(diffMin / 60);
  if (h < 24) return `hace ${h} h`;
  return `hace ${Math.floor(h / 24)} d`;
}

function shortDate(iso) {
  return new Date(iso).toLocaleDateString('es', { day: 'numeric', month: 'short' });
}

function shortTime(iso) {
  return new Date(iso).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
}

function initialsOf(name = 'P') {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || 'P') + (parts[1]?.[0] || '')).toUpperCase();
}

function getVideoDuration(file) {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.onloadedmetadata = () => {
      URL.revokeObjectURL(video.src);
      resolve(video.duration);
    };
    video.onerror = () => {
      URL.revokeObjectURL(video.src);
      reject(new Error('No se pudo leer el video'));
    };
    video.src = URL.createObjectURL(file);
  });
}

function applySavedTheme() {
  const theme = localStorage.getItem('post_theme') || 'noche';
  const accent = localStorage.getItem('post_accent') || '#E45735';
  const texture = localStorage.getItem('post_texture') || 'liso';
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('data-texture', texture);
  document.documentElement.style.setProperty('--accent', accent);
  document.documentElement.style.setProperty('--accent-soft', `${accent}24`);
  $('#metaThemeColor')?.setAttribute('content', accent);
  if ($('#customAccent')) $('#customAccent').value = accent;
}

function initThemeControls() {
  $('#themeGrid').innerHTML = THEMES.map(
    (t) => `<button type="button" class="theme-opt" data-pick-theme="${t.id}">${t.label}</button>`
  ).join('');

  $('#accentGrid').innerHTML = ACCENTS.map(
    (c) => `<button type="button" class="swatch" style="background:${c}" data-pick-accent="${c}"></button>`
  ).join('');

  $('#cardColorPicker').innerHTML = CARD_STYLES.map((g, i) => {
    const bg = g === 'paper-cream' ? '#F5F1E8' : g === 'paper-sage' ? '#E9F2EC' : (g || 'var(--border)');
    return `<button type="button" class="swatch ${i === 0 ? 'active' : ''}" data-card-style="${g}" style="background:${bg}" title="${i === 0 ? 'Sin tarjeta' : 'Tarjeta editorial'}"></button>`;
  }).join('');

  document.addEventListener('click', (e) => {
    const addCartBtn = e.target.closest('[data-add-cart]');
    if (addCartBtn) return addToCart(addCartBtn.dataset.addCart);
  
    const incBtn = e.target.closest('[data-cart-inc]');
    if (incBtn) { cart[incBtn.dataset.cartInc].qty += 1; saveCart(); return renderCartModal(); }
  
    const decBtn = e.target.closest('[data-cart-dec]');
    if (decBtn) {
      const idx = Number(decBtn.dataset.cartDec);
      cart[idx].qty -= 1;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      saveCart();
      return renderCartModal();
    }
  
    const t = e.target.closest('[data-pick-theme]');
    if (t) { localStorage.setItem('post_theme', t.dataset.pickTheme); applySavedTheme(); }
    const a = e.target.closest('[data-pick-accent]');
    if (a) { localStorage.setItem('post_accent', a.dataset.pickAccent); applySavedTheme(); }
    const tx = e.target.closest('[data-texture]');
    if (tx) { localStorage.setItem('post_texture', tx.dataset.texture); applySavedTheme(); }
    const cs = e.target.closest('[data-card-style]');
    if (cs) {
      selectedCardStyle = cs.dataset.cardStyle;
      document.querySelectorAll('[data-card-style]').forEach((b) => b.classList.remove('active'));
      cs.classList.add('active');
    }
  });

  $('#customAccent')?.addEventListener('input', (e) => {
    localStorage.setItem('post_accent', e.target.value);
    applySavedTheme();
  });
}

function initMessagingUI() {
  // Botón 💬 en cabecera móvil
  const headerActions = $('.header-actions');
  if (headerActions && !$('#msgHeaderBtn')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'msgHeaderBtn';
    btn.className = 'icon-btn msg-btn-wrap';
    btn.title = 'Mensajes';
    btn.innerHTML = '💬<span id="msgBadgeMob" class="msg-badge hidden">0</span>';
    btn.addEventListener('click', () => openMessagesModal());
    const authBtn = $('#authHeaderBtn');
    headerActions.insertBefore(btn, authBtn || null);
  }

  // Botón 💬 Mensajes en barra lateral de escritorio
  const sideNav = $('.side-nav');
  if (sideNav && !$('#msgSideBtn')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'msgSideBtn';
    btn.className = 'nav-btn';
    btn.innerHTML = '💬 Mensajes <span id="msgBadgeDesk" class="msg-badge hidden">0</span>';
    btn.addEventListener('click', () => openMessagesModal());
    sideNav.appendChild(btn);
  }

  // Modal de mensajería privada
  if (!$('#messagesModal')) {
    const modal = document.createElement('div');
    modal.id = 'messagesModal';
    modal.className = 'modal hidden';
    modal.innerHTML = `
      <div class="modal-card msg-modal-card">
        <div class="modal-head" id="msgModalHead">
          <div class="row-inline">
            <button type="button" class="icon-btn hidden" id="btnChatBack" title="Volver">←</button>
            <h2 id="msgModalTitle">Mensajes</h2>
          </div>
          <button type="button" class="icon-btn" data-close="messagesModal">✕</button>
        </div>

        <div id="msgInboxView" style="display:flex;flex-direction:column;flex:1;min-height:0">
          <input id="msgSearchInput" type="search" placeholder="Buscar persona para chatear..." />
          <div id="msgInboxList" class="msg-inbox-list"></div>
        </div>

        <div id="msgChatView" class="chat-view-wrap hidden">
          <div id="chatThread" class="chat-thread"></div>
          <form id="chatForm" class="chat-input-bar">
            <input id="chatInput" type="text" placeholder="Escribe un mensaje..." autocomplete="off" required />
            <button type="submit" class="btn-primary sm">Enviar</button>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    $('#btnChatBack').addEventListener('click', () => {
      activeChatPartner = null;
      renderMessagesUI();
    });
    $('#msgSearchInput').addEventListener('input', () => renderMessagesUI());
    $('#chatForm').addEventListener('submit', handleSendMessage);
  }
}

function initPWA() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    $('#installBtnDesk')?.classList.remove('hidden');
    $('#installBtnMob')?.classList.remove('hidden');
  });
  const triggerInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
  };
  $('#installBtnDesk')?.addEventListener('click', triggerInstall);
  $('#installBtnMob')?.addEventListener('click', triggerInstall);
}

async function syncSession() {
  const { data: { session } } = await supabase.auth.getSession();
  currentUser = session?.user || null;
  currentProfile = null;
  followingIds = new Set();
  allMessages = [];

  if (messagesChannel) {
    supabase.removeChannel(messagesChannel);
    messagesChannel = null;
  }

  if (currentUser) {
    let { data: prof } = await supabase.from('profiles').select('*').eq('id', currentUser.id).maybeSingle();
    if (!prof) {
      const meta = currentUser.user_metadata || {};
      const fallbackUser = (meta.username || currentUser.email?.split('@')[0] || 'usuario')
        .toLowerCase().replace(/[^a-z0-9_]/g, '') + '_' + currentUser.id.slice(0, 4);
      const { data: created } = await supabase
        .from('profiles')
        .upsert({
          id: currentUser.id,
          username: fallbackUser,
          full_name: meta.full_name || 'Usuario',
          workplace: meta.workplace || ''
        })
        .select()
        .maybeSingle();
      prof = created;
    }
    currentProfile = prof;
    const { data: fol } = await supabase.from('follows').select('following_id').eq('follower_id', currentUser.id);
    followingIds = new Set((fol || []).map((f) => f.following_id));

    subscribeMessagesRealtime();
  }

  renderUserChrome();
  await loadAllData();
}

function subscribeMessagesRealtime() {
  if (!currentUser) return;
  messagesChannel = supabase
    .channel(`messages-${currentUser.id}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, async (payload) => {
      const row = payload.new || payload.old;
      if (!row) return;
      if (row.sender_id === currentUser.id || row.receiver_id === currentUser.id) {
        await loadMessages();
        if (activeChatPartner && !$('#messagesModal').classList.contains('hidden')) {
          await markConversationRead(activeChatPartner.id);
          renderMessagesUI(true);
        }
      }
    })
    .subscribe();
}

async function loadMessages() {
  if (!currentUser) {
    allMessages = [];
    updateUnreadBadges();
    return;
  }
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .or(`sender_id.eq.${currentUser.id},receiver_id.eq.${currentUser.id}`)
    .order('created_at', { ascending: true })
    .limit(300);

  if (!error) allMessages = data || [];
  updateUnreadBadges();
  if (!$('#messagesModal')?.classList.contains('hidden')) renderMessagesUI();
}

function updateUnreadBadges() {
  const unread = currentUser
    ? allMessages.filter((m) => m.receiver_id === currentUser.id && !m.read_at).length
    : 0;
  ['#msgBadgeMob', '#msgBadgeDesk'].forEach((sel) => {
    const el = $(sel);
    if (!el) return;
    el.textContent = unread > 99 ? '99+' : String(unread);
    el.classList.toggle('hidden', unread === 0);
  });
}

async function markConversationRead(partnerId) {
  if (!currentUser || !partnerId || partnerId.startsWith('demo-')) return;
  const hasUnread = allMessages.some((m) => m.sender_id === partnerId && m.receiver_id === currentUser.id && !m.read_at);
  if (!hasUnread) return;
  const now = new Date().toISOString();
  await supabase
    .from('messages')
    .update({ read_at: now })
    .eq('sender_id', partnerId)
    .eq('receiver_id', currentUser.id)
    .is('read_at', null);
  allMessages = allMessages.map((m) =>
    m.sender_id === partnerId && m.receiver_id === currentUser.id && !m.read_at
      ? { ...m, read_at: now }
      : m
  );
  updateUnreadBadges();
}

async function openMessagesModal(partnerId = null) {
  if (!currentUser) return openModal('authModal');
  activeChatPartner = partnerId ? findProfileById(partnerId) : null;
  openModal('messagesModal');
  await loadMessages();
  if (activeChatPartner) {
    await markConversationRead(activeChatPartner.id);
  }
  renderMessagesUI(true);
}

function getConversationMessages(partnerId) {
  if (partnerId.startsWith('demo-')) {
    return localDemoMessages[partnerId] || [];
  }
  return allMessages.filter(
    (m) => (m.sender_id === currentUser?.id && m.receiver_id === partnerId)
      || (m.sender_id === partnerId && m.receiver_id === currentUser?.id)
  );
}

function renderMessagesUI(scrollBottom = false) {
  const inboxView = $('#msgInboxView');
  const chatView = $('#msgChatView');
  const backBtn = $('#btnChatBack');
  const titleEl = $('#msgModalTitle');

  if (!activeChatPartner) {
    inboxView.classList.remove('hidden');
    chatView.classList.add('hidden');
    backBtn.classList.add('hidden');
    titleEl.textContent = 'Mensajes';

    const term = ($('#msgSearchInput')?.value || '').trim().toLowerCase();
    const others = getAllProfiles().filter((p) => p.id !== currentUser?.id);

    // Agrupar conversaciones con mensajes existentes
    const convMap = new Map();
    for (const m of allMessages) {
      const otherId = m.sender_id === currentUser?.id ? m.receiver_id : m.sender_id;
      const prev = convMap.get(otherId) || { last: null, unread: 0 };
      prev.last = m;
      if (m.receiver_id === currentUser?.id && !m.read_at) prev.unread += 1;
      convMap.set(otherId, prev);
    }
    if (SHOW_DEMO_POSTS) {
      for (const [demoId, list] of Object.entries(localDemoMessages)) {
        if (list.length) {
          convMap.set(demoId, { last: list[list.length - 1], unread: 0 });
        }
      }
    }

    const activeChats = [...convMap.entries()]
      .map(([id, info]) => ({ user: findProfileById(id) || { id, full_name: 'Usuario', username: 'post' }, ...info }))
      .filter((c) => !term || `${c.user.full_name} ${c.user.username}`.toLowerCase().includes(term))
      .sort((a, b) => new Date(b.last.created_at) - new Date(a.last.created_at));

    const newPeople = others
      .filter((u) => !convMap.has(u.id))
      .filter((u) => !term || `${u.full_name} ${u.username} ${u.workplace || ''}`.toLowerCase().includes(term));

    const rowHTML = (u, preview, timeText, unread = 0) => `
      <button type="button" class="chat-row" data-open-chat="${u.id}">
        <div class="avatar" style="width:38px;height:38px;font-size:13px;background:${u.color || 'var(--accent)'}">
          ${esc(u.initials || initialsOf(u.full_name))}
        </div>
        <div class="chat-row-body">
          <div class="chat-row-top">
            <strong>${esc(u.full_name)}</strong>
            ${timeText ? `<small>${timeText}</small>` : ''}
          </div>
          <div class="chat-row-preview">${esc(preview)}</div>
        </div>
        ${unread > 0 ? `<span class="unread-dot">${unread}</span>` : ''}
      </button>
    `;

    let html = '';
    if (activeChats.length) {
      html += `<div class="msg-section-title">Tus chats</div>`;
      html += activeChats.map((c) =>
        rowHTML(c.user, c.last.content, timeAgo(c.last.created_at), c.unread)
      ).join('');
    }
    if (newPeople.length) {
      html += `<div class="msg-section-title">Iniciar conversación</div>`;
      html += newPeople.map((u) =>
        rowHTML(u, `@${u.username}${u.workplace ? ` · ${u.workplace}` : ''}`, '', 0)
      ).join('');
    }
    if (!html) {
      html = '<div class="muted sm" style="padding:12px">No se encontraron personas para chatear.</div>';
    }
    $('#msgInboxList').innerHTML = html;
    return;
  }

  // Vista de conversación abierta
  inboxView.classList.add('hidden');
  chatView.classList.remove('hidden');
  backBtn.classList.remove('hidden');
  titleEl.textContent = activeChatPartner.full_name || `@${activeChatPartner.username}`;

  const msgs = getConversationMessages(activeChatPartner.id);
  const thread = $('#chatThread');
  thread.innerHTML = msgs.length
    ? msgs.map((m) => {
        const isMe = m.sender_id === currentUser?.id;
        return `
          <div class="msg-bubble ${isMe ? 'me' : 'them'}">
            <div>${esc(m.content)}</div>
            <div class="msg-meta">
              <span>${shortTime(m.created_at)}</span>
              ${isMe ? `<button type="button" class="msg-del-btn" data-delete-msg="${m.id}" title="Borrar mensaje">×</button>` : ''}
            </div>
          </div>`;
      }).join('')
    : `<div class="muted sm" style="text-align:center;margin:auto">Envía el primer mensaje a ${esc(activeChatPartner.full_name)}.</div>`;

  if (scrollBottom) {
    requestAnimationFrame(() => { thread.scrollTop = thread.scrollHeight; });
  }
}

async function handleSendMessage(e) {
  e.preventDefault();
  if (!currentUser || !activeChatPartner) return;
  const input = $('#chatInput');
  const content = input.value.trim();
  if (!content) return;
  input.value = '';

  if (activeChatPartner.id.startsWith('demo-')) {
    const id = activeChatPartner.id;
    const msg = {
      id: `dmsg-${Date.now()}`,
      sender_id: currentUser.id,
      receiver_id: id,
      content,
      created_at: new Date().toISOString()
    };
    localDemoMessages[id] = [...(localDemoMessages[id] || []), msg];
    saveLocalState();
    renderMessagesUI(true);
    return;
  }

  const { data, error } = await supabase
    .from('messages')
    .insert({ sender_id: currentUser.id, receiver_id: activeChatPartner.id, content })
    .select()
    .single();

  if (error) {
    alert('No se pudo enviar el mensaje: ' + error.message);
    return;
  }
  if (data && !allMessages.some((m) => m.id === data.id)) {
    allMessages.push(data);
  }
  renderMessagesUI(true);
}

async function deleteMessage(msgId) {
  if (!currentUser || !activeChatPartner) return;
  if (!confirm('¿Borrar este mensaje?')) return;

  if (activeChatPartner.id.startsWith('demo-')) {
    const id = activeChatPartner.id;
    localDemoMessages[id] = (localDemoMessages[id] || []).filter((m) => m.id !== msgId);
    saveLocalState();
    renderMessagesUI();
    return;
  }

  const { error } = await supabase
    .from('messages')
    .delete()
    .eq('id', msgId)
    .eq('sender_id', currentUser.id);
  if (error) return alert('Error al borrar mensaje: ' + error.message);

  allMessages = allMessages.filter((m) => m.id !== msgId);
  renderMessagesUI();
}

async function deletePost(postId) {
  if (!currentUser) return openModal('authModal');
  if (!confirm('¿Seguro que quieres borrar esta publicación?')) return;

  const target = realPosts.find((p) => p.id === postId);
  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', postId)
    .eq('user_id', currentUser.id);

  if (error) return alert('No se pudo borrar la publicación: ' + error.message);

  // Intentar limpiar también la foto/video de Storage si existe
  if (target?.image_url) {
    const marker = '/post-media/';
    const idx = target.image_url.indexOf(marker);
    if (idx !== -1) {
      const filePath = decodeURIComponent(target.image_url.slice(idx + marker.length).split('?')[0]);
      supabase.storage.from('post-media').remove([filePath]).catch(() => {});
    }
  }

  savedPosts.delete(postId);
  saveLocalState();
  await loadAllData();
}

async function deleteComment(commentId) {
  if (!currentUser) return openModal('authModal');
  if (!confirm('¿Borrar este comentario?')) return;

  const { error } = await supabase
    .from('comments')
    .delete()
    .eq('id', commentId);

  if (error) return alert('No se pudo borrar el comentario: ' + error.message);

  if (activeCommentPostId) await openComments(activeCommentPostId);
  await loadAllData();
}

function renderUserChrome() {
  const btn = $('#authHeaderBtn');
  const box = $('#sideUserBox');
  if (currentProfile) {
    btn.textContent = `@${currentProfile.username}`;
    btn.onclick = () => switchView('profile');
    box.innerHTML = `<strong>${esc(currentProfile.full_name)}</strong><div class="muted">@${esc(currentProfile.username)}</div>`;
  } else {
    btn.textContent = 'Entrar';
    btn.onclick = () => openModal('authModal');
    box.innerHTML = `<button class="btn-outline sm" id="sideLoginBtn">Entrar o registrarse</button>`;
    $('#sideLoginBtn')?.addEventListener('click', () => openModal('authModal'));
  }
}

$('#authToggle').addEventListener('click', () => {
  isSignupMode = !isSignupMode;
  $('#signupFields').classList.toggle('hidden', !isSignupMode);
  $('#authTitle').textContent = isSignupMode ? 'Crear cuenta en Post' : 'Entrar a Post';
  $('#authSubmit').textContent = isSignupMode ? 'Registrarse' : 'Entrar';
  $('#authToggle').textContent = isSignupMode ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate';
  $('#authError').textContent = '';
});

$('#authForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('#authError').textContent = '';
  const email = $('#authEmail').value.trim();
  const password = $('#authPass').value;

  if (isSignupMode) {
    const full_name = $('#authName').value.trim() || 'Usuario';
    const username = $('#authUser').value.trim() || email.split('@')[0];
    const workplace = $('#authWork').value.trim();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name, username, workplace } }
    });
    if (error) return ($('#authError').textContent = error.message);
  } else {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return ($('#authError').textContent = error.message);
  }
  closeModal('authModal');
  $('#authForm').reset();
  await syncSession();
});

async function loadAllData() {
  try {
    const [{ data: posts }, { data: profiles }] = await Promise.all([
      supabase
        .from('posts')
        .select('*, profiles:user_id(id, username, full_name, workplace), likes(user_id), comments(id)')
        .order('created_at', { ascending: false })
        .limit(50),
      supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(50)
    ]);
    realPosts = posts || [];
    realProfiles = profiles || [];
  } catch {
    realPosts = [];
    realProfiles = [];
  }

  await loadMessages();
  renderCircleBar();
  renderWidgets();
  renderFeed();
  renderDiscover($('#searchInput')?.value || '');
  renderProfile();
}

function renderCircleBar() {
  const profiles = getAllProfiles().filter((p) => p.id !== currentUser?.id && (p.status_text || p.workplace));
  const myInitials = currentProfile ? initialsOf(currentProfile.full_name) : 'P';

  $('#circleBar').innerHTML = `
    <div class="quick-box">
      <div class="quick-top">
        <div class="avatar" style="width:36px;height:36px;font-size:13px">${esc(myInitials)}</div>
        <button type="button" class="quick-trigger" data-quick-open="postText">¿A dónde fuiste hoy, con quién comiste?</button>
      </div>
      <div class="quick-shortcuts">
        <button type="button" class="quick-pill" data-quick-open="postPlace">📍 Lugar</button>
        <button type="button" class="quick-pill" data-quick-open="postAteWith">🍽️ Comida</button>
        <button type="button" class="quick-pill" data-quick-open="postWork">💼 Trabajo</button>
      </div>
    </div>

    <div class="circle-section">
      <div class="circle-head">
        <h3>Hoy en tu círculo</h3>
        <button type="button" id="btnQuickStatus">+ Actualizar estado</button>
      </div>
      <div class="circle-scroll">
        <div class="circle-card mine" id="myStatusCard">
          <div class="circle-card-top">
            <div class="circle-mini-av" style="background:var(--surface-2);color:var(--text)">+</div>
            <div>
              <strong>Tu estado</strong>
              <small>${currentProfile ? 'Editar' : 'Entrar'}</small>
            </div>
          </div>
          <div class="circle-note">${esc(currentProfile?.status_text || 'Cuenta dónde estás hoy')}</div>
        </div>
        ${profiles.map((p) => `
          <div class="circle-card" data-open-chat="${p.id}" style="cursor:pointer" title="Enviar mensaje a ${esc(p.full_name)}">
            <div class="circle-card-top">
              <div class="circle-mini-av" style="background:${p.color || 'var(--accent)'}">${esc(p.initials || initialsOf(p.full_name))}</div>
              <div>
                <strong>${esc((p.full_name || 'Usuario').split(' ')[0])}</strong>
                <small>${p.status_at ? timeAgo(p.status_at) : 'hoy'}</small>
              </div>
            </div>
            <div class="circle-place">📍 ${esc(p.place_now || p.workplace || 'En Post')}</div>
            <div class="circle-note">${esc(p.status_text || p.workplace || '')}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="cat-strip">
      ${CATEGORIES.map((c) => `
        <button type="button" class="cat-pill ${activeCategory === c ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>
      `).join('')}
    </div>
  `;

  const openStatus = () => {
    if (!currentUser) return openModal('authModal');
    $('#editName').value = currentProfile?.full_name || '';
    $('#editWork').value = currentProfile?.workplace || '';
    $('#editStatus').value = currentProfile?.status_text || '';
    $('#editBio').value = currentProfile?.bio || '';
    openModal('profileModal');
  };
  $('#btnQuickStatus')?.addEventListener('click', openStatus);
  $('#myStatusCard')?.addEventListener('click', openStatus);
}

function renderWidgets() {
  const posts = getAllPosts();
  const profiles = getAllProfiles();
  const places = [...new Set(posts.map((p) => p.place).filter(Boolean))].slice(0, 8);
  $('#trendingPlaces').innerHTML = places.length
    ? places.map((pl) => `<span class="tag place">📍 ${esc(pl)}</span>`).join('')
    : '<span class="muted sm">Aún sin lugares</span>';

  const others = profiles.filter((p) => p.id !== currentUser?.id).slice(0, 5);
  $('#suggestedUsers').innerHTML = others.map((u) => {
    const isFol = u.id.startsWith('demo-') ? demoFollows.has(u.id) : followingIds.has(u.id);
    return `
      <div class="suggested-row">
        <div>
          <strong>${esc(u.full_name)}</strong>
          <div class="muted sm">@${esc(u.username)}</div>
        </div>
        <div class="row-inline">
          <button class="btn-outline sm" data-open-chat="${u.id}" title="Mensaje">✉️</button>
          <button class="btn-outline sm" data-follow="${u.id}">${isFol ? 'Siguiendo' : 'Seguir'}</button>
        </div>
      </div>`;
  }).join('');
}

function getPostMeta(p) {
  const isDemo = p.id.startsWith('demo-');
  const likedByMe = isDemo
    ? demoLikes.has(p.id)
    : Boolean(currentUser && (p.likes || []).some((l) => l.user_id === currentUser.id));
  const likesCount = isDemo
    ? (p.base_likes || 0) + (demoLikes.has(p.id) ? 1 : 0)
    : (p.likes || []).length;
  const commentsCount = isDemo
    ? (p.demo_comments?.length || 0) + (localDemoComments[p.id]?.length || 0)
    : (p.comments || []).length;
  const isFollowing = p.user_id.startsWith('demo-') ? demoFollows.has(p.user_id) : followingIds.has(p.user_id);
  const isSaved = savedPosts.has(p.id);
  return { isDemo, likedByMe, likesCount, commentsCount, isFollowing, isSaved };
}

function postCardHTML(p) {
  const author = p.profiles || { full_name: 'Usuario', username: 'post' };
  const isMine = Boolean(currentUser && currentUser.id === p.user_id && !p.id.startsWith('demo-'));
  const { likedByMe, likesCount, commentsCount, isFollowing, isSaved } = getPostMeta(p);
  const avColor = author.color || 'var(--accent)';
  const avText = author.initials || initialsOf(author.full_name);
  const stampDate = shortDate(p.created_at);

  const isEditorial = Boolean(p.card_style && !p.image_url);
  const isPaper = p.card_style === 'paper-cream' || p.card_style === 'paper-sage';
  const editorialClass = isPaper ? `editorial-card ${p.card_style}` : 'editorial-card';
  const editorialInline = !isPaper && isEditorial ? `style="background:${esc(p.card_style)};color:#fff"` : '';

  return `
    <article class="card">
      <div class="post-head">
        <div class="author">
          <div class="avatar" style="background:${avColor}">${esc(avText)}</div>
          <div class="author-meta">
            <div class="author-name-row">
              <strong>${esc(author.full_name)}</strong>
              <span>@${esc(author.username)}</span>
            </div>
            <div class="author-sub">
              ${author.workplace ? `💼 ${esc(author.workplace)} · ` : ''}${timeAgo(p.created_at)}
            </div>
          </div>
        </div>
        ${isMine
          ? `<button class="btn-outline sm btn-danger-ghost" data-delete-post="${p.id}" title="Borrar publicación">🗑️</button>`
          : `<div class="row-inline" style="flex-shrink:0">
              <button class="btn-outline sm" data-open-chat="${p.user_id}" title="Enviar mensaje">✉️</button>
              <button class="btn-outline sm" data-follow="${p.user_id}">${isFollowing ? 'Siguiendo' : 'Seguir'}</button>
            </div>`
        }
      </div>

      ${(p.place || p.ate_with || p.workplace || p.category) ? `
        <div class="checkin-block">
          ${p.place ? `<div class="checkin-row"><span>📍 ${esc(p.place)}</span></div>` : ''}
          ${p.ate_with ? `<div class="checkin-row"><span>🍽️ ${esc(p.ate_with)}</span></div>` : ''}
          <div class="checkin-row muted-row">
            ${p.workplace ? `<span>💼 ${esc(p.workplace)}</span>` : ''}
            ${p.category ? `<span class="hash-pill">#${esc(p.category)}</span>` : ''}
          </div>
        </div>
      ` : ''}

      ${isEditorial ? `
        <div class="${editorialClass}" ${editorialInline}>
          <div class="editorial-top">
            <span>${esc(p.category || 'Post')}</span>
            <span>${stampDate}</span>
          </div>
          <p class="editorial-quote">“${esc(p.content)}”</p>
          <div class="editorial-sign">— ${esc(author.full_name)}</div>
        </div>
      ` : ''}

      ${p.image_url ? `
        <div class="media-wrap">
          ${isVideoUrl(p.image_url)
            ? `<video class="post-video" src="${esc(p.image_url)}" controls playsinline preload="metadata"></video>`
            : `<img class="post-img" src="${esc(p.image_url)}" alt="Foto del post" loading="lazy" />`}
          ${p.place ? `<span class="media-stamp">📍 ${esc(p.place)} · ${stampDate}</span>` : ''}
          ${p.category ? `<span class="media-cat">${esc(p.category)}</span>` : ''}
        </div>
      ` : ''}

      ${!isEditorial && p.content ? `<p class="post-text">${esc(p.content)}</p>` : ''}

      <div class="post-actions">
        <div class="act-group">
          <button class="act-btn ${likedByMe ? 'liked' : ''}" data-like="${p.id}">♥ ${likesCount}</button>
          <button class="act-btn" data-comments="${p.id}">💬 ${commentsCount}</button>
        </div>
        <div class="act-group">
          <button class="act-btn ${isSaved ? 'saved' : ''}" data-save="${p.id}" title="Guardar">${isSaved ? '★' : '☆'}</button>
          <button class="act-btn" data-share="${p.id}" title="Compartir">↗</button>
        </div>
      </div>
      ${p.price > 0 ? `
      <div class="store-price-row">
        <span class="price-tag">${formatGs(p.price)}</span>
        <span class="stock-tag">${(p.stock ?? 0) > 0 ? `Stock: ${p.stock}` : 'Agotado'}</span>
        <button type="button" class="btn-add-cart" data-add-cart="${p.id}" ${(p.stock ?? 0) <= 0 ? 'disabled' : ''}>
          🛒 Agregar
        </button>
      </div>
    ` : ''}

    </article>`;
}

function renderFeed() {
  let list = getAllPosts();
  if (activeFeed === 'following') {
    list = list.filter((p) => {
      if (p.user_id === currentUser?.id) return true;
      return p.user_id.startsWith('demo-') ? demoFollows.has(p.user_id) : followingIds.has(p.user_id);
    });
  }
  if (activeCategory !== 'Todos') {
    list = list.filter((p) => p.category === activeCategory);
  }

  $('#feedContainer').innerHTML = list.length
    ? list.map(postCardHTML).join('')
    : `<div class="card muted">No hay publicaciones en esta vista todavía.</div>`;
}

function renderDiscover(q = '') {
  const term = q.trim().toLowerCase();
  const all = getAllPosts();
  const filtered = term
    ? all.filter((p) =>
        [p.content, p.place, p.ate_with, p.workplace, p.category, p.profiles?.username, p.profiles?.full_name]
          .filter(Boolean).join(' ').toLowerCase().includes(term)
      )
    : all;
  $('#discoverResults').innerHTML = filtered.length
    ? filtered.map(postCardHTML).join('')
    : '<div class="card muted">No se encontraron resultados.</div>';
}

function renderProfile() {
  const el = $('#profileContainer');
  if (!currentProfile) {
    el.innerHTML = `<div class="card"><p class="muted" style="margin-bottom:12px">Inicia sesión para ver tu perfil y publicar tu día a día.</p><button class="btn-primary" data-open="auth">Entrar o registrarse</button></div>`;
    return;
  }
  const myPosts = realPosts.filter((p) => p.user_id === currentUser.id);
  const mySaved = getAllPosts().filter((p) => savedPosts.has(p.id));
  el.innerHTML = `
    <div class="card" style="margin-bottom:16px">
      <div class="post-head">
        <div class="author">
          <div class="avatar">${esc(initialsOf(currentProfile.full_name))}</div>
          <div class="author-meta">
            <strong>${esc(currentProfile.full_name)}</strong>
            <div class="author-sub">@${esc(currentProfile.username)}</div>
          </div>
        </div>
        <div class="row-inline">
          <button class="btn-outline sm" id="btnEditProfile">Editar</button>
          <button class="btn-outline sm" id="btnLogout">Salir</button>
        </div>
      </div>
      ${currentProfile.bio ? `<p class="post-text">${esc(currentProfile.bio)}</p>` : ''}
      <div class="checkins">
        ${currentProfile.workplace ? `<span class="tag work">💼 ${esc(currentProfile.workplace)}</span>` : ''}
        ${currentProfile.status_text ? `<span class="tag cat">✨ ${esc(currentProfile.status_text)}</span>` : ''}
      </div>
    </div>
    <h3 style="font-family:'Fraunces',serif;margin:0 0 10px 4px">Tus publicaciones (${myPosts.length})</h3>
    <div class="feed-list" style="margin-bottom:20px">
      ${myPosts.length ? myPosts.map(postCardHTML).join('') : '<div class="card muted">Aún no publicaste nada. ¡Toca + para tu primer Post!</div>'}
    </div>
    ${mySaved.length ? `
      <h3 style="font-family:'Fraunces',serif;margin:0 0 10px 4px">Guardados (${mySaved.length})</h3>
      <div class="feed-list">${mySaved.map(postCardHTML).join('')}</div>
    ` : ''}
  `;

  $('#btnLogout').addEventListener('click', async () => {
    await supabase.auth.signOut();
    await syncSession();
  });
  $('#btnEditProfile').addEventListener('click', () => {
    $('#editName').value = currentProfile.full_name || '';
    $('#editWork').value = currentProfile.workplace || '';
    $('#editStatus').value = currentProfile.status_text || '';
    $('#editBio').value = currentProfile.bio || '';
    openModal('profileModal');
  });
}

$('#btnUseMyWork').addEventListener('click', () => {
  if (currentProfile?.workplace) $('#postWork').value = currentProfile.workplace;
});

$('#postImageInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return ($('#fileName').textContent = 'O elige una tarjeta de color');

  if (file.type.startsWith('video/')) {
    if (file.size > 45 * 1024 * 1024) {
      alert('El video es muy pesado (máximo 45 MB).');
      e.target.value = '';
      return ($('#fileName').textContent = 'O elige una tarjeta de color');
    }
    try {
      const dur = await getVideoDuration(file);
      if (dur > 30.5) {
        alert(`El video dura ${Math.ceil(dur)}s. El máximo permitido es de 30 segundos.`);
        e.target.value = '';
        return ($('#fileName').textContent = 'O elige una tarjeta de color');
      }
      $('#fileName').textContent = `🎬 ${file.name} (${Math.round(dur)}s)`;
    } catch {
      $('#fileName').textContent = `🎬 ${file.name}`;
    }
  } else {
    $('#fileName').textContent = `📷 ${file.name}`;
  }
});

$('#postForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!currentUser) return openModal('authModal');

  const btn = $('#postSubmitBtn');
  btn.disabled = true;
  btn.textContent = 'Publicando...';

  try {
    let image_url = '';
    const file = $('#postImageInput').files[0];
    if (file) {
      const isVid = file.type.startsWith('video/');
      if (isVid) {
        if (file.size > 45 * 1024 * 1024) throw new Error('El video supera los 45 MB.');
        const dur = await getVideoDuration(file).catch(() => 0);
        if (dur > 30.5) throw new Error('El video supera los 30 segundos.');
      }
      const ext = (file.name.split('.').pop() || (isVid ? 'mp4' : 'jpg')).toLowerCase();
      const path = `${currentUser.id}/${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from('post-media')
        .upload(path, file, { contentType: file.type });
      if (upErr) throw upErr;
      image_url = supabase.storage.from('post-media').getPublicUrl(path).data.publicUrl;
    }

    const { error } = await supabase.from('posts').insert({
      user_id: currentUser.id,
      content: $('#postText').value.trim(),
      place: $('#postPlace').value.trim(),
      ate_with: $('#postAteWith').value.trim(),
      workplace: $('#postWork').value.trim(),
      category: $('#postCategory').value,
      price: Number($('#postPrice')?.value || 0),
      stock: Number($('#postStock')?.value || 0),
       
      image_url,
      card_style: image_url ? '' : selectedCardStyle
    });
    if (error) throw error;

    $('#postForm').reset();
    $('#fileName').textContent = 'O elige una tarjeta de color';
    selectedCardStyle = '';
    closeModal('composerModal');
    await loadAllData();
  } catch (err) {
    alert('Error al publicar: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Publicar';
  }
});

$('#profileForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!currentUser) return;
  await supabase.from('profiles').update({
    full_name: $('#editName').value.trim(),
    workplace: $('#editWork').value.trim(),
    status_text: $('#editStatus').value.trim(),
    bio: $('#editBio').value.trim()
  }).eq('id', currentUser.id);
  closeModal('profileModal');
  await syncSession();
});

async function openComments(postId) {
  activeCommentPostId = postId;
  openModal('commentsModal');

  if (postId.startsWith('demo-')) {
    const demoPost = DEMO_POSTS.find((p) => p.id === postId);
    const fixed = (demoPost?.demo_comments || []).map((c) => ({ ...c, removable: false }));
    const mine = (localDemoComments[postId] || []).map((c, idx) => ({ ...c, removable: true, idx }));
    const list = [...fixed, ...mine];
    $('#commentsList').innerHTML = list.length
      ? list.map((c) => `
          <div class="comment-item">
            <div class="comment-body"><strong>@${esc(c.username)}</strong><span>${esc(c.content)}</span></div>
            ${c.removable ? `<button type="button" class="comment-del" data-delete-demo-comment="${c.idx}" title="Borrar comentario">🗑️</button>` : ''}
          </div>`).join('')
      : '<div class="muted sm">Sé el primero en comentar.</div>';
    return;
  }

  $('#commentsList').innerHTML = '<div class="muted sm">Cargando...</div>';
  const postOwnerId = realPosts.find((p) => p.id === postId)?.user_id;
  const { data } = await supabase
    .from('comments')
    .select('id, user_id, content, profiles:user_id(username)')
    .eq('post_id', postId)
    .order('created_at', { ascending: true });

  $('#commentsList').innerHTML = (data || []).length
    ? data.map((c) => {
        const canDelete = Boolean(currentUser && (c.user_id === currentUser.id || postOwnerId === currentUser.id));
        return `
          <div class="comment-item">
            <div class="comment-body"><strong>@${esc(c.profiles?.username || 'user')}</strong><span>${esc(c.content)}</span></div>
            ${canDelete ? `<button type="button" class="comment-del" data-delete-comment="${c.id}" title="Borrar comentario">🗑️</button>` : ''}
          </div>`;
      }).join('')
    : '<div class="muted sm">Sé el primero en comentar.</div>';
}

$('#commentForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const content = $('#commentInput').value.trim();
  if (!content || !activeCommentPostId) return;

  if (activeCommentPostId.startsWith('demo-')) {
    const username = currentProfile?.username || 'invitado';
    localDemoComments[activeCommentPostId] = [...(localDemoComments[activeCommentPostId] || []), { username, content }];
    saveLocalState();
    $('#commentInput').value = '';
    await openComments(activeCommentPostId);
    renderFeed();
    renderDiscover($('#searchInput')?.value || '');
    return;
  }

  if (!currentUser) return openModal('authModal');
  await supabase.from('comments').insert({ post_id: activeCommentPostId, user_id: currentUser.id, content });
  $('#commentInput').value = '';
  await openComments(activeCommentPostId);
  await loadAllData();
});

document.addEventListener('click', async (e) => {
  const nav = e.target.closest('[data-nav]');
  if (nav) switchView(nav.dataset.nav);

  const feedTab = e.target.closest('[data-feed]');
  if (feedTab) {
    activeFeed = feedTab.dataset.feed;
    document.querySelectorAll('[data-feed]').forEach((b) => b.classList.toggle('active', b === feedTab));
    renderFeed();
  }

  const catBtn = e.target.closest('[data-cat]');
  if (catBtn) {
    activeCategory = catBtn.dataset.cat;
    document.querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('active', b === catBtn));
    renderFeed();
  }

  const quick = e.target.closest('[data-quick-open]');
  if (quick) {
    if (!currentUser) return openModal('authModal');
    openModal('composerModal');
    setTimeout(() => $(`#${quick.dataset.quickOpen}`)?.focus(), 60);
  }

  const open = e.target.closest('[data-open]');
  if (open) {
    if (open.dataset.open === 'composer' && !currentUser) return openModal('authModal');
    openModal(`${open.dataset.open}Modal`);
  }

  const close = e.target.closest('[data-close]');
  if (close) {
    if (close.dataset.close === 'messagesModal') activeChatPartner = null;
    closeModal(close.dataset.close);
  }

  const delPostBtn = e.target.closest('[data-delete-post]');
  if (delPostBtn) return deletePost(delPostBtn.dataset.deletePost);

  const delComBtn = e.target.closest('[data-delete-comment]');
  if (delComBtn) return deleteComment(delComBtn.dataset.deleteComment);

  const delDemoComBtn = e.target.closest('[data-delete-demo-comment]');
  if (delDemoComBtn && activeCommentPostId) {
    const idx = Number(delDemoComBtn.dataset.deleteDemoComment);
    localDemoComments[activeCommentPostId] = (localDemoComments[activeCommentPostId] || []).filter((_, i) => i !== idx);
    saveLocalState();
    await openComments(activeCommentPostId);
    renderFeed();
    renderDiscover($('#searchInput')?.value || '');
    return;
  }

  const openChatBtn = e.target.closest('[data-open-chat]');
  if (openChatBtn) return openMessagesModal(openChatBtn.dataset.openChat);

  const delMsgBtn = e.target.closest('[data-delete-msg]');
  if (delMsgBtn) return deleteMessage(delMsgBtn.dataset.deleteMsg);

  const likeBtn = e.target.closest('[data-like]');
  if (likeBtn) {
    const postId = likeBtn.dataset.like;
    if (postId.startsWith('demo-')) {
      demoLikes.has(postId) ? demoLikes.delete(postId) : demoLikes.add(postId);
      saveLocalState();
      renderFeed();
      renderDiscover($('#searchInput')?.value || '');
      return;
    }
    if (!currentUser) return openModal('authModal');
    if (likeBtn.classList.contains('liked')) {
      await supabase.from('likes').delete().match({ user_id: currentUser.id, post_id: postId });
    } else {
      await supabase.from('likes').insert({ user_id: currentUser.id, post_id: postId });
    }
    await loadAllData();
  }

  const folBtn = e.target.closest('[data-follow]');
  if (folBtn) {
    const targetId = folBtn.dataset.follow;
    if (targetId.startsWith('demo-')) {
      demoFollows.has(targetId) ? demoFollows.delete(targetId) : demoFollows.add(targetId);
      saveLocalState();
      renderWidgets();
      renderFeed();
      renderDiscover($('#searchInput')?.value || '');
      return;
    }
    if (!currentUser) return openModal('authModal');
    if (followingIds.has(targetId)) {
      await supabase.from('follows').delete().match({ follower_id: currentUser.id, following_id: targetId });
      followingIds.delete(targetId);
    } else {
      await supabase.from('follows').insert({ follower_id: currentUser.id, following_id: targetId });
      followingIds.add(targetId);
    }
    await loadAllData();
  }

  const saveBtn = e.target.closest('[data-save]');
  if (saveBtn) {
    const postId = saveBtn.dataset.save;
    savedPosts.has(postId) ? savedPosts.delete(postId) : savedPosts.add(postId);
    saveLocalState();
    renderFeed();
    renderDiscover($('#searchInput')?.value || '');
    renderProfile();
  }

  const shareBtn = e.target.closest('[data-share]');
  if (shareBtn) {
    const post = getAllPosts().find((p) => p.id === shareBtn.dataset.share);
    const text = post ? `${post.profiles?.full_name || 'Post'}: ${post.content || post.place}` : 'Mira esto en Post';
    if (navigator.share) {
      navigator.share({ title: 'Post', text, url: location.href }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(`${text} — ${location.href}`).catch(() => {});
      shareBtn.textContent = '✓';
      setTimeout(() => (shareBtn.textContent = '↗'), 1200);
    }
  }

  const comBtn = e.target.closest('[data-comments]');
  if (comBtn) openComments(comBtn.dataset.comments);
});

$('#searchInput').addEventListener('input', (e) => renderDiscover(e.target.value));

function switchView(name) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  $(`#view-${name}`).classList.add('active');
  document.querySelectorAll('[data-nav]').forEach((b) => b.classList.toggle('active', b.dataset.nav === name));
}
function openModal(id) { $(`#${id}`)?.classList.remove('hidden'); }
function closeModal(id) { $(`#${id}`)?.classList.add('hidden'); }

applySavedTheme();
initThemeControls();
initMessagingUI();
initPWA();
syncSession();
setTimeout(() => $('#splash').classList.add('done'), 700);
renderCartFab();
