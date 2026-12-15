(function () {
    const overlay = document.getElementById('introOverlay');
    const body = document.body;

    if (!overlay) {
        body.classList.remove('intro-active');
        body.classList.add('nike-loaded');
        return;
    }

    // Evitar que el usuario haga scroll durante la intro
    window.scrollTo(0, 0);

    // Duración de la intro (ajústala a tu gusto)
    const INTRO_DURATION = 2600; // 2.6 segundos

    setTimeout(() => {
        overlay.classList.add('hidden');
        body.classList.remove('intro-active');
        body.classList.add('nike-loaded');

        // Opcional: eliminar el overlay del DOM después de la animación
        setTimeout(() => {
            overlay.remove();
        }, 900);
    }, INTRO_DURATION);

    // Opcional: si el usuario hace clic o toca, saltar la intro
    const skip = () => {
        if (!overlay.classList.contains('hidden')) {
            overlay.classList.add('hidden');
            body.classList.remove('intro-active');
            body.classList.add('nike-loaded');
            setTimeout(() => overlay.remove(), 900);
        }
    };
    overlay.addEventListener('click', skip);
    overlay.addEventListener('touchstart', skip, { passive: true });
})();