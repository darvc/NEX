/* =========================================================
   CampusKit — script.js
   ========================================================= */

/* ---------- 1. EmailJS (las mismas credenciales de tu proyecto anterior) ---------- */
const EMAIL_CONFIG = {
  publicKey:  'pE9HgCPwX8w2oKt7z',
  serviceId:  'service_1bqa9et',
  templateId: 'template_9tyikxd'
};

/* ---------- 2. Encargados: a ellos les llegan los pedidos y publicaciones ---------- */
const ENCARGADOS = {
  equipos: { name:'Daniel', area:'Equipos y laboratorio',          email:'tratrexm@gmail.com',       color:'#2FAE60' },
  reventa: { name:'Matías', area:'Libros, ropa formal y reventa',  email:'manblack2008t@gmail.com',  color:'#B23B3B' },
  apuntes: { name:'Rouss',  area:'Banco de Apuntes Estéticos',     email:'danyalanoca191@gmail.com', color:'#DD8B12' }
};

/* ---------- 3. Categorías (cada una va a una sección y a un encargado) ---------- */
const CATS = {
  calculadoras: { label:'Calculadoras',          emoji:'🧮', color:'#CFE8EA', section:'alquiler', enc:'equipos' },
  laboratorio:  { label:'Laboratorio',           emoji:'🥼', color:'#E3F5EA', section:'alquiler', enc:'equipos' },
  tecnologia:   { label:'Tecnología',            emoji:'📽️', color:'#EAD6E2', section:'alquiler', enc:'equipos' },
  libros:       { label:'Libros de texto',       emoji:'📚', color:'#F6DFC0', section:'alquiler', enc:'reventa' },
  formal:       { label:'Ropa formal',           emoji:'👔', color:'#DCE8F5', section:'alquiler', enc:'reventa' },
  resumenes:    { label:'Resúmenes ilustrados',  emoji:'📝', color:'#FDECC8', section:'apuntes',  enc:'apuntes' },
  mapas:        { label:'Mapas mentales',        emoji:'🧠', color:'#EAD6E2', section:'apuntes',  enc:'apuntes' },
  notion:       { label:'Plantillas Notion',     emoji:'🗂️', color:'#ECECEC', section:'apuntes',  enc:'apuntes' },
  flashcards:   { label:'Flashcards',            emoji:'🃏', color:'#CFE8EA', section:'apuntes',  enc:'apuntes' }
};
const MODES = { alquiler:'Alquiler', venta:'Reventa', digital:'Digital' };
const PICKUP = { biblioteca:'Biblioteca central', pabellon:'Pabellón A · Hall principal', cafeteria:'Cafetería universitaria' };
const PAY = { recojo:'Pago al recoger (efectivo o Yape)', tarjeta:'Tarjeta (demo)' };

/* ---------- 4. Catálogo ----------
   mode: 'alquiler' (precio por día + garantía), 'venta' (usado), 'digital' (apuntes) */
