/* js/components.js
   Single source of truth for the markup that repeats, byte-for-byte,
   on every page: the <head> boilerplate, the site header/nav, the
   back-to-top button, and the footer. A page includes a piece by
   dropping a plain (non-deferred) <script> tag exactly where that
   piece should appear:

     <script src="js/components.js" data-component="head"></script>
     <script src="js/components.js" data-component="header"></script>
     <script src="js/components.js" data-component="backtotop"></script>
     <script src="js/components.js" data-component="footer"></script>

   (use "../js/components.js" from projects/, teachings/, music/ — see
   PAGE PREFIX below). Because these scripts are neither deferred nor
   async, each one runs the instant the parser reaches it, so the
   markup it writes lands in exactly that spot with no flash of
   missing content and no build step.

   This file is pure rendering logic — you should rarely need to
   touch it. The actual project/teaching/music content (titles,
   dates, descriptions) lives in js/site-data.js instead, which must
   be loaded before this file (see the <script src="js/site-data.js">
   line right above every data-component="head" include). Edit that
   file to add/remove/reorder/describe a project — every page's nav
   dropdown, and projects.html's Featured section and Project
   Timeline, all read from that same SITE_DATA.PROJECTS list, so one
   edit there shows up everywhere. A project with `hidden: true` is
   skipped entirely (no markup emitted), which is how "coming soon"
   placeholders stay off the nav without a commented-out block to
   keep in sync.
*/

