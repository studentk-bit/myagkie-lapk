const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const form = document.getElementById("bookingForm");
const note = document.getElementById("formNote");
form.addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("clientEmail");
  if (!email.validity.valid || !email.value.includes("@")) {
    email.setCustomValidity("Введите корректный адрес электронной почты.");
    email.reportValidity();
    return;
  }
  email.setCustomValidity("");
  note.textContent = "Спасибо! Форма заполнена корректно. Это демонстрационная версия: для реального приёма заявок нужно подключить сервер или сервис обработки форм.";
  note.classList.add("success");
  form.reset();
});
document.getElementById("clientEmail").addEventListener("input", event => event.target.setCustomValidity(""));
