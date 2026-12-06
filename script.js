(() => {
  const bouquet = document.getElementById("bouquet");
  const button = document.getElementById("replayBloom");
  if (!bouquet || !button) return;

  function replayBloom() {
    bouquet.classList.remove("is-blooming");
    // Force a style/layout read so the CSS animations restart on every click.
    void bouquet.getBoundingClientRect();
    bouquet.classList.add("is-blooming");
  }

  button.addEventListener("click", replayBloom);
  window.addEventListener("DOMContentLoaded", replayBloom, { once: true });
  // Also start immediately; this script is loaded after the SVG markup.
  replayBloom();
})();