(function () {
  "use strict";

  var PROJECTS = SITE_DATA.PROJECTS;
  var TEACHINGS = SITE_DATA.TEACHINGS;
  var MUSIC = SITE_DATA.MUSIC;

  // Absolute origin, needed because Open Graph tags (used for link previews
  // in iMessage, Slack, etc.) require an absolute image URL — a relative
  // path works for the browser but not for an external crawler.
  var SITE_URL = "https://leoliang.github.io/";

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function navItemsHtml(base, items) {
    return items
      .filter(function (item) { return !item.hidden; })
      .map(function (item) {
        var span = item.date ? "<span>" + escapeHtml(item.date) + "</span>" : "";
        return '<li><a href="' + base + item.href + '">' + escapeHtml(item.title) + span + "</a></li>";
      })
      .join("\n              ");
  }

  function socialIconsHtml(base) {
    return (
      '<a href="https://www.linkedin.com/in/ileoliang" aria-label="LinkedIn"><img src="' + base + 'images/icons/linkedinicon.png" alt="" class="nav-icon"></a>\n' +
      '      <a class="email-link" href="#" hidden aria-label="Email"><img src="' + base + 'images/icons/emailicon.png" alt="" class="nav-icon"></a>\n' +
      '      <a href="https://github.com/lleoliang" aria-label="GitHub"><img src="' + base + 'images/icons/githubicon.png" alt="" class="nav-icon"></a>'
    );
  }

  var TEMPLATES = {
    // The <link>/<meta> tags are inserted as markup; js/main.js is
    // created as a real <script> element instead (see below), since a
    // <script> written via insertAdjacentHTML never executes.
    head: function (base) {
      var projectCss = this.hasAttribute("data-project-css")
        ? '\n  <link rel="stylesheet" href="' + base + 'css/project.css">'
        : "";

      // Open Graph tags for link previews (iMessage, Slack, etc.). A
      // matching PROJECTS entry (by filename, same lookup as proj-date/
      // proj-sub) supplies its own title/description/image; otherwise
      // fall back to the page's own <title>/<meta description> and a
      // generic site image.
      var file = location.pathname.split("/").pop();
      var match = PROJECTS.filter(function (p) {
        return p.href.split("/").pop() === file;
      })[0];
      var ogTitle = match ? match.title : document.title;
      var descEl = document.querySelector('meta[name="description"]');
      var ogDesc = match ? match.blurb.replace(/<[^>]+>/g, "") : (descEl ? descEl.content : "");
      var ogImage = SITE_URL + (match && (match.ogImage || match.img) ? (match.ogImage || match.img) : "images/profile/headshot.PNG");
      var ogUrl = SITE_URL.replace(/\/$/, "") + location.pathname;
      var og =
        '\n  <meta property="og:title" content="' + escapeHtml(ogTitle) + '">' +
        '\n  <meta property="og:description" content="' + escapeHtml(ogDesc) + '">' +
        '\n  <meta property="og:image" content="' + ogImage + '">' +
        '\n  <meta property="og:url" content="' + ogUrl + '">' +
        '\n  <meta name="twitter:card" content="summary_large_image">';

      return (
        '<link rel="icon" type="image/png" href="' + base + 'favicon.png">\n' +
        '  <link rel="stylesheet" href="' + base + 'css/styles.css">' + projectCss + og
      );
    },

    header: function (base) {
      var aboutHref = base + "index.html#about";
      return (
        '<header class="site-header">\n' +
        '    <div class="wrapper header-inner">\n' +
        '      <a class="brand" href="' + aboutHref + '">\n' +
        "        <h1>Leo Liang</h1>\n" +
        "      </a>\n" +
        '      <nav class="nav" aria-label="Primary">\n' +
        '        <div class="nav-main">\n' +
        '          <a href="' + aboutHref + '">About</a>\n' +
        '          <a href="' + base + 'projects.html#featured">Featured</a>\n' +
        '          <div class="nav-item">\n' +
        '            <a href="' + base + 'projects.html">Projects</a>\n' +
        '            <ul class="nav-menu">\n' +
        "              " + navItemsHtml(base, PROJECTS) + "\n" +
        "            </ul>\n" +
        "          </div>\n" +
        '          <div class="nav-item">\n' +
        '            <a href="' + base + 'teachings.html">Teachings</a>\n' +
        '            <ul class="nav-menu">\n' +
        "              " + navItemsHtml(base, TEACHINGS) + "\n" +
        "            </ul>\n" +
        "          </div>\n" +
        '          <div class="nav-item">\n' +
        '            <a href="' + base + 'music.html">Music</a>\n' +
        '            <ul class="nav-menu">\n' +
        "              " + navItemsHtml(base, MUSIC) + "\n" +
        "            </ul>\n" +
        "          </div>\n" +
        "        </div>\n" +
        '        <div class="nav-social" aria-label="Social links">\n' +
        "          " + socialIconsHtml(base) + "\n" +
        "        </div>\n" +
        "      </nav>\n" +
        "    </div>\n" +
        "  </header>"
      );
    },

    backtotop: function () {
      var label = this.getAttribute("data-label") || "Top";
      return '<button id="backToTop" class="button back-to-top small" type="button" aria-label="Back to top">' + label + "</button>";
    },

    // Any projects/*.html detail page — renders that page's own tag line by
    // looking up the matching PROJECTS entry (matched by filename), so a
    // detail page's tl-sub can't drift from its Featured/timeline card.
    "proj-sub": function () {
      var file = location.pathname.split("/").pop();
      var match = PROJECTS.filter(function (p) {
        return p.href.split("/").pop() === file;
      })[0];
      return match ? '<p class="tl-sub">' + match.sub + "</p>" : "";
    },

    // Same lookup as proj-sub, but for the date line, so a detail page's
    // tl-date can't drift from its Featured/timeline card either.
    "proj-date": function () {
      var file = location.pathname.split("/").pop();
      var match = PROJECTS.filter(function (p) {
        return p.href.split("/").pop() === file;
      })[0];
      return match ? '<p class="tl-date">' + match.date + "</p>" : "";
    },

    // projects.html only — renders the Featured .feat-card grid from
    // every PROJECTS entry with `featured: true`, in array order.
    "projects-featured": function () {
      return PROJECTS
        .filter(function (p) { return p.featured && !p.hidden; })
        .map(function (p) {
          return (
            '<article class="feat-card">\n' +
            '          <a class="feat-media" href="' + p.href + '" tabindex="-1" aria-hidden="true">\n' +
            '            <img src="' + p.img + '" alt="" loading="lazy">\n' +
            '          </a>\n' +
            '          <div class="feat-body">\n' +
            '            <div class="tl-date">' + escapeHtml(p.date) + "</div>\n" +
            '            <h4 class="tl-title"><a href="' + p.href + '">' + escapeHtml(p.title) + "</a></h4>\n" +
            '            <p class="tl-sub">' + p.sub + "</p>\n" +
            '            <p class="tl-text">' + p.blurb + "</p>\n" +
            '            <a class="tl-link" href="' + p.href + '">Read more →</a>\n' +
            "          </div>\n" +
            "        </article>"
          );
        })
        .join("\n\n        ");
    },

    // projects.html only — renders the full .tl-item timeline from
    // every non-hidden PROJECTS entry, in array order, alternating
    // left/right starting with left.
    "projects-timeline": function () {
      return PROJECTS
        .filter(function (p) { return !p.hidden; })
        .map(function (p, i) {
          var side = i % 2 === 0 ? "left" : "right";
          return (
            '<article class="tl-item ' + side + '">\n' +
            '        <div class="tl-dot" aria-hidden="true"></div>\n' +
            '        <div class="tl-card">\n' +
            '          <div class="tl-date">' + escapeHtml(p.date) + "</div>\n" +
            '          <h4 class="tl-title"><a href="' + p.href + '">' + escapeHtml(p.title) + "</a></h4>\n" +
            '          <p class="tl-sub">' + p.sub + "</p>\n" +
            '          <p class="tl-text">' + p.blurb + "</p>\n" +
            '          <a class="tl-link" href="' + p.href + '">Read more →</a>\n' +
            "        </div>\n" +
            "      </article>"
          );
        })
        .join("\n\n      ");
    },

    footer: function (base) {
      return (
        '<footer class="site-footer">\n' +
        '    <div class="footer-social" aria-label="Social links">\n' +
        "      " + socialIconsHtml(base) + "\n" +
        "    </div>\n" +
        '    <div class="wrapper footer-row">\n' +
        "      <div>© <span id=\"year\"></span> Leo Liang</div>\n" +
        '      <div><a href="' + base + 'index.html">leo-liang</a></div>\n' +
        "    </div>\n" +
        "  </footer>"
      );
    }
  };

  var script = document.currentScript;
  if (!script) return; // defensive: should always be set for a synchronous <script src>

  var type = script.getAttribute("data-component");
  var template = TEMPLATES[type];
  if (!template) return;

  // PAGE PREFIX: root pages (index.html, projects.html, teachings.html,
  // music.html) need no prefix; pages one level down (projects/,
  // teachings/, music/) need "../". Rather than a prefix hand-written
  // per page (one more thing to get wrong), it's read off this very
  // script tag's own src — whatever path reached this file is the
  // right prefix for everything the template links to.
  var src = script.getAttribute("src") || "";
  var base = src.replace(/(^|\/)js\/components\.js(\?.*)?$/, "$1");

  var html = template.call(script, base);
  if (html) script.insertAdjacentHTML("beforebegin", html);

  if (type === "head") {
    var mainJs = document.createElement("script");
    mainJs.src = base + "js/main.js";
    mainJs.defer = true;
    script.parentNode.insertBefore(mainJs, script);
  }

  script.remove();
})();
