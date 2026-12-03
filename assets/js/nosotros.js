const btnOferta = document.getElementById('btnOfertaDesktop');
    const submenu = document.getElementById('desktopSubmenu');
    if(btnOferta && submenu) {
        btnOferta.addEventListener('click', (e) => { e.stopPropagation(); submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block'; });
        document.addEventListener('click', (e) => { if(!btnOferta.contains(e.target) && !submenu.contains(e.target)) submenu.style.display = 'none'; });
    }
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const mobilePanel = document.getElementById('mobileMenuPanel');
    if(mobileToggle) mobileToggle.addEventListener('click', () => { mobilePanel.style.display = mobilePanel.style.display === 'block' ? 'none' : 'block'; });
    const mobileOfertaBtn = document.getElementById('mobileOfertaBtn');
    const mobileSubmenuDiv = document.getElementById('mobileSubmenuList');
    const mobileChevron = document.getElementById('mobileChevron');
    if(mobileOfertaBtn && mobileSubmenuDiv) {
        mobileOfertaBtn.addEventListener('click', () => {
            const isVisible = mobileSubmenuDiv.style.display === 'block';
            mobileSubmenuDiv.style.display = isVisible ? 'none' : 'block';
            if(mobileChevron) mobileChevron.style.transform = isVisible ? 'rotate(0deg)' : 'rotate(180deg)';
        });
    }
    window.addEventListener('resize', () => {
        if(window.innerWidth > 992 && mobilePanel) mobilePanel.style.display = 'none';
        if(submenu) submenu.style.display = 'none';
    });

    // Contador animado con Intersection Observer
    const contadorElement = document.getElementById('contadorEstudiantes');
    const statsCard = document.getElementById('statsCard');
    let animado = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animado) {
                animado = true;
                let start = 0;
                const end = 46823;
                const duration = 2000;
                const increment = end / (duration / 16);
                const timer = setInterval(() => {
                    start += increment;
                    if (start >= end) {
                        contadorElement.innerText = end.toLocaleString();
                        clearInterval(timer);
                    } else {
                        contadorElement.innerText = Math.floor(start).toLocaleString();
                    }
                }, 16);
            }
        });
    }, { threshold: 0.5 });

    if (statsCard) observer.observe(statsCard);