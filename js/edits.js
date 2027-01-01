/* Website wording that differs from the printed book's subtitles. Loaded after data/book.js, so a rebuild keeps it. */
(() => {
  const SUB = {
    "james-k-polk-trent-and-mary-delilah-parsons": "Blacksmith and postmaster; mother of two sons",
    "blake-berle-trent-and-sabra-bishop": "From Virginia to Alabama",
    "jerry-and-amanda-rogers": "The name Modock",
    "turner-hamner-and-ann-stone": "Ann, mother of four in Virginia",
    "john-james-hunter-and-margaret-mosley": "Mississippi farmer; mother of a large family",
    "john-blake-trent-and-martha-mitchell": "A wedding at Amherst",
    "the-moores-and-the-simpsons": "Missouri farmers and a family Bible",
    "mary-sarah-glass": "Samuel's wife and Hector's mother",
    "robert-david-glass-and-margaret-alice-carley": "Farmer; mother of nine",
    "robert-hector-glass-and-willie-anne-skaggs": "Farmer and cattle raiser; mother of five",
    "kimberly-renee-glass-pittman": "Research scientist and Harvard professor; engineering director",
    "elizabeth-kay-glass-primm": "Social worker and children's ministry director; professor at Sam Houston State University in Huntsville",
    "christopher-ray-glass": "Professor; textile designer",
    "coleman-glass-and-dorothy-hamner": "Computer programmer; teacher and school director",
    "tony-glass-and-louise-hunter": "Bookkeeper and scoutmaster; secretary and mothers' club leader",
    "robert-taylor-glass": "Ice cream maker and mayor of Austin; mother",
    "robert-monroe-skaggs-and-ella-campbell": "Farmer; music teacher and author",
    "hector-glass-and-hardenia-nolen": "Farmer; mother of seven",
    "robert-carley-and-jane-eliza-taylor": "Schoolmaster turned priest; mother",
    "henry-clay-skaggs-and-ellen-robertson": "Farmer and stock raiser; mother of eight",
    "john-d-campbell-and-eliannah-reed": "Creedmoor farmer; mother",
    "samuel-fielding-glass": "Hatmaker, farmer and river trader",
    "william-scruggs-glass": "Lawyer, district attorney and Masonic lodge master",
    "general-lee-nolen-and-mary-turner": "Tennessee landholder; mother of ten",
    "abraham-modock-skaggs-and-rhodia-smith": "Rhodia, mother of eleven in Kentucky",
    "samuel-glass-and-elizabeth-rutherford": "Farmer and militia ensign; mother of six",
    "james-cannon-jimmy-gentry": "Soldier, teacher, coach and painter",
    "the-glasses-of-rose-hill-and-glen-burnie": "Virginia lawyers, writers and museum founders",
    "robert-glass-and-elizabeth-fulton": "Farmer and likely stonemason; mother of thirteen",
    "samuel-glass-and-mary-gamble": "Immigrant farmer; mother of five",
    "jay-hunter-and-sarah-mae-trent": "Cotton farmer; homemaker and church officer",
    "john-wesley-hunter-and-anna-lee-shelton": "Coleman County farmer; mother of a large family",
    "emory-trent-and-ophelia-lowthorp": "Farmer and guard; mother of eight",
    "thomas-shelton-and-rachel-wood": "Coleman County farmer; mother of six",
    "james-francis-lowthorpe-and-ophelia-moore": "Postmistress, and a justice of the peace",
    "paul-hamner-and-alma-dittmar": "City Hall clerk; IRS employee; church greeters",
    "edwin-hamner-and-sue-smith": "Christian Church preacher, and mother of six",
    "lucile-and-edward-hamner": "Social worker and country preacher",
    "edward-daniel-hamner-and-mary-eliza-pilant": "Tinner turned Galveston dentist; mother of fourteen",
    "judge-edward-josiah-hamner": "District judge; Mamie, mother of eight",
    "john-lyle-smith-and-sarah-murray": "Photographer, and a keeper of boarders",
    "harriet-frances-smith": "Pianist, teacher and builder of a geography department",
    "josiah-pilant-and-lenora-balance": "Galveston settler; mother of five",
    "robert-thomson-smith-and-harriet-wright": "Machine builder and miller; neighborhood nurse",
    "thomas-jefferson-wright": "Portrait painter and agent to the Cherokees",
    "walter-murray-and-frances-warren": "Freighter and sawmill owner; mother of a large family",
    "daniel-stone-and-alley-shores": "Fluvanna planter; mother of a large family",
    "elisha-pilant-and-casandria-martin": "Cabinetmaker and justice; mother of eleven",
    "william-smith-and-mary-eleanor-halley": "Gunsmith and blacksmith; mother",
    "henry-smith-and-sarah-crosby": "Stafford County farmer; mother of a large family",
    "nathaniel-halley-and-mary-thompson": "Tobacco farmer and inspector; mother of six",
    "john-anton-dittmar-and-mathilde-beck": "Farmer; Tillie, mother of four and grandmother",
    "george-dittmar-and-emilie-wende": "Artilleryman turned farmer; mother of eleven",
    "joseph-beck-and-mathilde-neuman": "Wagon builder and cabinetmaker; dressmaker",
    "martin-dittmar-and-catherine-oschmann": "German immigrant; mother of five",
    "carl-wende-and-agnes-przygode": "Stonemason and miller; mother and letter writer",
    "john-bernhardt-franklin-wende": "Onion Creek farmer",
  };
  window.BOOK.chapters.forEach((c) => c.entries.forEach((e) => SUB[e.id] && (e.subtitle = SUB[e.id])));
  window.BOOK.chapters.forEach((c) => c.blocks.forEach((b) => b.html && (b.html = b.html.replace("Canton, Massachusetts, was the scene of family Christmases and Thanksgivings from 2023.", "His family now lives in Canton, Massachusetts, where Alison is a textile designer."))));
  window.BOOK.chapters.forEach((c) => c.blocks.forEach((b) => b.html && (b.html = b.html.replace("Coleman was at Kimberly", "Coleman and Dorothy were at Kimberly"))));
  // Christopher and Kimberly entries made to match, 30 December 2026
  const swap = (id, from, to) => window.BOOK.chapters.filter((c) => c.id === id).forEach((c) => c.blocks.forEach((b) => b.html && (b.html = b.html.replace(from, to))));
  swap("kimberly-renee-glass-pittman", /^School$/, "Austin");
  swap("kimberly-renee-glass-pittman", "Travis worked for Athenahealth in Watertown from 2018 and by 2020 was a director of engineering.", "Travis joined Athenahealth in Watertown in 2018, was a director of engineering by 2020 and still works for the company.");
  swap("kimberly-renee-glass-pittman", /^Boston$/, "Massachusetts");
  // Dittmar additions, December 2026, from Glenn W. Dittmar's 1997 family history
  const DITTMAR = [
 [
  "martin-dittmar-and-catherine-oschmann",
  "after",
  "came from Schmalkalden in Germany",
  "A family history written by Glenn W. Dittmar in 1997 says Martin was born on 4 August 1803 and baptized three days later, the son of Adam Michael Dittmar, a blacksmith or hobnail smith, and Marie Magdalena Lessor Dittmar. Church records list Martin as a farmer. When they married, probably in 1836, Catherine was a widow, Catherina Elisabeth Reckwell, born Oschmann. The Oschmanns came from the village of Reichenbach."
 ],
 [
  "martin-dittmar-and-catherine-oschmann",
  "after",
  "On 21 August 1845 they left Bremen",
  "The eldest, Catherina, was Catherine’s daughter from her first marriage. Glenn Dittmar gives the captain’s name as Rabe and counts 130 passengers, of whom two children and one adult died on the way. Some in the family have said that when land was sighted, Martin was crushed or trampled in the rush to see it, and that his lungs were damaged."
 ],
 [
  "martin-dittmar-and-catherine-oschmann",
  "swap",
  "It also gives his birth as 4 August 1803, though he was listed as 48 in 1845.",
  "It also gives his birth as 4 August 1803, which agrees with the baptism Glenn Dittmar reports, so he was 43 when he died. The age of 48 on the passenger list appears to be wrong."
 ],
 [
  "martin-dittmar-and-catherine-oschmann",
  "after",
  "Martin died in 1846, within about a year",
  "By Glenn Dittmar’s account, Martin paid for his family’s own transport inland. He received the Lutheran last Communion on 17 August 1846 and died four days later. The wooden grave markers at New Braunfels were later destroyed in a prairie fire."
 ],
 [
  "martin-dittmar-and-catherine-oschmann",
  "swap",
  "Young Martin got his schooling by living with the family of a Methodist minister, the Reverend Rode. He later married a young woman named Eckert and bought 110 acres, and his mother lived to see him well established.",
  "Young Martin got his schooling from the Reverend Diedrich Rode, a lay Lutheran minister and schoolteacher at Cherry Spring, who raised him on his ranch. Glenn Dittmar writes that the boy ran away after the first night and walked the seventeen miles back to Fredericksburg, and that his mother took him back to Rode. Martin married Elizabeth Eckert, of the Hilda community, on 11 December 1864, bought 110 acres in 1868 and freighted supplies to the forts of West Texas. They had eleven children. He died in 1921 and she on 17 January 1927. His mother lived to see him well established."
 ],
 [
  "martin-dittmar-and-catherine-oschmann",
  "after",
  "The same account says that she took the children",
  "Glenn Dittmar tells how she lost Martin’s money. On the way to Fredericksburg a family “friend” persuaded her that it was not proper for a woman to conduct business without a husband, and that he should buy her land for her. By the next morning he and the money were gone. Besides the ten acres she was granted a town lot and 320 acres northeast of Stonewall. Food was so short that the children gathered the corn spilled by the horses at Fort Martin Scott. Unable to read or write, she went to Austin for a time and took in laundry."
 ],
 [
  "martin-dittmar-and-catherine-oschmann",
  "after",
  "Anna, later Mrs. Stueler",
  "Anna married Julius Stueler in Gillespie County on 3 July 1860, and they had seven children. Catherina married Anton Nebgen, who later ran a gristmill northeast of Stonewall. Anton had broken his right leg when his horse fell and rolled on it, and the bone set badly. When their graves were moved from the bank of Iron Creek in the 1970s, the leg showed which remains were his."
 ],
 [
  "george-dittmar-and-emilie-wende",
  "after",
  "At five he crossed to Texas",
  "Glenn Dittmar writes that George’s mother left him and his sister Anna with their half-sister Catherina and her husband, Anton Nebgen, who had settled in western Travis County. Anna later went back to her mother. George stayed."
 ],
 [
  "george-dittmar-and-emilie-wende",
  "swap",
  "A baby, Paul, died at eight months of severe burns.",
  "A baby, Paul Carl, fell into a fire at eight months. Emilie snatched him out and tried to beat out the flames on his clothing with her bare hands. He died of his burns, and she carried the scars on her hands for the rest of her life."
 ],
 [
  "george-dittmar-and-emilie-wende",
  "after",
  "George died in Travis County on 19 January 1899",
  "He is buried in the Masonic Cemetery in Austin, as Emilie is, and a bronze marker records his service as a private in the Confederate army."
 ]
];
  DITTMAR.forEach(([id, kind, find, text]) => window.BOOK.chapters.filter((c) => c.id === id).forEach((c) => {
    const i = c.blocks.findIndex((b) => b.type === "p" && b.html.includes(find));
    if (i < 0) return console.warn("edits.js: not found", find);
    const b = c.blocks[i];
    if (kind === "swap") b.html = b.html.replace(find, text);
    else c.blocks.splice(i + 1, 0, { type: "p", html: text, page: b.page, entry: b.entry });
  }));
  const redate = (e) => { if (e.id !== "martin-dittmar-and-catherine-oschmann") return;
    ["kicker", "dates"].forEach((k) => e[k] && (e[k] = e[k].replace("about 1798–1846", "1803–1846"))); };
  window.BOOK.chapters.forEach((c) => { redate(c); c.entries.forEach(redate); });
})();

