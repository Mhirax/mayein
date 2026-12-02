/* ============================================================
   PROJECTS — brief §7.6.

   One list, three consumers:
     · projects.html  → the card grid        (renderProjectGrid)
     · project.html   → the page template    (renderProjectPage)
     · project.html   → "related projects"   (same card renderer)

   "Each project gets its own page" and "build one template, reuse it
   for every project" are the same instruction: there is ONE project.html,
   and ?p=<slug> picks the entry below. Adding a project is adding one
   object here — no new page to build.

   CONTENT — Rule 2 forbids inventing any of it, so a field that
   nobody has supplied is null and the page shows a dashed
   "awaiting Programmes" placeholder instead:
     · title ....... taken from the project's own banner or shirt in the
                     photograph; Programmes to confirm the final name
     · oneLiner .... only where the photograph itself states it
     · challenge, did (≈150 words together), impact figures ... null
     · gallery ..... 3–5 images each per the brief; fewer exist so far,
                     the rest are IMAGE NEEDED slots
   ============================================================ */
(function () {
  'use strict';

  var PROJECTS = [
    {
      slug: 'oyo-e-literacy-project',
      title: 'Oyo e-Literacy Project',
      /* printed on the laptop screens in the photograph */
      oneLiner: 'Basic computer skills for school children, for 21st-century preparedness.',
      hero: '../../assets/images/photos/oyo-e-literacy-students.jpg',
      heroAlt: 'Secondary school students at their desks working on laptops branded for the MAYEIN Oyo e-Literacy Project',
      gallery: [
        { src: '../../assets/images/photos/e-literacy-facilitator.jpg',  alt: 'A facilitator helping two students at their laptops during the project' },
        { src: '../../assets/images/photos/digital-literacy-session-wide.jpg',  alt: 'A MAYEIN facilitator guiding students through a digital literacy session' },
        { src: '../../assets/images/photos/students-raising-hands.jpg',  alt: 'Students raising their hands in a project classroom, smiling' }
      ],
      challenge: null, did: null, impact: null
    },
    {
      slug: 'school-girls-general-assembly',
      title: 'Oyo State School Girls General Assembly',
      /* the backdrop reads #GirlsinEducationDialogues #RighttoEducation #DefyGenderBias */
      oneLiner: 'Girls in Education Dialogues: school girls speaking up for the right to education.',
      hero: '../../assets/images/photos/girls-assembly-six.jpg',
      heroAlt: 'Six young women in Oyo State School Girls General Assembly shirts standing together under a balloon arch',
      gallery: [
        { src: '../../assets/images/photos/girls-assembly-three.jpg', alt: 'Three young women at the Oyo State School Girls General Assembly' },
        /* IMAGE SLOT projects-01 : images/school-girls-general-assembly-gallery-2.jpg */
        /* IMAGE SLOT projects-02 : images/school-girls-general-assembly-gallery-3.jpg */
      ],
      challenge: null, did: null, impact: null
    },
    {
      slug: 'smart-library-project',
      title: 'SMART Library Project',
      /* printed on the banner in the photograph */
      oneLiner: 'Skills programmes and AI tools for youth in Eleyele, Ibadan.',
      hero: '../../assets/images/photos/eleyele-smart-library-launch.jpeg',
      heroAlt: 'Community members gathered beneath the SMART Library Project banner in Eleyele, Ibadan',
      gallery: [
        { src: '../../assets/images/photos/smart-library-students.jpg', alt: 'Students studying at tables in a SMART Library, beside full bookshelves' },
        { src: '../../assets/images/photos/sir-victor-thorpe-library.jpg', alt: 'Guests beneath the Sir Victor Thorpe Library Space sign' },
        /* IMAGE SLOT projects-03 : images/smart-library-project-gallery-3.jpg */
      ],
      more: { href: '../smils/smils.html', label: 'See all SMILS libraries' },
      challenge: null, did: null, impact: null
    },
    {
      slug: 'role-model-series',
      title: 'Role Model Series',
      oneLiner: null,
      hero: '../../assets/images/photos/role-model-series-launch.jpeg',
      heroAlt: 'Guests holding copies of the MAYEIN Role Model Series at its launch',
      gallery: [
        /* IMAGE SLOT projects-04 : images/role-model-series-gallery-1.jpg */
        /* IMAGE SLOT projects-05 : images/role-model-series-gallery-2.jpg */
        /* IMAGE SLOT projects-06 : images/role-model-series-gallery-3.jpg */
      ],
      challenge: null, did: null, impact: null
    },
    {
      slug: 'nationwide-reading-campaign',
      title: 'Nationwide Reading Campaign',
      oneLiner: null,
      hero: '../../assets/images/photos/mentor-with-children.jpg',
      heroAlt: 'A MAYEIN mentor in a Nationwide Reading Campaign shirt talking with children around a laptop',
      gallery: [
        { src: '../../assets/images/photos/volunteers-with-leaflets.jpg', alt: 'MAYEIN volunteers and staff smiling and holding up leaflets' },
        /* IMAGE SLOT projects-07 : images/nationwide-reading-campaign-gallery-2.jpg */
        /* IMAGE SLOT projects-08 : images/nationwide-reading-campaign-gallery-3.jpg */
      ],
      challenge: null, did: null, impact: null
    }
    /* IMAGE SLOT projects-09 : a sixth project - copy a whole { ... } block above. See IMAGES.md */
  ];

  var PENDING_LINE = 'One-line description — awaiting Programmes';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function pendingTag(text) {
    return '<span class="is-pending" data-pending>' + esc(text) + '</span>';
  }

  /* ---------- one card: every card the same shape ---------- */
  function cardHTML(p, delay) {
    var line = p.oneLiner
      ? esc(p.oneLiner)
      : pendingTag(PENDING_LINE);
    return '' +
      '<li data-reveal' + (delay ? ' data-reveal-delay="' + delay + '"' : '') + '>' +
        '<a class="card pcard" href="project.html?p=' + encodeURIComponent(p.slug) + '">' +
          '<div class="card__media">' +
            '<img src="' + esc(p.hero) + '" alt="' + esc(p.heroAlt) + '" width="1200" height="800" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="card__body">' +
            '<h3 class="card__title">' + esc(p.title) + '</h3>' +
            '<p class="card__excerpt">' + line + '</p>' +
            '<span class="card__more">Read more<span aria-hidden="true"> &rarr;</span></span>' +
          '</div>' +
        '</a>' +
      '</li>';
  }

  /* the sixth slot: holds the grid's shape and shows the content gap */
  function placeholderCardHTML(delay) {
    return '' +
      '<li data-reveal' + (delay ? ' data-reveal-delay="' + delay + '"' : '') + '>' +
        '<div class="card pcard pcard--empty">' +
          '<div class="card__media is-placeholder" role="img" aria-label="Photograph of a further project to come">' +
            '<span class="placeholder__tag">IMAGE NEEDED</span>' +
            '<span class="placeholder__note">03_Projects &mdash; one hero image per project</span>' +
          '</div>' +
          '<div class="card__body">' +
            '<h3 class="card__title">' + pendingTag('More projects — awaiting Programmes') + '</h3>' +
            '<p class="card__excerpt">' + pendingTag(PENDING_LINE) + '</p>' +
          '</div>' +
        '</div>' +
      '</li>';
  }

  function renderProjectGrid() {
    var grid = document.getElementById('projectGrid');
    if (!grid) return;
    var html = PROJECTS.map(function (p, i) { return cardHTML(p, (i % 3) * 120); }).join('');
    /* pad the last row so the grid never ends ragged */
    var rem = PROJECTS.length % 3;
    if (rem) {
      for (var k = rem; k < 3; k++) html += placeholderCardHTML((k % 3) * 120);
    }
    grid.innerHTML = html;
  }

  /* ---------- the one project-page template ---------- */
  function section(cls, id, inner) {
    return '<section class="band ' + cls + '" id="' + id + '"><div class="container">' + inner + '</div></section>';
  }

  function textBlock(eyebrow, title, body, note) {
    return '' +
      '<div class="ptext" data-reveal>' +
        '<p class="eyebrow">' + esc(eyebrow) + '</p>' +
        '<h2 class="section-title">' + esc(title) + '</h2>' +
        (body
          ? '<p>' + esc(body) + '</p>'
          : '<p class="ptext__pending">' + pendingTag(note) + '</p>') +
      '</div>';
  }

  function statsHTML(impact) {
    var items = impact && impact.length ? impact : [
      { value: null, label: 'Young people reached' },
      { value: null, label: 'Sessions held' },
      { value: null, label: 'Schools or communities' }
    ];
    return '<ul class="impact__grid impact__grid--3">' + items.map(function (s, i) {
      return '<li class="stat" data-reveal' + (i ? ' data-reveal-delay="' + (i * 100) + '"' : '') + '>' +
        (s.value != null
          ? '<span class="stat__num" data-count-to="' + parseInt(s.value, 10) + '">0</span>'
          : '<span class="stat__num">&mdash;</span>') +
        '<span class="stat__label">' + esc(s.label) + '</span>' +
        (s.value != null ? '' : '<span class="stat__note">Awaiting Programmes</span>') +
      '</li>';
    }).join('') + '</ul>';
  }

  function galleryHTML(p) {
    var cells = p.gallery.slice(0, 5).map(function (g) {
      return '<li class="gallery__item"><img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy"></li>';
    });
    /* the brief asks for 3–5 images; show the shortfall rather than hide it */
    while (cells.length < 3) {
      cells.push('<li class="gallery__item is-placeholder" role="img" aria-label="Gallery photograph to come">' +
        '<span class="placeholder__tag">IMAGE NEEDED</span>' +
        '<span class="placeholder__note">03_Projects &mdash; gallery</span></li>');
    }
    return '<ul class="gallery gallery--project">' + cells.join('') + '</ul>';
  }

  function renderProjectPage() {
    var root = document.getElementById('projectPage');
    if (!root) return;

    var slug = (location.search.match(/[?&]p=([^&#]*)/) || [])[1];
    slug = slug ? decodeURIComponent(slug) : '';
    var idx = -1;
    PROJECTS.forEach(function (p, i) { if (p.slug === slug) idx = i; });

    if (idx < 0) {
      document.title = 'Project not found — MAYEIN';
      root.innerHTML = section('band--white', 'notfound',
        '<div class="dsection__head"><p class="eyebrow">Project</p>' +
        '<h1 class="section-title">We couldn&rsquo;t find that project</h1>' +
        '<p class="dsection__lead"><a href="projects.html">See all our projects</a></p></div>');
      return;
    }

    var p = PROJECTS[idx];
    document.title = p.title + ' — MAYEIN';
    var meta = document.querySelector('meta[name="description"]');
    if (meta && p.oneLiner) meta.setAttribute('content', p.oneLiner);

    /* related: the other projects, starting after this one so it rotates */
    var related = [];
    for (var k = 1; k < PROJECTS.length && related.length < 3; k++) {
      related.push(PROJECTS[(idx + k) % PROJECTS.length]);
    }

    root.innerHTML = '' +
      /* hero */
      '<section class="dhero">' +
        '<div class="dhero__media" aria-hidden="true"><img src="' + esc(p.hero) + '" alt="" fetchpriority="high"></div>' +
        '<div class="container dhero__inner">' +
          '<p class="eyebrow dhero__eyebrow"><a class="crumb" href="projects.html">Our projects</a></p>' +
          '<h1 class="dhero__title dhero__title--wide">' + esc(p.title) + '</h1>' +
          (p.oneLiner ? '<p class="dhero__lead">' + esc(p.oneLiner) + '</p>' : '') +
        '</div>' +
      '</section>' +

      /* the challenge */
      section('band--white', 'challenge',
        textBlock('The challenge', 'Why this work matters', p.challenge,
          'About 75 words on the problem this project answers — awaiting Programmes')) +

      /* what we did */
      section('band--light', 'what-we-did',
        textBlock('What we did', 'How we responded', p.did,
          'About 75 words on what MAYEIN did — awaiting Programmes') +
        (p.more ? '<p class="ptext__more" data-reveal><a class="textlink" href="' + esc(p.more.href) + '">' + esc(p.more.label) + ' &rarr;</a></p>' : '')) +

      /* the impact */
      '<section class="impact band band--navy" id="impact"><div class="container">' +
        '<div class="impact__head" data-reveal><p class="eyebrow">The impact</p>' +
        '<h2 class="impact__title">What changed</h2></div>' +
        statsHTML(p.impact) +
      '</div></section>' +

      /* gallery */
      section('band--white', 'gallery',
        '<div class="dsection__head" data-reveal><p class="eyebrow">Gallery</p>' +
        '<h2 class="section-title">The project in pictures</h2></div>' +
        '<div data-reveal data-reveal-delay="80">' + galleryHTML(p) + '</div>') +

      /* related projects */
      section('band--light', 'related',
        '<div class="dsection__head" data-reveal><p class="eyebrow">Keep exploring</p>' +
        '<h2 class="section-title">Related projects</h2></div>' +
        '<ul class="news__grid">' +
          related.map(function (r, i) { return cardHTML(r, i * 120); }).join('') +
        '</ul>');
  }

  renderProjectGrid();
  renderProjectPage();
})();
