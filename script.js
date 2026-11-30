const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector(".form-status");
const projectVideo = document.querySelector("#solace-video");
const videoPlayToggle = document.querySelector("#solace-video-play-toggle");
const videoPlayIcon = videoPlayToggle.querySelector("span");
const videoMuteToggle = document.querySelector("#solace-video-mute-toggle");
const videoSoundIcon = videoMuteToggle.querySelector(".sound-icon");
const videoSoundLabel = videoMuteToggle.querySelector(".sound-label");
const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");
const terminalOutput = document.querySelector("#terminal-output");
const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");
const projectGrid = document.querySelector("#project-grid");
const photoUpdatesSection = document.querySelector("#photo-shop-updates");
const galleryGrid = document.querySelector("#gallery-grid");
const galleryStatus = document.querySelector("#gallery-status");
const uploadModal = document.querySelector("#gallery-upload-modal");
const openUploadModalButton = document.querySelector("#open-upload-modal");
const closeUploadModalButton = document.querySelector("#close-upload-modal");
const cancelUploadButton = document.querySelector("#cancel-upload");
const uploadForm = document.querySelector("#gallery-upload-form");
const uploadImageInput = uploadForm.elements.image;
const uploadPreview = document.querySelector("#upload-preview");
const uploadPreviewImage = document.querySelector("#upload-preview-image");
const uploadStatus = document.querySelector("#upload-status");
const publishGalleryUpdateButton = document.querySelector("#publish-gallery-update");
const cvModal = document.querySelector("#cv-modal");
const openCvModalButton = document.querySelector("#open-cv-modal");
const closeCvModalButton = document.querySelector("#close-cv-modal");
const printCvButton = document.querySelector("#print-cv");
const profileImageModal = document.querySelector("#profile-image-modal");
const openProfileImageButton = document.querySelector("#open-profile-image");
const closeProfileImageButton = document.querySelector("#close-profile-image");
const copyEmailButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");
const projectModal = document.querySelector("#project-modal");
const modalCloseButton = document.querySelector("#modal-close");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalProblem = document.querySelector("#modal-problem");
const modalSolution = document.querySelector("#modal-solution");
const modalStack = document.querySelector("#modal-stack");
const modalLiveDemo = document.querySelector("#modal-live-demo");
const modalGithubRepo = document.querySelector("#modal-github-repo");
const modalLinkNote = document.querySelector("#modal-link-note");
let projectModalTrigger = null;
let uploadModalTrigger = null;
let cvModalTrigger = null;
let uploadPreviewUrl = null;

const savedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  const isDark = theme === "dark";
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

setTheme(initialTheme);

function updateVideoControls() {
  const isPaused = projectVideo.paused;
  videoPlayIcon.textContent = isPaused ? "▶" : "Ⅱ";
  videoPlayToggle.setAttribute("aria-label", isPaused ? "Play video" : "Pause video");
  videoPlayToggle.title = isPaused ? "Play video" : "Pause video";

  const isMuted = projectVideo.muted;
  videoSoundIcon.textContent = isMuted ? "◖" : "◗";
  videoSoundLabel.textContent = isMuted ? "Sound off" : "Sound on";
  videoMuteToggle.setAttribute("aria-label", isMuted ? "Unmute video" : "Mute video");
  videoMuteToggle.title = isMuted ? "Unmute video" : "Mute video";
}

videoPlayToggle.addEventListener("click", () => {
  if (projectVideo.paused) {
    const playRequest = projectVideo.play();
    if (playRequest) playRequest.catch(() => updateVideoControls());
  } else {
    projectVideo.pause();
  }
});

videoMuteToggle.addEventListener("click", () => {
  projectVideo.muted = !projectVideo.muted;
  updateVideoControls();
});

