(() => {
  const crt = document.querySelector('.crt');
  const screens = [...document.querySelectorAll('.scr')];
  const OFF = screens.length - 1;           // última pantalla: SYSTEM OFF
  let current = 0, powered = true, offTimer = null;

  function show(i) {
    clearTimeout(offTimer);
    current = Math.max(0, Math.min(OFF, i));
    screens.forEach((s, n) => s.classList.toggle('active', n === current));
    crt.classList.remove('off');
    powered = true;
    if (current === OFF) powerOff();
  }

  function powerOff() {
    offTimer = setTimeout(() => {         // tras el mensaje, la pantalla se apaga
      crt.classList.add('off');
      powered = false;
    }, 2500);
  }

  function powerOn() { show(0); }

  const actions = {
    home: () => show(0),
    prev: () => powered ? show(current - 1) : powerOn(),
    next: () => powered ? show(current + 1) : powerOn(),
    contact: () => show(4),
    off: () => show(OFF),
  };

  document.querySelectorAll('[data-act]').forEach(b =>
    b.addEventListener('click', () => actions[b.dataset.act]()));
  document.getElementById('playBtn').addEventListener('click', () => show(1));
  crt.addEventListener('click', () => { if (!powered) powerOn(); });

  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea')) return;
    if (e.key === 'ArrowRight') actions.next();
    if (e.key === 'ArrowLeft') actions.prev();
    if (e.key === 'Home') actions.home();
    if (e.key === 'Escape') actions.off();
  });

  // Formulario de contacto (validación + abre el cliente de correo)
  const form = document.getElementById('form');
  const status = document.getElementById('status');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const mensaje = form.mensaje.value.trim();
    if (!nombre || !mensaje) return (status.textContent = 'ERROR: completa nombre y mensaje.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (status.textContent = 'ERROR: email no válido.');
    const body = `${mensaje}\n\n${nombre} (${email})`;
    location.href = `mailto:felipeortizgamboa@example.com?subject=${encodeURIComponent('Contacto desde el portafolio')}&body=${encodeURIComponent(body)}`;
    status.textContent = 'MENSAJE LISTO PARA ENVIAR.';
    form.reset();
  });
})();
