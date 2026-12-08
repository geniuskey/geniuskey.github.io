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
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded affix "><a href="introduction.html">소개</a></li><li class="chapter-item expanded affix "><li class="part-title">IC 설계 배우기</li><li class="chapter-item expanded "><a href="learn/index.html"><strong aria-hidden="true">1.</strong> 여기서 시작하세요</a></li><li class="chapter-item expanded "><a href="learn/circuits.html"><strong aria-hidden="true">2.</strong> 10분 만에 보는 회로 기초</a></li><li class="chapter-item expanded "><a href="learn/mosfet.html"><strong aria-hidden="true">3.</strong> MOSFET</a></li><li class="chapter-item expanded "><a href="learn/cmos-logic.html"><strong aria-hidden="true">4.</strong> CMOS 논리 회로</a></li><li class="chapter-item expanded "><a href="learn/tutorial-inverter.html"><strong aria-hidden="true">5.</strong> 실습: 인버터 설계</a></li><li class="chapter-item expanded "><a href="learn/layout-basics.html"><strong aria-hidden="true">6.</strong> 회로에서 실리콘으로</a></li><li class="chapter-item expanded "><a href="learn/tutorial-layout.html"><strong aria-hidden="true">7.</strong> 실습: 인버터 레이아웃</a></li><li class="chapter-item expanded "><a href="learn/analog-basics.html"><strong aria-hidden="true">8.</strong> 아날로그 기본 블록</a></li><li class="chapter-item expanded "><a href="learn/tutorial-amplifier.html"><strong aria-hidden="true">9.</strong> 실습: 증폭기 설계</a></li><li class="chapter-item expanded "><a href="learn/tutorial-derive.html"><strong aria-hidden="true">10.</strong> 실습: 동작하는 설계에서 시작하기</a></li><li class="chapter-item expanded "><a href="learn/glossary.html"><strong aria-hidden="true">11.</strong> 용어집</a></li><li class="chapter-item expanded affix "><li class="part-title">시작하기</li><li class="chapter-item expanded "><a href="install.html"><strong aria-hidden="true">12.</strong> 설치</a></li><li class="chapter-item expanded "><a href="quick-tour.html"><strong aria-hidden="true">13.</strong> 빠른 둘러보기</a></li><li class="chapter-item expanded "><a href="demos.html"><strong aria-hidden="true">14.</strong> 데모 갤러리와 스크립트</a></li><li class="chapter-item expanded "><a href="projects.html"><strong aria-hidden="true">15.</strong> 프로젝트, 라이브러리, 셀</a></li><li class="chapter-item expanded "><a href="derive.html"><strong aria-hidden="true">16.</strong> 이전 설계에서 시작하기</a></li><li class="chapter-item expanded "><a href="course-authoring.html"><strong aria-hidden="true">17.</strong> 나만의 강좌 장 만들기</a></li><li class="chapter-item expanded affix "><li class="part-title">설계</li><li class="chapter-item expanded "><a href="schematic.html"><strong aria-hidden="true">18.</strong> 회로도 편집기</a></li><li class="chapter-item expanded "><a href="simulation.html"><strong aria-hidden="true">19.</strong> 시뮬레이션</a></li><li class="chapter-item expanded "><a href="layout.html"><strong aria-hidden="true">20.</strong> 레이아웃 편집기</a></li><li class="chapter-item expanded "><a href="pcells.html"><strong aria-hidden="true">21.</strong> PCell과 사용자 정의 소자</a></li><li class="chapter-item expanded "><a href="verification.html"><strong aria-hidden="true">22.</strong> 검증: DRC, 추출, LVS</a></li><li class="chapter-item expanded "><a href="schematic-driven-layout.html"><strong aria-hidden="true">23.</strong> 회로도 기반 레이아웃</a></li><li class="chapter-item expanded "><a href="virtuoso-users.html"><strong aria-hidden="true">24.</strong> Virtuoso 사용자를 위한 안내</a></li><li class="chapter-item expanded "><a href="layout-xl-comparison.html"><strong aria-hidden="true">25.</strong> Virtuoso Layout XL과의 비교</a></li><li class="chapter-item expanded "><a href="limits.html"><strong aria-hidden="true">26.</strong> 현재 수준과 한계</a></li><li class="chapter-item expanded "><a href="technology.html"><strong aria-hidden="true">27.</strong> 공정 기술(Technology)</a></li><li class="chapter-item expanded "><a href="platform.html"><strong aria-hidden="true">28.</strong> 플랫폼 빌더: 기존 도면에서 룰 만들기</a></li><li class="chapter-item expanded "><a href="tools.html"><strong aria-hidden="true">29.</strong> 도구: 계산기, 스윕, 생성기 등</a></li><li class="chapter-item expanded "><a href="pixel-optics.html"><strong aria-hidden="true">30.</strong> 픽셀 광학: QE, 크로스토크, 광전류</a></li><li class="chapter-item expanded "><a href="process.html"><strong aria-hidden="true">31.</strong> 공정 에뮬레이션과 공정 데이터</a></li><li class="chapter-item expanded affix "><li class="part-title">자동화</li><li class="chapter-item expanded "><a href="cli.html"><strong aria-hidden="true">32.</strong> 명령줄</a></li><li class="chapter-item expanded "><a href="mcp.html"><strong aria-hidden="true">33.</strong> AI 에이전트용 MCP 서버</a></li><li class="chapter-item expanded "><a href="python.html"><strong aria-hidden="true">34.</strong> Python API</a></li><li class="chapter-item expanded "><a href="extensions.html"><strong aria-hidden="true">35.</strong> 확장</a></li><li class="chapter-item expanded affix "><li class="part-title">참고</li><li class="chapter-item expanded "><a href="shortcuts.html"><strong aria-hidden="true">36.</strong> 키보드 단축키</a></li><li class="chapter-item expanded "><a href="formulas.html"><strong aria-hidden="true">37.</strong> 수식과 모델</a></li></ol>';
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
