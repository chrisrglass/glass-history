/* Website wording that differs from the printed book's subtitles. Loaded after data/book.js, so a rebuild keeps it. */
(() => {
  const SUB = {
    "james-k-polk-trent-and-mary-delilah-parsons": "A blacksmith in Giles County",
    "blake-berle-trent-and-sabra-bishop": "From Virginia to Alabama",
    "jerry-and-amanda-rogers": "The name Modock",
    "turner-hamner-and-ann-stone": "From Fluvanna to Scottsville",
    "john-james-hunter-and-margaret-mosley": "From Mississippi to Texas",
    "john-blake-trent-and-martha-mitchell": "A wedding at Amherst",
    "the-moores-and-the-simpsons": "Missouri farmers and a family Bible",
    "mary-sarah-glass": "Samuel's first wife",
    "robert-david-glass-and-margaret-alice-carley": "Papa and the Dublin bride",
    "robert-hector-glass-and-willie-anne-skaggs": "A Manor farmer and his family",
  };
  window.BOOK.chapters.forEach((c) => c.entries.forEach((e) => SUB[e.id] && (e.subtitle = SUB[e.id])));
  window.BOOK.chapters.forEach((c) => c.blocks.forEach((b) => b.html && (b.html = b.html.replace("Canton, Massachusetts, was the scene of family Christmases and Thanksgivings from 2023.", "His family now lives in Canton, Massachusetts, where Alison is a textile designer."))));
  window.BOOK.chapters.forEach((c) => c.blocks.forEach((b) => b.html && (b.html = b.html.replace("Coleman was at Kimberly", "Coleman and Dorothy were at Kimberly"))));
})();
