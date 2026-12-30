// Life page: the Monthly filter.
(function () {
  "use strict";

  var months = document.querySelector(".months");
  var buttons = document.querySelectorAll(".filters button");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var kind = button.dataset.kind;
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === button));
      });
      months.querySelectorAll(".month").forEach(function (month) {
        var any = false;
        month.querySelectorAll("[data-kind]").forEach(function (entry) {
          var show = !kind || entry.dataset.kind === kind;
          entry.hidden = !show;
          any = any || show;
        });
        month.hidden = !any;
      });
    });
  });
})();
