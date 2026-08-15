// ---------- draw Ashoka Chakra spokes (24, as on the real flag) ----------
function drawSpokes(container, cx, cy, rInner, rOuter, strokeWidth, color) {
  const ns = "http://www.w3.org/2000/svg";
  for (let i = 0; i < 24; i++) {
    const angle = (i * 360) / 24 * (Math.PI / 180);
    const x1 = cx + rInner * Math.cos(angle);
    const y1 = cy + rInner * Math.sin(angle);
    const x2 = cx + rOuter * Math.cos(angle);
    const y2 = cy + rOuter * Math.sin(angle);
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2);
    line.setAttribute("stroke", color);
    line.setAttribute("stroke-width", strokeWidth);
    container.appendChild(line);
  }
}

document.querySelectorAll("#defsSpokes").forEach((g) => {
  drawSpokes(g, 50, 50, 6, 44, 1.4, "currentColor");
});

const flagChakra = document.getElementById("chakraSpokes");
if (flagChakra) {
  drawSpokes(flagChakra, 150, 100, 3, 24, 1.3, "#06038D");
}




// ---------- quote carousel ----------
const quotes = Array.from(document.querySelectorAll(".quote"));
const dotsWrap = document.getElementById("quoteDots");
let quoteIndex = 0;
let quoteTimer;

if (quotes.length && dotsWrap) {
  quotes.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Show quote " + (i + 1));
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => showQuote(i, true));
    dotsWrap.appendChild(dot);
  });

  function showQuote(i, manual) {
    quotes[quoteIndex].classList.remove("active");
    dotsWrap.children[quoteIndex].classList.remove("active");
    quoteIndex = i;
    quotes[quoteIndex].classList.add("active");
    dotsWrap.children[quoteIndex].classList.add("active");
    if (manual) restartTimer();
  }

  function restartTimer() {
    clearInterval(quoteTimer);
    quoteTimer = setInterval(() => {
      showQuote((quoteIndex + 1) % quotes.length, false);
    }, 5000);
  }

  restartTimer();
}