const PRODUCTS = [
  {id:1,  name:'Calculadora Casio fx-991LA CW', cat:'calculadoras', mode:'alquiler', price:2.50, deposit:30, owner:'Luis R. · Ing. Civil', cond:'Como nueva', hot:true,
   desc:'Ideal para Cálculo, Física y Estadística. Permitida en la mayoría de exámenes. Incluye tapa protectora.'},
  {id:2,  name:'Calculadora gráfica TI-84 Plus', cat:'calculadoras', mode:'alquiler', price:4.00, deposit:60, owner:'Camila T. · Economía', cond:'Buen estado',
   desc:'Grafica funciones y hace regresiones. Perfecta para Matemática II y Econometría.'},
  {id:3,  name:'Bata de laboratorio talla M', cat:'laboratorio', mode:'alquiler', price:1.50, deposit:15, owner:'Andrea P. · Química', cond:'Lavada y planchada',
   desc:'Bata blanca manga larga, algodón. Se entrega limpia y en bolsa sellada.'},
  {id:4,  name:'Kit lentes de seguridad + guantes', cat:'laboratorio', mode:'venta', price:12.00, old:20.00, owner:'Jorge M. · Biología', cond:'Lentes usados una vez',
   desc:'Lentes antiempañantes y caja de guantes de nitrilo talla M (sin abrir).'},
  {id:5,  name:'Proyector portátil mini HD', cat:'tecnologia', mode:'alquiler', price:8.00, deposit:80, owner:'Kevin S. · Sistemas', cond:'Muy buen estado', hot:true,
   desc:'Perfecto para exposiciones y sustentaciones. Incluye cable HDMI y trípode pequeño.'},
  {id:6,  name:'Puntero láser con control de diapositivas', cat:'tecnologia', mode:'alquiler', price:1.50, deposit:20, owner:'Fiorella G. · Administración', cond:'Como nuevo',
   desc:'Cambia diapositivas a distancia. Funciona con USB, sin instalar nada.'},
  {id:7,  name:'Kit Arduino Uno para principiantes', cat:'tecnologia', mode:'alquiler', price:3.00, deposit:40, owner:'Diego A. · Electrónica', cond:'Completo',
   desc:'Placa Arduino, protoboard, cables, LEDs, resistencias y sensores básicos.'},
  {id:8,  name:'Cálculo de una variable · Stewart', cat:'libros', mode:'alquiler', price:2.00, deposit:40, owner:'Valeria Q. · Ing. Industrial', cond:'Subrayado a lápiz',
   desc:'Edición en español. Alquílalo solo para el ciclo en lugar de comprarlo nuevo.'},
  {id:9,  name:'Física Universitaria Vol. 1 · Sears-Zemansky', cat:'libros', mode:'venta', price:45.00, old:120.00, owner:'Renato C. · Ing. Mecánica', cond:'Buen estado',
   desc:'Libro usado con todas las hojas. Incluye mis notas de los capítulos más difíciles.'},
  {id:10, name:'Química General · Chang', cat:'libros', mode:'venta', price:55.00, old:140.00, owner:'Lucía F. · Farmacia', cond:'Como nuevo',
   desc:'Casi sin uso, sin subrayar. Ideal para Química I y II.'},
  {id:11, name:'Terno negro slim talla 38', cat:'formal', mode:'alquiler', price:12.00, deposit:60, owner:'Bruno L. · Derecho', cond:'Usado 2 veces',
   desc:'Saco y pantalón. Perfecto para sustentaciones, ferias y graduaciones.'},
  {id:12, name:'Vestido formal azul talla S', cat:'formal', mode:'alquiler', price:10.00, deposit:50, owner:'Sofía M. · Comunicaciones', cond:'Impecable',
   desc:'Vestido largo para ceremonias o exposiciones formales. Se entrega lavado.'},

  {id:21, name:'Cálculo I · Resumen ilustrado completo', cat:'resumenes', mode:'digital', price:6.90, old:9.90, owner:'Ana V. · Ing. Civil', materia:'Cálculo I', format:'PDF · 24 págs', hot:true,
   desc:'Límites, derivadas e integrales con colores, ejemplos resueltos y trucos para el examen.'},
  {id:22, name:'Química Orgánica · Mapas mentales por capítulo', cat:'mapas', mode:'digital', price:5.50, owner:'Lucía F. · Farmacia', materia:'Química Orgánica', format:'PDF · 12 mapas',
   desc:'Grupos funcionales, reacciones y nomenclatura en mapas fáciles de memorizar.'},
  {id:23, name:'Anatomía · Flashcards de huesos y músculos', cat:'flashcards', mode:'digital', price:7.90, old:10.00, owner:'Marco D. · Medicina', materia:'Anatomía', format:'180 tarjetas imprimibles', hot:true,
   desc:'Tarjetas con ilustración por un lado y respuesta por el otro. Listas para imprimir y recortar.'},
  {id:24, name:'Planner universitario para Notion', cat:'notion', mode:'digital', price:4.90, owner:'Paola R. · Diseño', materia:'Organización', format:'Plantilla Notion',
   desc:'Horario, tareas, notas por curso y calculadora de promedio ponderado. Se duplica en 1 clic.'},
  {id:25, name:'Física I · Formulario visual + ejercicios', cat:'resumenes', mode:'digital', price:4.50, owner:'Renato C. · Ing. Mecánica', materia:'Física I', format:'PDF · 10 págs',
   desc:'Todas las fórmulas de cinemática, dinámica y energía con diagramas y 20 ejercicios resueltos.'},
  {id:26, name:'Historia del Perú · Línea de tiempo ilustrada', cat:'mapas', mode:'digital', price:3.90, owner:'Gabriela S. · Educación', materia:'Historia del Perú', format:'PDF · póster A3',
   desc:'Desde las culturas preincas hasta la república, en una sola línea de tiempo visual.'},
  {id:27, name:'Inglés B1 · Flashcards de phrasal verbs', cat:'flashcards', mode:'digital', price:3.50, owner:'Nicolás P. · Turismo', materia:'Inglés', format:'120 tarjetas',
   desc:'Phrasal verbs más usados con ejemplo e ilustración. Formato para Anki y para imprimir.'},
  {id:28, name:'Tracker de tesis y bibliografía (Notion)', cat:'notion', mode:'digital', price:6.50, old:8.00, owner:'Paola R. · Diseño', materia:'Tesis', format:'Plantilla Notion',
   desc:'Organiza capítulos, fuentes en APA, reuniones con tu asesor y fechas de entrega.'},
  {id:29, name:'Estadística · Guía visual de pruebas de hipótesis', cat:'resumenes', mode:'digital', price:5.90, owner:'Camila T. · Economía', materia:'Estadística', format:'PDF · 16 págs',
   desc:'Diagrama para elegir qué prueba usar, con pasos y ejemplos resueltos.'}
];

/* ---------- 5. Estado (se guarda en el navegador) ---------- */
const STORE_KEY = 'campuskit_v1';
function load(){ try{ return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }catch(e){ return {}; } }
function save(){
  try{
    localStorage.setItem(STORE_KEY, JSON.stringify({
      user:state.user, skipped:state.skipped, points:state.points, orders:state.orders,
      wishlist:[...state.wishlist], custom:state.customProducts
    }));
  }catch(e){}
}
const saved = load();
const state = {
  user: saved.user || null,
  skipped: !!saved.skipped,
  points: typeof saved.points === 'number' ? saved.points : 120,
  orders: saved.orders || [],
  wishlist: new Set(saved.wishlist || []),
  customProducts: saved.custom || [],
  cart: {},
  redeemed: 0,
  search: '',
  lastSection: 'alquiler',
  lastOrder: null,
  pendingRole: 'cliente',
  filters: {
    alquiler: { cat:'todos', mode:'todos', sort:'relevancia', fav:false },
    apuntes:  { cat:'todos', sort:'relevancia', fav:false }
  }
};

