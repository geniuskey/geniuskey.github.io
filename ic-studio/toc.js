// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded affix "><a href="introduction.html">Introduction</a></li><li class="chapter-item expanded affix "><li class="part-title">Learn IC design</li><li class="chapter-item expanded "><a href="learn/index.html"><strong aria-hidden="true">1.</strong> Start here</a></li><li class="chapter-item expanded "><a href="learn/circuits.html"><strong aria-hidden="true">2.</strong> Circuits in ten minutes</a></li><li class="chapter-item expanded "><a href="learn/mosfet.html"><strong aria-hidden="true">3.</strong> The MOSFET</a></li><li class="chapter-item expanded "><a href="learn/cmos-logic.html"><strong aria-hidden="true">4.</strong> CMOS logic</a></li><li class="chapter-item expanded "><a href="learn/tutorial-inverter.html"><strong aria-hidden="true">5.</strong> Hands-on: design an inverter</a></li><li class="chapter-item expanded "><a href="learn/layout-basics.html"><strong aria-hidden="true">6.</strong> From circuit to silicon</a></li><li class="chapter-item expanded "><a href="learn/tutorial-layout.html"><strong aria-hidden="true">7.</strong> Hands-on: lay out the inverter</a></li><li class="chapter-item expanded "><a href="learn/analog-basics.html"><strong aria-hidden="true">8.</strong> Analog building blocks</a></li><li class="chapter-item expanded "><a href="learn/tutorial-amplifier.html"><strong aria-hidden="true">9.</strong> Hands-on: an amplifier</a></li><li class="chapter-item expanded "><a href="learn/tutorial-derive.html"><strong aria-hidden="true">10.</strong> Hands-on: start from a working design</a></li><li class="chapter-item expanded "><a href="learn/glossary.html"><strong aria-hidden="true">11.</strong> Glossary</a></li><li class="chapter-item expanded affix "><li class="part-title">Getting started</li><li class="chapter-item expanded "><a href="install.html"><strong aria-hidden="true">12.</strong> Installation</a></li><li class="chapter-item expanded "><a href="quick-tour.html"><strong aria-hidden="true">13.</strong> Quick tour</a></li><li class="chapter-item expanded "><a href="demos.html"><strong aria-hidden="true">14.</strong> Demo gallery and scripts</a></li><li class="chapter-item expanded "><a href="projects.html"><strong aria-hidden="true">15.</strong> Projects, libraries and cells</a></li><li class="chapter-item expanded "><a href="derive.html"><strong aria-hidden="true">16.</strong> Start from an earlier design</a></li><li class="chapter-item expanded "><a href="course-authoring.html"><strong aria-hidden="true">17.</strong> Your own course chapters</a></li><li class="chapter-item expanded affix "><li class="part-title">Design</li><li class="chapter-item expanded "><a href="schematic.html"><strong aria-hidden="true">18.</strong> Schematic editor</a></li><li class="chapter-item expanded "><a href="simulation.html"><strong aria-hidden="true">19.</strong> Simulation</a></li><li class="chapter-item expanded "><a href="layout.html"><strong aria-hidden="true">20.</strong> Layout editor</a></li><li class="chapter-item expanded "><a href="pcells.html"><strong aria-hidden="true">21.</strong> PCells and custom devices</a></li><li class="chapter-item expanded "><a href="verification.html"><strong aria-hidden="true">22.</strong> Verification: DRC, extraction and LVS</a></li><li class="chapter-item expanded "><a href="schematic-driven-layout.html"><strong aria-hidden="true">23.</strong> Schematic-driven layout</a></li><li class="chapter-item expanded "><a href="virtuoso-users.html"><strong aria-hidden="true">24.</strong> For Virtuoso users</a></li><li class="chapter-item expanded "><a href="layout-xl-comparison.html"><strong aria-hidden="true">25.</strong> Compared with Virtuoso Layout XL</a></li><li class="chapter-item expanded "><a href="limits.html"><strong aria-hidden="true">26.</strong> Status and limits</a></li><li class="chapter-item expanded "><a href="technology.html"><strong aria-hidden="true">27.</strong> Technology</a></li><li class="chapter-item expanded "><a href="platform.html"><strong aria-hidden="true">28.</strong> Platform builder: rules from existing drawings</a></li><li class="chapter-item expanded "><a href="tools.html"><strong aria-hidden="true">29.</strong> Tools: calculator, sweeps, generators and more</a></li><li class="chapter-item expanded "><a href="pixel-optics.html"><strong aria-hidden="true">30.</strong> Pixel optics: QE, crosstalk, photocurrent</a></li><li class="chapter-item expanded "><a href="process.html"><strong aria-hidden="true">31.</strong> Process emulation and process data</a></li><li class="chapter-item expanded affix "><li class="part-title">Automation</li><li class="chapter-item expanded "><a href="cli.html"><strong aria-hidden="true">32.</strong> Command line</a></li><li class="chapter-item expanded "><a href="mcp.html"><strong aria-hidden="true">33.</strong> MCP server for AI agents</a></li><li class="chapter-item expanded "><a href="python.html"><strong aria-hidden="true">34.</strong> Python API</a></li><li class="chapter-item expanded "><a href="extensions.html"><strong aria-hidden="true">35.</strong> Extensions</a></li><li class="chapter-item expanded affix "><li class="part-title">Reference</li><li class="chapter-item expanded "><a href="shortcuts.html"><strong aria-hidden="true">36.</strong> Keyboard shortcuts</a></li><li class="chapter-item expanded "><a href="formulas.html"><strong aria-hidden="true">37.</strong> Formulas and models</a></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0].split("?")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
