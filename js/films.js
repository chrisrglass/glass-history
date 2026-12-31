/* The short films appear together and on the pages of the people they feature. */
"use strict";
/* in the order of the stories they tell */
const REELS = [
  { file: "her-hands", title: "Her Hands", years: "1849–1938", time: "3:38", page: "george-dittmar-and-emilie-wende",
    lede: "Emilie Wende Dittmar plowed with oxen, had eleven children, and carried the scars of one day on her hands.", invite: "Meet Emilie and George Dittmar" },
  { file: "three-days-a-year", title: "Three Days a Year", years: "1854", time: "3:44", page: "carl-wende-and-agnes-przygode",
    lede: "Six months after reaching Texas, Agnes Wende wrote to her brother in Australia and asked him to come.", invite: "Read more about Agnes and Carl Wende" },
  { file: "curved-end-of-a-cane", title: "The Curved End of a Cane", years: "1900", time: "3:10", page: "edwin-hamner-and-sue-smith",
    lede: "Sue Smith tried to get away from a young man on a train. Fifty years later a newspaper told it differently.", invite: "Visit Sue and Edwin Hamner’s page" },
  { file: "the-papers-exaggerate-so", title: "The Papers Exaggerate So", years: "September 1900", time: "3:24", page: "asa-urbin-smith",
    lede: "Urbin Smith came through the Galveston hurricane, and then did not want to talk about it.", invite: "Get to know Urbin Smith" },
  { file: "eight-years-old", title: "Eight Years Old", years: "1922", time: "3:35", page: "david-p-hamner",
    lede: "A dynamite cap went off in David Hamner’s hands. This is what he did next.", invite: "Follow David Hamner’s life" },
  { file: "you-need-not-stop", title: "You Need Not Stop", years: "1923", time: "4:40", page: "harriet-frances-smith",
    lede: "A geography book told Texas children they need not stop to see Fort Worth’s other industries. Harriet Smith helped write it.", invite: "Discover Harriet Smith’s life" },
  { file: "iceman", title: "Iceman at the North Pole", years: "1936–1959", time: "4:42", page: "tony-glass-and-louise-hunter",
    lede: "Tony Glass told his yearbook he wanted to be an iceman at the North Pole. He came close.", invite: "Spend more time with Tony and Louise" },
  { file: "marriage-announced", title: "Marriage Announced", years: "1941", time: "4:07", page: "paul-hamner-and-alma-dittmar",
    lede: "Alma Dittmar married Paul Hamner and kept it from her employer for five months.", invite: "Read Alma and Paul’s story" },
  { file: "the-man-who-ran-second", title: "The Man Who Ran Second", years: "1949–1951", time: "3:46", page: "robert-taylor-glass",
    lede: "Taylor Glass came in second and became mayor of Austin. Then he took on five other Texas mayors in San Antonio.", invite: "Meet Taylor Glass" },
  { file: "drink-on-texas", title: "Have a Drink on Texas", years: "December 1949", time: "3:57", page: "robert-taylor-glass",
    lede: "New York was short of water, so a truckload left Austin with an official letter from the mayor.", invite: "Meet Mayor Taylor Glass" },
  { file: "ill-be-right-up-there", title: "I’ll Be Right Up There", years: "About 1950", time: "5:22", page: "robert-taylor-glass",
    lede: "Two Black golfers were playing Austin’s segregated city course, and City Hall called the mayor.", invite: "Learn more about Taylor Glass" },
  { file: "going-with-whom", title: "Who Is or Isn’t Going with Whom", years: "1963–1968", time: "4:16", page: "coleman-glass-and-dorothy-hamner",
    lede: "They grew up on the same Austin street. The newspaper reported a great deal, but never how the two of them started.", invite: "Visit Coleman and Dorothy’s page" },
  { file: "kind-people", title: "Kind People", years: "1974–1981", time: "3:45", page: "paul-hamner-and-alma-dittmar",
    lede: "Paul Hamner wrote to the newspaper when something was not done right. Once he wrote to thank two strangers.", invite: "Get to know Paul and Alma" }
];
const reelsOf = (id) => REELS.filter((f) => f.page === id);
const player = (f) => `<div class="screen"><video playsinline preload="none" width="1280" height="720" poster="video/${f.file}.jpg" aria-label="Film: ${esc(f.title)}"><source src="video/${f.file}.mp4" type="video/mp4"></video><button data-play aria-label="Play: ${esc(f.title)}"><span class="tri" aria-hidden="true"></span></button></div>`;
const filmCall = (list) => !list.length ? "" : `<p><a class="watch" href="#films"><span class="tri" aria-hidden="true"></span>${list.length > 1 ? "Watch the films" : "Watch the film"}</a></p>`;
const filmBand = (list) => !list.length ? "" : `<section class="feature${list.length > 1 ? " two" : ""}" id="films" aria-label="Films">${list.map((f) =>
  `<figure>${player(f)}<figcaption><p class="kick">Film · ${f.time}</p><h2>${f.title}</h2><p>${f.lede}</p><a class="invite" href="#/films">See all the films</a></figcaption></figure>`).join("")}</section>`;