/* ---------- 6. Utilidades ---------- */
const $ = id => document.getElementById(id);
const money = n => 'S/ ' + Number(n).toFixed(2);
function esc(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
const allProducts = () => PRODUCTS.concat(state.customProducts);
const productById = id => allProducts().find(p => p.id === id);
const encOf = p => ENCARGADOS[CATS[p.cat].enc];
const discountOf = p => p.old ? Math.round((p.old - p.price) / p.old * 100) : 0;
const currentView = () => (location.hash.replace(/^#\/?/, '').split('/')[0] || 'inicio');

const ICON = {
  heart:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.35-9.5-8.8C.7 8.5 2.4 5 6 5c2 0 3.3 1 4 2.2C10.7 6 12 5 14 5c3.6 0 5.3 3.5 3.5 7.2C19 16.65 12 21 12 21Z" stroke-width="1.8"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
};

function priceHTML(p){
  return `${p.old ? `<span class="price-old">${money(p.old)}</span>` : ''}
          <span class="price-new">${money(p.price)}${p.mode === 'alquiler' ? '<small> /día</small>' : ''}</span>`;
}

function cardHTML(p){
  const c = CATS[p.cat];
  const disc = discountOf(p);
  const fav = state.wishlist.has(p.id);
  const btn = p.mode === 'alquiler' ? 'Alquilar' : p.mode === 'venta' ? 'Comprar' : 'Agregar';
  const meta = p.mode === 'digital' ? p.format : p.cond;
  return `
  <article class="card">
    <a class="card__art" href="#/producto/${p.id}" style="background:${c.color}">
      <span class="card__emoji">${c.emoji}</span>
      <span class="tag tag--${p.mode}">${MODES[p.mode]}</span>
      ${disc > 0 ? `<span class="card__discount">-${disc}%</span>` : ''}
      ${p.custom ? `<span class="card__fresh">Nuevo</span>` : ''}
    </a>
    <button class="heart-btn ${fav ? 'active' : ''}" data-heart="${p.id}" aria-label="Guardar en favoritos">${ICON.heart}</button>
    <div class="card__body">
      <div class="card__meta">${esc(c.label)}${meta ? ' · ' + esc(meta) : ''}</div>
      <a class="card__title" href="#/producto/${p.id}">${esc(p.name)}</a>
      <div class="card__owner">Por ${esc(p.owner)}</div>
      <div class="card__price">${priceHTML(p)}</div>
      <button class="btn-add" data-add="${p.id}">${ICON.plus} ${btn}</button>
    </div>
  </article>`;
}

/* ---------- 7. Navegación entre pantallas (#/inicio, #/alquiler, #/producto/5 ...) ---------- */
const VIEWS = ['inicio','alquiler','apuntes','producto','publicar','pago','exito','pedidos','cuenta'];

function router(){
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  let view = parts[0] || 'inicio';
  if(!VIEWS.includes(view)) view = 'inicio';

  if(view === 'pago' && cartEntries().length === 0){ location.hash = '#/' + state.lastSection; return; }
  if(view === 'exito' && !state.lastOrder){ location.hash = '#/pedidos'; return; }

  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.dataset.view === view));
  const navKey = view === 'producto' ? state.lastSection : view;
  document.querySelectorAll('.bottom-nav a').forEach(a => a.classList.toggle('active', a.dataset.nav === navKey));
  closeDrawer();
  $('searchSuggest').classList.remove('show');
  window.scrollTo(0, 0);

  ({
    inicio:   renderHome,
    alquiler: () => renderSection('alquiler'),
    apuntes:  () => renderSection('apuntes'),
    producto: () => { renderDetail(Number(parts[1])); syncNavForDetail(); },
    publicar: () => renderPublish(parts[1]),
    pago:     renderCheckout,
    exito:    renderSuccess,
    pedidos:  renderOrders,
    cuenta:   renderAccount
  })[view]();
}
function syncNavForDetail(){
  document.querySelectorAll('.bottom-nav a').forEach(a => a.classList.toggle('active', a.dataset.nav === state.lastSection));
}
window.addEventListener('hashchange', router);

/* ---------- 8. Inicio ---------- */
function renderHome(){
  $('featuredGrid').innerHTML = allProducts().filter(p => p.hot).slice(0, 4).map(cardHTML).join('');
  $('teamRow').innerHTML = Object.entries(ENCARGADOS).map(([key, e]) => `
    <a class="team-card" href="#/${key === 'apuntes' ? 'apuntes' : 'alquiler'}">
      <div class="avatar" style="background:${e.color}">${e.name[0]}</div>
      <div>
        <b>${e.name}</b>
        <span class="team-card__area">${e.area}</span>
        <span class="team-card__mail">${e.email}</span>
      </div>
    </a>`).join('');
  $('statItems').textContent = allProducts().filter(p => CATS[p.cat].section === 'alquiler').length;
  $('statNotes').textContent = allProducts().filter(p => CATS[p.cat].section === 'apuntes').length;
}

/* ---------- 9. Secciones con filtros (Alquiler / Apuntes) ---------- */
function filteredList(sec){
  const f = state.filters[sec];
  let list = allProducts().filter(p => CATS[p.cat].section === sec);
  if(f.cat !== 'todos') list = list.filter(p => p.cat === f.cat);
  if(sec === 'alquiler' && f.mode !== 'todos') list = list.filter(p => p.mode === f.mode);
  const q = state.search.trim().toLowerCase();
  if(q) list = list.filter(p => [p.name, p.owner, p.materia, CATS[p.cat].label].join(' ').toLowerCase().includes(q));
  if(f.fav) list = list.filter(p => state.wishlist.has(p.id));
  if(f.sort === 'precio-asc') list.sort((a,b) => a.price - b.price);
  else if(f.sort === 'precio-desc') list.sort((a,b) => b.price - a.price);
  else if(f.sort === 'descuento') list.sort((a,b) => discountOf(b) - discountOf(a));
  return list;
}

function renderSection(sec){
  state.lastSection = sec;
  const f = state.filters[sec];
  const cats = Object.keys(CATS).filter(k => CATS[k].section === sec);

  $('pills-' + sec).innerHTML =
    `<button class="pill ${f.cat === 'todos' ? 'active' : ''}" data-pill="${sec}:todos">Todos</button>` +
    cats.map(k => `<button class="pill ${f.cat === k ? 'active' : ''}" data-pill="${sec}:${k}">${CATS[k].emoji} ${CATS[k].label}</button>`).join('');

  if(sec === 'alquiler'){
    document.querySelectorAll('#seg-alquiler button').forEach(b => b.classList.toggle('active', b.dataset.mode === f.mode));
  }
  $('fav-' + sec).classList.toggle('active', f.fav);
  $('fav-' + sec).textContent = (f.fav ? '♥' : '♡') + ' Favoritos';
  $('sort-' + sec).value = f.sort;

  const list = filteredList(sec);
  const q = state.search.trim();
  $('count-' + sec).textContent = list.length + (list.length === 1 ? ' resultado' : ' resultados') + (q ? ` para “${q}”` : '');
  $('grid-' + sec).innerHTML = list.length
    ? list.map(cardHTML).join('')
    : `<div class="empty-state"><span class="big">🔍</span>No encontramos nada con esos filtros.<br><button class="link-btn" data-clear="${sec}">Limpiar filtros</button></div>`;
}

/* ---------- 10. Detalle del producto ---------- */
function renderDetail(id){
  const box = $('productDetail');
  const p = productById(id);
  if(!p){
    box.innerHTML = `<div class="empty-state"><span class="big">😕</span>Este producto ya no está disponible.<br><a class="link-btn" href="#/inicio">Volver al inicio</a></div>`;
    return;
  }
  const c = CATS[p.cat], enc = encOf(p), sec = c.section;
  state.lastSection = sec;
  const days = state.cart[p.id]?.days || 3;
  const related = allProducts().filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);

  box.innerHTML = `
    <a class="back" href="#/${sec}">← Volver a ${sec === 'alquiler' ? 'Supervivencia' : 'Apuntes'}</a>
    <div class="detail">
      <div class="detail__art" style="background:${c.color}">
        <span>${c.emoji}</span>
        <span class="tag tag--${p.mode}">${MODES[p.mode]}</span>
      </div>
      <div class="detail__info">
        <div class="card__meta">${esc(c.label)}${p.materia ? ' · ' + esc(p.materia) : ''}</div>
        <h1>${esc(p.name)}</h1>
        <div class="detail__owner">Publicado por <b>${esc(p.owner)}</b></div>
        <div class="detail__price">${priceHTML(p)}</div>
        <p class="detail__desc">${esc(p.desc)}</p>
        <ul class="facts">
          ${p.cond ? `<li><span>Estado</span><b>${esc(p.cond)}</b></li>` : ''}
          ${p.format ? `<li><span>Formato</span><b>${esc(p.format)}</b></li>` : ''}
          ${p.mode === 'alquiler' ? `<li><span>Garantía reembolsable</span><b>${money(p.deposit || 0)}</b></li>` : ''}
          <li><span>Entrega</span><b>${p.mode === 'digital' ? 'A tu correo tras confirmar' : 'En un punto del campus'}</b></li>
          <li><span>Ganas</span><b>+${Math.floor(p.price * (p.mode === 'alquiler' ? days : 1))} Puntos Campus</b></li>
        </ul>
        ${p.mode === 'alquiler' ? `
        <div class="days-box">
          <label for="detailDays">¿Cuántos días lo necesitas?</label>
          <div class="days-row">
            <button type="button" class="step" data-step="-1" aria-label="Menos días">−</button>
            <input type="number" id="detailDays" min="1" max="30" value="${days}">
            <button type="button" class="step" data-step="1" aria-label="Más días">+</button>
            <span class="days-calc" id="daysCalc"></span>
          </div>
        </div>` : ''}
        <button class="btn btn-orange btn-block" id="detailAdd" data-add="${p.id}" ${p.mode === 'alquiler' ? `data-days="${days}"` : ''}>
          ${ICON.plus} ${p.mode === 'alquiler' ? 'Alquilar' : 'Agregar al carrito'}
        </button>
        <div class="enc-box">
          <div class="avatar" style="background:${enc.color}">${enc.name[0]}</div>
          <div><b>Encargado: ${enc.name}</b><span>${enc.area} · recibe tu pedido en ${enc.email}</span></div>
        </div>
      </div>
    </div>
    ${related.length ? `<h2 class="sec-title">También te puede servir</h2><div class="grid" style="margin-top:14px">${related.map(cardHTML).join('')}</div>` : ''}`;

  if(p.mode === 'alquiler'){
    const input = $('detailDays');
    const update = () => {
      const d = Math.min(30, Math.max(1, parseInt(input.value) || 1));
      input.value = d;
      $('detailAdd').dataset.days = d;
      $('daysCalc').textContent = `= ${money(p.price * d)} + garantía ${money(p.deposit || 0)}`;
    };
    input.addEventListener('change', update);
    box.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
      input.value = (parseInt(input.value) || 1) + Number(b.dataset.step);
      update();
    }));
    update();
  }
}

