// Accordion for WORKS cards
var heads = document.querySelectorAll(".work-item__head");
for (var i = 0; i < heads.length; i++) {
  heads[i].addEventListener("click", function () {
    var item = this.closest(".work-item");
    var isOpen = item.classList.contains("is-open");
    if (isOpen) {
      item.classList.remove("is-open");
      this.setAttribute("aria-expanded", "false");
    } else {
      item.classList.add("is-open");
      this.setAttribute("aria-expanded", "true");
    }
  });
}
