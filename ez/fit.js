/* ============================================================
   One section, one screen.

   Each section is given the height of the window and its content is
   scaled down until it fits, so a section is never cut by the fold.
   Nothing is thrown away: where even the floor scale is not enough,
   that one section keeps its size and scrolls on its own.

   Layout height is read with offsetHeight, which ignores transforms —
   so scaling the content cannot feed back into the measurement.

   Off on short or narrow windows: a section scaled to a third is
   unreadable, and a phone is expected to scroll anyway.
   ============================================================ */

(function () {
  var FULL_SCREEN = '(min-width: 1024px) and (min-height: 620px)';
  /* Below this the type stops being legible. A section that would need it
     is left at full size and scrolls normally — shrunk *and* scrolling is
     the worst of both. */
  var MIN_SCALE = 0.62;
  /* And the other end: a section holding far less than a screen would float
     in the middle of an empty band, which reads as a hole in the page rather
     than as a screen of its own. Those keep their natural height. Scaling
     them up instead was rejected — it would make the body type of one screen
     visibly larger than the next. */
  var MIN_FILL = 0.75;
  var MOUNT_FRAMES = 120;

  var query = window.matchMedia(FULL_SCREEN);
  var sections = [];

  function headerHeight() {
    var header = /** @type {HTMLElement | null} */ (document.querySelector('.ez-header'));
    return header ? Math.round(header.offsetHeight) : 0;
  }

  function fit(section) {
    var wrap = section.firstElementChild;
    if (!wrap) return;

    if (!query.matches) {
      section.style.removeProperty('--ez-fit');
      section.removeAttribute('data-ez-scroll');
      section.removeAttribute('data-ez-short');
      return;
    }

    /* A form is never scaled. People type into it, and a 63 % input is a
       worse answer than a section that scrolls at full size. */
    if (section.hasAttribute('data-ez-nofit')) {
      section.setAttribute('data-ez-scroll', '');
      section.removeAttribute('data-ez-short');
      section.style.removeProperty('--ez-fit');
      return;
    }

    /* Room is derived from the window, never from the section's own height:
       a section that has fallen back to scrolling is as tall as its content,
       and measuring that would flip it back on the next pass. */
    var style = getComputedStyle(section);
    var screen = window.innerHeight - headerHeight();
    var room = screen - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    var natural = wrap.offsetHeight;
    if (room <= 0 || !natural) return;

    var scale = Math.min(1, room / natural);
    if (scale < MIN_SCALE) {
      section.setAttribute('data-ez-scroll', '');
      section.removeAttribute('data-ez-short');
      section.style.removeProperty('--ez-fit');
      return;
    }
    /* Measured against the whole screen, not against `room`: a short section
       is given wider padding, which would shrink `room`, push the ratio back
       over the threshold and flip the section on the next resize. */
    if (natural < screen * MIN_FILL) {
      section.setAttribute('data-ez-short', '');
      section.removeAttribute('data-ez-scroll');
      section.style.removeProperty('--ez-fit');
      return;
    }
    section.removeAttribute('data-ez-scroll');
    section.removeAttribute('data-ez-short');
    section.style.setProperty('--ez-fit', Math.round(scale * 1000) / 1000);
  }

  /* ---- lines that must not outgrow what they sit under --------------------
     A subheading tuned by hand to one string in one language breaks the moment
     the text is translated: German runs 10–15 % longer and overflows. So the
     size is measured rather than declared. Mark the element with

       data-fit-line="<selector>"   fit to that element's ink width
       data-fit-line=""             fit to the element's own box width

     and it holds one line at any length, in any language. Only while the
     stylesheet asks for one line — where it lets the text wrap, the inline
     size is removed and the sheet decides again. */

  var MIN_LINE_PX = 11;

  function inkWidth(element) {
    var range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect().width;
  }

  function fitLine(element) {
    element.style.removeProperty('font-size');
    if (getComputedStyle(element).whiteSpace !== 'nowrap') return;

    var selector = element.getAttribute('data-fit-line');
    var reference = selector
      ? document.querySelector(selector)
      : null;
    var room = reference ? inkWidth(reference) : element.getBoundingClientRect().width;
    var ink = inkWidth(element);
    if (!room || !ink) return;

    /* Text width scales with the size, so one pass lands it; 2 % is held back
       for the font metrics differing slightly between browsers. */
    var base = parseFloat(getComputedStyle(element).fontSize);
    var size = Math.min(base, (base * room * 0.98) / ink);
    if (size < MIN_LINE_PX) size = MIN_LINE_PX;
    element.style.fontSize = Math.round(size * 100) / 100 + 'px';
  }

  function fitLines() {
    var lines = document.querySelectorAll('[data-fit-line]');
    for (var i = 0; i < lines.length; i++) fitLine(lines[i]);
  }

  function fitAll() {
    var root = document.documentElement;
    root.style.setProperty('--ez-header', headerHeight() + 'px');
    /* The full-screen rules hang off this flag, so a page whose script never
       ran keeps the ordinary flowing layout instead of a clipped one. */
    if (query.matches && sections.length) root.setAttribute('data-ez-fit', '');
    else root.removeAttribute('data-ez-fit');
    sections.forEach(fit);
    fitLines();
  }

  function watch() {
    var found = document.querySelectorAll('.ez-page > section');
    if (!found.length) return false;
    sections = [].slice.call(found);

    var observer = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target.parentElement) fit(entry.target.parentElement);
      });
    });
    sections.forEach(function (section) {
      if (section.firstElementChild) observer.observe(section.firstElementChild);
    });

    fitAll();
    return true;
  }

  /* React 18 renders asynchronously, so wait for the sections to exist. */
  var frames = 0;
  function start() {
    if (watch() || ++frames > MOUNT_FRAMES) return;
    requestAnimationFrame(start);
  }

  window.addEventListener('resize', fitAll);
  query.addEventListener('change', fitAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  start();
})();
