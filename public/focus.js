{
  const digits = document.querySelector(".digits"),
    run = document.querySelector("#run"),
    reset = document.querySelector("#reset");
  const full = 25 * 60 * 1000;
  let remaining = full,
    end = 0,
    tick;
  function paint() {
    const seconds = Math.ceil(remaining / 1000);
    const text =
      String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
    digits.innerHTML = [...text].map((n) => (n === ":" ? "<b>:</b>" : `<span>${n}</span>`)).join("");
    digits.setAttribute("aria-label", text + " remaining");
  }
  function pause() {
    clearTimeout(tick);
    if (end) remaining = Math.max(0, end - Date.now());
    end = 0;
    run.lastChild.textContent = remaining === full ? " start" : remaining ? " resume" : " restart";
    run.firstElementChild.style.display = "";
    paint();
  }
  function refresh() {
    remaining = Math.max(0, end - Date.now());
    if (!remaining) {
      pause();
      document.querySelector(".clocklab + .caption").textContent = "Session complete. Take a break.";
      return;
    }
    paint();
    tick = setTimeout(refresh, remaining % 1000 || 1000);
  }
  const caption = document.querySelector(".clocklab + .caption"),
    hint = caption.textContent;
  run.onclick = () => {
    if (end) {
      pause();
      return;
    }
    remaining ||= full;
    caption.textContent = hint;
    end = Date.now() + remaining;
    run.lastChild.textContent = "pause";
    run.firstElementChild.style.display = "none";
    refresh();
  };
  reset.onclick = () => {
    remaining = full;
    end = 0;
    pause();
    caption.textContent = hint;
  };
  paint();
}
