document.documentElement.classList.add('js');
const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Nome gigante: abre como OIVAS OLATI e cada letra gira no lugar até formar SÁVIO ITALO.
// Passar o mouse desvira de volta.
const nome = document.querySelector('.nome-gigante');
const letras = [];
nome.querySelectorAll('.nome-linha').forEach((linha) => {
  const de = [...linha.dataset.de];
  const para = [...linha.dataset.para];
  linha.textContent = '';
  de.forEach((c, i) => {
    const el = document.createElement('span');
    el.className = 'letra';
    el.textContent = c;
    el.dataset.de = c;
    el.dataset.para = para[i];
    linha.append(el);
    letras.push(el);
  });
});
let estado = 'de';
let fila = [];
function virar(para) {
  if (estado === para) return;
  estado = para;
  fila.forEach(clearTimeout);
  fila = [];
  letras.forEach((el) => el.classList.remove('girando'));
  letras.forEach((el, i) => {
    if (reduzir) { el.textContent = el.dataset[para]; return; }
    fila.push(setTimeout(() => {
      el.classList.add('girando');
      fila.push(setTimeout(() => {
        el.textContent = el.dataset[para];
        el.classList.remove('girando');
      }, 220));
    }, i * 75));
  });
}
if (reduzir) virar('para');
else setTimeout(() => virar('para'), 1000);
nome.addEventListener('mouseenter', () => virar('de'));
nome.addEventListener('mouseleave', () => virar('para'));

// Registro de execução: linhas em sequência
document.querySelectorAll('.registro-linhas li').forEach((li, i) => {
  if (reduzir) li.classList.add('mostrar');
  else setTimeout(() => li.classList.add('mostrar'), 1500 + i * 240);
});

// Topo ganha fundo depois de rolar
const topo = document.querySelector('.topo');
const marcarTopo = () => topo.classList.toggle('rolou', window.scrollY > 40);
marcarTopo();
window.addEventListener('scroll', marcarTopo, { passive: true });

// Revelação ao rolar
const alvos = document.querySelectorAll('[data-revelar]');
if (reduzir || !('IntersectionObserver' in window)) {
  alvos.forEach((el) => el.classList.add('visivel'));
} else {
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  alvos.forEach((el) => obs.observe(el));
}

// Telas dos projetos acompanham o mouse de leve
if (!reduzir && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.projeto-telas').forEach((telas) => {
    const area = telas.closest('.projeto');
    area.addEventListener('mousemove', (ev) => {
      const r = area.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      telas.style.transform = `perspective(1400px) rotateY(${x * 6}deg) rotateX(${-y * 5}deg) translate(${x * 14}px, ${y * 10}px)`;
    });
    area.addEventListener('mouseleave', () => { telas.style.transform = ''; });
  });
}

// Copiar e-mail
const aviso = document.querySelector('.aviso-copia');
document.querySelectorAll('[data-copiar]').forEach((botao) => {
  botao.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(botao.dataset.copiar);
      aviso.textContent = 'E-mail copiado.';
    } catch {
      aviso.textContent = 'Não foi possível copiar. Selecione o endereço acima.';
    }
  });
});
