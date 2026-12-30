// Guarda os arquivos do app para o mapa abrir sem internet. Com internet, vale
// sempre a versão do servidor. Os desejos não passam por aqui.
const ARQUIVOS = 'arquivos-do-app';

const eDoApp = (endereco) => {
  const url = new URL(endereco);
  // As letras que faltam na fonte do app, como emojis, vêm do Google Fonts.
  return url.origin === self.location.origin || url.origin === 'https://fonts.gstatic.com';
};

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (evento) => evento.waitUntil(self.clients.claim()));

self.addEventListener('message', (evento) => {
  evento.waitUntil(
    (async () => {
      const arquivos = await caches.open(ARQUIVOS);
      await Promise.allSettled(
        evento.data.filter(eDoApp).map(async (endereco) => {
          if (!(await arquivos.match(endereco))) await arquivos.add(endereco);
        }),
      );
    })(),
  );
});

self.addEventListener('fetch', (evento) => {
  const pedido = evento.request;
  if (pedido.method !== 'GET' || !eDoApp(pedido.url)) return;
  evento.respondWith(
    (async () => {
      const arquivos = await caches.open(ARQUIVOS);
      try {
        const resposta = await fetch(pedido);
        if (resposta.ok) evento.waitUntil(arquivos.put(pedido, resposta.clone()));
        return resposta;
      } catch (semInternet) {
        const guardado = await arquivos.match(pedido, { ignoreVary: true });
        if (guardado) return guardado;
        throw semInternet;
      }
    })(),
  );
});