["play", "pause", "volumechange", "loadedmetadata"].forEach((eventName) => {
  projectVideo.addEventListener(eventName, updateVideoControls);
});
updateVideoControls();

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const data = new FormData(contactForm);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const message = data.get("message").trim();

  if (data.get("sendToWhatsApp") === "yes") {
    const whatsappUrl = new URL("https://wa.me/254748774322");
    whatsappUrl.searchParams.set("text", [
      "Hi Isaac, I visited your portfolio and would like to connect!",
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message
    ].join("\n"));

    const whatsappWindow = window.open(whatsappUrl.href, "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      formStatus.textContent = "WhatsApp opened with your message. Review it and press Send there.";
      contactForm.reset();
    } else {
      formStatus.replaceChildren(document.createTextNode("Your browser blocked the WhatsApp tab. "));
      const fallbackLink = document.createElement("a");
      fallbackLink.href = whatsappUrl.href;
      fallbackLink.target = "_blank";
      fallbackLink.rel = "noreferrer";
      fallbackLink.textContent = "Open WhatsApp";
      formStatus.append(fallbackLink);
    }
    return;
  }

  formStatus.textContent = `Thanks, ${name}! Your message is ready to be sent.`;
  contactForm.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();

openProfileImageButton.addEventListener("click", () => {
  profileImageModal.showModal();
  closeProfileImageButton.focus();
});

closeProfileImageButton.addEventListener("click", () => profileImageModal.close());
profileImageModal.addEventListener("click", (event) => {
  if (event.target === profileImageModal) profileImageModal.close();
});
profileImageModal.addEventListener("close", () => openProfileImageButton.focus());

openCvModalButton.addEventListener("click", () => {
  cvModalTrigger = openCvModalButton;
  cvModal.showModal();
  closeCvModalButton.focus();
});

function closeCvModal() {
  if (cvModal.open) cvModal.close();
}

closeCvModalButton.addEventListener("click", closeCvModal);
cvModal.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeCvModal();
});
cvModal.addEventListener("click", (event) => {
  if (event.target === cvModal) closeCvModal();
});
cvModal.addEventListener("close", () => {
  cvModalTrigger?.focus();
});
printCvButton.addEventListener("click", () => {
  window.print();
});

const projectDetails = {
  "solace-finance": {
    title: "Student Cashflow & Budget Tracker",
    category: "FINACE · FinTech UI",
    problem: "University students struggle to track daily mobile-money expenses and semester budgets.",
    solution: "Built a responsive finance dashboard with clean visual spending breakdowns, quick expense logging, and savings goals using HTML, CSS, and JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    liveDemo: null,
    githubRepo: null
  },
  "form-studio": {
    title: "Kirinyaga Campus Hub",
    category: "University Projects · Web Design",
    problem: "Course schedules, study notes, and unit resources are scattered across multiple chats.",
    solution: "Designed a centralized, fast-loading student portal prototype for organizing semester timetables and coursework resources.",
    stack: ["Student Portal", "Timetables", "Coursework Resources"],
    liveDemo: null,
    githubRepo: null
  },
  "atlas-journal": {
    title: "Automated File & Expense Organizer",
    category: "Python · Automation",
    problem: "Manually sorting study documents and tabular expense logs wastes hours every week.",
    solution: "Developed a Python automation script that categorizes files by extension and summarizes CSV expense records cleanly.",
    stack: ["Python", "File Categorization", "CSV Summaries"],
    liveDemo: null,
    githubRepo: null
  }
};

function setProjectLink(link, url) {
  if (!url) {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    link.tabIndex = -1;
    return false;
  }

  let destination;
  try {
    destination = new URL(url, window.location.href);
  } catch {
    return false;
  }

  if (!["http:", "https:"].includes(destination.protocol)) return false;

  link.href = destination.href;
  link.removeAttribute("aria-disabled");
  link.removeAttribute("tabindex");
  return true;
}

