/* Español o gallego: ?lang=, lo último elegido o el idioma del navegador. El juego lo recibe en el enlace. */
const guarda = v => { try { if (v) localStorage.setItem('compos.lang', v); return localStorage.getItem('compos.lang') } catch { return null } }
const pon = l => { document.documentElement.lang = l; for (const a of document.querySelectorAll('[data-juego]')) a.search = '?lang=' + l }
const pide = new URLSearchParams(location.search).get('lang')
pon((['es', 'gl'].includes(pide) ? pide : guarda()) ?? (navigator.language.startsWith('gl') ? 'gl' : 'es'))
document.getElementById('idioma').addEventListener('click', () => { const l = document.documentElement.lang === 'es' ? 'gl' : 'es'; guarda(l); pon(l) })
