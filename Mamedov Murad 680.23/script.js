const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

window.addEventListener("load", () => {
  setTimeout(() => $(".loader")?.classList.add("hidden"), 450);
});

$(".hamburger")?.addEventListener("click", () => $(".topbar")?.classList.toggle("open"));

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") document.body.classList.add("dark");

$$("[data-theme]").forEach((button) => {
  button.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
});

const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  }),
  { threshold: 0.14 }
);
$$(".reveal").forEach((element) => observer.observe(element));

$$(".faq-q").forEach((button) => {
  button.addEventListener("click", () => button.closest(".faq-item").classList.toggle("open"));
});

$$("[data-open-modal]").forEach((button) => {
  button.addEventListener("click", () => $("#connectModal")?.classList.remove("hide"));
});

$$("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => button.closest(".modal")?.classList.add("hide"));
});

$("#toTop")?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

$("#cookieAccept")?.addEventListener("click", () => {
  localStorage.setItem("cookiesAccepted", "yes");
  $(".cookie")?.classList.add("hide");
});
if (localStorage.getItem("cookiesAccepted") === "yes") $(".cookie")?.classList.add("hide");

$$("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.filter;
    $$(".filter-btn").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    $$(".service-card").forEach((card) => {
      card.style.display = type === "all" || card.dataset.type === type ? "block" : "none";
    });
  });
});

function updateCalculator() {
  const internet = Number($("#calcInternet")?.value || 0);
  const tv = Number($("#calcTv")?.value || 0);
  const router = $("#calcRouter")?.checked ? 6 : 0;
  const support = $("#calcSupport")?.checked ? 9 : 0;
  const total = internet + tv + router + support;
  if ($("#calcTotal")) $("#calcTotal").textContent = `${total} AZN/мес`;
}

["#calcInternet", "#calcTv", "#calcRouter", "#calcSupport"].forEach((selector) => {
  $(selector)?.addEventListener("change", updateCalculator);
});
updateCalculator();

let slide = 0;
const slides = $$(".slide");
function showSlide(index) {
  slides.forEach((item, idx) => item.style.display = idx === index ? "block" : "none");
}
if (slides.length) {
  showSlide(slide);
  setInterval(() => {
    slide = (slide + 1) % slides.length;
    showSlide(slide);
  }, 4200);
}
