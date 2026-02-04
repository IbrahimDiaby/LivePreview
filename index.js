document.addEventListener("DOMContentLoaded", () => {
  const overlays = document.querySelectorAll(".overlay");
  const message = document.querySelector(".message");

  const OVERLAY_DURATION = 6000;
  const OVERLAY_INTERVAL = 6200;
  const MESSAGE_INTERVAL = 5200;

  const animateOverlays = () => {
    overlays.forEach(overlay => {
      overlay.classList.remove("animate-out");
      overlay.classList.add("animate-in");
    });

    setTimeout(() => {
      overlays.forEach(overlay => {
        overlay.classList.remove("animate-in");
        overlay.classList.add("animate-out");
      });
    }, OVERLAY_DURATION);
  };

  const animateMessage = () => {
    message.classList.remove("visible");
    void message.offsetWidth;
    message.classList.add("visible");
  };

  animateOverlays();
  animateMessage();

  setInterval(animateOverlays, OVERLAY_INTERVAL);
  setInterval(animateMessage, MESSAGE_INTERVAL);
});
