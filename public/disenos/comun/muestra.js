// Barra de "página de muestra" y aviso que enseña qué recibiría el negocio.
(() => {
  const rubro = document.body.dataset.rubro;
  const norac = 'https://wa.me/51986110558?text=' + encodeURIComponent(`Hola, vi la muestra de página web para ${rubro} y quiero una así para mi negocio.`);
  const barra = document.createElement('div');
  barra.className = 'nl-barra';
  barra.innerHTML = `<span>Muestra de <a class="nl-casa" href="/es/disenos">Norac Labs</a>. El negocio es inventado.</span><a href="${norac}" target="_blank" rel="noopener">Quiero una así</a>`;
  document.body.prepend(barra);
  const d = document.createElement('dialog');
  d.className = 'nl-aviso';
  d.innerHTML = `<div><h2>Así te llegaría a tu WhatsApp</h2><p>En tu página, este botón abre el chat con el mensaje ya escrito:</p><p class="nl-chat"></p><a href="${norac}" target="_blank" rel="noopener">Quiero una página así</a><button type="button">Seguir viendo la muestra</button></div>`;
  document.body.append(d);
  d.querySelector('button').onclick = () => d.close();
  d.onclick = (e) => { if (e.target === d) d.close(); };
  window.avisar = (texto) => { d.querySelector('.nl-chat').textContent = texto; d.showModal(); };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-wa]'); if (b) window.avisar(b.dataset.wa); });
})();
