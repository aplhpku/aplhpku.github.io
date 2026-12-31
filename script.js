(() => {
    const headerSlot = document.querySelector("[data-site-header]");
    const footerSlot = document.querySelector("[data-site-footer]");

    if (!headerSlot || !footerSlot) {
        throw new Error("Site header and footer placeholders are required.");
    }

    const isFileProtocol = window.location.protocol === "file:";
    const links = isFileProtocol
        ? {
            home: "./index.html",
            bio: "./cv/index.html",
            gallery: "./menu/index.html"
        }
        : {
            home: "/",
            bio: "/cv/index.html",
            gallery: "/menu/index.html"
        };

    if (isFileProtocol) {
        const portalLinks = document.querySelectorAll(".portal-card");
        if (portalLinks[0]) portalLinks[0].href = links.bio;
        if (portalLinks[1]) portalLinks[1].href = links.gallery;
    }

    const path = window.location.pathname.toLowerCase().replace(/\/+$/, "") || "/";
    const fileName = path.split("/").pop();
    const page = path.replace(/\/index\.html$|\.html$/, "");
    const currentPage = isFileProtocol
        ? fileName === "bio.html"
            ? "bio"
            : fileName === "galery.html"
                ? "gallery"
                : fileName === "beranda.html" || fileName === ""
                    ? "home"
                    : ""
        : page.endsWith("/cv") || page.endsWith("/bio")
            ? "bio"
            : page.endsWith("/menu") || page.endsWith("/galeri")
                ? "gallery"
                : page === "" || page === "/"
                    ? "home"
                    : "";

    document.body.classList.toggle("page-bio", currentPage === "bio");
    document.body.classList.toggle("page-gallery", currentPage === "gallery");
    document.body.classList.toggle("page-home", currentPage === "home");

    const active = (targetPage) => currentPage === targetPage ? ' aria-current="page"' : "";
    const hasBreadcrumb = currentPage === "bio" || currentPage === "gallery";
    const breadcrumb = hasBreadcrumb
        ? `<nav class="site-breadcrumb" aria-label="Breadcrumb">
                <ol>
                    <li><a href="${links.home}">Beranda</a></li>
                    <li><span aria-current="page">${currentPage === "bio" ? "Bio" : "Galeri"}</span></li>
                </ol>
            </nav>`
        : "";

    headerSlot.outerHTML = `
        <header class="site-header${hasBreadcrumb ? " site-header--with-breadcrumb" : ""}">
            <div class="brand-group">
                <a href="${links.home}" class="brand" aria-label="Harzen M, Beranda">
                    <svg class="brand-mark" aria-hidden="true" width="312" height="312" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="harzenGold" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stop-color="#f6d38a"/>
                                <stop offset="50%" stop-color="#d4a359"/>
                                <stop offset="100%" stop-color="#946f30"/>
                            </linearGradient>
                        </defs>
                        <path d="M15 12H24V27H32L27 35H24V52H15V12Z" stroke="url(#harzenGold)" stroke-width="2.2" stroke-linejoin="miter"/>
                        <path d="M40 12H49V52H40V37H32L37 29H40V12Z" stroke="url(#harzenGold)" stroke-width="2.2" stroke-linejoin="miter"/>
                    </svg>
                    <span>Harzen</span>
                </a>
                <a href="mailto:saya@harzenm.com" class="header-email" title="Kirim Email ke Harzen" aria-label="Kirim Email ke Harzen">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="url(#harzenGold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect width="20" height="16" x="2" y="4" rx="2"/>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                </a>
            </div>
            <nav class="top-nav" aria-label="Navigasi utama">
                <a href="${links.home}"${active("home")}>Beranda</a>
                <a href="${links.bio}"${active("bio")}>Bio</a>
                <a href="${links.gallery}"${active("gallery")}>Galeri</a>
                <details class="nav-dropdown">
                    <summary>Aplikasi</summary>
                    <div class="dropdown-menu">
                        <a href="https://app.harzenm.com">BQ to DL</a>
                    </div>
                </details>
            </nav>
        </header>
        ${breadcrumb}`;

    footerSlot.outerHTML = `
        <footer class="site-footer">
            &copy; ${new Date().getFullYear()} Harzen &bull; harzenm.com
        </footer>`;
})();
