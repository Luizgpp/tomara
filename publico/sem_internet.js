// Guarda os arquivos do app no aparelho. O mapa abre sem internet e, com ela,
// não espera baixar tudo outra vez. Os desejos não passam por aqui.
//
// publicacao/montar.sh preenche a lista com o resumo (SHA-256) de cada arquivo.
// Uma versão nova muda a lista, então o navegador instala este arquivo de novo,
// baixa o que mudou e a usa na próxima vez que o app abrir.
const RESUMOS = {
  "": "sha256-za2n8oCYwkfsmYf+IlA2DCwaGGpXTjFhpetzTaM0e3Y=",
  "assets/AssetManifest.bin": "sha256-dyNwN64tewupUEPPjZ5504AS+MkYLyjSkxYDib5fP2c=",
  "assets/AssetManifest.bin.json": "sha256-TPIB4sVjQSedBRb7MEfmiLp/A1+eLxmti7AEyj0K9TI=",
  "assets/FontManifest.json": "sha256-S3/9HfGvjROXbF3wCALgyU3WTZ8MbmH6TybFCur1PpI=",
  "assets/NOTICES": "sha256-w/OgDxioz7xk1/Vd3JmNXGaOofn7Oy18poNgtonTy+c=",
  "assets/fontes/Antonio.ttf": "sha256-0Fohap/rzc0AW2swBSwSYzvwJppZzjTM/OpehYKF36w=",
  "assets/fontes/BagelFatOne.ttf": "sha256-J1ZENUVsCThIj6ZUzlbkLwCiFFxxNMAqdO0NvE0+404=",
  "assets/fontes/BarlowCondensed-Bold.ttf": "sha256-SeKQ7JMCshrwMLZEkn+6PQyRhpkv4aQtTdRB62+K+PA=",
  "assets/fontes/BarlowCondensed-SemiBold.ttf": "sha256-oTlTfYv/4pa6eWve9I1oM5PdszozNPCWUCMjEjSm1R0=",
  "assets/fontes/BricolageGrotesque.ttf": "sha256-QT5zV4Cd3RL9gKlqijlt4OQBY41KzTyz43Uy8EcqxoI=",
  "assets/fontes/Figtree.ttf": "sha256-1R2g/YIVrvRJFb6eWD8NBEzAOiLxkVwWNVxSsGLa8Mc=",
  "assets/fontes/Gabarito.ttf": "sha256-bbeBkGFW9K3k7DncyXohhxLp01mFysURT2j5N4zdO/A=",
  "assets/fontes/Lexend.ttf": "sha256-BGRJWYGY8ZgkNR3NsGpg+i3P9vSsf66uTX9V+DX3A70=",
  "assets/fontes/licencas/Antonio.txt": "sha256-rpp1SwBt9yC7ZyHnt4wEmQ33NPhxlcYDMUD86rYL6/Y=",
  "assets/fontes/licencas/BagelFatOne.txt": "sha256-T0CrGWzPZ0BW/tiw5tT5GO6hg6FJvopnv/EjlBPrrak=",
  "assets/fontes/licencas/BarlowCondensed.txt": "sha256-GG11DrSWpMF6djhfgr5q6irBzy3gdKgR1jeGzzdOpz8=",
  "assets/fontes/licencas/BricolageGrotesque.txt": "sha256-S1p9jzf1YCYhyKjXNYpqLnExfmwjHGYeFa7wJ10+B7o=",
  "assets/fontes/licencas/Figtree.txt": "sha256-FA03Iz5/POcxN5i++pYAiTvM6vQaVfoPpa1S9/ZXomg=",
  "assets/fontes/licencas/Gabarito.txt": "sha256-IVBsxxBrv9SqHEA3HzP59Clhgqjku0ZljpmvJP60v8o=",
  "assets/fontes/licencas/Lexend.txt": "sha256-XahQWIfQ+n/pY0Rf1YhScH/aNK3+tlryXJnRUrqyhb0=",
  "assets/fontes/licencas/municipios-brasileiros.txt": "sha256-yCVKeP4+3LhB4N95vNIX4mJsKhP5N03YpRcp2I3AvIg=",
  "assets/fonts/MaterialIcons-Regular.otf": "sha256-Se0IKbVNGM26kkBRZ4W+jFtSwrWGX2OSCXpJv0BtVyQ=",
  "assets/fonts/fallback/Roboto-Regular.ttf": "sha256-eehRQEZX2sIQaz0irSVtR4JKmldlRY7bcskQKkWBbZU=",
  "assets/lugares/brasil.txt": "sha256-0vT2ervqfOm5lr86fWa1QrflmsThIUUA+2tYBF7KuYU=",
  "assets/lugares/cidades.txt": "sha256-eSs2g1cAQkkGO0aZDMgRrOyxn41DelRFvsOJqm0inmk=",
  "assets/lugares/mundo.txt": "sha256-n4QntNYLiqg1v/Irnpr5nz4pggHvEG6P9E1f/AmvAqk=",
  "assets/packages/material_ui/shaders/ink_sparkle.frag": "sha256-LcpauT1Owp6WP5lvORYyC6YIJelTffsUmmgAjHoWsCY=",
  "assets/shaders/ink_sparkle.frag": "sha256-LcpauT1Owp6WP5lvORYyC6YIJelTffsUmmgAjHoWsCY=",
  "assets/shaders/stretch_effect.frag": "sha256-q0EvB6W5tQtnqIWyTb4Wkpc4rihjBAfWSQySTK8KMiA=",
  "canvaskit/canvaskit.js": "sha256-Rxm1HI4qTiNxw7NShtsDnv33bc90WfuBC/X8yqIu42w=",
  "canvaskit/canvaskit.wasm": "sha256-88L/Fk8yQhfr4dhJABEOQlwBlfxj806LWN6EKgR+DBw=",
  "canvaskit/chromium/canvaskit.js": "sha256-uDbjCihLp4P/yRzGrb7apU7+ldGBbkJ4G7cjSn8NMWA=",
  "canvaskit/chromium/canvaskit.wasm": "sha256-4mnnF6rYSJge0H24VztPeSPM1VfS5pbylE9UH0/z358=",
  "favicon.png": "sha256-erJSX0uGtl0+THA1ihfloar29Df5nLzARtrXPVm7kBU=",
  "flutter_bootstrap.js": "sha256-ZgiaLlxdik0shFjG0L9iDv901I8U5iYUkNtWPPYqBtY=",
  "icons/Icon-192.png": "sha256-Pc6ZB3YC9wQhwcayokC8m4PWTYZoHUXyFUFDMQyYC+M=",
  "icons/Icon-512.png": "sha256-usyyBa5F8LQhvhZXJZtJQ6xAyVCUq4d/O8vhLNVE3L4=",
  "icons/Icon-maskable-192.png": "sha256-0shC4iqfTsnZlrIzc6kFyI2aIDsiDFwVGIWtYh+XS1w=",
  "icons/Icon-maskable-512.png": "sha256-au4Gzcq2sq73Sxc0xHePRCHS2hALD/nlKyG1UkAgKSk=",
  "main.dart.js": "sha256-BgRgg8Vd0CTiTHBYnnF2qM2WqWJ9tjaN2T+Tv9R5BvQ=",
  "manifest.json": "sha256-xDNKDwFnnhwbNJJj69h+nBgTgVLXvoHZVRowNZfZL/c="
};
const ARQUIVOS = 'tomara-5086bde972ed';

