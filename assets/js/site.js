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
const viewerVideo = photoDialog?.querySelector("[data-viewer-video]");
const viewerCount = photoDialog?.querySelector("[data-viewer-count]");
const videoPlaybackError = photoDialog?.querySelector("[data-video-playback-error]");
const mediaViewer = photoDialog?.querySelector(".media-viewer");
let viewerItems = [];
let viewerIndex = 0;

const stopViewerVideo = () => {
  viewerVideo?.pause();
  if (viewerVideo && viewerVideo.readyState > 0) viewerVideo.currentTime = 0;
};

const showViewerItem = (index) => {
  if (!photoDialogImage || !viewerVideo || !viewerCount || viewerItems.length === 0) return;
  viewerIndex = (index + viewerItems.length) % viewerItems.length;
  const item = viewerItems[viewerIndex];
  stopViewerVideo();

  if (item.type === "video") {
    photoDialogImage.hidden = true;
    viewerVideo.hidden = false;
    viewerCount.textContent = `Video ${viewerIndex + 1} of ${viewerItems.length}`;
    if (videoPlaybackError) videoPlaybackError.hidden = true;
    const videoIndex = viewerIndex;
    viewerVideo.play().catch((error) => {
      if (viewerIndex !== videoIndex || !photoDialog.open) return;
      if (videoPlaybackError) videoPlaybackError.hidden = false;
      console.error("Could not automatically start the activity video.", error);
    });
    return;
  }

  viewerVideo.hidden = true;
  photoDialogImage.hidden = false;
  photoDialogImage.src = item.src;
  photoDialogImage.alt = item.alt;
  viewerCount.textContent = `Photo ${viewerIndex + 1} of ${viewerItems.length}`;
  if (videoPlaybackError) videoPlaybackError.hidden = true;
};

const openActivityViewer = (gallery, startIndex) => {
  if (!photoDialog || !viewerVideo) return;
  const activityCard = gallery.closest(".activity-card");
  viewerItems = Array.from(gallery.querySelectorAll("[data-open-photo]")).map((link) => ({
    type: "photo",
    src: link.href,
    alt: link.querySelector("img")?.alt ?? "",
  }));
  if (activityCard?.querySelector("[data-open-video]") && viewerVideo.querySelector("source")) {
    viewerItems.push({ type: "video" });
  }
  if (viewerItems.length === 0) return;
  if (!photoDialog.open) photoDialog.showModal();
  showViewerItem(startIndex);
};

document.querySelectorAll("[data-open-photo]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const gallery = link.closest(".activity-gallery");
    if (!gallery) return;
    event.preventDefault();
    const photos = Array.from(gallery.querySelectorAll("[data-open-photo]"));
    openActivityViewer(gallery, photos.indexOf(link));
  });
});

document.querySelector("[data-close-media]")?.addEventListener("click", () => {
  photoDialog?.close();
});

photoDialog?.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});

photoDialog?.addEventListener("close", stopViewerVideo);

document.querySelectorAll("[data-open-video]").forEach((button) => {
  button.addEventListener("click", () => {
    const gallery = button.closest(".activity-card")?.querySelector(".activity-gallery");
    if (gallery) openActivityViewer(gallery, gallery.querySelectorAll("[data-open-photo]").length);
  });
});

document.querySelector("[data-viewer-previous]")?.addEventListener("click", () => {
  showViewerItem(viewerIndex - 1);
});

document.querySelector("[data-viewer-next]")?.addEventListener("click", () => {
  showViewerItem(viewerIndex + 1);
});

photoDialog?.addEventListener("keydown", (event) => {
  if (viewerItems[viewerIndex]?.type === "video") return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showViewerItem(viewerIndex - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showViewerItem(viewerIndex + 1);
  }
});

let swipeStartX = null;

mediaViewer?.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch" && viewerItems[viewerIndex]?.type === "photo") {
    swipeStartX = event.clientX;
  }
});

mediaViewer?.addEventListener("pointerup", (event) => {
  if (swipeStartX === null) return;
  const distance = event.clientX - swipeStartX;
  swipeStartX = null;
  if (Math.abs(distance) < 48) return;
  event.preventDefault();
  showViewerItem(viewerIndex + (distance < 0 ? 1 : -1));
});

mediaViewer?.addEventListener("pointercancel", () => {
  swipeStartX = null;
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
