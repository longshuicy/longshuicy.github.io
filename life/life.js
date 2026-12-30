// Life page: the Monthly filter. "Everything" shows the months as written in the
// page. Any other button shows one list of that kind across all months, with the
// month as the label of each line.
(function () {
  "use strict";

  var months = document.querySelector(".months");
  var buttons = document.querySelectorAll(".filters button");
  var sections = Array.from(months.querySelectorAll(".month"));

  var flat = document.createElement("section");
  flat.className = "month flat";
  flat.hidden = true;
  months.append(flat);

  function showKind(kind, name) {
    var heading = document.createElement("h3");
    var covers = document.createElement("div");
    var list = document.createElement("dl");
    heading.textContent = name;
    covers.className = "covers";

    sections.forEach(function (month) {
      month.querySelectorAll('.cover[data-kind="' + kind + '"]').forEach(function (cover) {
        covers.append(cover.cloneNode(true));
      });
      month.querySelectorAll('dl > [data-kind="' + kind + '"]').forEach(function (entry) {
        var line = entry.cloneNode(true);
        line.querySelector("dt").textContent = month.querySelector("h3").textContent;
        list.append(line);
      });
    });

    flat.setAttribute("aria-label", name);
    flat.replaceChildren(heading, covers, list);
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var kind = button.dataset.kind;
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === button));
      });
      if (kind) showKind(kind, button.textContent);
      flat.hidden = !kind;
      sections.forEach(function (month) { month.hidden = !!kind; });
    });
  });
})();
