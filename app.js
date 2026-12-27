// Añade aquí tus aplicaciones poco a poco.
// Pon los archivos dentro de la carpeta "descargas/"

const APPS = [
  {
    name: "lmvd_music",
    platform: "android",
    version: "v1.0",
    size: "Ligera (.apk)",
    icon: "🎵",
    color: "#ff6a00",
    description:
      "Reproductor de música rápido y sin complicaciones para Android. Reproduce desde carpetas, organiza tus Favoritos, consulta Recientes y Más Escuchadas, busca canciones al instante y disfruta de Temporizador y Modo Fiesta (Shake) para cambiar de tema agitando el móvil.",
    screenshots: [
      "assets/music-1.jpg",
      "assets/music-2.jpg",
      "assets/music-3.jpg"
    ],
    file: "descargas/app-release.apk"
  },
  {
    name: "lmvd_video (Android)",
    platform: "android",
    version: "v1.0",
    size: "Ligera (.apk)",
    icon: "📺",
    color: "#e62e2d",
    description:
      "Reproductor de vídeo y TV por IPTV para Android. Importa carpetas o vídeos locales, carga listas M3U locales o por URL, conecta cuentas Xtream o IPTV por dirección MAC, guarda tus canales favoritos y disfruta en pantalla completa.",
    disclaimer:
      "Aviso legal: lmvd_video es únicamente un reproductor multimedia. No incluye ni distribuye listas M3U, canales ni contenido audiovisual. El usuario es responsable del contenido que reproduzca.",
    screenshots: [
      "assets/video-1.jpg",
      "assets/video-2.jpg",
      "assets/video-3.jpg",
      "assets/video-4.jpg"
    ],
    file: "descargas/lmvd_video.apk"
  },
  {
    name: "lmvd_video (Windows Portable)",
    platform: "windows",
    version: "v1.0",
    size: "Portable (.exe / .zip)",
    icon: "🖥️",
    color: "#005ce6",
    description:
      "Versión portable para Windows de lmvd_video, sin instalación. Reproduce vídeos locales y listas IPTV (M3U local o URL, Xtream e IPTV MAC) con gestión de favoritos y pantalla completa.",
    disclaimer:
      "Aviso legal: lmvd_video es únicamente un reproductor multimedia. No incluye ni distribuye listas M3U, canales ni contenido audiovisual. El usuario es responsable del contenido que reproduzca.",
    screenshots: [
      "assets/video-4.jpg"
    ],
    file: "descargas/lmvd_video.zip"
  },
  {
    name: "lmvd_wifi (Android)",
    platform: "android",
    version: "v1.0",
    size: "Ligera (.apk)",
    icon: "📡",
    color: "#00a86b",
    description:
      "¡Olvídate de los cables USB y de subir archivos a la nube! Con lmvd_wifi envía y recibe fotos, vídeos, documentos y carpetas enteras al instante entre tu móvil y tu PC usando solo tu red WiFi. Detecta automáticamente los dispositivos conectados y transfiere a máxima velocidad local, sin límites de tamaño y sin gastar datos.",
    screenshots: [
      "assets/wifi-1.jpg"
    ],
    file: "descargas/lmvd_wifi.apk"
  },
  {
    name: "lmvd_wifi (Windows Portable)",
    platform: "windows",
    version: "v1.0",
    size: "Portable (.rar)",
    icon: "🚀",
    color: "#0077ff",
    description:
      "Tu centro de transferencias sin cables para Windows, listo para usar sin instalación. Conecta tu PC con tu móvil Android en segundos dentro de la misma red WiFi, envía y recibe archivos al instante a velocidad local y consulta el registro de actividad en tiempo real.",
    screenshots: [
      "assets/wifi-1.jpg"
    ],
    file: "https://github.com/lv073260-max/lmvd_server/releases/tag/v.1.1.2"
  },
  {
    name: "lmvd_DiskPartitioner",
    platform: "windows",
    version: "v1.0",
    size: "Portable (.rar)",
    icon: "💾",
    color: "#ff9900",
    description:
      "La forma más fácil de crear particiones de disco en Windows. Selecciona tu disco o partición, pulsa en Reducir volumen, elige el tamaño en gigas (GB) que quieres conservar en la partición actual y crea tu nueva partición en el espacio libre al instante.",
    screenshots: [
      "assets/Sin título.png"
    ],
    file: "descargas/lmvd_DiskPartitioner.rar"
  }
];

const grid = document.getElementById("appsGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

function renderApps() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = APPS.filter((app) => {
    const matchesPlatform = currentFilter === "all" || app.platform === currentFilter;
    const matchesQuery =
      app.name.toLowerCase().includes(query) ||
      app.description.toLowerCase().includes(query);
    return matchesPlatform && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No se encontraron aplicaciones con ese filtro.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((app) => {
      const isAndroid = app.platform === "android";
      const badgeClass = isAndroid ? "badge-android" : "badge-windows";
      const badgeLabel = isAndroid ? "Android" : "Windows Portable";
      const hasFile = Boolean(app.file);
      const shotsHtml =
        app.screenshots && app.screenshots.length
          ? `<div class="screenshots-strip">${app.screenshots
              .map(
                (src, idx) =>
                  `<a href="${src}" target="_blank" rel="noopener" title="Ver captura ${idx + 1}"><img src="${src}" alt="Captura ${idx + 1} de ${app.name}" class="shot-thumb" /></a>`
              )
              .join("")}</div>`
          : "";
      const disclaimerHtml = app.disclaimer
        ? `<p class="app-disclaimer">${app.disclaimer}</p>`
        : "";

      return `
        <article class="app-card">
          <div>
            <div class="app-top">
              <div class="app-icon" style="background: ${app.color}">${app.icon}</div>
              <span class="badge ${badgeClass}">${badgeLabel}</span>
            </div>
            <h2 class="app-title">${app.name}</h2>
            <p class="app-desc">${app.description}</p>
            ${disclaimerHtml}
            ${shotsHtml}
          </div>
          <div>
            <div class="app-meta">
              <span>Versión ${app.version}</span>
              <span>${app.size}</span>
            </div>
            <div style="margin-top: 12px;">
              ${
                hasFile
                  ? `<a class="download-btn" href="${app.file}" download>Descargar</a>`
                  : `<span class="download-btn disabled">Archivo pendiente</span>`
              }
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderApps();
  });
});

searchInput.addEventListener("input", renderApps);

renderApps();
