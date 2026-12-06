// The amber seam on the example posts: a dashed line down the middle, where one slide ends and
// the next begins. Drawn to the post's height, so it starts and ends on a whole dash, flush with
// the top and bottom of the slides (a fixed pattern stops wherever it runs out). Rounded dashes,
// as in the logo. Without this script the CSS's plain dashed line stays.
(function () {
  var DASH = 8, GAP = 7, W = 2, NS = 'http://www.w3.org/2000/svg';
  function draw(seam) {
    var h = seam.getBoundingClientRect().height;
    if (!h) return;
    var n = Math.max(2, Math.round((h + GAP) / (DASH + GAP)));
    var gap = (h - n * DASH) / (n - 1);
    var svg = seam.querySelector('svg') || seam.appendChild(document.createElementNS(NS, 'svg'));
    var line = svg.firstChild || svg.appendChild(document.createElementNS(NS, 'line'));
    svg.setAttribute('width', W);
    svg.setAttribute('height', h);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + h);
    // Round caps add half the width at each end of every dash: drawn that much shorter, and the
    // line inset by it, so the first and last dash end exactly at the slides' edges.
    line.setAttribute('x1', W / 2); line.setAttribute('x2', W / 2);
    line.setAttribute('y1', W / 2); line.setAttribute('y2', h - W / 2);
    line.setAttribute('stroke-dasharray', (DASH - W) + ' ' + (gap + W));
    seam.classList.add('drawn');
  }
  var seams = document.querySelectorAll('.seam');
  var ro = 'ResizeObserver' in window ? new ResizeObserver(function (es) { es.forEach(function (e) { draw(e.target); }); }) : null;
  for (var i = 0; i < seams.length; i++) { draw(seams[i]); if (ro) ro.observe(seams[i]); }
})();
