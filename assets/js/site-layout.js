async function loadSitePartial(selector, path) {
    const placeholder = document.querySelector(selector);
    if (!placeholder) {
        throw new Error(`Missing site layout placeholder: ${selector}`);
    }

    const response = await fetch(path);
    if (!response.ok) {
        throw new Error(`Unable to load ${path}: ${response.status}`);
    }

    placeholder.insertAdjacentHTML("afterend", await response.text());
    placeholder.remove();
}

Promise.all([
    loadSitePartial("[data-site-header]", "/partials/site-header.html"),
    loadSitePartial("[data-site-footer]", "/partials/site-footer.html"),
]).then(() => {
    const currentPage = document.body.dataset.page;
    const activeLink = document.querySelector(`[data-nav-page="${currentPage}"]`);
    if (activeLink) {
        activeLink.setAttribute("aria-current", "page");
    }
}).catch((error) => {
    console.error("Unable to load the shared site layout.", error);
});