/* ---------- 11. Favoritos ---------- */
function toggleWish(id){
  if(state.wishlist.has(id)) state.wishlist.delete(id); else state.wishlist.add(id);
  const on = state.wishlist.has(id);
  document.querySelectorAll(`[data-heart="${id}"]`).forEach(b => b.classList.toggle('active', on));
  showToast(on ? 'Guardado en favoritos' : 'Quitado de favoritos');
  save();
  const v = currentView();
  if((v === 'alquiler' || v === 'apuntes') && state.filters[v].fav) renderSection(v);
}

/* ---------- 12. Carrito ---------- */
function addToCart(id, days){
  const p = productById(id);
  if(!p) return;
  if(p.mode === 'alquiler'){
    const cur = state.cart[id]?.days || 0;
    const d = Math.min(30, days ? days : cur + 1);
    state.cart[id] = { days: d };
    showToast(`Alquiler por ${d} ${d === 1 ? 'día' : 'días'} en tu carrito`);
  } else {
    if(state.cart[id]){ showToast('Ya está en tu carrito'); openDrawer(); return; }
    state.cart[id] = { days: 1 };
    showToast('Agregado al carrito');
  }
  renderCart(); updateBadges(); openDrawer();
}
function changeDays(id, delta){
  if(!state.cart[id]) return;
  state.cart[id].days = Math.min(30, state.cart[id].days + delta);
  if(state.cart[id].days <= 0) delete state.cart[id];
  renderCart(); updateBadges();
}
function removeFromCart(id){
  delete state.cart[id];
  renderCart(); updateBadges();
}
function cartEntries(){
  return Object.keys(state.cart)
    .map(id => ({ product: productById(Number(id)), item: state.cart[id] }))
    .filter(e => e.product);
}
const lineTotal = e => e.product.mode === 'alquiler' ? e.product.price * e.item.days : e.product.price;