const raiz = new URL('./', self.location).href;

/** O nome de um arquivo do app na lista, ou nulo se não é dele. */
const nomeDe = (endereco) => {
  const { origin, pathname } = new URL(endereco);
  const limpo = origin + pathname;
  if (!limpo.startsWith(raiz)) return null;
  const nome = limpo.slice(raiz.length);
  return nome in RESUMOS ? nome : null;
};

// As letras que faltam na fonte do app, como emojis, vêm do Google Fonts.
const eLetra = (endereco) => new URL(endereco).origin === 'https://fonts.gstatic.com';

/** Baixa e guarda um arquivo. Recusa o que não é desta versão. */
const guardar = async (arquivos, endereco) => {
  const nome = nomeDe(endereco);
  if (nome === null) {
    if (eLetra(endereco) && !(await arquivos.match(endereco))) await arquivos.add(endereco);
    return;
  }
  if (await arquivos.match(raiz + nome)) return;
  const resposta = await fetch(raiz + nome, { cache: 'no-cache', integrity: RESUMOS[nome] });
  if (!resposta.ok) throw new Error(`${nome}: ${resposta.status}`);
  await arquivos.put(raiz + nome, resposta);
};

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    (async () => {
      const arquivos = await caches.open(ARQUIVOS);
      // O que a versão anterior usava, a nova também vai usar. Se algo falhar, a
      // anterior continua, e o navegador tenta depois.
      for (const nome of await caches.keys()) {
        if (nome === ARQUIVOS || !nome.startsWith('tomara-')) continue;
        const usados = await (await caches.open(nome)).keys();
        const enderecos = usados.map((pedido) => pedido.url);
        await Promise.all(
          enderecos.filter((endereco) => nomeDe(endereco) !== null).map((endereco) => guardar(arquivos, endereco)),
        );
        // Sem uma letra o app funciona, então ela não segura a versão nova.
        await Promise.allSettled(enderecos.filter(eLetra).map((endereco) => guardar(arquivos, endereco)));
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    (async () => {
      const nomes = await caches.keys();
      await Promise.all(nomes.filter((nome) => nome !== ARQUIVOS).map((nome) => caches.delete(nome)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (evento) => {
  evento.waitUntil(
    (async () => {
      const arquivos = await caches.open(ARQUIVOS);
      await Promise.allSettled(evento.data.map((endereco) => guardar(arquivos, endereco)));
    })(),
  );
});

self.addEventListener('fetch', (evento) => {
  const { method, mode, url } = evento.request;
  if (method !== 'GET') return;
  // O app já morou em /app/, e um ícone antigo ainda aponta para lá.
  if (mode === 'navigate' && /^\/app(\/|$)/.test(new URL(url).pathname)) {
    evento.respondWith(Response.redirect(raiz + new URL(url).search));
    return;
  }
  const nome = nomeDe(url);
  if (nome === null && !eLetra(url)) return;
  evento.respondWith(
    (async () => {
      const arquivos = await caches.open(ARQUIVOS);
      const guardado = await arquivos.match(nome === null ? url : raiz + nome, { ignoreVary: true });
      return guardado ?? fetch(evento.request);
    })(),
  );
});
