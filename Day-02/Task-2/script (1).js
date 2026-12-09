const toasts = document.getElementById("toasts");

// Toast: create, show, auto-remove
function showToast(message, type) {
  const el = document.createElement("div");
  el.className = "toast " + type;
  el.innerHTML = '<span></span><button class="close" aria-label="Close">×</button><div class="bar"></div>';
  el.querySelector("span").textContent = message;
  const close = () => {
    el.classList.add("leaving");
    el.addEventListener("animationend", () => el.remove(), { once: true });
  };
  el.querySelector(".close").addEventListener("click", close);
  setTimeout(close, 3500);
  toasts.appendChild(el);
}

document.querySelectorAll("[data-toast]").forEach((b) => {
  b.addEventListener("click", () => {
    const type = b.dataset.toast;
    showToast(type === "success" ? "Saved successfully." : "Something went wrong. Try again.", type);
  });
});

// Loading transition: button spinner + skeleton cards, then real content
document.getElementById("load").addEventListener("click", (e) => {
  const btn = e.currentTarget;
  const cards = document.querySelectorAll(".card");
  btn.classList.add("loading");
  cards.forEach((c) => c.classList.add("skeleton"));
  setTimeout(() => {
    btn.classList.remove("loading");
    cards.forEach((c) => c.classList.remove("skeleton"));
    showToast("Data loaded.", "success");
  }, 1800);
});

// Input check (same idea as Task 1 validation): show a clear message when wrong
const nameInput = document.getElementById("name");
const msg = document.getElementById("msg");
document.getElementById("check").addEventListener("click", () => {
  const v = nameInput.value.trim();
  let error = "";
  if (!v) error = "Please enter your name.";
  else if (!/^[a-zA-Z\s]+$/.test(v)) error = "Use letters only.";
  msg.textContent = error;
  nameInput.classList.remove("invalid");
  void nameInput.offsetWidth;                 // restart the shake animation
  if (error) { nameInput.classList.add("invalid"); showToast(error, "error"); }
  else showToast("Hello, " + v + "!", "success");
});