function computeTotals(){
  const entries = cartEntries();
  const subtotal = entries.reduce((s, e) => s + lineTotal(e), 0);
  const deposit = entries.reduce((s, e) => s + (e.product.mode === 'alquiler' ? (e.product.deposit || 0) : 0), 0);
  const maxByPoints = Math.floor(state.points / 10) * 10;
  const maxByCart = Math.floor(subtotal * 0.5) * 10;           // máximo 50% del subtotal
  const maxRedeemable = Math.max(0, Math.min(maxByPoints, maxByCart));
  const redeemed = Math.min(state.redeemed, maxRedeemable);
  const discount = redeemed / 10;
  const total = subtotal - discount + deposit;
  const earned = Math.floor(subtotal - discount);
  return { entries, subtotal, deposit, maxRedeemable, redeemed, discount, total, earned };
}

function renderCart(){
  const t = computeTotals();
  const wrap = $('cartItems');

  if(t.entries.length === 0){
    wrap.innerHTML = `<div class="cart-empty"><span class="big">🎒</span>Tu carrito está vacío.<br>Alquila algo o consigue unos buenos apuntes.</div>`;
  } else {
    wrap.innerHTML = t.entries.map(e => {
      const p = e.product, c = CATS[p.cat];
      const control = p.mode === 'alquiler'
        ? `<div class="qty"><button data-dec="${p.id}" aria-label="Menos días">−</button><span>${e.item.days} ${e.item.days === 1 ? 'día' : 'días'}</span><button data-inc="${p.id}" aria-label="Más días">+</button></div>`
        : `<span class="cart-item__note">${p.mode === 'digital' ? 'Archivo digital' : 'Unidad única'}</span>`;
      return `
      <div class="cart-item">
        <div class="cart-item__art" style="background:${c.color}">${c.emoji}</div>
        <div class="cart-item__info">
          <div class="cart-item__title">${esc(p.name)}</div>
          <div class="cart-item__price">${p.mode === 'alquiler' ? `${money(p.price)}/día · ${money(lineTotal(e))} · garantía ${money(p.deposit || 0)}` : money(p.price)}</div>
          <div class="cart-item__row">${control}<button class="remove-btn" data-rm="${p.id}">Quitar</button></div>
        </div>
      </div>`;
    }).join('');
  }

  if(state.redeemed > t.maxRedeemable) state.redeemed = t.maxRedeemable;
  $('pointsBox').classList.toggle('show', t.entries.length > 0 && t.maxRedeemable > 0);
  const slider = $('redeemSlider');
  slider.max = t.maxRedeemable;
  slider.value = state.redeemed;
  $('redeemLabel').textContent = state.redeemed + ' pts';
  $('pointsHint').textContent = `Tienes ${state.points} puntos · máx. canjeable ${t.maxRedeemable} pts`;

  $('sumSubtotal').textContent = money(t.subtotal);
  $('depositRow').style.display = t.deposit > 0 ? 'flex' : 'none';
  $('sumDeposit').textContent = money(t.deposit);
  $('sumDiscount').textContent = '- ' + money(t.discount);
  $('sumTotal').textContent = money(t.total);
  $('checkoutBtn').disabled = t.entries.length === 0;
}

$('redeemSlider').addEventListener('input', e => {
  state.redeemed = parseInt(e.target.value) || 0;
  renderCart();
});

function openDrawer(){ renderCart(); $('drawer').classList.add('open'); $('overlay').classList.add('open'); }
function closeDrawer(){ $('drawer').classList.remove('open'); $('overlay').classList.remove('open'); }
$('cartBtn').addEventListener('click', openDrawer);
$('closeDrawer').addEventListener('click', closeDrawer);
$('overlay').addEventListener('click', closeDrawer);
$('checkoutBtn').addEventListener('click', () => { closeDrawer(); location.hash = '#/pago'; });

function updateBadges(){
  $('cartCount').textContent = Object.keys(state.cart).length;
  $('navPoints').textContent = state.points;
  $('mockPoints').textContent = state.points;
}

/* ---------- 13. Pago ---------- */
function renderCheckout(){
  const t = computeTotals();
  const u = state.user || {};
  if(!$('coName').value) $('coName').value = u.name || '';
  if(!$('coEmail').value) $('coEmail').value = u.email || '';
  if(!$('coCareer').value) $('coCareer').value = u.career || '';

  const onlyDigital = t.entries.every(e => e.product.mode === 'digital');
  $('coPickupWrap').style.display = onlyDigital ? 'none' : 'block';
  toggleCardFields();

  $('coSummary').innerHTML = `
    <h3>Resumen del pedido</h3>
    ${t.entries.map(e => `
      <div class="sum-line">
        <span>${esc(e.product.name)}<small>${e.product.mode === 'alquiler' ? `${e.item.days} ${e.item.days === 1 ? 'día' : 'días'} · encargado ${encOf(e.product).name}` : `${MODES[e.product.mode]} · encargado ${encOf(e.product).name}`}</small></span>
        <span>${money(lineTotal(e))}</span>
      </div>`).join('')}
    <div class="summary-row" style="margin-top:12px"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
    ${t.deposit > 0 ? `<div class="summary-row"><span>Garantía (se devuelve)</span><span>${money(t.deposit)}</span></div>` : ''}
    ${t.discount > 0 ? `<div class="summary-row discount"><span>Descuento (${t.redeemed} pts)</span><span>- ${money(t.discount)}</span></div>` : ''}
    <div class="summary-row total"><span>Total</span><span>${money(t.total)}</span></div>
    <p class="note" style="margin-top:8px">Ganarás +${t.earned} Puntos Campus con este pedido.</p>`;
}

function toggleCardFields(){
  const isCard = document.querySelector('input[name="coPay"]:checked').value === 'tarjeta';
  $('cardFields').classList.toggle('show', isCard);
  ['coCard', 'coExp', 'coCvv'].forEach(id => $(id).required = isCard);
}
document.querySelectorAll('input[name="coPay"]').forEach(r => r.addEventListener('change', toggleCardFields));

$('coCard').addEventListener('input', e => {
  e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
});
$('coExp').addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 4);
  if(v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
  e.target.value = v;
});
$('coCvv').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3); });

