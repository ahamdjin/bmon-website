const officialPage = "https://www.gohighlevel.com/paid-ad-fb-3224a6";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const siteHeader = document.querySelector(".bmon-site-header");
const navBrand = siteHeader.querySelector(".bmon-nav-brand");
const navToggle = siteHeader.querySelector(".bmon-nav-toggle");
const navPanel = siteHeader.querySelector(".bmon-primary-nav");
const navLastLink = navPanel.querySelector(".bmon-nav-audit");
const compactNav = window.matchMedia("(max-width: 710px)");
const headerHero = document.querySelector("#section-slSlQ_qKfr");
const headerAudit = document.querySelector("#row-NHQwqdv2ftvL");
const navyHeaderSections = Array.from(document.querySelectorAll("#row-Ibcn78zmzr, #bmon-footer"));

function updateHeader() {
  const headerHeight = siteHeader.offsetHeight;
  const headerMiddle = headerHeight / 2;
  const heroTop = headerHero.getBoundingClientRect().top;
  const introHeight = parseFloat(headerHero.style.getPropertyValue("--hero-intro-height")) || 490;
  const audit = headerAudit.getBoundingClientRect();
  const overHero = heroTop <= headerMiddle && headerMiddle < heroTop + headerHeight + introHeight * .82;
  const overAudit = audit.top <= headerMiddle && headerMiddle < audit.top + audit.height * .65;
  const overNavy = navyHeaderSections.some((section) => {
    const { top, bottom } = section.getBoundingClientRect();
    return top <= headerMiddle && headerMiddle < bottom;
  });

  siteHeader.classList.toggle("is-over-dark", overHero || overAudit || overNavy);
}

function setNavOpen(open) {
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  navPanel.inert = compactNav.matches && !open;
  if (open) navPanel.scrollTop = 0;
}

navToggle.addEventListener("click", () => setNavOpen(navToggle.getAttribute("aria-expanded") !== "true"));
navBrand.addEventListener("click", () => setNavOpen(false));
siteHeader.addEventListener("keydown", (event) => {
  if (navToggle.getAttribute("aria-expanded") !== "true") return;
  if (event.key === "Escape") {
    setNavOpen(false);
    navToggle.focus();
  }
  if (event.key === "Tab") {
    if (event.shiftKey && document.activeElement === navBrand) {
      event.preventDefault();
      navLastLink.focus();
    } else if (!event.shiftKey && document.activeElement === navLastLink) {
      event.preventDefault();
      navBrand.focus();
    }
  }
});
siteHeader.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !siteHeader.contains(event.relatedTarget)) setNavOpen(false);
});
document.addEventListener("pointerdown", (event) => {
  if (!siteHeader.contains(event.target)) setNavOpen(false);
});
navPanel.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !compactNav.matches || navToggle.getAttribute("aria-expanded") !== "true") return;
  setNavOpen(false);
  if (!link.getAttribute("href").startsWith("#")) navToggle.focus();
});
compactNav.addEventListener("change", () => setNavOpen(false));
setNavOpen(false);
window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", updateHeader);
updateHeader();

// The mobile header is 62px tall. Restore its trial link once the hero buttons pass behind it.
new IntersectionObserver(([entry]) => {
  if (!entry.rootBounds) return;
  siteHeader.classList.toggle("is-past-hero-actions", entry.boundingClientRect.bottom <= entry.rootBounds.top);
}, { rootMargin: "-62px 0px 0px" }).observe(document.querySelector(".hero-cta-pair"));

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

const testimonials = document.querySelector(".carousel__slides");
const testimonialPages = Array.from(document.querySelectorAll(".carousel__pagination"));
const mobileCarousel = window.matchMedia("(max-width: 767px)");

function selectTestimonial(index) {
  testimonials.style.setProperty("--testimonial-current-index", String(index));
  testimonialPages.forEach((button, number) => {
    button.classList.toggle("carousel__pagination-active", index === number);
    button.classList.toggle("carousel__pagination-inactive", index !== number);
    if (index === number) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
}

testimonialPages.forEach((button, index) => {
  button.addEventListener("click", () => selectTestimonial(index));
});
mobileCarousel.addEventListener("change", () => selectTestimonial(0));

const reviewDialog = document.createElement("dialog");
reviewDialog.className = "preview-review";
reviewDialog.setAttribute("aria-labelledby", "preview-review-name");
reviewDialog.innerHTML = '<button type="button" aria-label="Close testimonial">×</button><h2 id="preview-review-name"></h2><p></p><a class="preview-review-source" target="_blank" rel="noopener noreferrer">Watch on HighLevel’s channel</a>';
document.body.append(reviewDialog);
const reviewSource = reviewDialog.querySelector(".preview-review-source");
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
    reviewDialog.showModal();
  });
}

const explainerTrigger = document.querySelector(".bmon-gradient-thumbnail");
const explainerDialog = document.querySelector("#bmon-explainer-dialog");
const explainerVideo = explainerDialog.querySelector("video");

explainerTrigger.addEventListener("click", () => {
  explainerDialog.showModal();
  explainerVideo.play().catch(() => {});
});

explainerDialog.querySelector(".bmon-video-close").addEventListener("click", () => explainerDialog.close());
explainerDialog.addEventListener("click", (event) => {
  if (event.target === explainerDialog) explainerDialog.close();
});
explainerDialog.addEventListener("close", () => {
  explainerVideo.pause();
  if (explainerVideo.readyState) explainerVideo.currentTime = 0;
  explainerTrigger.focus({ preventScroll: true });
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
    updateHeader();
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