function openProjectModal(projectId, trigger) {
  const project = projectDetails[projectId];
  if (!project) return;

  projectModalTrigger = trigger;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalProblem.textContent = project.problem;
  modalSolution.textContent = project.solution;
  modalStack.replaceChildren(...project.stack.map((tag) => {
    const badge = document.createElement("span");
    badge.textContent = tag;
    return badge;
  }));

  const hasDemo = setProjectLink(modalLiveDemo, project.liveDemo);
  const hasRepo = setProjectLink(modalGithubRepo, project.githubRepo);
  const unavailable = [];
  if (!hasDemo) unavailable.push("Live Demo");
  if (!hasRepo) unavailable.push("GitHub Repo");
  modalLinkNote.textContent = unavailable.length
    ? `${unavailable.join(" and ")} ${unavailable.length === 1 ? "link hasn't" : "links haven't"} been added yet.`
    : "";
  modalLinkNote.hidden = unavailable.length === 0;

  projectModal.showModal();
  modalCloseButton.focus();
}

document.querySelectorAll(".project-open").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openProjectModal(trigger.dataset.projectId, trigger);
  });
});

const galleryStorageKey = "portfolio-gallery-updates";

function readSavedGalleryEntries() {
  const savedEntries = localStorage.getItem(galleryStorageKey);
  if (savedEntries === null) return [];

  const entries = JSON.parse(savedEntries);
  if (!Array.isArray(entries) || entries.some((entry) => (
    !entry
    || typeof entry.id !== "string"
    || typeof entry.title !== "string"
    || !projectDetails[entry.projectId]
    || typeof entry.note !== "string"
    || !["Update Log", "Before / After"].includes(entry.updateType)
    || typeof entry.imageData !== "string"
    || !entry.imageData.startsWith("data:image/jpeg;base64,")
  ))) {
    throw new Error("Saved gallery updates have an invalid format.");
  }

  return entries;
}

function createGalleryCard(entry) {
  const project = projectDetails[entry.projectId];
  const card = document.createElement("article");
  card.className = "gallery-card gallery-card-uploaded";

  const art = document.createElement("div");
  art.className = "gallery-art gallery-art-upload";
  const image = document.createElement("img");
  image.src = entry.imageData;
  image.alt = `${entry.title} — ${project.title}`;
  image.loading = "lazy";
  const badge = document.createElement("span");
  badge.className = "gallery-badge";
  badge.textContent = entry.updateType;
  art.append(image, badge);

  const copy = document.createElement("div");
  copy.className = "gallery-card-copy";
  const projectLabel = document.createElement("p");
  projectLabel.className = "gallery-project-label";
  projectLabel.textContent = `${project.title} · ${entry.updateType}`;
  const title = document.createElement("h3");
  title.textContent = entry.title;
  const note = document.createElement("p");
  note.textContent = entry.note;
  const projectLink = document.createElement("button");
  projectLink.type = "button";
  projectLink.className = "gallery-project-link";
  projectLink.dataset.projectId = entry.projectId;
  projectLink.append(document.createTextNode(`View ${project.title} `));
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  projectLink.append(arrow);
  projectLink.addEventListener("click", () => {
    openProjectModal(entry.projectId, projectLink);
  });

  copy.append(projectLabel, title, note, projectLink);
  card.append(art, copy);
  return card;
}

function loadGalleryEntries() {
  const entries = readSavedGalleryEntries();
  entries.forEach((entry) => galleryGrid.prepend(createGalleryCard(entry)));
}

try {
  loadGalleryEntries();
} catch (error) {
  galleryStatus.classList.add("error");
  galleryStatus.textContent = `Could not load saved gallery updates: ${error.message}`;
}

