/* SuperIntern roadmap countdown (generated - edits are overwritten)
   Renders live countdowns on the Release & Hardfork Roadmap: every
   [data-si-countdown] element carries an ISO-8601 event time and is
   rewritten to the time remaining, so the static page never goes stale
   between syncs. Also runs the client filter on All announcements. */
(function () {
  "use strict";
  function render() {
    var nodes = document.querySelectorAll("[data-si-countdown]");
    var now = Date.now();
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var when = Date.parse(node.getAttribute("data-si-countdown"));
      if (isNaN(when)) continue;
      var ms = when - now;
      var text;
      if (ms <= 0) {
        text = node.getAttribute("data-si-elapsed") || "activated";
      } else if (ms >= 48 * 3600 * 1000) {
        text = Math.round(ms / (24 * 3600 * 1000)) + " days to go";
      } else if (ms >= 2 * 3600 * 1000) {
        text = Math.round(ms / (3600 * 1000)) + " hours to go";
      } else {
        text = "less than 2 hours to go";
      }
      node.textContent = text;
    }
  }
  // "All announcements" client filter: the buttons ship hidden so the page
  // is a plain full list without JavaScript.
  function setupFilters() {
    var bars = document.querySelectorAll(".si-filter[hidden]");
    for (var i = 0; i < bars.length; i++) bars[i].hidden = false;
  }
  function applyFilter(button) {
    var root = button.closest(".si-archive");
    if (!root) return;
    var value = button.getAttribute("data-si-filter");
    var buttons = root.querySelectorAll("[data-si-filter]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i] === button ? "true" : "false");
    }
    var rows = root.querySelectorAll("li[data-si-client]");
    for (var j = 0; j < rows.length; j++) {
      rows[j].hidden = !!value && rows[j].getAttribute("data-si-client") !== value;
    }
    var lists = root.querySelectorAll("ul.si-more__list");
    for (var k = 0; k < lists.length; k++) {
      var shown = lists[k].querySelector("li:not([hidden])") !== null;
      lists[k].hidden = !shown;
      var year = lists[k].previousElementSibling;
      if (year && year.classList.contains("si-more__year")) year.hidden = !shown;
    }
  }
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-si-filter]");
    if (button) applyFilter(button);
  });
  function onPage() {
    render();
    setupFilters();
  }
  onPage();
  setInterval(render, 60 * 1000);
  // Material's instant navigation swaps page content without a full load.
  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(onPage);
  }
})();