/* the Films page leads with the stories most likely to stop a visitor, each with a one-line hook */
const HOOKS = [
  ["the-man-who-ran-second", "The man who beat him nominated him for mayor."],
  ["ill-be-right-up-there", "Two Black golfers, a segregated course, and a call to the mayor."],
  ["going-with-whom", "Two houses on Rosedale, and no word on how it started."],
  ["marriage-announced", "Five months at work with a secret."],
  ["eight-years-old", "A dynamite cap went off in his hand."],
  ["curved-end-of-a-cane", "She pretended to be asleep. She married him anyway."],
  ["iceman", "His yearbook ambition: iceman at the North Pole."],
  ["drink-on-texas", "Austin sent water to New York. Then it rained."],
  ["kind-people", "A letter about two women whose names he never knew."],
  ["the-papers-exaggerate-so", "Home from a hurricane: “you know the papers exaggerate so.”"],
  ["you-need-not-stop", "A schoolbook told children to skip Fort Worth."],
  ["her-hands", "Her hands still carry one terrible day."],
  ["three-days-a-year", "A sister’s offer, and the days she would wait for an answer."]
];
/* grouped by what kind of story it is, so a visitor can choose */
const THEMES = [
  ["Love", ["going-with-whom", "marriage-announced", "curved-end-of-a-cane"]],
  ["Nerve", ["ill-be-right-up-there", "eight-years-old", "iceman", "her-hands"]],
  ["Surprises", ["the-man-who-ran-second", "drink-on-texas", "you-need-not-stop", "the-papers-exaggerate-so"]],
  ["Letters", ["kind-people", "three-days-a-year"]]
];
function filmRow(file) {
  const f = REELS.find((r) => r.file === file), x = E[f.page], hook = HOOKS.find((h) => h[0] === file)[1];
  return `<li style="--c:${x ? x.color : "var(--ink)"}"><div class="screen shot"><img src="video/thumbs/${file}.jpg" width="480" height="640" loading="lazy" alt=""><button data-reel="${file}" aria-label="Play: ${esc(f.title)}"><span class="tri" aria-hidden="true"></span></button><span class="len">${f.time}</span></div>
    <div class="words"><h3>${f.title}</h3><p>${hook}</p>${x ? `<a class="invite" href="${link(x)}">${f.invite} <span aria-hidden="true">→</span></a>` : ""}</div></li>`;
}
function filmsPage() {
  return { title: "Films", html: `<div class="wrap filmlist"><h1 class="page">Films</h1>
    ${THEMES.map(([name, files]) => `<section><h2 class="sec">${name}</h2><ol>${files.map(filmRow).join("")}</ol></section>`).join("")}
  </div>${foot()}` };
}
/* on the Films page the portrait gives way to the wide player, in its own row */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-reel]"); if (!b) return;
  const li = b.closest("li"); li.classList.add("on");
  b.parentElement.outerHTML = player(REELS.find((f) => f.file === b.dataset.reel));
  $("[data-play]", li).click();
});
/* the picture stays clean until it is asked to play; then the usual controls appear */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-play]"); if (!b) return;
  const v = b.previousElementSibling; v.controls = true; b.remove(); v.focus(); v.play().catch(() => {});
});
/* one film at a time */
document.addEventListener("play", (e) => { $$("video").forEach((v) => v !== e.target && v.pause()); }, true);
