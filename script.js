"use strict";

// 手機版導覽選單。
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#nav-links");
function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  navigation.classList.toggle("is-open", !expanded);
});
navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia("(min-width: 641px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

// 照片放好後顯示照片；尚未加入照片時，保留文字頭像。
const profileImage = document.querySelector(".profile-image");
const portraitFallback = document.querySelector(".portrait-fallback");
function updatePhoto() {
  const available = profileImage.complete && profileImage.naturalWidth > 0;
  profileImage.hidden = !available;
  portraitFallback.hidden = available;
}
profileImage.addEventListener("load", updatePhoto);
profileImage.addEventListener("error", updatePhoto);
updatePhoto();

document.querySelector("#year").textContent = new Date().getFullYear();

// 支援線上網站與直接雙擊 HTML 的預覽方式。
async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return;
    } catch (_) {
      // 若瀏覽器拒絕剪貼簿權限，再嘗試傳統複製方式。
    }
  }
  const input = document.createElement("textarea");
  input.value = value;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  input.setSelectionRange(0, input.value.length);
  const success = document.execCommand("copy");
  input.remove();
  if (!success) throw new Error("無法複製");
}

const toast = document.querySelector("#toast");
let toastTimeout;
function showToast(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimeout = setTimeout(() => toast.classList.remove("is-visible"), 3500);
}
document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await copyText(button.dataset.copy);
      showToast(button.dataset.service + " 帳號已複製：" + button.dataset.copy);
    } catch (_) {
      showToast("請手動複製帳號：" + button.dataset.copy);
    }
  });
});

