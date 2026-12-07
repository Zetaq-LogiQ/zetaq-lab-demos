(function () {
  var groups = {}, demos = window.ZQ_DEMOS.filter(function (d) { return !d.hidden; });
  window.ZQ_GROUPS.forEach(function (g) { groups[g.id] = g.name; });
  var main = document.getElementById('main');
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  var grid = el('div', 'grid');
  demos.forEach(function (d) {
    var card = el('a', 'card');
    card.href = 'play.html?d=' + encodeURIComponent(d.slug);
    var fig = el('div', 'thumb');
    var img = new Image(640, 400); img.loading = 'lazy'; img.decoding = 'async'; img.alt = '';
    img.src = 'thumbs/' + d.slug + '.jpg'; fig.appendChild(img);
    card.appendChild(fig);
    var body = el('div', 'body');
    body.appendChild(el('span', 'kind', groups[d.group]));
    body.appendChild(el('h3', null, d.title));
    body.appendChild(el('span', 'chip', d.chip));
    card.appendChild(body);
    grid.appendChild(card);
  });
  main.appendChild(grid);
})();