/* Changes from Oak Hill Cedar Valley Pioneers (1956), 30 December 2026. Already made in the bios. */
(() => {
  const S = "<i>Oak Hill Cedar Valley Pioneers</i> (1956)";
  const GE = "george-dittmar-and-emilie-wende", JM = "john-anton-dittmar-and-mathilde-beck",
    JB = "joseph-beck-and-mathilde-neuman", PA = "paul-hamner-and-alma-dittmar", CW = "carl-wende-and-agnes-przygode";
  const CHANGES = [
    [GE, "swap", "married Edward Spillmann and, after his death, his brother Henry.", "married Edward Spillmann in 1898."],
    [GE, "before", "In February 1880 Emilie", "According to " + S + ", in an entry compiled by their youngest daughter, Clara Feuerbacher, George took his bride to a farm and ranch in the Oak Hill community that he had bought from his half-sister and her husband. He added land until it held about 1,200 acres. When the youngest child was six, the family moved to Bluff Springs."],
    [JM, "after", "They married on 29 March 1906", "They began married life at Oak Hill, on what " + S + " calls the “Old Dittmar Place,” and lived there six years."],
    [JB, "swap", "married William Dittmar in 1901 and", "married William Martin Dittmar, called Martin, on 20 March 1901 and"],
    [JB, "swap", "In January 1922 William was guardian", "The couple spent three years on the “Old Dittmar Place” at Oak Hill. In January 1922 Martin was guardian"],
    [JB, "swap", "She was reportedly also married to a man named Riley, with four children, and in 1922", "She also had four children by a second marriage, Alma, Ruby, Elizabeth and Rudolph Riley, and in 1922"],
    [JB, "swap", "Mathilde died at her Bee Cave home", S + " says that the Bible was their “priceless possession” and that they “were laid to rest with this precious book in their embrace.” Mathilde died at her Bee Cave home"],
    [PA, "after", "Green Pastures", "A family copy of " + S + ", which tells of the Becks and the Dittmars, is inscribed by hand: “June 5, 1956. To Alma, Paul &amp; Dorothy Fay, With Love from Your Mother.” The writer was probably Alma’s mother, Tillie."],
    [CW, "swap", "on Boggy Creek. A third", "on Boggy Creek. " + S + " says that Carl, a rock mason, helped to build the Masonic Lodge Hall at Pleasant Hill. A third"],
  ];
  CHANGES.forEach(([id, kind, find, text]) => window.BOOK.chapters.filter((c) => c.id === id).forEach((c) => {
    const i = c.blocks.findIndex((b) => b.type === "p" && b.html.includes(find));
    if (i < 0) return console.warn("edits.js: not found", find);
    const b = c.blocks[i];
    if (kind === "swap") b.html = b.html.replace(find, text);
    else c.blocks.splice(kind === "before" ? i : i + 1, 0, { type: "p", html: text, page: b.page, entry: b.entry });
  }));
})();
// Family line colours, chosen to stay distinct for colour-blind readers, 30 December 2026. Old (from the book) -> website.
(() => {
  const NEW = {
    "#2f4a3a": "#0b5a55", // Glass: green
    "#a4472c": "#72220f", // Hunter: rust
    "#2f3b52": "#2f4fb8", // Hamner: blue
    "#8a6a1f": "#8c6800", // Dittmar: gold
  };
  const swap = (s) => s.replace(/#[0-9a-f]{6}/gi, (h) => NEW[h.toLowerCase()] || h);
  const B = window.BOOK;
  [...B.parts, ...B.chapters, ...B.front.contents].forEach((o) => o.color && (o.color = swap(o.color)));
  B.front.map.svg = swap(B.front.map.svg);
})();

/* Tony Glass: the 1953 headline shown as its own picture, not as page 2 of the photograph. 30 December 2026 */
(() => {
  window.BOOK.chapters.filter((c) => c.id === "tony-glass-and-louise-hunter").forEach((c) => {
    const f = c.figures.find((x) => x.no === 24);
    const b = c.blocks.find((x) => x.type === "p" && x.html.includes("Polio Handicap?"));
    if (!f || !b || f.groups.length < 2) return console.warn("edits.js: 1953 headline not found");
    const head = f.groups.pop();
    f.caption = "7 October 1953. Tony Glass at his desk at Polar Ice Cream, photographed by Neal Douglass. <i>Austin American-Statesman</i>.";
    c.figures.splice(c.figures.indexOf(f) + 1, 0, { ...f, no: "24b", caption: "\u201cPolio Handicap? It\u2019s Not for Him.\u201d <i>Austin American-Statesman</i>, October 1953.", groups: [head], page: head.page });
    b.refs = ["24b", ...(b.refs || []).filter((n) => n !== "24b")];
  });
})();

/* Leona Murray's likely maiden name, from Malcolm Murray's 1954 death certificate. 31 December 2026 */
(() => {
  window.BOOK.chapters.forEach((c) => c.blocks.forEach((b) => b.html && (b.html = b.html.replace("and then Leona Drury in 1874; their children", "and then, in 1874, Leona Drury, who was probably born Leona Smith and had the name Drury from an earlier marriage; their children"))));
})();
