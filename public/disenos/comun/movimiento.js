// Base de movimiento de las muestras: fondos WebGL, textos que entran y medidas para celulares modestos.
gsap.registerPlugin(ScrollTrigger); gsap.defaults({ ease: 'power3.out' }); ScrollTrigger.config({ ignoreMobileResize: true });
window.MOV = (() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const modesto = (navigator.deviceMemory || 8) <= 3 || (navigator.hardwareConcurrency || 8) <= 4;
  const raton = { x: .5, y: .5 }, fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
  addEventListener('pointermove', e => { raton.x = e.clientX / innerWidth; raton.y = e.clientY / innerHeight; }, { passive: true });
  /** Corre `paso(segundos)` solo mientras el elemento se ve. Con movimiento reducido pinta una vez. */
  function ciclo(el, paso) {
    let id = 0, visto = false, ult = 0; const cada = modesto ? 32 : 0;
    const t = ms => { id = requestAnimationFrame(t); if (ms - ult < cada) return; ult = ms; paso(ms / 1000); };
    const mover = si => { cancelAnimationFrame(id); if (si && !document.hidden) id = requestAnimationFrame(t); };
    if (quieto) { paso(8); return () => paso(8); }
    new IntersectionObserver(es => { visto = es[es.length - 1].isIntersecting; mover(visto); }).observe(el);
    document.addEventListener('visibilitychange', () => mover(visto)); return () => {};
  }
  /** Fondo con un fragment shader. `datos()` da los uniforms en cada cuadro. Sin WebGL queda el color de la página. */
  function fondo(cv, frag, datos) {
    const g = cv.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' }); if (!g) return () => {};
    const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o)); return o; };
    const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    g.attachShader(p, sh(g.FRAGMENT_SHADER, 'precision highp float;uniform vec2 r;uniform float t;' + frag)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return () => {}; g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(p, 'a'), 2, g.FLOAT, false, 0, 0);
    const u = {}, L = n => u[n] ??= g.getUniformLocation(p, n), esc = modesto ? .4 : .6;
    const medir = () => { cv.width = Math.max(2, cv.clientWidth * esc); cv.height = Math.max(2, cv.clientHeight * esc); g.viewport(0, 0, cv.width, cv.height); };
    medir(); new ResizeObserver(medir).observe(cv);
    return ciclo(cv, t => { const d = datos(t); g.uniform2f(L('r'), cv.width, cv.height); g.uniform1f(L('t'), t); for (const k in d) { const v = d[k]; typeof v === 'number' ? g.uniform1f(L(k), v) : g['uniform' + v.length + 'f'](L(k), ...v); } g.drawArrays(g.TRIANGLES, 0, 3); });
  }
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  /** Parte un título en palabras con recorte, para que suban desde su línea. */
  function partir(el) { const t = el.textContent; el.setAttribute('aria-label', t); el.innerHTML = t.split(' ').map(w => `<span class="pal" aria-hidden="true"><span></span></span>`).join(' '); el.querySelectorAll('.pal>span').forEach((s, i) => s.textContent = t.split(' ')[i]); return el.querySelectorAll('.pal>span'); }
  /** Títulos que suben palabra por palabra al aparecer. */
  function titulos(sel) { if (quieto) return; gsap.utils.toArray(sel).forEach(h => { const p = partir(h); gsap.from(p, { yPercent: 115, rotate: 5, duration: .9, stagger: .06, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 86%' } }); }); }
  return { quieto, modesto, fino, raton, ciclo, fondo, rgb, partir, titulos };
})();
