const resultCopy = JSON.parse(document.querySelector("#bmon-ui-copy")?.textContent || "{}");
const track = document.querySelector("#loudface-carousel");
const previous = document.querySelector(".v11-arrow.is-quiet");
const next = document.querySelector(".v11-arrow:not(.is-quiet)");
const firstSlide = track.querySelector(".v11-slide");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const cards = firstSlide.parentElement;

// Keep real cards on both sides of the viewport without duplicating chart IDs.
function recenterTrack() {
  const anchor = Array.from(cards.children).find(card =>
    card.getBoundingClientRect().right > track.getBoundingClientRect().left + 1
  );
  if (!anchor) return;
  const before = anchor.getBoundingClientRect().left;
  const batch = Math.floor(cards.children.length / 2);
  const remaining = track.scrollWidth - track.clientWidth - track.scrollLeft;
  if (track.scrollLeft < firstSlide.offsetWidth) {
    cards.prepend(...Array.from(cards.children).slice(-batch));
  } else if (remaining < firstSlide.offsetWidth) {
    cards.append(...Array.from(cards.children).slice(0, batch));
  } else return;

  track.scrollBy({ left: anchor.getBoundingClientRect().left - before, behavior: "instant" });
}

previous.disabled = false;
next.disabled = false;
recenterTrack();
let settleTimer;
track.addEventListener("scroll", () => {
  clearTimeout(settleTimer);
  settleTimer = setTimeout(recenterTrack, 140);
}, { passive: true });
window.addEventListener("resize", recenterTrack);

function move(direction) {
  recenterTrack();
  track.scrollBy({
    left: direction * firstSlide.offsetWidth,
    behavior: reducedMotion.matches ? "instant" : "smooth"
  });
}

previous.addEventListener("click", () => move(-1));
next.addEventListener("click", () => move(1));


const band = track.closest(".v11-band");
const tooltip = document.createElement("div");
tooltip.className = "result-tooltip";
tooltip.hidden = true;
tooltip.setAttribute("aria-hidden", "true");
tooltip.innerHTML = '<div><strong></strong> <span></span></div><div class="result-tooltip-date"></div>';
band.append(tooltip);

const valueText = tooltip.querySelector("strong");
const labelText = tooltip.querySelector("span");
const dateText = tooltip.querySelector(".result-tooltip-date");

const reading = document.createElement("span");
reading.className = "result-reading";
reading.setAttribute("role", "status");
band.append(reading);

const marker = document.createElement("div");
marker.className = "result-marker";
marker.setAttribute("aria-hidden", "true");
marker.innerHTML = '<span class="result-crosshair"></span><span class="result-dot"></span>';

let activeChart;
let activeIndex;

function showReading(chart, series, index, bounds, announce = false) {
  if (activeChart === chart && activeIndex === index && !announce) return;
  const [x, y, value, date] = series.points[index];

  chart.append(marker);
  marker.style.setProperty("--result-x", x + "px");
  marker.style.setProperty("--result-y", y + "px");

  valueText.textContent = value;
  labelText.textContent = resultCopy[series.label] ?? series.label;
  dateText.textContent = date;
  tooltip.hidden = false;

  const space = 8;
  const anchorX = bounds.left + x;
  const anchorY = bounds.top + y;
  const left = Math.max(space, Math.min(anchorX - tooltip.offsetWidth / 2, innerWidth - tooltip.offsetWidth - space));
  const above = anchorY - tooltip.offsetHeight - 12;
  const top = Math.max(space, Math.min(above >= space ? above : anchorY + 12, innerHeight - tooltip.offsetHeight - space));
  tooltip.style.left = left + "px";
  tooltip.style.top = top + "px";

  activeChart = chart;
  activeIndex = index;
  if (announce) reading.textContent = value + " " + labelText.textContent + ", " + date;
}

function hideReading() {
  tooltip.hidden = true;
  marker.remove();
  activeChart = undefined;
  activeIndex = undefined;
}

for (const card of track.querySelectorAll(".v11-slide")) {
  const chart = card.querySelector(".v11-lc");
  const metric = chart.querySelector(".v11-slide-metric").textContent.trim();
  const series = resultSeries[metric];
  const last = series.points.length - 1;

  function inspectPoint(event) {
    const bounds = chart.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    if (x < 10 || x > 258 || y < 84 || y > 192) {
      hideReading();
      return;
    }

    let nearest = 0;
    for (let index = 1; index <= last; index++) {
      if (Math.abs(series.points[index][0] - x) < Math.abs(series.points[nearest][0] - x)) {
        nearest = index;
      }
    }
    showReading(chart, series, nearest, bounds);
  }
  chart.addEventListener("pointermove", event => {
    if (event.pointerType !== "touch") inspectPoint(event);
  });
  chart.addEventListener("click", event => {
    if (event.pointerType === "touch") {
      event.preventDefault();
      inspectPoint(event);
    }
  });
  chart.addEventListener("pointerleave", event => {
    if (event.pointerType !== "touch") hideReading();
  });

  card.setAttribute("aria-keyshortcuts", "ArrowLeft ArrowRight Home End");
  card.addEventListener("keydown", (event) => {
    const current = activeChart === chart ? activeIndex : last;
    const destinations = {
      ArrowLeft: Math.max(0, current - 1),
      ArrowRight: Math.min(last, current + 1),
      Home: 0,
      End: last
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    showReading(chart, series, destinations[event.key], chart.getBoundingClientRect(), true);
  });
  card.addEventListener("blur", hideReading);
}

track.addEventListener("scroll", hideReading, { passive: true });
window.addEventListener("resize", hideReading);
