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
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded affix "><li class="part-title">Concepts and Basic Usage</li><li class="chapter-item expanded "><a href="1.00.00_intro.html"><strong aria-hidden="true">1.</strong> PathMap Intro</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="1.00.01_basics.html"><strong aria-hidden="true">1.1.</strong> Basic Structure</a></li></ol></li><li class="chapter-item expanded "><a href="1.01.00_algebraic_ops.html"><strong aria-hidden="true">2.</strong> Algebraic Operations</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="1.01.01_algebraic_traits.html"><strong aria-hidden="true">2.1.</strong> Traits and Values</a></li></ol></li><li class="chapter-item expanded "><a href="1.02.00_zippers.html"><strong aria-hidden="true">3.</strong> Zippers</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="1.02.01_zipper_trait.html"><strong aria-hidden="true">3.1.</strong> Base Trait</a></li><li class="chapter-item expanded "><a href="1.02.02_zipper_values.html"><strong aria-hidden="true">3.2.</strong> Value Access</a></li><li class="chapter-item expanded "><a href="1.02.03_zipper_paths.html"><strong aria-hidden="true">3.3.</strong> Paths and Absolute Paths</a></li><li class="chapter-item expanded "><a href="1.02.04_zipper_moving.html"><strong aria-hidden="true">3.4.</strong> Focus Moving</a></li><li class="chapter-item expanded "><a href="1.02.05_zipper_iter.html"><strong aria-hidden="true">3.5.</strong> Iteration</a></li><li class="chapter-item expanded "><a href="1.02.06_zipper_writing.html"><strong aria-hidden="true">3.6.</strong> Modifying the Trie</a></li><li class="chapter-item expanded "><a href="1.02.07_zipper_algebra.html"><strong aria-hidden="true">3.7.</strong> Algebra on Subtries</a></li></ol></li><li class="chapter-item expanded "><a href="1.03.00_multi_zipper.html"><strong aria-hidden="true">4.</strong> Concurrent Zippers</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="1.03.01_multithreading.html"><strong aria-hidden="true">4.1.</strong> Multi-threading</a></li></ol></li><li class="chapter-item expanded "><a href="1.04.00_abstract_zippers.html"><strong aria-hidden="true">5.</strong> Abstract Zippers and Virtual Tries</a></li><li class="chapter-item expanded "><a href="1.05.00_morphisms.html"><strong aria-hidden="true">6.</strong> Morphisms</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="1.05.01_catamorphism.html"><strong aria-hidden="true">6.1.</strong> Catamorphism</a></li><li class="chapter-item expanded "><a href="1.05.02_anamorphism.html"><strong aria-hidden="true">6.2.</strong> Anamorphism</a></li></ol></li><li class="chapter-item expanded "><a href="1.06.00_serialize_deserilize.html"><strong aria-hidden="true">7.</strong> Serialization and Deserialization</a></li><li class="chapter-item expanded affix "><li class="part-title">Building a Database on Pathmap</li><li class="chapter-item expanded "><a href="2.00.00_database_intro.html"><strong aria-hidden="true">8.</strong> Database Management</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="2.00.01_concurrency.html"><strong aria-hidden="true">8.1.</strong> Concurrency and Multi-threading</a></li></ol></li><li class="chapter-item expanded "><a href="2.01.00_encoding_overview.html"><strong aria-hidden="true">9.</strong> Encoding Data in Paths</a></li><li class="chapter-item expanded "><a href="2.02.00_primitive_representations.html"><strong aria-hidden="true">10.</strong> Primitive Representations</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="2.02.01_integer_encoding.html"><strong aria-hidden="true">10.1.</strong> Integers</a></li><li class="chapter-item expanded "><a href="2.02.02_float_encoding.html"><strong aria-hidden="true">10.2.</strong> Floating Point Numbers</a></li><li class="chapter-item expanded "><a href="2.02.03_point_encoding.html"><strong aria-hidden="true">10.3.</strong> Spatial Points (2D, 3D, etc.)</a></li><li class="chapter-item expanded "><a href="2.02.04_symbol_encoding.html"><strong aria-hidden="true">10.4.</strong> Strings and Symbols</a></li><li class="chapter-item expanded "><a href="2.02.05_fuzzy_search_encoding.html"><strong aria-hidden="true">10.5.</strong> Partial and Fuzzy String Search</a></li></ol></li><li class="chapter-item expanded "><li class="part-title">Examples</li><li class="chapter-item expanded affix "><li class="part-title">Discussions, Future Work, and Unresolved Issues</li><li class="chapter-item expanded "><a href="A.0001_map_root_values.html"><strong aria-hidden="true">11.</strong> Root Values in Maps &amp; Zippers</a></li><li class="chapter-item expanded "><a href="A.0002_smart_ptr_upgrade.html"><strong aria-hidden="true">12.</strong> Smart Ptr &amp; Resource Mgmt Improvement</a></li><li class="chapter-item expanded "><a href="A.0003_policy_API.html"><strong aria-hidden="true">13.</strong> Lattice / Policy API Improvment</a></li><li class="chapter-item expanded "><a href="A.0004_scouting_write_zipper.html"><strong aria-hidden="true">14.</strong> Scouting WriteZipper</a></li><li class="chapter-item expanded "><a href="A.0005_cached_cata_and_path_visibility.html"><strong aria-hidden="true">15.</strong> Cached Cata and Paths</a></li></ol>';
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
