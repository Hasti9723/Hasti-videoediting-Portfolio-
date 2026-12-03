// Hasti Vadodariya — portfolio settings
// Replace the example video URLs below with your own public YouTube/Vimeo embed URLs.
// Leave a value as an empty string to keep the designed placeholder preview.
const projectVideos = {
  travel: "",  // Example: https://www.youtube.com/embed/VIDEO_ID
  reel: "",
  youtube: ""
};

const projectDetails = {
  travel: { title: "Cinematic travel edit", message: "Add your own cinematic travel video by editing the projectVideos.travel value in script.js." },
  reel: { title: "Social media reel", message: "Add your own Reel or short-form edit by editing the projectVideos.reel value in script.js." },
  youtube: { title: "YouTube video edit", message: "Add your own YouTube sample by editing the projectVideos.youtube value in script.js." }
};

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Gentle reveal-on-scroll animation, with a graceful fallback.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const modalPlayer = document.getElementById("modal-player");

document.querySelectorAll(".preview-button").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.project;
    const details = projectDetails[key];
    modalTitle.textContent = details.title;
    modalMessage.textContent = details.message;
    modalPlayer.innerHTML = "";
    const url = projectVideos[key];
    if (url && /^https:\/\/(www\.)?(youtube\.com|youtu\.be|player\.vimeo\.com)\//i.test(url)) {
      const iframe = document.createElement("iframe");
      iframe.src = url;
      iframe.title = details.title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";
      modalPlayer.appendChild(iframe);
    } else {
      modalMessage.textContent += " The preview will appear here once you add a supported HTTPS embed URL.";
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalPlayer.innerHTML = "";
  document.body.style.overflow = "";
}
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.classList.contains("open")) closeModal(); });
