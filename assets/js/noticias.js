/* =========================================================
   SCRIPT DE PÁGINA DE NOTICIAS - RED EDUCATIVA MÉXICO
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
    // Datos de ejemplo (luego se reemplazarán por fetch() a tu API PHP/MySQL)
    const noticiasData = [
        {
            id: 1,
            titulo: 'Convocatoria Abierta: Becas Académicas 2026 para Nivel Medio Superior',
            categoria: 'Convocatorias',
            fecha: '1 de diciembre de 2026',
            imagen: '../assets/img/img1.JPG',
            resumen: 'Conoce los requisitos y fechas clave para postularte a nuestro programa de apoyo económico con validez oficial SEP.',
            contenido: `
                <p>La Fundación Red Educativa México abre su nueva convocatoria de becas académicas dirigida a jóvenes y adultos que desean concluir su preparatoria en modalidad flexible.</p>
                <p>Los aspirantes seleccionados podrán obtener porcentajes de apoyo en inscripción y colegiaturas mensuales, manteniendo acompañamiento personalizado por parte de nuestros tutores académicos.</p>
                <p>Para iniciar tu trámite, acude a tu sucursal más cercana o solicita información directamente desde nuestro formulario de becas en la página principal.</p>
            `
        },
        {
            id: 2,
            titulo: 'Ceremonia de Graduación Generación 2026: Acuerdo 286',
            categoria: 'Eventos',
            fecha: '24 de noviembre de 2026',
            imagen: '../assets/img/img2.jpg',
            resumen: 'Más de 180 egresados recibieron su certificado oficial tras acreditar exitosamente su evaluación global.',
            contenido: `
                <p>Con gran orgullo celebramos la ceremonia de entrega de certificados para los egresados de la Ruta SEP-286, quienes demostraron su compromiso y preparación académica.</p>
                <p>Durante el evento, autoridades educativas destacaron el esfuerzo de estudiantes que combinaron su vida laboral y familiar para alcanzar esta meta profesional.</p>
            `
        },
        {
            id: 3,
            titulo: 'Nuevo Convenio de Certificación Internacional en Idiomas',
            categoria: 'Académico',
            fecha: '15 de noviembre de 2026',
            imagen: '../assets/img/img3.jpg',
            resumen: 'Ampliamos nuestra oferta con evaluaciones estandarizadas de inglés alineadas al Marco Común Europeo.',
            contenido: `
                <p>Con el objetivo de fortalecer el perfil profesional de nuestros alumnos, incorporamos certificaciones de dominio del idioma inglés con reconocimiento nacional e internacional.</p>
                <p>Los cursos preparatorios estarán disponibles tanto en modalidad en línea en vivo como presencial en nuestras sedes principales.</p>
            `
        },
        {
            id: 4,
            titulo: 'Programa de Especialización para Elementos de Seguridad Pública',
            categoria: 'Académico',
            fecha: '5 de noviembre de 2026',
            imagen: '../assets/img/img1.JPG',
            resumen: 'Inician inscripciones para carreras ejecutivas enfocadas en profesionalización y marco jurídico vigente.',
            contenido: `
                <p>Diseñamos un plan de estudios modular adaptado a los turnos y necesidades operativas de los integrantes de corporaciones de seguridad pública y privada.</p>
                <p>El programa cuenta con docentes especializados en derecho penal, protocolos de actuación y gestión administrativa.</p>
            `
        },
        {
            id: 5,
            titulo: 'Jornada de Orientación Vocacional y Regularización Gratuita',
            categoria: 'Eventos',
            fecha: '28 de octubre de 2026',
            imagen: '../assets/img/img2.jpg',
            resumen: 'Asiste a nuestros talleres abiertos para resolver dudas sobre equivalencias, revalidación y modalidades de estudio.',
            contenido: `
                <p>Este fin de semana nuestras sedes abrirán sus puertas para brindar asesoría gratuita sobre homologación de estudios previos y rutas aceleradas de titulación.</p>
                <p>No es necesario registro previo; nuestros asesores evaluarán tu historial académico al momento.</p>
            `
        },
        {
            id: 6,
            titulo: 'Ampliamos Horarios de Atención en Línea y Fines de Semana',
            categoria: 'Convocatorias',
            fecha: '18 de octubre de 2026',
            imagen: '../assets/img/img3.jpg',
            resumen: 'Nuevos grupos sabatinos y asesorías virtuales vespertinas para quienes trabajan entre semana.',
            contenido: `
                <p>Pensando en quienes buscan superarse sin descuidar su empleo actual, habilitamos nuevos horarios sabatinos y sesiones de tutoría virtual de lunes a viernes hasta las 21:00 horas.</p>
                <p>Consulta la disponibilidad del programa de tu interés en la sección de Oferta Educativa.</p>
            `
        }
    ];

    const grid = document.getElementById('noticiasGrid');
    const filtrosContainer = document.getElementById('categoriasFiltros');
    const buscadorInput = document.getElementById('buscadorNoticias');
    const modal = document.getElementById('noticiaModal');
    const modalContent = document.getElementById('modalNoticiaContent');
    const closeModalBtn = document.getElementById('closeNoticiaModalBtn');

    let categoriaActual = 'Todas';
    let textoBusqueda = '';

    function abrirModal(noticia) {
        if (!modal || !modalContent) return;
        modalContent.innerHTML = `
            <img src="${noticia.imagen}" alt="${noticia.titulo}" class="modal-noticia-img">
            <div class="modal-noticia-meta">
                <span class="noticias-badge" style="margin-bottom:0; background:rgba(90,12,40,0.08); color:#5A0C28; border-color:#D4AF37;">
                    ${noticia.categoria}
                </span>
                <span class="noticia-fecha" style="margin-bottom:0;">
                    <i class="far fa-calendar-alt"></i> ${noticia.fecha}
                </span>
            </div>
            <h2>${noticia.titulo}</h2>
            <div class="modal-noticia-texto">${noticia.contenido}</div>
        `;
        modal.classList.add('active');
    }

    function cerrarModal() {
        if (modal) modal.classList.remove('active');
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', cerrarModal);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) cerrarModal();
        });
    }

    function renderNoticias() {
        if (!grid) return;

        const filtradas = noticiasData.filter(noticia => {
            const coincideCategoria = categoriaActual === 'Todas' || noticia.categoria === categoriaActual;
            const coincideTexto =
                noticia.titulo.toLowerCase().includes(textoBusqueda) ||
                noticia.resumen.toLowerCase().includes(textoBusqueda);
            return coincideCategoria && coincideTexto;
        });

        if (filtradas.length === 0) {
            grid.innerHTML = `
                <div class="sin-resultados">
                    <i class="far fa-folder-open" style="font-size:2.5rem; color:#D4AF37; margin-bottom:0.8rem;"></i>
                    <h3>No encontramos noticias con ese filtro</h3>
                    <p>Intenta con otra palabra clave o selecciona "Todas" las categorías.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = filtradas.map(noticia => `
            <article class="noticia-card" data-id="${noticia.id}">
                <div class="noticia-img-wrapper">
                    <img src="${noticia.imagen}" alt="${noticia.titulo}" loading="lazy">
                    <span class="noticia-categoria-tag">${noticia.categoria}</span>
                </div>
                <div class="noticia-body">
                    <div class="noticia-fecha">
                        <i class="far fa-calendar-alt"></i> ${noticia.fecha}
                    </div>
                    <h2 class="noticia-titulo">${noticia.titulo}</h2>
                    <p class="noticia-resumen">${noticia.resumen}</p>
                    <div class="noticia-footer">
                        <span class="btn-leer-mas">Leer nota completa <i class="fas fa-arrow-right"></i></span>
                    </div>
                </div>
            </article>
        `).join('');

        grid.querySelectorAll('.noticia-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = Number(card.getAttribute('data-id'));
                const noticia = noticiasData.find(n => n.id === id);
                if (noticia) abrirModal(noticia);
            });
        });
    }

    // Eventos de botones de categoría
    if (filtrosContainer) {
        filtrosContainer.querySelectorAll('.filtro-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                filtrosContainer.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                categoriaActual = btn.getAttribute('data-categoria');
                renderNoticias();
            });
        });
    }

    // Evento de buscador en tiempo real
    if (buscadorInput) {
        buscadorInput.addEventListener('input', (e) => {
            textoBusqueda = e.target.value.trim().toLowerCase();
            renderNoticias();
        });
    }

    renderNoticias();
});