function sendEmail(params){
  if(!window.emailjs) return Promise.reject(new Error('EmailJS no se cargó'));
  return emailjs.send(EMAIL_CONFIG.serviceId, EMAIL_CONFIG.templateId, params);
}

$('checkoutForm').addEventListener('submit', async e => {
  e.preventDefault();
  const t = computeTotals();
  if(!t.entries.length) return;

  const name = $('coName').value.trim();
  const email = $('coEmail').value.trim();
  const career = $('coCareer').value.trim();
  const payKey = document.querySelector('input[name="coPay"]:checked').value;
  const onlyDigital = t.entries.every(x => x.product.mode === 'digital');
  const place = onlyDigital ? 'Envío digital al correo' : PICKUP[$('coPickup').value];

  if(!state.user) state.user = { name, email, career, role:'cliente' };

  const btn = $('coSubmit');
  btn.disabled = true; btn.textContent = 'Enviando pedido...';

  const order = {
    id: 'CK-' + Date.now().toString().slice(-6),
    date: new Date().toISOString(),
    items: t.entries.map(x => ({ id:x.product.id, name:x.product.name, mode:x.product.mode, days:x.item.days, line:lineTotal(x) })),
    subtotal:t.subtotal, deposit:t.deposit, discount:t.discount, total:t.total, earned:t.earned,
    location:place, pay:PAY[payKey], customer:{ name, email, career }, notified:[], emailStatus:'pendiente'
  };

  // Agrupar el pedido por encargado (cada uno recibe solo lo de su sección)
  const groups = {};
  t.entries.forEach(x => {
    const enc = encOf(x.product);
    if(!groups[enc.email]) groups[enc.email] = { enc, lines:[], sum:0 };
    const p = x.product;
    groups[enc.email].lines.push(
      p.mode === 'alquiler'
        ? `• ALQUILER: ${p.name} — ${x.item.days} día(s) x ${money(p.price)} = ${money(lineTotal(x))} (garantía ${money(p.deposit || 0)}) · Dueño: ${p.owner}`
        : `• ${p.mode === 'digital' ? 'APUNTE DIGITAL' : 'REVENTA'}: ${p.name} — ${money(p.price)} · Autor/dueño: ${p.owner}`
    );
    groups[enc.email].sum += lineTotal(x);
  });

  const sends = Object.values(groups).map(g => sendEmail({
    to_email: g.enc.email,
    to_name: g.enc.name,
    customer_name: name,
    customer_email: email,
    order_details: [
      `Pedido ${order.id}`,
      `Carrera: ${career || '-'}`,
      `Método de pago: ${order.pay}`,
      `Entrega: ${place}`,
      '',
      ...g.lines,
      '',
      `Total de tu sección: ${money(g.sum)}`,
      `Total del pedido completo: ${money(t.total)}`
    ].join('\n'),
    total: g.sum.toFixed(2),
    location: place
  }));

  const results = await Promise.allSettled(sends);
  results.forEach(r => { if(r.status === 'rejected') console.error('Error al enviar correo:', r.reason); });
  order.emailStatus = results.length && results.every(r => r.status === 'fulfilled') ? 'enviado' : 'error';
  order.notified = Object.values(groups).map(g => g.enc.name);

  state.points = state.points - t.redeemed + t.earned;
  state.orders.unshift(order);
  state.lastOrder = order;
  state.cart = {};
  state.redeemed = 0;
  save();

  e.target.reset();
  btn.disabled = false; btn.textContent = 'Confirmar pedido';
  renderCart(); updateBadges();
  location.hash = '#/exito';
});

/* ---------- 14. Pedido confirmado ---------- */
function renderSuccess(){
  const o = state.lastOrder;
  const ok = o.emailStatus === 'enviado';
  $('successBox').innerHTML = `
    <div class="success__icon">✓</div>
    <h1>¡Pedido confirmado!</h1>
    <p>Pedido <b>${o.id}</b> · ${esc(o.location)}</p>
    <div class="stats">
      <div><b>${money(o.total)}</b><span>Total</span></div>
      <div><b>+${o.earned}</b><span>Pts ganados</span></div>
      <div><b>${state.points}</b><span>Nuevo saldo</span></div>
    </div>
    <div class="notice ${ok ? 'ok' : 'warn'}">
      ${ok
        ? `Ya avisamos por correo a ${o.notified.join(' y ')}. Te escribirán a <b>${esc(o.customer.email)}</b> para coordinar la entrega.`
        : 'No pudimos enviar el correo al encargado. Revisa tu conexión o la configuración de EmailJS. Tu pedido sí quedó guardado en "Pedidos".'}
    </div>
    ${o.deposit > 0 ? `<p>La garantía de ${money(o.deposit)} se te devuelve cuando entregues lo alquilado en buen estado.</p>` : ''}
    <div class="btn-row">
      <a class="btn btn-green-line" href="#/pedidos">Ver mis pedidos</a>
      <a class="btn btn-orange" href="#/inicio">Seguir explorando</a>
    </div>`;
}

/* ---------- 15. Mis pedidos ---------- */
function renderOrders(){
  const box = $('ordersList');
  if(!state.orders.length){
    box.innerHTML = `<div class="panel empty-state"><span class="big">🧾</span>Aún no tienes pedidos.<br>
      <a class="link-btn" href="#/alquiler">Ir a alquilar</a> · <a class="link-btn" href="#/apuntes">Ver apuntes</a></div>`;
    return;
  }
  box.innerHTML = state.orders.map(o => `
    <article class="order">
      <div class="order__head">
        <div>
          <b>${o.id}</b>
          <span>${new Date(o.date).toLocaleDateString('es-PE', { day:'numeric', month:'short', year:'numeric' })} · ${esc(o.location)}</span>
        </div>
        <span class="status status--${o.emailStatus === 'enviado' ? 'ok' : 'warn'}">${o.emailStatus === 'enviado' ? 'Encargado avisado' : 'Sin notificar'}</span>
      </div>
      <ul>
        ${o.items.map(i => `<li><span>${esc(i.name)}${i.mode === 'alquiler' ? ` · ${i.days} ${i.days === 1 ? 'día' : 'días'}` : ''}</span><span>${money(i.line)}</span></li>`).join('')}
      </ul>
      <div class="order__foot"><span>${esc(o.pay)}${o.deposit > 0 ? ` · incluye garantía ${money(o.deposit)}` : ''}</span><b>${money(o.total)}</b></div>
    </article>`).join('');
}

