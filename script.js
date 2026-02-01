const svg = document.getElementById("drawingArea");

let isDrawing = false;
let polyline = null;

svg.addEventListener("mousedown", (e) => {
  isDrawing = true;

  // Create polyline
  polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");

  polyline.setAttribute("fill", "none");
  polyline.setAttribute("stroke", "black");
  polyline.setAttribute("stroke-width", "2");
  polyline.setAttribute("points", "");

  svg.appendChild(polyline);

  addPoint(e);
});

svg.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;
  addPoint(e);
});

svg.addEventListener("mouseup", () => {
  isDrawing = false;
});

svg.addEventListener("mouseleave", () => {
  isDrawing = false;
});

function addPoint(e) {
  const rect = svg.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  let points = polyline.getAttribute("points");
  points += `${x},${y} `;

  polyline.setAttribute("points", points);
}


