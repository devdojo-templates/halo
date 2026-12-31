/*
    Halo — the reveal system and the copy-email touch.

    The layout head adds .js to the html element before first paint, so the
    reveal styles in site.css only ever hide content when this file is able
    to reveal it again. Everything degrades to a fully visible page.

    Pages change in place (instant navigation swaps <main>): setUp(root)
    owns everything inside <main> and runs again for each new main, tearing
    down the previous observer first; the footer's copy-email binds once.
*/
(function () {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var observer = null;

    // Scroll reveals — flip .is-visible once, then stop watching. Scoped to
    // the root it is given, so a swapped-in <main> gets watched afresh.
    function setUp(root) {
        if (observer) {
            observer.disconnect();
            observer = null;
        }

        var targets = root.querySelectorAll('[data-reveal]');
        if (reduced || !('IntersectionObserver' in window)) {
            targets.forEach(function (el) { el.classList.add('is-visible'); });
        } else {
            observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
            targets.forEach(function (el) { observer.observe(el); });
        }
    }

    setUp(document);

    document.addEventListener('instant:navigated', function (event) {
        setUp(event.detail.main);
    });

    // Copy email — the footer's mailto link copies instead when JS is here.
    // The footer persists across page changes, so this binds once.
    document.querySelectorAll('[data-copy-email]').forEach(function (link) {
        var label = link.querySelector('[data-copy-label]');
        if (!label || !navigator.clipboard) return;
        var original = label.textContent;
        var timer = null;
        link.addEventListener('click', function (event) {
            event.preventDefault();
            navigator.clipboard.writeText(link.getAttribute('data-copy-email')).then(function () {
                label.textContent = 'Copied!';
                clearTimeout(timer);
                timer = setTimeout(function () { label.textContent = original; }, 1600);
            }, function () {
                // Clipboard refused (permissions, embeds) — open the mail app instead.
                window.location.href = link.href;
            });
        });
    });
})();