/* ---------- 16. Cuenta ---------- */
function renderAccount(){
  const u = state.user;
  const mine = state.customProducts.length;
  if(!u){
    $('accountBox').innerHTML = `
      <div class="panel account">
        <div class="account__head">
          <div class="avatar avatar--lg" style="background:var(--muted)">?</div>
          <div><h2>Invitado</h2><span>Estás explorando sin perfil</span></div>
        </div>
        <ul class="facts"><li><span>Puntos Campus</span><b>${state.points}</b></li><li><span>Pedidos</span><b>${state.orders.length}</b></li></ul>
        <div class="btn-row"><button class="btn btn-orange" data-action="onboard">Crear mi perfil</button></div>
      </div>`;
    return;
  }
  const initials = u.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  $('accountBox').innerHTML = `
    <div class="panel account">
      <div class="account__head">
        <div class="avatar avatar--lg" style="background:var(--green)">${esc(initials)}</div>
        <div><h2>${esc(u.name)}</h2><span>${u.role === 'ofertante' ? 'Estudiante · ofrece cosas' : 'Estudiante · consigue cosas'}</span></div>
      </div>
      <ul class="facts">
        <li><span>Correo</span><b>${esc(u.email)}</b></li>
        <li><span>Carrera</span><b>${esc(u.career || '—')}</b></li>
        <li><span>Puntos Campus</span><b>${state.points}</b></li>
        <li><span>Pedidos</span><b>${state.orders.length}</b></li>
        <li><span>Mis publicaciones</span><b>${mine}</b></li>
      </ul>
      <div class="btn-row">
        <a class="btn btn-orange" href="#/publicar">Publicar algo</a>
        <button class="btn btn-ghost" data-action="onboard">Editar perfil</button>
        <button class="btn btn-ghost" data-action="logout">Cerrar sesión</button>
      </div>
    </div>`;
}

/* ---------- 17. Publicar ---------- */
function renderPublish(type){
  if(['alquiler','venta','digital'].includes(type)) $('pubType').value = type;
  const u = state.user || {};
  if(!$('pubName').value) $('pubName').value = u.name || '';
  if(!$('pubEmail').value) $('pubEmail').value = u.email || '';
  syncPublishFields();
}
function syncPublishFields(){
  const type = $('pubType').value;
  const sec = type === 'digital' ? 'apuntes' : 'alquiler';
  const prev = $('pubCat').value;
  $('pubCat').innerHTML = Object.keys(CATS).filter(k => CATS[k].section === sec)
    .map(k => `<option value="${k}">${CATS[k].emoji} ${CATS[k].label}</option>`).join('');
  if(CATS[prev] && CATS[prev].section === sec) $('pubCat').value = prev;
  $('pubDepositWrap').style.display = type === 'alquiler' ? 'block' : 'none';
  $('pubPriceLabel').textContent = type === 'alquiler' ? 'Precio por día (S/)' : 'Precio (S/)';
  $('pubCondLabel').textContent = type === 'digital' ? 'Materia y formato' : 'Estado del artículo';
  $('pubCond').placeholder = type === 'digital' ? 'Ej. Cálculo II · PDF 18 págs' : 'Ej. Como nuevo, poco uso';
  const enc = ENCARGADOS[CATS[$('pubCat').value].enc];
  $('pubEnc').textContent = `📩 Tu publicación le llegará a ${enc.name} (${enc.area}) para revisarla.`;
}
$('pubType').addEventListener('change', syncPublishFields);
$('pubCat').addEventListener('change', syncPublishFields);

$('publishForm').addEventListener('submit', async e => {
  e.preventDefault();
  const type = $('pubType').value;
  const cat = $('pubCat').value;
  const name = $('pubTitle').value.trim();
  const price = parseFloat($('pubPrice').value);
  const deposit = type === 'alquiler' ? (parseFloat($('pubDeposit').value) || 0) : 0;
  const cond = $('pubCond').value.trim();
  const desc = $('pubDesc').value.trim();
  const owner = $('pubName').value.trim();
  const email = $('pubEmail').value.trim();
  const phone = $('pubPhone').value.trim();
  if(!(price > 0)){ showToast('Pon un precio válido'); return; }

  const p = {
    id: Date.now(), name, cat, mode:type, price, old:null, deposit, owner,
    desc: desc || 'Publicado por un estudiante del campus.', custom:true
  };
  if(type === 'digital'){ p.format = cond; p.materia = cond.split('·')[0].trim(); }
  else p.cond = cond;

  if(!state.user) state.user = { name:owner, email, career:'', role:'ofertante' };

  const btn = $('pubSubmit');
  btn.disabled = true; btn.textContent = 'Enviando...';
  const enc = encOf(p);
  let ok = true;
  try{
    await sendEmail({
      to_email: enc.email,
      to_name: enc.name,
      customer_name: owner,
      customer_email: email,
      order_details: [
        'NUEVA PUBLICACIÓN PARA REVISAR',
        `Tipo: ${MODES[type]}`,
        `Categoría: ${CATS[cat].label}`,
        `Título: ${name}`,
        `Precio: ${money(price)}${type === 'alquiler' ? ' por día' : ''}`,
        type === 'alquiler' ? `Garantía: ${money(deposit)}` : null,
        `${type === 'digital' ? 'Materia/formato' : 'Estado'}: ${cond || '-'}`,
        `Descripción: ${desc || '-'}`,
        `WhatsApp: ${phone || '-'}`
      ].filter(Boolean).join('\n'),
      total: price.toFixed(2),
      location: 'Publicación nueva'
    });
  }catch(err){ ok = false; console.error('Error al enviar correo:', err); }

  state.customProducts.push(p);
  save();
  e.target.reset();
  btn.disabled = false; btn.textContent = 'Enviar publicación';
  showToast(ok ? `¡Publicado! ${enc.name} fue notificado` : 'Publicado, pero no se pudo enviar el correo');
  location.hash = '#/producto/' + p.id;
});

