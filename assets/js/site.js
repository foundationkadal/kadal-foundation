const cookieNotice = document.querySelector("[data-cookie-consent]");

if (cookieNotice) {
  try {
    cookieNotice.hidden = localStorage.getItem("kadal-cookie-choice") === "accepted";
  } catch (error) {
    cookieNotice.hidden = false;
    console.warn("Could not read the cookie preference.", error);
  }

  document.querySelector("[data-accept-cookies]")?.addEventListener("click", () => {
    try {
      localStorage.setItem("kadal-cookie-choice", "accepted");
    } catch (error) {
      cookieNotice.hidden = true;
      console.warn("Could not save the cookie preference.", error);
      return;
    }
    cookieNotice.hidden = true;
  });
}

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    document.getElementById(button.getAttribute("aria-controls")).hidden = expanded;
  });
});

const contactDialog = document.querySelector(".contact-dialog");

document.querySelector("[data-open-contact]")?.addEventListener("click", () => {
  contactDialog?.showModal();
});

document.querySelectorAll("[data-close-contact]").forEach((button) => {
  button.addEventListener("click", () => contactDialog?.close());
});

const photoDialog = document.querySelector(".photo-dialog");
const photoDialogImage = photoDialog?.querySelector("[data-photo-dialog-image]");

document.querySelectorAll("[data-open-photo]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!photoDialog || !photoDialogImage) return;
    event.preventDefault();
    photoDialogImage.src = link.href;
    photoDialogImage.alt = link.querySelector("img")?.alt ?? "";
    photoDialog.showModal();
  });
});

document.querySelector("[data-close-photo]")?.addEventListener("click", () => {
  photoDialog?.close();
});

photoDialog?.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});

const videoDialog = document.querySelector(".video-dialog");
const activityVideo = videoDialog?.querySelector("video");
const videoPlaybackError = videoDialog?.querySelector("[data-video-playback-error]");

document.querySelector("[data-open-video]")?.addEventListener("click", () => {
  if (!videoDialog || !activityVideo) return;
  if (videoPlaybackError) videoPlaybackError.hidden = true;
  videoDialog.showModal();
  activityVideo.play().catch((error) => {
    if (videoPlaybackError) videoPlaybackError.hidden = false;
    console.error("Could not automatically start the activity video.", error);
  });
});

document.querySelector("[data-close-video]")?.addEventListener("click", () => {
  videoDialog?.close();
});

videoDialog?.addEventListener("click", (event) => {
  if (event.target === videoDialog) videoDialog.close();
});

videoDialog?.addEventListener("close", () => {
  activityVideo?.pause();
  if (activityVideo && activityVideo.readyState > 0) activityVideo.currentTime = 0;
});

document.querySelector("[data-contact-form]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const subject = String(fields.get("subject")).trim();
  const body = [
    `Name: ${String(fields.get("name")).trim()}`,
    `Email: ${String(fields.get("email")).trim()}`,
    "",
    String(fields.get("message")).trim(),
  ].join("\n");
  window.location.href = `mailto:admin@kadalfoundation.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  contactDialog.close();
});
