(function () {
  "use strict";

  var DURATION = 550; // ms for the move to and from the center
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var wideLayout = window.matchMedia("(min-width: 900px)");

  var stage = document.getElementById("stage");
  var focusLayer = document.getElementById("focus");
  var focusContent = document.getElementById("focus-content");
  var slot = document.getElementById("slot");
  var closeBtn = document.getElementById("focus-close");
  var elTitle = document.getElementById("focus-title");
  var elAuthor = document.getElementById("panel-author");
  var elDesc = document.getElementById("panel-description");
  var elLink = document.getElementById("panel-link");
  var elLinkWrap = elLink.parentNode;

  var activeButton = null; // cover button that is open
  var activeImg = null;    // the real <img> that is currently enlarged
  var busy = false;        // true during open/close animation

  // ---------- Build the covers from books.js ----------
  var books = Array.isArray(window.BOOKS) ? window.BOOKS : [];

  books.forEach(function (book) {
    var pos = book.position || {};
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cover";
    btn.setAttribute("aria-label", (book.title || "Book") + (book.author ? " by " + book.author : "") + ". Open details");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.dataset.id = book.id;
    btn.style.left = pos.x + "%";
    btn.style.top = pos.y + "%";
    btn.style.width = pos.w + "%";
    btn.style.height = pos.h + "%";

    var img = document.createElement("img");
    img.src = book.image;
    img.alt = book.alt || (book.title ? "Cover of " + book.title : "Book cover");
    img.loading = "lazy";
    img.decoding = "async";
    btn.appendChild(img);

    btn.addEventListener("click", function () { openBook(book, btn); });
    stage.appendChild(btn);
  });

  // Turns "text [link text](https://...) more text" into safe DOM nodes.
  // Only http and https links are allowed.
  function renderRich(container, text) {
    container.textContent = "";
    var re = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
    var last = 0;
    var m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) container.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = document.createElement("a");
      a.textContent = m[1];
      a.href = m[2];
      a.target = "_blank";
      a.rel = "noopener";
      container.appendChild(a);
      last = re.lastIndex;
    }
    if (last < text.length) container.appendChild(document.createTextNode(text.slice(last)));
  }

  // ---------- Geometry helpers ----------
  function slotSize(ratio) {
    // ratio = height / width of the cover
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    if (wideLayout.matches) {
      // Side by side with the 380px panel and gaps: keep the cover within the leftover width.
      var maxW = Math.max(200, vw - 380 - 48 - 96);
      var h = Math.min(vh * 0.82, 760, maxW * ratio);
      return { width: h / ratio, height: h };
    }
    var w = Math.min(vw * 0.72, 420);
    return { width: w, height: w * ratio };
  }

  function applyInverse(img, from, to) {
    // Put the image visually at "from" while it sits at "to", then let it glide to "to".
    var dx = from.left - to.left;
    var dy = from.top - to.top;
    var sx = from.width / to.width;
    var sy = from.height / to.height;
    img.style.transition = "none";
    img.style.transform = "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")";
    void img.offsetWidth; // force reflow
    img.style.transition = reduceMotion ? "none" : "transform " + DURATION + "ms cubic-bezier(.2,.7,.2,1)";
    img.style.transform = "";
  }

  // ---------- Open ----------
  function openBook(book, btn) {
    if (busy || activeButton) return;
    busy = true;
    activeButton = btn;
    activeImg = btn.querySelector("img");

    var from = btn.getBoundingClientRect();
    var ratio = from.height / from.width;
    var size = slotSize(ratio);

    // Fill the detail panel
    elTitle.textContent = book.title || "";
    elAuthor.textContent = book.author || "";
    elAuthor.hidden = !book.author;
    renderRich(elDesc, book.description || "");
    elDesc.hidden = !book.description;
    if (book.link) {
      elLink.textContent = "More information";
      elLink.href = book.link;
      elLinkWrap.hidden = false;
    } else {
      elLink.textContent = "";
      elLink.removeAttribute("href");
      elLinkWrap.hidden = true;
    }

    // Reserve the target spot and show the layer
    slot.style.width = size.width + "px";
    slot.style.height = size.height + "px";
    focusLayer.hidden = false;
    focusLayer.scrollTop = 0;
    void focusLayer.offsetWidth;

    // Move the real cover into the slot, then animate from its old spot
    var to = slot.getBoundingClientRect();
    slot.appendChild(activeImg);
    activeImg.style.width = "100%";
    activeImg.style.height = "100%";
    btn.classList.add("is-away");

    applyInverse(activeImg, from, to);
    focusLayer.classList.add("is-visible");
    focusLayer.setAttribute("aria-label", book.title || "Book details");

    setTimeout(function () {
      busy = false;
      closeBtn.focus({ preventScroll: true });
    }, reduceMotion ? 0 : DURATION);
  }

  // ---------- Close ----------
  function closeBook() {
    if (busy || !activeButton) return;
    busy = true;

    var btn = activeButton;
    var img = activeImg;

    // Return to the original spot: remember where the cover is now, then glide back
    var current = img.getBoundingClientRect();
    focusLayer.scrollTop = 0; // in case of mobile scrolling
    current = img.getBoundingClientRect();

    // Put the image back in its button (laid out at the original spot)
    btn.appendChild(img);
    img.style.width = "";
    img.style.height = "";
    var target = btn.getBoundingClientRect();

    btn.classList.remove("is-away");
    applyInverse(img, current, target);

    focusLayer.classList.remove("is-visible");

    var finish = function () {
      img.style.transition = "";
      img.style.transform = "";
      focusLayer.hidden = true;
      slot.style.width = "";
      slot.style.height = "";
      activeButton = null;
      activeImg = null;
      busy = false;
      btn.focus({ preventScroll: true });
    };

    setTimeout(finish, reduceMotion ? 0 : DURATION);
  }

  // ---------- Close triggers ----------
  closeBtn.addEventListener("click", closeBook);

  // Clicking the dimmed area outside the panel and cover closes it.
  focusLayer.addEventListener("click", function (e) {
    if (e.target === focusLayer || e.target === focusContent) {
      closeBook();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (!activeButton) return;
    if (e.key === "Escape" || e.key === "Esc") {
      e.preventDefault();
      closeBook();
      return;
    }
    // Keep Tab inside the open panel (close button and link only)
    if (e.key === "Tab") {
      var focusables = [closeBtn];
      if (!elLinkWrap.hidden) focusables.push(elLink);
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Keep the layout correct if the window changes size while a cover is open.
  window.addEventListener("resize", function () {
    if (!activeButton || busy) return;
    var size = slotSize(slot.offsetHeight / slot.offsetWidth);
    slot.style.width = size.width + "px";
    slot.style.height = size.height + "px";
  });
})();
