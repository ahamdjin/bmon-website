const officialOrigin = "https://www.loudface.co";

function openOfficialPage(event) {
  if (event.defaultPrevented || event.button > 1) return;

  const link = event.target.closest("a[href]");
  if (!link || link.hasAttribute("download")) return;

  const destination = new URL(link.href);
  if (destination.origin !== location.origin || destination.pathname === "/") return;

  const official = new URL(destination.pathname + destination.search + destination.hash, officialOrigin);
  event.preventDefault();
  event.stopImmediatePropagation();

  if (event.button === 1 || event.ctrlKey || event.metaKey || event.shiftKey || link.target === "_blank") {
    window.open(official, "_blank", "noopener");
  } else {
    window.location.assign(official);
  }
}

document.addEventListener("click", openOfficialPage, { capture: true });
document.addEventListener("auxclick", openOfficialPage, { capture: true });
