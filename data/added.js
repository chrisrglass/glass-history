/* Pictures Chris added to the website after the book. Loaded after data/archive.js, so a rebuild keeps them. */
(() => {
  const A = window.ARCHIVE, id = "christopher-wedding-1998";
  A.images[id] = { thumb: "img/archive/thumb/" + id + ".jpg", large: "img/archive/large/" + id + ".jpg", w: 1500, h: 2000, kind: "photograph" };
  A.extra = A.extra || {};
  (A.extra["christopher-ray-glass"] = A.extra["christopher-ray-glass"] || []).push({ img: id, caption: "1998. Christopher and Alison on their wedding day. Family photograph." });
})();