function showUploadPreview(file) {
  if (uploadPreviewUrl) URL.revokeObjectURL(uploadPreviewUrl);
  uploadPreviewUrl = null;
  uploadPreview.hidden = true;
  uploadPreviewImage.removeAttribute("src");

  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    uploadStatus.classList.add("error");
    uploadStatus.textContent = "Choose a PNG, JPG, or WebP image.";
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    uploadStatus.classList.add("error");
    uploadStatus.textContent = "That image is larger than 8 MB. Choose a smaller file.";
    return;
  }

  uploadStatus.classList.remove("error");
  uploadStatus.textContent = "";
  uploadPreviewUrl = URL.createObjectURL(file);
  uploadPreviewImage.src = uploadPreviewUrl;
  uploadPreview.hidden = false;
}

async function compressGalleryImage(file) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    throw new Error("Choose a PNG, JPG, or WebP image.");
  }
  if (file.size > 8 * 1024 * 1024) {
    throw new Error("That image is larger than 8 MB. Choose a smaller file.");
  }

  const imageUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    const loaded = new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("The selected image could not be opened."));
    });
    image.src = imageUrl;
    await loaded;

    const maxDimension = 1400;
    const scale = Math.min(1, maxDimension / image.naturalWidth, maxDimension / image.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not process this image in your browser.");

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.82);
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

openUploadModalButton.addEventListener("click", () => {
  uploadModalTrigger = openUploadModalButton;
  uploadModal.showModal();
  uploadForm.elements.title.focus();
});

function closeUploadModal() {
  if (uploadModal.open) uploadModal.close();
}

closeUploadModalButton.addEventListener("click", closeUploadModal);
cancelUploadButton.addEventListener("click", closeUploadModal);
uploadModal.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeUploadModal();
});
uploadModal.addEventListener("click", (event) => {
  if (event.target === uploadModal) closeUploadModal();
});
uploadModal.addEventListener("close", () => {
  uploadForm.reset();
  uploadStatus.textContent = "";
  uploadStatus.classList.remove("error");
  uploadPreview.hidden = true;
  uploadPreviewImage.removeAttribute("src");
  if (uploadPreviewUrl) URL.revokeObjectURL(uploadPreviewUrl);
  uploadPreviewUrl = null;
  uploadModalTrigger?.focus();
});
uploadImageInput.addEventListener("change", () => {
  showUploadPreview(uploadImageInput.files[0]);
});

uploadForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  uploadStatus.classList.remove("error");

  if (!uploadForm.checkValidity()) {
    uploadForm.reportValidity();
    return;
  }

  const file = uploadImageInput.files[0];
  const formData = new FormData(uploadForm);
  publishGalleryUpdateButton.disabled = true;
  publishGalleryUpdateButton.textContent = "Publishing...";
  uploadStatus.textContent = "Preparing your image...";

  try {
    const imageData = await compressGalleryImage(file);
    const entry = {
      id: window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: formData.get("title").trim(),
      projectId: formData.get("projectId"),
      updateType: formData.get("updateType"),
      note: formData.get("note").trim(),
      imageData,
      createdAt: new Date().toISOString()
    };
    const updatedEntries = [...readSavedGalleryEntries(), entry];
    localStorage.setItem(galleryStorageKey, JSON.stringify(updatedEntries));
    galleryGrid.prepend(createGalleryCard(entry));
    galleryStatus.classList.remove("error");
    galleryStatus.textContent = "Your update was published and saved in this browser.";
    closeUploadModal();
  } catch (error) {
    if (error.name === "QuotaExceededError" || error.code === 22) {
      uploadStatus.textContent = "Browser storage is full. Remove some saved gallery updates before publishing another.";
    } else {
      uploadStatus.textContent = error instanceof Error ? error.message : "Could not save this gallery update.";
    }
    uploadStatus.classList.add("error");
  } finally {
    publishGalleryUpdateButton.disabled = false;
    publishGalleryUpdateButton.textContent = "Publish to Gallery";
  }
});

function closeProjectModal() {
  if (projectModal.open) projectModal.close();
}