/* ---------- 18. Bienvenida / perfil ---------- */
function setRole(role){
  state.pendingRole = role;
  $('roleBuyer').classList.toggle('active', role === 'cliente');
  $('roleSeller').classList.toggle('active', role === 'ofertante');
}
function openOnboard(){
  const u = state.user || {};
  $('userName').value = u.name || '';
  $('userEmail').value = u.email || '';
  $('userCareer').value = u.career || '';
  setRole(u.role || 'cliente');
  $('onboardOverlay').classList.remove('hidden');
}
function closeOnboard(){ $('onboardOverlay').classList.add('hidden'); }

$('roleBuyer').addEventListener('click', () => setRole('cliente'));
$('roleSeller').addEventListener('click', () => setRole('ofertante'));
$('onboardForm').addEventListener('submit', e => {
  e.preventDefault();
  state.user = {
    name: $('userName').value.trim(),
    email: $('userEmail').value.trim(),
    career: $('userCareer').value.trim(),
    role: state.pendingRole
  };
  save();
  closeOnboard();
  showToast(`¡Hola, ${state.user.name.split(' ')[0]}!`);
  if(state.pendingRole === 'ofertante') location.hash = '#/publicar';
  else if(currentView() === 'cuenta') renderAccount();
});
$('onboardSkip').addEventListener('click', () => {
  state.skipped = true; save(); closeOnboard();
});

/* ---------- 19. Búsqueda ---------- */
const searchInput = $('searchInput');
const searchSuggest = $('searchSuggest');

function renderSuggestions(){
  const q = searchInput.value.trim().toLowerCase();
  if(!q){ searchSuggest.classList.remove('show'); return; }
  const matches = allProducts().filter(p => [p.name, p.materia, CATS[p.cat].label].join(' ').toLowerCase().includes(q)).slice(0, 6);
  if(!matches.length){ searchSuggest.classList.remove('show'); return; }
  searchSuggest.innerHTML = matches.map(p => `
    <div class="search-suggest__item" data-goto="${p.id}">
      <div class="swatch" style="background:${CATS[p.cat].color}">${CATS[p.cat].emoji}</div>
      ${esc(p.name)}<small>${MODES[p.mode]}</small>
    </div>`).join('');
  searchSuggest.classList.add('show');
}
searchInput.addEventListener('input', () => {
  state.search = searchInput.value;
  renderSuggestions();
  const v = currentView();
  if(v === 'alquiler' || v === 'apuntes') renderSection(v);
});
searchInput.addEventListener('focus', renderSuggestions);
searchInput.addEventListener('keydown', e => {
  if(e.key !== 'Enter') return;
  e.preventDefault();
  const q = searchInput.value.trim().toLowerCase();
  const first = allProducts().find(p => [p.name, p.materia, CATS[p.cat].label].join(' ').toLowerCase().includes(q));
  const sec = first ? CATS[first.cat].section : (currentView() === 'apuntes' ? 'apuntes' : 'alquiler');
  searchSuggest.classList.remove('show');
  searchInput.blur();
  if(currentView() === sec) renderSection(sec); else location.hash = '#/' + sec;
});

/* ---------- 20. Clics generales (botones que se crean dinámicamente) ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  if(!t.closest('.search-bar')) searchSuggest.classList.remove('show');
  let el;

  if((el = t.closest('[data-add]'))){ addToCart(Number(el.dataset.add), el.dataset.days ? Number(el.dataset.days) : undefined); return; }
  if((el = t.closest('[data-heart]'))){ toggleWish(Number(el.dataset.heart)); return; }
  if((el = t.closest('[data-pill]'))){
    const [sec, cat] = el.dataset.pill.split(':');
    state.filters[sec].cat = cat; renderSection(sec); return;
  }
  if((el = t.closest('[data-mode]'))){ state.filters.alquiler.mode = el.dataset.mode; renderSection('alquiler'); return; }
  if((el = t.closest('[data-fav-sec]'))){
    const sec = el.dataset.favSec;
    state.filters[sec].fav = !state.filters[sec].fav; renderSection(sec); return;
  }
  if((el = t.closest('[data-clear]'))){
    const sec = el.dataset.clear;
    Object.assign(state.filters[sec], { cat:'todos', sort:'relevancia', fav:false }, sec === 'alquiler' ? { mode:'todos' } : {});
    state.search = ''; searchInput.value = '';
    renderSection(sec); return;
  }
  if((el = t.closest('[data-inc]'))){ changeDays(Number(el.dataset.inc), 1); return; }
  if((el = t.closest('[data-dec]'))){ changeDays(Number(el.dataset.dec), -1); return; }
  if((el = t.closest('[data-rm]'))){ removeFromCart(Number(el.dataset.rm)); return; }
  if((el = t.closest('[data-goto]'))){
    state.search = ''; searchInput.value = '';
    searchSuggest.classList.remove('show');
    location.hash = '#/producto/' + el.dataset.goto; return;
  }
  if((el = t.closest('[data-action]'))){
    if(el.dataset.action === 'onboard') openOnboard();
    if(el.dataset.action === 'logout'){ state.user = null; save(); renderAccount(); showToast('Sesión cerrada'); }
  }
});

document.querySelectorAll('[data-sort-sec]').forEach(s => s.addEventListener('change', () => {
  state.filters[s.dataset.sortSec].sort = s.value;
  renderSection(s.dataset.sortSec);
}));

/* ---------- 21. Toast ---------- */
let toastTimer;
function showToast(text){
  $('toastText').textContent = text;
  $('toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2000);
}

/* ---------- 22. Arranque ---------- */
if(window.emailjs) emailjs.init({ publicKey: EMAIL_CONFIG.publicKey });
if(!state.user && !state.skipped) openOnboard();
renderCart();
updateBadges();
router();