const rankingVideo = document.querySelector("#ranking-video");
const rankingToggle = document.querySelector("#ranking-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

rankingToggle.hidden = false;
rankingVideo.addEventListener("play", () => {
  rankingToggle.textContent = "Pause animation";
});
rankingVideo.addEventListener("pause", () => {
  rankingToggle.textContent = "Play animation";
});

function playRanking() {
  rankingVideo.play().catch(() => {
    rankingToggle.textContent = "Play animation";
  });
}

rankingToggle.addEventListener("click", () => {
  if (rankingVideo.paused) {
    playRanking();
  } else {
    rankingVideo.pause();
  }
});

reducedMotion.addEventListener("change", (event) => {
  if (event.matches) rankingVideo.pause();
});
if (!reducedMotion.matches) playRanking();

const videoPoster = document.querySelector("#video-play");
videoPoster.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();

  const embed = document.createElement("iframe");
  embed.src = "https://www.youtube-nocookie.com/embed/OU7bu2zxtRM?autoplay=1&cc_load_policy=1";
  embed.title = "How AI Automates Your Local SEO, Google Reviews & Lead Calls | bmon.ai";
  embed.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
  embed.allowFullscreen = true;
  embed.referrerPolicy = "strict-origin-when-cross-origin";

  videoPoster.replaceWith(embed);
  embed.focus();
});