modalCloseButton.addEventListener("click", closeProjectModal);
projectModal.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeProjectModal();
});
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) closeProjectModal();
});
projectModal.addEventListener("close", () => {
  projectModalTrigger?.focus();
});
[modalLiveDemo, modalGithubRepo].forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("aria-disabled") === "true") event.preventDefault();
  });
});

const terminalCommands = {
  help: "Available commands: help, about, skills, contact, clear.",
  about: "I'm Isaac Onsongo, a student developer at Kirinyaga University.",
  skills: `Skills: ${Array.from(document.querySelectorAll(".skill-badges span"), (badge) => badge.textContent).join(", ")}.`,
  contact: `Reach me at ${document.querySelector(".email-link").textContent}.`
};

terminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const command = terminalInput.value.trim().toLowerCase();
  if (!command) return;

  if (command === "clear") {
    terminalOutput.replaceChildren();
    terminalInput.value = "";
    return;
  }

  const line = document.createElement("p");
  line.className = "terminal-line";

  const echo = document.createElement("span");
  echo.className = "command-echo";
  echo.textContent = `> ${command}`;

  const response = document.createElement("span");
  response.className = "terminal-response";
  response.textContent = `\n${terminalCommands[command] || `Command not found: ${command}. Type "help" to see available commands.`}`;

  line.append(echo, response);
  terminalOutput.append(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
  terminalInput.value = "";
});

let filterSequence = 0;
projectFilters.forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    const filter = filterButton.dataset.filter;
    const sequence = ++filterSequence;
    const showGallery = filter === "all" || filter === "design-updates";
    const showProjectCards = filter !== "design-updates";

    projectFilters.forEach((button) => {
      const isActive = button === filterButton;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    projectGrid.hidden = !showProjectCards;
    photoUpdatesSection.hidden = !showGallery;

    projectCards.forEach((card, index) => {
      const shouldShow = showProjectCards && (filter === "all" || card.dataset.category === filter);
      window.clearTimeout(card.hideTimer);

      if (shouldShow) {
        card.hidden = false;
        card.classList.add("is-filtered");
        window.requestAnimationFrame(() => {
          card.classList.remove("is-filtered");
        });
      } else {
        card.classList.add("is-filtered");
        card.hideTimer = window.setTimeout(() => {
          if (sequence === filterSequence) card.hidden = true;
        }, showProjectCards ? 230 + index * 35 : 0);
      }
    });

    if (filter === "design-updates") {
      photoUpdatesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = text;
  temporaryInput.setAttribute("readonly", "");
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";
  document.body.append(temporaryInput);
  temporaryInput.select();
  const copied = document.execCommand("copy");
  temporaryInput.remove();

  if (!copied) throw new Error("Clipboard copy was not available.");
}

copyEmailButton.addEventListener("click", async () => {
  const copyLabel = copyEmailButton.querySelector(".copy-label");
  const email = copyEmailButton.dataset.email;

  try {
    await copyText(email);
    copyStatus.textContent = "Email copied to clipboard.";
    copyLabel.textContent = "Copied!";
  } catch {
    copyStatus.textContent = `Copy failed — email: ${email}`;
  }

  window.setTimeout(() => {
    copyLabel.textContent = "Copy my email";
  }, 1800);
});

if (window.matchMedia("(pointer: fine)").matches) {
  const hero = document.querySelector(".hero");
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    hero.style.setProperty("--hero-spot-x", `${event.clientX - bounds.left}px`);
    hero.style.setProperty("--hero-spot-y", `${event.clientY - bounds.top}px`);
  });

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
    });
  });

  document.querySelectorAll(".button, .theme-toggle, .project-filter").forEach((button) => {
    button.classList.add("magnetic");
    button.addEventListener("pointermove", (event) => {
      const bounds = button.getBoundingClientRect();
      const offsetX = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
      const offsetY = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
      button.style.transform = `translate(${Math.max(-7, Math.min(7, offsetX))}px, ${Math.max(-5, Math.min(5, offsetY))}px)`;
    });
    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}
