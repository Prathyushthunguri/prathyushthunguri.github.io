/* App look for the "My Engineering Guide" Android app.
   Runs only inside the app (its WebView adds "PrathyushEngineeringApp/" to the user agent);
   in a normal browser this file does nothing. */
(function initAppShell() {
    if (!/PrathyushEngineeringApp\//.test(navigator.userAgent)) return;

    var root = document.documentElement;
    root.classList.add('in-app');

    // Smooth fade between pages instead of a white flash (Chrome/WebView 126+).
    var vt = document.createElement('style');
    vt.textContent = '@view-transition { navigation: auto; }';
    document.head.appendChild(vt);

    var sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;
    var links = Array.prototype.slice.call(sidebar.querySelectorAll('.nav-links a'));
    if (!links.length) return;

    function linkTo(part) {
        return links.find(function (a) {
            return (a.getAttribute('href') || '').toLowerCase().indexOf(part) !== -1;
        });
    }
    function samePage(href) {
        var a = document.createElement('a');
        a.href = href;
        var strip = function (p) { return p.replace(/index\.html$/, '').replace(/\/$/, ''); };
        return strip(a.pathname) === strip(location.pathname);
    }

    // Top app bar with the current page name
    var active = sidebar.querySelector('.nav-links a.active');
    var bar = document.createElement('header');
    bar.className = 'app-bar';
    var title = document.createElement('span');
    title.className = 'app-bar__title';
    title.textContent = active ? active.textContent.trim() : 'My Engineering Guide';
    bar.appendChild(title);
    document.body.insertBefore(bar, document.body.firstChild);

    // Bottom tabs: Home, Experience, Projects, Notes, More
    var profileLink = sidebar.querySelector('.profile a');
    var tabs = [
        { label: 'Home', icon: 'fa-home', link: links[0] },
        { label: 'Experience', icon: 'fa-briefcase', link: linkTo('experience') },
        { label: 'Projects', icon: 'fa-cogs', link: linkTo('projects') },
        { label: 'Notes', icon: 'fa-book', link: profileLink }
    ];

    var nav = document.createElement('nav');
    nav.className = 'app-tabs';
    nav.setAttribute('aria-label', 'Main');
    var anyActive = false;

    tabs.forEach(function (t) {
        if (!t.link) return;
        var href = t.link.getAttribute('href');
        var a = document.createElement('a');
        a.href = href;
        a.innerHTML = '<i class="fas ' + t.icon + '" aria-hidden="true"></i><span></span>';
        a.querySelector('span').textContent = t.label;
        if (samePage(href)) {
            a.classList.add('is-active');
            a.setAttribute('aria-current', 'page');
            anyActive = true;
        }
        nav.appendChild(a);
    });

    var more = document.createElement('button');
    more.type = 'button';
    more.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i><span>More</span>';
    if (!anyActive) more.classList.add('is-active');
    more.addEventListener('click', function () {
        if (typeof window.toggleSidebar === 'function') window.toggleSidebar();
    });
    nav.appendChild(more);
    document.body.appendChild(nav);
})();
