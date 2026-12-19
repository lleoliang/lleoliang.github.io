/* js/site-data.js
   All the content that changes often lives here — project/teaching/
   music entries — kept separate from js/components.js, which only
   holds the rendering logic you rarely need to touch.

   To add, remove, reorder, or edit a project: edit the PROJECTS list
   below. Every page's nav dropdown, the projects.html Featured
   section, and the projects.html Project Timeline all read from
   this same list, so one edit here shows up everywhere.

   Fields on a project:
     href      - path to its detail page, e.g. "projects/foo.html"
     title     - shown in the nav dropdown, Featured card, and timeline card
     date      - shown next to the title everywhere (abbreviate months: "Jan", "Dec", …)
     sub       - short tag line, e.g. "Python · ML" (shown on Featured/timeline cards)
     blurb     - the description paragraph on Featured/timeline cards.
                 Raw HTML — the leading <em>…</em> hook is intentional.
     img       - thumbnail path, only required when featured: true
     ogImage   - optional link-preview image (Open Graph), only when it
                 should differ from `img` (e.g. a cropped title card
                 instead of the Featured grid's full-page thumbnail)
     featured  - true to show this project in the projects.html Featured section
     hidden    - true to hide this project everywhere (nav, Featured, timeline) —
                 use for "coming soon" placeholders that aren't ready to show

   This file must load BEFORE js/components.js on every page (see the
   <script src="js/site-data.js"> line right above each
   data-component="head" include) since components.js reads SITE_DATA
   synchronously the moment it runs.
*/

var SITE_DATA = {
  PROJECTS: [

    // Cracking Tesla's PIN to Drive
    {
      href: "projects/tesla-pin.html",
      title: "Cracking Tesla's PIN to Drive",
      date: "Oct – Dec 2026",
      sub: "Applied Math · Blog",
      featured: true,
      img: "images/tesla-pin/paper-page1.jpg",
      ogImage: "images/tesla-pin/paper-title.png",
      blurb: "This 31-page paper presents a method to crack Tesla's moving-keypad security feature. Formally, this paper introduces an application of morphological openings to identifying geometric patterns in an observation set."
    },

    // Cross-View Object Registration (CVOR)
    {
      href: "projects/cvor.html",
      title: "Cross-View Object Registration (CVOR)",
      date: "Jan 2026 – Present",
      sub: "CV · AR",
      featured: true,
      img: "images/cvor/cvor-featured.jpg",
      blurb: "CVOR is an augmented reality system that gives you x-ray vision through walls. It takes detections from a remote camera and overlays them as spatially registered 3D objects in the wearer’s view."
    },

    // Claude Secretary — placeholder, not ready to show (hidden: true)
    {
      href: "projects/claude-secretary.html",
      title: "Claude Secretary",
      date: "Jul 2026",
      hidden: true,
      sub: "System Design · Prompt Eng.",
      blurb: "<em>How can I have a secretary that schedules all my chores and errands?</em> Secretary is a Claude plug-in that utilizes Dynamic Memory (see project below) to remember user preferences and optimally schedule personal tasks."
    },

    // Dynamic Memory for Claude
    {
      href: "projects/dynamic-memory-for-claude.html",
      title: "Dynamic Memory for Claude",
      date: "May - Oct 2026",
      sub: "Claude Skill · Prompt Eng.",
      blurb: "Dynamic Memory is a Claude Skill that gives Claude persistent, on-disk memory — decoding personal shorthand and recalling preferences, contacts, and projects it's been told about, indexed for fast lookup."
    },

    // Store Price-Matching Algorithm
    {
      href: "projects/price-matching.html",
      title: "Store Price-Matching Algorithm",
      date: "Dec 2025",
      sub: "ML · Data Analysis",
      blurb: "When price-matching, businesses need to match their products with their competitors. However, this is not trivial as product names, brands, and size differ for similar products. Here I developd a heuristic with optimized semantic matching."
    },

    // Meme Stock Surge Prediction
    {
      href: "projects/meme-stock-dl.html",
      title: "Meme Stock Surge Prediction",
      date: "Oct – Dec 2025",
      sub: "Deep Learning · NLP",
      blurb: "A multi-modal deep learning model that predicts meme-stock surges from Stocktwits signals — using an LSTM/Transformer encoder with attention to learn from social volume, sentiment, and posting velocity, then backtests the strategy with realistic trading costs."
    },

    // Simulation Calibration for Autonomous Vehicles
    {
      href: "projects/simulation-calibration.html",
      title: "Simulation Calibration for Autonomous Vehicles",
      date: "Jun – Aug 2025",
      sub: "R&amp;D · ML",
      img: "images/agv/agv-featured.jpg",
      blurb: "This research reduces prediction error for autonomous vehicles by calibrating the parameters of their simulation models. Done in collaboration with TU Dortmund University in Germany."
    }

  ],

  TEACHINGS: [
    { href: "teachings/philosophy.html", title: "Teaching Philosophy" },
    { href: "teachings/math-164-ta.html", title: "MATH 164 TA Materials" },
    { href: "teachings/foundations-higher-math.html", title: "Foundations of Higher Math" },
    { href: "teachings/algebra-i-aops.html", title: "Algebra I Supplements" },
    { href: "teachings/course-design.html", title: "Course Design" }
  ],

  MUSIC: [
    { href: "music/performances.html", title: "Performances" },
    { href: "music/compositions.html", title: "Compositions" }
  ]
};
