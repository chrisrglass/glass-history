/* Hand-written: links a person named in a life to that person's own page, or to the life that covers them.
   It runs after js/data.js and only wraps words already in the text, so a rebuild of data/book.js keeps the links.
   Each rule is [page to open, words from one paragraph, with the words to link in {braces}]. The first matching
   paragraph gets the link. Names that could be two people are left alone. tools/check_links.js tests every rule. */
(() => {
  const CD = "coleman-glass-and-dorothy-hamner", TL = "tony-glass-and-louise-hunter", RHW = "robert-hector-glass-and-willie-anne-skaggs",
    RDM = "robert-david-glass-and-margaret-alice-carley", TAY = "robert-taylor-glass", HOR = "horace-monroe-glass", JEW = "jewel-agnes-glass",
    RMS = "robert-monroe-skaggs-and-ella-campbell", HCS = "henry-clay-skaggs-and-ellen-robertson", ABR = "abraham-modock-skaggs-and-rhodia-smith",
    JSK = "james-skaggs-susanah-modock-david-smith-and-elizabeth-boone",
    HEC = "hector-glass-and-hardenia-nolen", SFG = "samuel-fielding-glass", SGE = "samuel-glass-and-elizabeth-rutherford", SGM = "samuel-glass-and-mary-gamble",
    RGF = "robert-glass-and-elizabeth-fulton", BER = "benjamin-and-elizabeth-rutherford", ROSE = "the-glasses-of-rose-hill-and-glen-burnie",
    JAY = "jay-hunter-and-sarah-mae-trent", JWH = "john-wesley-hunter-and-anna-lee-shelton", EMT = "emory-trent-and-ophelia-lowthorp",
    TSW = "thomas-shelton-and-rachel-wood", JKP = "james-k-polk-trent-and-mary-delilah-parsons", JFL = "james-francis-lowthorpe-and-ophelia-moore",
    BBT = "blake-berle-trent-and-sabra-bishop", JCP = "joseph-parsons-and-sophrona-chapman", WBM = "william-moore-and-mathilda-simpson",
    PA = "paul-hamner-and-alma-dittmar", ESH = "edwin-hamner-and-sue-smith", LUC = "lucile-and-edward-hamner", JLH = "john-lyle-hamner",
    RSH = "robert-smith-hamner", DPH = "david-p-hamner", EDH = "edward-daniel-hamner-and-mary-eliza-pilant", THA = "turner-hamner-and-ann-stone",
    JPB = "josiah-pilant-and-lenora-balance", JLS = "john-lyle-smith-and-sarah-murray", RTS = "robert-thomson-smith-and-harriet-wright",
    HFS = "harriet-frances-smith", RFS = "robert-franklin-smith", GLS = "george-lyle-smith", AUS = "asa-urbin-smith",
    WSM = "william-smith-and-mary-eleanor-halley", ENO = "enoch-smith", TJW = "thomas-jefferson-wright",
    JAD = "john-anton-dittmar-and-mathilde-beck", GED = "george-dittmar-and-emilie-wende", JBM = "joseph-beck-and-mathilde-neuman",
    CWA = "carl-wende-and-agnes-przygode", MDF = "mary-dittmar-feimster";

  const RULES = {
    /* the three children */
    "elizabeth-kay-glass-primm": [[CD, "of {Coleman} and Dorothy"], [JLS, "{John Lyle and Sarah Smith}"], ["kimberly-renee-glass-pittman", "for {Kimberly}"]],
    "christopher-ray-glass": [[CD, "of {Coleman and Dorothy}"], ["elizabeth-kay-glass-primm", "between {Elizabeth}"], ["kimberly-renee-glass-pittman", "and {Kimberly}"]],
    "kimberly-renee-glass-pittman": [[CD, "of {Coleman} and Dorothy"]],

    /* Glass, Skaggs and Nolen */
    [CD]: [[PA, "of {Paul and Alma}"], [JAD, "{Tillie Dittmar}"], [TL, "of {Tony and Louise}"], [JAY, 'the {Jay} <span class="nb">Hunters'], [LUC, "at {Lucile Hamner}"],
      ["elizabeth-kay-glass-primm", "{Elizabeth} was born"], ["christopher-ray-glass", "{Christopher} in November"], ["kimberly-renee-glass-pittman", "and {Kimberly} in January"]],
    [TL]: [[RHW, "son of {Robert Hector Glass} and"], [HOR, "brother {Horace}"], [TAY, "brother {Taylor}"], [JAY, "{James Andrew}"],
      [JWH, "{John Wesley Hunter} and Anna Lee Shelton"], [EMT, "{Mr. and Mrs. E. Trent}"], [CD, "{Coleman} Day was born"], [JEW, "{Jewel Agnes}"]],
    [TAY]: [[RHW, "of {Robert Hector Glass and Willie Anne Skaggs}"], [JEW, "were {Jewel}"], [TL, "{Tony} (1914"], [HOR, "{Horace} (1916"]],
    [RHW]: [[RDM, "of {Robert David Glass} and Margaret"], [RMS, "of {Robert Monroe Skaggs} and"], [TAY, "{Robert Taylor Glass}"], [JEW, "{Jewel Agnes}"],
      [TL, "{Tony Day Glass}"], [HOR, "{Horace} Monroe"]],
    [HOR]: [[RHW, "of {Robert Hector Glass and Willie Anne Skaggs}"], [TL, "brother {Tony}"], [RDM, "{Margaret Alice} Carley"], [TAY, "brother {Taylor}"]],
    [JEW]: [[RHW, "of {Robert Hector Glass and Willie Anne Skaggs}"], [TAY, "brother {Taylor}"]],
    [RDM]: [[HEC, "of {Hector Glass and Hardenia Nolen}"], [SFG, "uncle, {Dr. Robert David Glass}"], ["robert-carley-and-jane-eliza-taylor", "{Robert Carley} and Jane"],
      [TL, "{Tony Glass}"], [HOR, "brother {Horace}"], [TAY, "{Laura Hodge Glass}"], [RHW, "{Robert Hector}, born 1882"]],
    [RMS]: [[HCS, "of {Henry Clay Skaggs}"], ["john-d-campbell-and-eliannah-reed", "of {John D. Campbell} and"], [RHW, "{Willie Anne} was born"],
      [TL, "{Tony} Day was born"], [TAY, "({Taylor}, Jewell"], [JEW, "{Jewell}, Tony"], [HOR, "and {Horace} Glass"]],
    [HEC]: [[SFG, "of {Samuel Fielding Glass}"], ["mary-sarah-glass", "wife, {Mary Sarah}"], ["general-lee-nolen-and-mary-turner", "of {General Lee Nolen}"],
      ["william-scruggs-glass", "half-brother {William}"], [RDM, "{Robert David} has"], [TAY, "{Taylor Glass}, then"]],
    "robert-carley-and-jane-eliza-taylor": [[RDM, "{Margaret Alice}"]],
    [HCS]: [[ABR, "of {Abraham Modock Skaggs} and"], [RMS, "{Robert Monroe}, born"], [RHW, "{Willie Anne Skaggs Glass}"]],
    "john-d-campbell-and-eliannah-reed": [[RMS, "daughter {Ella}"]],
    [SFG]: [[SGM, "{Samuel Glass and Mary Gamble}"], [SGE, "were {Samuel Glass and Elizabeth Rutherford}"], [ROSE, "Elizabeth and {Thomas}"],
      ["mary-sarah-glass", "married {Mary Sarah}"], [HEC, "son {Hector}"], ["james-cannon-jimmy-gentry", "{Jimmy Gentry}"], ["william-scruggs-glass", "{William Scruggs}"]],
    "william-scruggs-glass": [[SFG, "to {Samuel} and Sarah"], [HEC, "{Hector} Glass's"]],
    "mary-sarah-glass": [[SFG, "married {Samuel Fielding Glass}"], [HEC, "son {Hector}"]],
    "general-lee-nolen-and-mary-turner": [["the-nolens-and-the-turners", "of {William Nolen} and Sarah"], [HEC, "married {Hector Glass}"]],
    [ABR]: [[JSK, "of {James Skaggs} and Susanah"], [HCS, "{Henry Clay}, born"]],
    [SGE]: [[RGF, "of {Robert Glass and Elizabeth Fulton}"], [SGM, "grandparents {Samuel and Mary}"], [BER, "of {Benjamin Rutherford}"],
      [SFG, "son {Samuel F.}"], [ROSE, 'Elizabeth and <span class="nb">{Thomas}']],
    "james-cannon-jimmy-gentry": [[SFG, "of {Samuel F. Glass}"]],
    [ROSE]: [[SGE, "of {Samuel and Elizabeth}"], [RHW, "of {Robert Hector Glass}"]],
    "the-nolens-and-the-turners": [["general-lee-nolen-and-mary-turner", "{General Lee Nolen}"]],
    [JSK]: [[ABR, "and {Abraham}"], ["jerry-and-amanda-rogers", "{Jerry Rogers}"]],
    [RGF]: [[SGM, "of {Samuel Glass and Mary Gamble}"], [SGE, "eldest son, {Samuel}"]],
    [BER]: [["the-earlier-rutherfords", "of {Robert Rutherford}"], [SGE, "married {Samuel Glass}"]],
    "jerry-and-amanda-rogers": [[JSK, "of {Susanah} Modock"], [ABR, "son {Abraham Modock Skaggs}"]],
    [SGM]: [[RGF, "<b>{Robert}</b>, born 1716"]],
    "the-earlier-rutherfords": [[BER, "{Benjamin}, born in 1718"]],
    "john-and-elizabeth-glass": [[SGM, "the {Samuel Glass} who came"]],

    /* Hunter, Shelton and Trent */
    [JAY]: [[JWH, "of {John Wesley Hunter} and Anna"], [EMT, "of {Emory Trent} and Ophelia"], [TL, "{Mary Louise} followed"], [CD, "son {Coleman}"]],
    [JWH]: [["john-james-hunter-and-margaret-mosley", "of {John James Hunter}"], [TSW, "of {Thomas Andrew Shelton}"], [JAY, "son {James} was born"]],
    [EMT]: [[JKP, "to {James K. Polk} Trent"], [JFL, "of {James Francis} Lowthorpe"], [JAY, "daughter {Sarah Mae}"], [TL, "granddaughter {Mary Louise}"]],
    "john-james-hunter-and-margaret-mosley": [[JWH, "son {John Wesley} Hunter"]],
    [TSW]: [["joshua-wood-and-elizabeth-cunningham", "of {Joshua Calvin Wood}"], [JWH, "married {John Wesley} Hunter"]],
    [JKP]: [[BBT, "of {Blake Berle} Trent"], [JCP, "to {Joseph Collier} Parsons"], [EMT, "{Emory} was born"]],
    [JFL]: [["churchill-and-lucy-lowthorp", "of {Churchwell} Lowthorp"], [WBM, 'of {William "Buck" Moore}'], [EMT, "married {Emory} Trent"]],
    "joshua-wood-and-elizabeth-cunningham": [[TSW, "married {Thomas Andrew} Shelton"]],
    [BBT]: [["john-blake-trent-and-martha-mitchell", "of {John Blake Trent}"], [JKP, "brother {James}"]],
    [JCP]: [["thomas-strick-parsons-and-margaret-young", "of {Thomas Strick} Parsons"], [JKP, "married {James K. Polk Trent}"]],
    "churchill-and-lucy-lowthorp": [[JFL, "{James F.}, seven"]],
    [WBM]: [["the-moores-and-the-simpsons", "of {Asa Moore}"], [JFL, "{Ophelia Lafayette}, born"]],
    "john-blake-trent-and-martha-mitchell": [[BBT, "{Blake Berle}"]],
    "thomas-strick-parsons-and-margaret-young": [[JCP, "son {Joseph Collier} Parsons"]],
    "the-moores-and-the-simpsons": [[WBM, "{William Buckley} Moore"]],

    /* Hamner and Pilant */
    [PA]: [[JLH, "brother {Lyle}"], [ESH, "{Edwin Hamner} and Sue"], [RSH, "Lyle, {Robert} and"], [DPH, 'and <span class="nb">{David}'], [HFS, "aunt {Harriet} Smith"],
      [JAD, "of {John Anton Dittmar and Mathilde Beck}"], [MDF, "Edna, {Mary} and John"], [GED, 'grandfather {George} <span class="nb">'], [CD, "{Dorothy} Faye"],
      [LUC, "sister {Lucile}"]],
    [ESH]: [[JLS, "of {John Lyle Smith} and Sarah"], [HFS, "sister {Harriet}"], [EDH, "of {Dr. Edward Daniel Hamner and Mary Eliza Pilant}"], [AUS, "brother {Urbin}"],
      [PA, "youngest, {Paul},"], [LUC, "daughter {Lucile}"], [RFS, "brother {Robert}"], [JLH, "Daniel, {John Lyle}, Robert"], [RSH, "{Robert}, David"], [DPH, "son {David}"]],
    [JLH]: [[HFS, "{Harriet} Smith"], [RFS, "uncle {Robert Smith}"]],
    [RSH]: [[RFS, "uncle {Robert Smith}"], [DPH, "brother {David}"], [HFS, "aunt {Harriet}"], [PA, "brother {Paul}"]],
    [DPH]: [[RSH, "brother {Robert}"], [PA, "brother {Paul}"], [AUS, "uncle {Urbin}"]],
    [THA]: [["daniel-stone-and-alley-shores", "of {Daniel Stone}"], [EDH, "{Edward Daniel}, born"], [CD, "{Coleman Glass} asked"]],
    [JPB]: [["elisha-pilant-and-casandria-martin", "of {Elisha Pilant and Casandria Martin}"], [EDH, "{Mary Eliza}, born"]],
    "daniel-stone-and-alley-shores": [[THA, "with {Turner and Ann Hamner}"]],
    "elisha-pilant-and-casandria-martin": [[JPB, "and {Josiah W. Pilant}"]],
    [EDH]: [[THA, "of {Turner Hamner and Ann Stone}"], [JPB, "of {Josiah Pilant and Lenora Balance}"], [ESH, "{Edwin}'s son"],
      ["judge-edward-josiah-hamner", "son {Edward} was born"], [JLH, "{J. Lyle}"]],

    /* Smith, Wright, Halley and Murray */
    [JLS]: [[WSM, "grandfather {William Smith}"], [ENO, "brother {Enoch}"], [RTS, "{Robert Thomson Smith}"], [TJW, "uncle {Jefferson Wright}"],
      [HFS, "daughter {Harriet}"], ["walter-murray-and-frances-warren", "{Walter Murray and Frances Warren}"], [GLS, "{George Lyle}"],
      [RFS, "{Robert}, then"], [AUS, "Robert and {Urbin}"], [ESH, "{Sue}'s from"]],
    [HFS]: [[JLS, "of {John Lyle and Sarah Smith}"], [RFS, "brother {Robert} lent"], [AUS, "brother {Urbin}"], [GLS, "brother {George Lyle}"],
      [PA, "the {Paul Hamners}"], [RSH, "nephew {Robert Hamner}"]],
    [RFS]: [[HFS, "{Harriet} supposed"], [GLS, "brother {Lyle}"], [JLS, "sister {Emma}"], [AUS, "Lyle and {Urbin}"]],
    [GLS]: [[JLS, "sister {Mary}"], [HFS, "sister {Harriet}"], [RFS, "brother {Robert} came"], [AUS, "brother {Urbin}"]],
    [AUS]: [[JLS, "Sister {Mary}"], [HFS, "fetch {Harriet}"], [ESH, "sister {Sue}"], [RFS, "brother {Robert}"], [GLS, "brother {Lyle}"]],
    [RTS]: [[WSM, "of {William Smith and Mary Eleanor Halley}"], [JLS, "Halley, {John Lyle} and Rob"],
      ["israel-wright-and-susanna-ferguson", "were {Israel Wright}, a Scottish tailor, and Susanna Ferguson"], [TJW, "brother {Jefferson Wright}"],
      ["frederick-ogden-nash", "poet {Ogden Nash}"], [HFS, "{Harriet Smith}"]],
    [TJW]: [[RTS, "was {Harriet Wright Smith}"], [JLS, "nephew {John Lyle Smith}"], [HFS, "{Harriet Smith} wrote"]],
    "frederick-ogden-nash": [[RTS, "of {Robert Thomson and Harriet Smith}"], ["christopher-ray-glass", "to {Chris}"]],
    "lieutenant-william-harvey-smith": [[WSM, "from {William Smith}"]],
    "walter-murray-and-frances-warren": [[HFS, "{Harriet} Smith"], [JLS, "{John Lyle Smith}"]],
    [WSM]: [["henry-smith-and-sarah-crosby", "of {Henry Smith and Sarah Crosby}"], [RTS, "son {Robert} was born"],
      ["nathaniel-halley-and-mary-thompson", "of {Nathaniel Halley and Mary Thompson}"], [ENO, "William's brother {Enoch}"], [HFS, "{Harriet Smith} called"]],
    [ENO]: [[WSM, "{William Smith}"], [HFS, "{Harriet Smith} wrote"]],
    "israel-wright-and-susanna-ferguson": [[TJW, "{Thomas Jefferson Wright}"], [RTS, "married {Robert Thomson Smith}"]],
    "henry-smith-and-sarah-crosby": [[WSM, "{William} (1742)"], [ENO, "{Enoch} (1750)"]],
    "nathaniel-halley-and-mary-thompson": [[WSM, "married {William Smith}"], [RTS, "to {Robert Thomson Smith}"]],

    /* Dittmar, Beck and Wende */
    [JAD]: [[GED, "of {George Dittmar and Emilie Wende}"], [JBM, "sister {Wally}"], [MDF, "daughter {Mary}"], [PA, "Mary, John and {Alma}"],
      [CD, "{Dorothy} called"], ["christopher-ray-glass", "names {Chris}"]],
    "mary-dittmar-feimster": [[JAD, "{John Anton Dittmar and Mathilde Beck}"], [PA, "John and {Alma}"], [GED, "from {George Dittmar}"], [CD, "cousin {Dorothy Hamner}"]],
    [GED]: [[CWA, "of {Carl and Agnes Wende}"], [JBM, "married {Wally Beck}"], [JAD, "{John Anton} was born"], ["john-bernhardt-franklin-wende", "of {John B. Wende}"]],
    [JBM]: [[JAD, "married {John Anton Dittmar}"]],
    "martin-dittmar-and-catherine-oschmann": [[GED, "was {George John Dittmar}"]],
    [CWA]: [[GED, "{Emilie} was born"], ["john-bernhardt-franklin-wende", "{John Bernhardt Franklin}"], [CD, "{Dorothy Glass}"], [JAD, "of {John Anton Dittmar}"]],
    "john-bernhardt-franklin-wende": [[CWA, "of {Carl and Agnes}"]]
  };
  const lit = (s) => s.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]");
  const inside = (before, tag) => (before.match(new RegExp(`<${tag}[ >]`, "g")) || []).length > (before.match(new RegExp(`</${tag}>`, "g")) || []).length;
  function place(html, anchor, href) {
    const [, pre, words, post] = anchor.match(/^(.*?)\{(.*)\}(.*)$/);
    const re = new RegExp(`(${/^\\w/.test(pre || words) ? "(?<!\\w)" : ""}${lit(pre)})(${lit(words)})(?=${lit(post)}${post ? "" : "(?!\\w)"})`, "g");
    for (let m; (m = re.exec(html));) {
      const at = m.index + m[1].length, before = html.slice(0, at);
      if (before.lastIndexOf("<") > before.lastIndexOf(">") || m[2].includes("<") || ["a", "i", "sup"].some((t) => inside(before, t))) continue;
      return `${before}<a class="bio" href="${href}">${m[2]}</a>${html.slice(at + m[2].length)}`;
    }
    return null;
  }

  const missed = [], made = [];
  Object.entries(RULES).forEach(([from, rules]) => rules.forEach(([to, anchor]) => {
    const x = E[from];
    const hit = x && E[to] && to !== from && x.blocks.some(({ b, bi }) => {
      if (b.type !== "p") return false;
      const html = place(b.html, anchor, `#/person/${to}`);
      if (html) { b.html = html; made.push({ from, to, bi, words: anchor.match(/\{(.*)\}/)[1] }); }
      return !!html;
    });
    if (!hit) missed.push(`${from} -> ${to}: ${anchor}`);
  }));
  if (missed.length) console.warn("links: not placed:\n" + missed.join("\n"));
  /* outside recordings: a line at the end of the first paragraph under the named heading */
  [["james-cannon-jimmy-gentry", "Speaking", "https://digital.lib.utk.edu/concern/audios/791cf3b8-790a-424e-b684-2ba176ba9eb6",
    "Hear him in his 22 July 2000 oral history at the University of Tennessee Libraries"]].forEach(([id, heading, href, words]) => {
    const bs = E[id] ? E[id].blocks : [], h = bs.findIndex(({ b }) => b.type === "heading" && b.html === heading), hit = h >= 0 && bs.slice(h + 1).find(({ b }) => b.type === "p");
    if (hit) hit.b.html += ` <a class="bio" href="${href}" target="_blank" rel="noopener">${words}</a>.`;
    else missed.push(`${id}: ${heading}`);
  });
  window.LINKS = { made, missed };
})();
