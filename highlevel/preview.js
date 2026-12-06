const officialPage = "https://www.gohighlevel.com/paid-ad-fb-3224a6";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

for (const trial of document.querySelectorAll("[data-official-trial]")) {
  trial.addEventListener("click", () => window.location.assign(officialPage));
}

const closingAuditForm = document.querySelector(".bmon-closing-audit-form");
if (closingAuditForm) {
  const websiteField = closingAuditForm.elements.namedItem("website");
  websiteField.addEventListener("input", () => websiteField.setCustomValidity(""));
  closingAuditForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const request = new FormData(closingAuditForm);
    const enteredWebsite = request.get("website").trim();
    const hasScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(enteredWebsite);
    let website;

    try {
      website = new URL(hasScheme ? enteredWebsite : `https://${enteredWebsite}`);
    } catch {
      website = null;
    }

    if (!website || !["https:", "http:"].includes(website.protocol) ||
        !website.hostname.includes(".") || website.username || website.password) {
      websiteField.setCustomValidity("Enter a website address, such as example.com.");
      websiteField.reportValidity();
      return;
    }

    const subject = "Free Website Audit Request";
    const body = [
      "Hi BMON, I’d like a free website audit.",
      "",
      `Website: ${website.href}`,
      `Reply email: ${request.get("email").trim()}`,
    ].join("\r\n");
    const recipient = closingAuditForm.getAttribute("action");
    document.getElementById("bmon-closing-audit-help").textContent =
      "Send the draft from your email app to request your audit.";
    window.location.href = `${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

const featureTabs = Array.from(document.querySelectorAll('a[href^="#tab-"]'));
const featurePanels = document.querySelectorAll(".tab-content");

function showFeature(activeIndex) {
  featureTabs.forEach((tab, index) => {
    const active = index === activeIndex;
    tab.classList.toggle("active", active);
    if (active) tab.setAttribute("aria-current", "true");
    else tab.removeAttribute("aria-current");
    featurePanels[index].style.display = active ? "block" : "none";
  });
  window.dispatchEvent(new Event("resize"));
}

featureTabs.forEach((tab, index) => {
  tab.addEventListener("click", (event) => {
    event.preventDefault();
    showFeature(index);
  });
});

const pricingSwitch = document.querySelector("#hl-pt-checkbox");
const monthlyPlans = document.querySelectorAll(".hl-pt-monthlyplan");
const annualPlans = document.querySelectorAll(".hl-pt-annualplan");

function updatePricing() {
  monthlyPlans.forEach((plan) => { plan.style.display = pricingSwitch.checked ? "none" : "block"; });
  annualPlans.forEach((plan) => { plan.style.display = pricingSwitch.checked ? "block" : "none"; });
}

if (pricingSwitch) {
  pricingSwitch.addEventListener("change", updatePricing);
  updatePricing();
}

const counters = Array.from(document.querySelectorAll(".number-counter-wrapper"));

function animateCounter(counter) {
  const value = counter.querySelector(".counter-value-animated");
  const total = counter.querySelector(".counter-value-spacer").textContent.trim();
  const number = /[\d.]+/;
  const end = Number(total.match(number)[0]);
  const start = Number((value.dataset.counterStart || value.textContent).match(number)[0]);
  const decimals = total.includes(".") ? 1 : 0;

  if (reducedMotion.matches) {
    value.textContent = total;
    return;
  }

  const startTime = performance.now();
  function draw(now) {
    const progress = Math.min((now - startTime) / 1100, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    value.textContent = total.replace(number, (start + (end - start) * eased).toFixed(decimals));
    if (progress < 1) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

const counterObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    animateCounter(entry.target);
    counterObserver.unobserve(entry.target);
  }
}, { threshold: .2 });

counters.forEach((counter) => counterObserver.observe(counter));

const storyCopy = JSON.parse(document.querySelector("#bmon-ui-copy")?.textContent || "{}");
const testimonials = document.querySelector(".carousel__slides");
const testimonialPages = Array.from(document.querySelectorAll(".carousel__pagination"));
const mobileCarousel = window.matchMedia("(max-width: 767px)");

function markTestimonial(index) {
  testimonialPages.forEach((button, number) => {
    button.classList.toggle("carousel__pagination-active", index === number);
    button.classList.toggle("carousel__pagination-inactive", index !== number);
    if (index === number) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
}

testimonialPages.forEach((button, index) => {
  button.addEventListener("click", () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    testimonials.scrollTo({ left: index * testimonials.clientWidth, behavior: reducedMotion ? "instant" : "smooth" });
  });
});

testimonials?.addEventListener("scroll", () => {
  if (mobileCarousel.matches && testimonials.clientWidth) {
    markTestimonial(Math.round(testimonials.scrollLeft / testimonials.clientWidth));
  }
}, { passive: true });

mobileCarousel.addEventListener("change", () => {
  testimonials?.scrollTo({ left: 0, behavior: "instant" });
  markTestimonial(0);
});

if (testimonials && testimonialPages.length > 1) {
  const carousel = testimonials.closest(".testimonial-carousel");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let interacting = false;
  let rotation;

  function updateRotation() {
    clearInterval(rotation);
    if (!visible || interacting || document.hidden || !mobileCarousel.matches || reducedMotion.matches) return;
    rotation = setInterval(() => {
      const width = testimonials.clientWidth;
      const current = Math.round(testimonials.scrollLeft / width);
      const next = (current + 1) % testimonialPages.length;
      testimonials.scrollTo({ left: next * width, behavior: next === 0 ? "instant" : "smooth" });
    }, 2000);
  }

  function pauseRotation() {
    interacting = true;
    updateRotation();
  }

  const storyTrack = testimonials.closest(".carousel-with-arrows");
  for (const direction of [-1, 1]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "story-step";
    const path = direction < 0 ? "M9 2 4 7l5 5" : "M5 2l5 5-5 5";
    button.innerHTML = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 14 14"><path d="${path}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    button.classList.add(direction < 0 ? "story-prev" : "story-next");
    const label = direction < 0 ? "Previous success story" : "Next success story";
    button.setAttribute("aria-label", storyCopy[label] ?? label);
    button.addEventListener("click", () => {
      pauseRotation();
      const current = Math.round(testimonials.scrollLeft / testimonials.clientWidth);
      testimonialPages[(current + direction + testimonialPages.length) % testimonialPages.length].click();
    });
    storyTrack.append(button);
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.5;
    if (!entry.isIntersecting) interacting = carousel.contains(document.activeElement);
    updateRotation();
  }, { threshold: [0, 0.5] }).observe(testimonials);
  carousel.addEventListener("pointerdown", pauseRotation);
  carousel.addEventListener("focusin", pauseRotation);
  document.addEventListener("visibilitychange", updateRotation);
  mobileCarousel.addEventListener("change", updateRotation);
  reducedMotion.addEventListener("change", updateRotation);
}

const reviewDialog = document.createElement("dialog");
reviewDialog.className = "preview-review";
reviewDialog.setAttribute("aria-labelledby", "preview-review-name");
reviewDialog.innerHTML = '<button type="button" aria-label="Close testimonial">×</button><h2 id="preview-review-name"></h2><p></p><a class="preview-review-source" target="_blank" rel="noopener noreferrer">Read the testimonial on BMON</a>';
document.body.append(reviewDialog);
const reviewSource = reviewDialog.querySelector(".preview-review-source");
const defaultReviewSource = storyCopy["Read the testimonial on BMON"] ?? reviewSource.textContent;
reviewDialog.querySelector("button").setAttribute("aria-label",storyCopy["Close testimonial"] ?? "Close testimonial");
reviewDialog.querySelector("button").addEventListener("click", () => reviewDialog.close());
reviewDialog.addEventListener("click", (event) => {
  if (event.target === reviewDialog) reviewDialog.close();
});

for (const button of document.querySelectorAll(".read-more-button")) {
  button.addEventListener("click", () => {
    const card = button.closest(".testimonial-grid-item");
    reviewDialog.querySelector("h2").textContent = card.querySelector(".profile-name").textContent.trim();
    reviewDialog.querySelector("p").textContent = button.dataset.storyDetails;
    reviewSource.href = button.dataset.storyUrl;
    reviewSource.textContent = button.dataset.storySource || defaultReviewSource;
    reviewDialog.showModal();
  });
}

const explainerTriggers = document.querySelectorAll(".bmon-gradient-thumbnail, .bmon-watch-intro");
let videoOpener;
const explainerDialog = document.querySelector("#bmon-explainer-dialog");
const explainerVideo = explainerDialog.querySelector("video");

for (const trigger of explainerTriggers) {
  trigger.addEventListener("click", () => {
    videoOpener = trigger;
    explainerDialog.showModal();
    explainerVideo.play().catch(() => {});
  });
}

explainerDialog.querySelector(".bmon-video-close").addEventListener("click", () => explainerDialog.close());
explainerDialog.addEventListener("click", (event) => {
  if (event.target === explainerDialog) explainerDialog.close();
});
explainerDialog.addEventListener("close", () => {
  explainerVideo.pause();
  if (explainerVideo.readyState) explainerVideo.currentTime = 0;
  videoOpener?.focus({ preventScroll: true });
});

const rankingVideo = document.querySelector("#bmon-ranking-video");
let rankingVisible = false;

rankingVideo.playbackRate = 1.2;

function syncRankingPlayback() {
  if (!reducedMotion.matches && rankingVisible) {
    rankingVideo.play().catch(() => {});
  } else {
    rankingVideo.pause();
  }
}

new IntersectionObserver(([entry]) => {
  rankingVisible = entry.intersectionRatio >= .2;
  syncRankingPlayback();
}, { threshold: .2 }).observe(rankingVideo);

reducedMotion.addEventListener("change", syncRankingPlayback);

const resultsFrame = document.querySelector("#loudface-results-frame");
const resultsHero = resultsFrame.closest("#section-slSlQ_qKfr");
const heroIntro = resultsHero.querySelector(":scope > .inner");

function fitResultsFrame() {
  const band = resultsFrame.contentDocument.querySelector(".v11-band");
  if (!band) return;
  const resize = () => {
    const layout = resultsFrame.contentWindow.getComputedStyle(band.parentElement);
    const padding = parseFloat(layout.paddingTop) + parseFloat(layout.paddingBottom);
    const contentHeight = Math.ceil(band.getBoundingClientRect().height + padding);
    resultsFrame.style.setProperty("--results-content-height", contentHeight + "px");
    const introHeight = heroIntro.getBoundingClientRect().height - parseFloat(getComputedStyle(heroIntro).paddingTop);
    resultsHero.style.setProperty("--hero-intro-height", introHeight + "px");
  };
  const observer = new ResizeObserver(resize);
  observer.observe(band);
  observer.observe(heroIntro);
  resize();
}

if (resultsFrame.contentDocument.readyState === "complete" &&
    resultsFrame.contentDocument.querySelector("main")) {
  fitResultsFrame();
} else {
  resultsFrame.addEventListener("load", fitResultsFrame, { once: true });
}

const compactTestimonials = window.matchMedia("(max-width: 767px)");

function animateTestimonialRow(row) {
  const track = row.querySelector(".bmon-testimonial-track");
  const reviews = track.querySelector(".bmon-testimonial-list");
  let rowWidth = reviews.getBoundingClientRect().width;
  if (!rowWidth) return;
  const reverse = row.hasAttribute("data-reverse");
  const speed = 36;
  let duration = rowWidth * 1000 / speed;
  let compact = compactTestimonials.matches;

  function keyframes() {
    return [{ transform: "translate3d(0, 0, 0)" }, { transform: `translate3d(-${rowWidth}px, 0, 0)` }];
  }

  const motion = track.animate(keyframes(), { duration, iterations: Infinity, direction: reverse ? "reverse" : "normal" });
  let visible = false;
  let hovering = false;
  let explicitlyPaused = false;
  let pointer;

  function cycleTime(time) {
    return ((time % duration) + duration) % duration;
  }

  function fillRow() {
    const neededWidth = row.clientWidth + rowWidth;
    while (track.children.length * rowWidth < neededWidth) {
      const copy = reviews.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.append(copy);
    }
  }

  function initialTime() {
    // Start with a complete quote centered on small screens.
    const offset = compact
      ? (reviews.firstElementChild.getBoundingClientRect().width - row.clientWidth) / 2
      : (reverse ? 569.5 : 751) - row.clientWidth / 2;
    return cycleTime(offset * (reverse ? -1 : 1) * 1000 / speed);
  }

  function resizeRow() {
    const width = reviews.getBoundingClientRect().width;
    const phase = cycleTime(motion.currentTime) / duration;
    if (width && width !== rowWidth) {
      rowWidth = width;
      duration = rowWidth * 1000 / speed;
      motion.effect.setKeyframes(keyframes());
      motion.effect.updateTiming({ duration });
      motion.currentTime = phase * duration;
    }

    if (compact !== compactTestimonials.matches) {
      compact = compactTestimonials.matches;
      motion.currentTime = initialTime();
    }
    fillRow();
  }

  function syncMotion() {
    if (!visible || reducedMotion.matches || explicitlyPaused || pointer) {
      motion.pause();
      return;
    }

    motion.updatePlaybackRate(hovering ? 1 / 3 : 1);
    motion.play();
  }

  function shift(distance) {
    const delta = distance * 1000 / speed;
    motion.currentTime = cycleTime(motion.currentTime + (reverse ? delta : -delta));
  }

  motion.pause();
  motion.currentTime = initialTime();
  fillRow();
  row.classList.add("is-enhanced");
  const resize = new ResizeObserver(resizeRow);
  resize.observe(row);
  resize.observe(reviews);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }).observe(row);
  reducedMotion.addEventListener("change", syncMotion);

  row.addEventListener("pointerenter", (event) => {
    hovering = event.pointerType === "mouse";
    syncMotion();
  });
  row.addEventListener("pointerleave", () => {
    hovering = false;
    syncMotion();
  });
  row.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = { id: event.pointerId, x: event.clientX, startX: event.clientX, startY: event.clientY };
    row.setPointerCapture(pointer.id);
    syncMotion();
  });
  row.addEventListener("pointermove", (event) => {
    if (event.pointerId !== pointer?.id) return;
    shift(event.clientX - pointer.x);
    pointer.x = event.clientX;
  });
  row.addEventListener("pointerup", (event) => {
    if (event.pointerId !== pointer?.id || event.pointerType !== "touch") return;
    if (Math.hypot(event.clientX - pointer.startX, event.clientY - pointer.startY) < 6) {
      explicitlyPaused = !explicitlyPaused;
    }
  });
  row.addEventListener("lostpointercapture", (event) => {
    if (event.pointerId !== pointer?.id) return;
    pointer = undefined;
    syncMotion();
  });
  row.addEventListener("wheel", (event) => {
    if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    shift(-event.deltaX * (event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1));
  }, { passive: false });
  row.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      explicitlyPaused = true;
      const reviewPitch = rowWidth / reviews.children.length;
      shift(event.key === "ArrowLeft" ? reviewPitch : -reviewPitch);
      syncMotion();
    }
    if (event.key === " " && !event.repeat) {
      event.preventDefault();
      explicitlyPaused = !explicitlyPaused;
      syncMotion();
    }
  });
}

document.querySelectorAll(".bmon-testimonial-row").forEach(animateTestimonialRow);

const visibilityBars = document.querySelector(".bmon-visibility-series");
if (visibilityBars && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.55) visibilityBars.classList.add("is-growing");
    if (!entry.isIntersecting) visibilityBars.classList.remove("is-growing");
  }, { threshold: [0, 0.55] });
  observer.observe(visibilityBars);
}
