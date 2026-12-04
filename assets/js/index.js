// ACTIVIDADES
const actividades = {
    tirolesa: { titulo: "TIROLESA", desc: "Vive la adrenalina volando entre los pinos de la sierra.", carpeta: "assets/images/tirolesa", prefijo: "tirolesa_", total: 3 },
    cascada: { titulo: "BAJADA VASO CASCADA", desc: "Bajada al vaso de la cascada Salto del Agua Llovida.", carpeta: "assets/images/bajada_vaso_cascada", prefijo: "bajo_cascada_", total: 7 },
    senderismo: { titulo: "SENDERISMO", desc: "Senderos en el bosque de pino hacia la cascada.", carpeta: "assets/images/senderismo", prefijo: "senderismo_", total: 7 },
    mirador: { titulo: "MIRADOR", desc: "Vista panorámica de la sierra, ideal al atardecer.", carpeta: "assets/images/mirador", prefijo: "mirador_", total: 7 },
    acampados: { titulo: "ACAMPADOS", desc: "Zona de acampado, fogata y noche bajo las estrellas.", carpeta: "assets/images/acampados", prefijo: "acampados_", total: 4 }
};
// pinta las tarjetas de actividades
galeriaBox.innerHTML = Object.keys(actividades).map(k => { const a = actividades[k]; return `<div onclick="abrirModal('${k}')"><img src="${a.carpeta}/${a.prefijo}1.jpg"><div class="tag"><b>${a.titulo}</b><br>→</div></div>` }).join('');

const cabanas = {
    rustica: { titulo: "CABAÑA RÚSTICA", info: "2 recámaras • 1 baño • Hasta 4 personas", desc: "Acogedora y perfecta para parejas o familia chica", p1: "4 personas  $2,500", p2: "2 personas  $1,800", incluye: ["Cocina semi-equipada", "Fogata al aire libre", "Terraza de piedra", "Asador en terraza", "Estacionamiento privado", "A 15 min de la cascada"], carpeta: "assets/images/cabana_rustica", prefijo: "rustica_", total: 10, etiquetas: ["Sala","Sala con chimenea","Entrada","Cocina","Recámara 1","Recámara 2","Comedor","Exterior nocturna","Exterior de noche","Vista nocturna"] },
    premium: { titulo: "CABAÑA PREMIUM", info: "3 recámaras • 2 baños • Hasta 6 personas", desc: "La más amplia, ideal para familia grande y amigos", p1: "6 personas  $4,000", p2: "2 personas  $2,800", incluye: ["Cocina semi-equipada", "Fogata privada", "Terraza grande", "Asador en terraza", "Estacionamiento privado", "A 15 min de la cascada"], carpeta: "assets/images/cabana_premium", prefijo: "premium_", total: 8, etiquetas:["Recámara principal","Exterior de noche","Terraza","Recámara 2","Cocina","Recamara 3","Exterior nocturna","Sala con chimenea"] }
};
function cambiar(k) { const c = cabanas[k]; document.documentElement.style.setProperty('--accent', k === 'rustica' ? '#1b4d2e' : '#6b4423'); cTitulo.textContent = c.titulo; cInfo.textContent = c.info; cDesc.textContent = c.desc; p1.textContent = c.p1; p2.textContent = c.p2; let html = ''; for (let i = 1; i <= c.total; i++) { html += `<div><img src="${c.carpeta}/${c.prefijo}${i}.jpg"><div class="label">${c.etiquetas[i - 1] || ('Foto ' + i)}</div></div>` } fotosBox.innerHTML = html; lista.innerHTML = c.incluye.map(x => `<li>${x}</li>`).join(''); btnPremium.classList.toggle('active', k === 'premium'); btnRustica.classList.toggle('active', k === 'rustica'); btnReserva.href = `https://wa.me/526181267630?text=${encodeURIComponent('Hola, me interesa la ' + c.titulo + ' ' + c.p1)}`;AOS.refresh()  }
cambiar('rustica');

function abrirModal(k) { const a = actividades[k]; mTitulo.textContent = a.titulo; mDesc.textContent = a.desc; let html = ''; for (let i = 1; i <= a.total; i++) { html += `<img src="${a.carpeta}/${a.prefijo}${i}.jpg">` } mGaleria.innerHTML = html; mBtn.href = `https://wa.me/526181267630?text=${encodeURIComponent('Hola, me interesa la actividad ' + a.titulo)}`; modal.classList.add('abierto') }
function cerrarModal() { modal.classList.remove('abierto') }
modal.addEventListener('click', e => { if (e.target === modal) cerrarModal() });
