export type MotionLabels = { pause: string; resume: string };

export function connectSceneMotion(scene: HTMLElement, button: HTMLButtonElement, labels: MotionLabels) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const atlases = Array.from(scene.querySelectorAll<HTMLImageElement>("[data-motion-atlas] img"));
  let ready = atlases.length === 0;
  let connected = true;
  let visible = false;
  let paused = false;

  function updatePlayback() {
    const enabled = !reducedMotion.matches;
    scene.dataset.motion = enabled && ready && visible && !document.hidden && !paused ? "running" : "paused";
    button.hidden = !enabled;
    button.textContent = paused ? labels.resume : labels.pause;
  }

  function togglePlayback() {
    paused = !paused;
    updatePlayback();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  });

  observer.observe(scene);
  button.addEventListener("click", togglePlayback);
  document.addEventListener("visibilitychange", updatePlayback);
  reducedMotion.addEventListener("change", updatePlayback);
  updatePlayback();

  if (atlases.length > 0) {
    Promise.allSettled(atlases.map((image) => image.decode())).then((results) => {
      if (!connected) return;
      if (results.every(({ status }) => status === "fulfilled")) scene.dataset.motionReady = "true";
      ready = true;
      updatePlayback();
    });
  }

  return () => {
    connected = false;
    observer.disconnect();
    button.removeEventListener("click", togglePlayback);
    document.removeEventListener("visibilitychange", updatePlayback);
    reducedMotion.removeEventListener("change", updatePlayback);
    delete scene.dataset.motion;
    delete scene.dataset.motionReady;
    button.hidden = true;
  };
}
