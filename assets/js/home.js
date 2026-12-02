document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. CARRUSEL HERO FULL WIDTH
    // ---------------------------------------------------------
    const slidesFull = document.querySelectorAll('.carousel-slide-full');
    const dotsFull = document.querySelectorAll('.dot-full');
    const prevFull = document.querySelector('.carousel-prev-full');
    const nextFull = document.querySelector('.carousel-next-full');

    if (slidesFull.length > 0) {
        let currentFull = 0;
        let autoInterval;

        function updateCarouselFull(index) {
            slidesFull.forEach((slide, i) => slide.classList.toggle('active', i === index));
            dotsFull.forEach((dot, i) => dot.classList.toggle('active', i === index));
            currentFull = index;
        }

        function nextSlideFull() {
            updateCarouselFull((currentFull + 1) % slidesFull.length);
        }

        function prevSlideFull() {
            updateCarouselFull((currentFull - 1 + slidesFull.length) % slidesFull.length);
        }

        function resetAutoFull() {
            clearInterval(autoInterval);
            autoInterval = setInterval(nextSlideFull, 5500);
        }

        if (prevFull && nextFull) {
            prevFull.addEventListener('click', () => {
                prevSlideFull();
                resetAutoFull();
            });
            nextFull.addEventListener('click', () => {
                nextSlideFull();
                resetAutoFull();
            });
        }

        dotsFull.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                updateCarouselFull(idx);
                resetAutoFull();
            });
        });

        autoInterval = setInterval(nextSlideFull, 5500);
    }

    // ---------------------------------------------------------
    // 2. NOTICIAS DINÁMICAS Y MODAL DE LECTURA
    // ---------------------------------------------------------
    let noticiasHome = [];
    const container = document.getElementById('noticiasGridHome');
    const modalNoticia = document.getElementById('noticiaModal');
    const modalNoticiaContent = document.getElementById('modalNoticiaContent');
    const closeNoticiaBtn = document.getElementById('closeNoticiaModalBtn');

    function formatDate(dateString) {
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('es-MX', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
        } catch (e) {
            return dateString;
        }
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.replace(/[&<>]/g, (m) => {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }

    function abrirModalNoticia(noticia) {
        if (!modalNoticia || !modalNoticiaContent) return;
        const fechaFormateada = formatDate(noticia.date);
        modalNoticiaContent.innerHTML = `
            <h2>${escapeHtml(noticia.title)}</h2>
            <div class="fecha-modal"><i class="far fa-calendar-alt"></i> ${fechaFormateada}</div>
            <div class="contenido-modal">${noticia.content}</div>
        `;
        modalNoticia.classList.add('active');
    }

    function cerrarModalNoticia() {
        if (modalNoticia) modalNoticia.classList.remove('active');
    }

    if (closeNoticiaBtn) {
        closeNoticiaBtn.addEventListener('click', cerrarModalNoticia);
    }

    if (modalNoticia) {
        modalNoticia.addEventListener('click', (e) => {
            if (e.target === modalNoticia) cerrarModalNoticia();
        });
    }

    function renderNoticiasHome() {
        if (!container) return;
        if (noticiasHome.length === 0) {
            container.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:2rem;">No hay noticias disponibles</div>';
            return;
        }

        container.innerHTML = noticiasHome.map(noticia => `
            <div class="noticia-card" data-id="${noticia.id}">
                <div class="noticia-image" style="background-image: url('${noticia.imageUrl}');"></div>
                <div class="noticia-content">
                    <h3>${escapeHtml(noticia.title)}</h3>
                    <p style="font-size:0.85rem; color:#8c1d40; margin-bottom:0.5rem;">
                        <i class="far fa-calendar-alt"></i> ${formatDate(noticia.date)}
                    </p>
                    <p class="noticia-description" style="color:#4B5563;">${escapeHtml(noticia.excerpt)}</p>
                    <a href="#" class="noticia-link" data-id="${noticia.id}">Leer más <i class="fas fa-arrow-right"></i></a>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.noticia-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const noticia = noticiasHome.find(n => n.id === link.getAttribute('data-id'));
                if (noticia) abrirModalNoticia(noticia);
            });
        });

        container.querySelectorAll('.noticia-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.tagName === 'A') return;
                const noticia = noticiasHome.find(n => n.id === card.getAttribute('data-id'));
                if (noticia) abrirModalNoticia(noticia);
            });
        });
    }

    async function loadNewsHome() {
        if (!container) return;

        let datosNoticieros = null;

        for (const key of ['noticias', 'noticiasEducativas', 'noticiasData']) {
            const stored = localStorage.getItem(key);
            if (stored) {
                try {
                    datosNoticieros = JSON.parse(stored);
                    break;
                } catch (error) {
                    console.warn(`No se pudieron leer las noticias guardadas en ${key}.`, error);
                }
            }
        }

        if (datosNoticieros) {
            noticiasHome = Array.isArray(datosNoticieros)
                ? datosNoticieros
                : (Array.isArray(datosNoticieros.noticias) ? datosNoticieros.noticias : []);
            renderNoticiasHome();
            return;
        }

        try {
            const response = await fetch('assets/data/noticias.json');
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const data = await response.json();
            noticiasHome = Array.isArray(data)
                ? data
                : (Array.isArray(data.noticias) ? data.noticias : []);
        } catch (error) {
            console.warn('No se pudo cargar el archivo de noticias.', error);
            noticiasHome = [];
        }

        renderNoticiasHome();
    }

    loadNewsHome();
});

document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.ventaja-tab-btn');
    const tabPanels = document.querySelectorAll('.ventaja-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-ventaja');

            // Quitar estado activo de todos los botones y paneles
            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
            });

            // Activar el botón seleccionado y su panel correspondiente
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            const activePanel = document.getElementById(`panel-${targetId}`);
            if (activePanel) {
                activePanel.classList.add('active');
            }
        });
    });
});

// ---------------------------------------------------------
    // 3. PESTAÑAS INTERACTIVAS DE VENTAJAS + CARRUSEL MÓVIL
    // ---------------------------------------------------------
    const tabButtons = document.querySelectorAll('.ventaja-tab-btn');
    const tabPanels = document.querySelectorAll('.ventaja-panel');
    const ventajaDots = document.querySelectorAll('.ventaja-dot');
    const ventajaPrevBtn = document.getElementById('ventajaPrevBtn');
    const ventajaNextBtn = document.getElementById('ventajaNextBtn');
    const ventajasWrapper = document.getElementById('ventajasWrapper');

    if (tabButtons.length > 0) {
        let currentVentaja = 0;

        function setActiveVentaja(index) {
            const total = tabButtons.length;
            currentVentaja = (index + total) % total;

            tabButtons.forEach((btn, i) => {
                const isActive = i === currentVentaja;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });

            ventajaDots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentVentaja);
            });

            const targetId = tabButtons[currentVentaja].getAttribute('data-ventaja');
            tabPanels.forEach(panel => {
                panel.classList.toggle('active', panel.id === `panel-${targetId}`);
            });
        }

        // Clic directo en pestañas (PC)
        tabButtons.forEach((btn, index) => {
            btn.addEventListener('click', () => setActiveVentaja(index));
        });

        // Clic en puntitos (Móvil)
        ventajaDots.forEach((dot, index) => {
            dot.addEventListener('click', () => setActiveVentaja(index));
        });

        // Flechas anterior / siguiente (Móvil)
        if (ventajaPrevBtn) {
            ventajaPrevBtn.addEventListener('click', () => setActiveVentaja(currentVentaja - 1));
        }
        if (ventajaNextBtn) {
            ventajaNextBtn.addEventListener('click', () => setActiveVentaja(currentVentaja + 1));
        }

        // Deslizamiento táctil con el dedo (Swipe en Móvil)
        if (ventajasWrapper) {
            let touchStartX = 0;
            ventajasWrapper.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            ventajasWrapper.addEventListener('touchend', (e) => {
                const touchEndX = e.changedTouches[0].screenX;
                const diff = touchStartX - touchEndX;
                if (Math.abs(diff) > 45) {
                    if (diff > 0) {
                        setActiveVentaja(currentVentaja + 1); // Deslizó a la izquierda -> siguiente
                    } else {
                        setActiveVentaja(currentVentaja - 1); // Deslizó a la derecha -> anterior
                    }
                }
            }, { passive: true });
        }
    }