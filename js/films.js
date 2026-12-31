/* The short films appear together and on the pages of the people they feature. */
"use strict";
/* in the order of the stories they tell */
const REELS = [
  { file: "her-hands", title: "Her Hands", years: "1849–1938", time: "3:38", page: "george-dittmar-and-emilie-wende",
    lede: "Emilie Dittmar plowed Texas soil behind a team of oxen and had eleven children. Her birthday guest lists show what came of it.", invite: "Meet Emilie and George Dittmar" },
  { file: "three-days-a-year", title: "Come to Texas", years: "1854", time: "3:44", page: "carl-wende-and-agnes-przygode",
    lede: "Six months after reaching Texas, Agnes Wende wrote to coax her brother over from Australia. Word from his family came 148 years later.", invite: "Read more about Agnes and Carl Wende" },
  { file: "curved-end-of-a-cane", title: "The Curved End of a Cane", years: "1900", time: "3:10", page: "edwin-hamner-and-sue-smith",
    lede: "Sue Smith faked a nap to get rid of a young man on a train. Fifty years later, he gave the newspaper his version of that ride.", invite: "Visit Sue and Edwin Hamner’s page" },
  { file: "the-papers-exaggerate-so", title: "Ice Cream in the Freezer", years: "September 1900", time: "3:24", page: "asa-urbin-smith",
    lede: "Urbin Smith spent the night of the 1900 Galveston hurricane in a mill and walked out past the dead. Then a neighbor back home asked about it.", invite: "Get to know Urbin Smith" },
  { file: "eight-years-old", title: "The Power of Hope", years: "1922", time: "3:35", page: "david-p-hamner",
    lede: "David Hamner lost a thumb and two fingers. He went on to play in the Longhorn Band and to write to some fifty men away at war.", invite: "Follow David Hamner’s life" },
  { file: "you-need-not-stop", title: "World Under Her Thumb", years: "1923", time: "4:50", page: "harriet-frances-smith",
    lede: "Harriet Smith helped write a Texas geography that said Fort Worth’s other industries were not worth a stop. Fort Worth weighed going to court.", invite: "Discover Harriet Smith’s life" },
  { file: "iceman", title: "Iceman at the North Pole", years: "1936–1959", time: "4:42", page: "tony-glass-and-louise-hunter",
    lede: "Polio put Tony Glass on crutches. It did not stop him pestering the girls, making the honor roll or getting close to that ambition.", invite: "Spend more time with Tony and Louise" },
  { file: "marriage-announced", title: "Secret Wedding", years: "1941", time: "4:07", page: "paul-hamner-and-alma-dittmar",
    lede: "Alma Dittmar married Paul Hamner in February 1941 and stayed “Miss Dittmar” at work until July, when her mother told the newspaper.", invite: "Read Alma and Paul’s story" },
  { file: "the-man-who-ran-second", title: "The Mayor", years: "1949–1951", time: "3:46", page: "robert-taylor-glass",
    lede: "Taylor Glass finished second and became mayor of Austin. Later he beat five other Texas mayors in a soap box race.", invite: "Meet Taylor Glass" },
  { file: "drink-on-texas", title: "Have a Drink on Texas", years: "December 1949", time: "3:57", page: "robert-taylor-glass",
    lede: "Mayor Taylor Glass certified the water fit to drink, raised a toast and saw 3,000 gallons off by truck to thirsty New York.", invite: "Meet Mayor Taylor Glass" },
  { file: "ill-be-right-up-there", title: "Let Them Play!", years: "About 1950", time: "5:29", page: "robert-taylor-glass",
    lede: "City Hall wanted to know what to do about two Black golfers on Austin’s city course. As Mayor Taylor Glass told it: “we went on and let them play.”", invite: "Learn more about Taylor Glass" },
  { file: "going-with-whom", title: "Down the Street", years: "1963–1968", time: "4:16", page: "coleman-glass-and-dorothy-hamner",
    lede: "Austin’s papers reported birthday parties, music recitals and bridesmaids’ dresses. They missed how two children a block apart on Rosedale fell for each other.", invite: "Visit Coleman and Dorothy’s page" },
  { file: "kind-people", title: "Letter to the Editor", years: "1974–1981", time: "3:45", page: "paul-hamner-and-alma-dittmar",
    lede: "Paul Hamner wrote to the paper when something was wrong. In 1974 he wrote to thank two strangers who had stopped for his wife’s brother, stricken beside an expressway.", invite: "Get to know Paul and Alma" },
  { file: "in-cadence-wave", title: "In Cadence, Wave", years: "1919–1962", time: "6:16", page: "lucile-and-edward-hamner",
    lede: "Lucile Hamner joined the Army at forty-three. Her Army hospital in El Paso also sent for another woman, one who had learned to play the tuba.", invite: "Meet Lucile Hamner" },
  { file: "almost-an-hour-early", title: "Almost an Hour Early", years: "1735–2016", time: "7:59", page: "the-glasses-of-rose-hill-and-glen-burnie",
    lede: "In April 2016 Coleman Glass reached a Virginia museum before it opened. Then a second car pulled into the parking lot.", invite: "Visit the Rose Hill and Glen Burnie page" }
];
const reelsOf = (id) => REELS.filter((f) => f.page === id);
const player = (f) => `<div class="screen"><video playsinline webkit-playsinline preload="none" src="video/${f.file}.mp4?v=1231" width="1280" height="720" poster="video/${f.file}.jpg?v=1231" aria-label="Film: ${esc(f.title)}"></video><button data-play aria-label="Play: ${esc(f.title)}"><span class="tri" aria-hidden="true"></span></button></div>`;
const filmCall = (list) => !list.length ? "" : `<p><a class="watch" href="#films"><span class="tri" aria-hidden="true"></span>${list.length > 1 ? "Watch the films" : "Watch the film"}</a></p>`;
const filmBand = (list) => !list.length ? "" : `<section class="feature${list.length > 1 ? " two" : ""}" id="films" aria-label="Films">${list.map((f) =>
  `<figure>${player(f)}<figcaption><p class="kick">Film · ${f.time}</p><h2>${f.title}</h2><p>${f.lede}</p><a class="invite" href="#/films">See all the films</a></figcaption></figure>`).join("")}</section>`;
/* the Films page leads with the stories most likely to stop a visitor, each with a one-line hook */
const HOOKS = [
  ["in-cadence-wave", "A sergeant’s order you will not find in any manual."],
  ["almost-an-hour-early", "Two families, one locked museum, and a very old connection."],
  ["the-man-who-ran-second", "The man who beat him nominated him for mayor."],
  ["ill-be-right-up-there", "Two Black golfers, a segregated course, and a mayor’s choice."],
  ["going-with-whom", "The paper reported everything except how they fell in love."],
  ["marriage-announced", "She hid her wedding from her boss for five months."],
  ["eight-years-old", "At eight, a dynamite cap went off in his hand."],
  ["curved-end-of-a-cane", "She pretended to be asleep. She married him anyway."],
  ["iceman", "His yearbook ambition: iceman at the North Pole."],
  ["drink-on-texas", "Austin sent water to New York. Then it rained."],
  ["kind-people", "A letter to two women whose names he never knew."],
  ["the-papers-exaggerate-so", "“You know the papers exaggerate so!”"],
  ["you-need-not-stop", "Her schoolbook told children to skip Fort Worth."],
  ["her-hands", "To see what her hands accomplished, read the guest list."],
  ["three-days-a-year", "Free food, free lodging and laundry, if only he’d come."]
];
/* grouped by what kind of story it is, so a visitor can choose */
const THEMES = [
  ["Love", ["going-with-whom", "marriage-announced", "curved-end-of-a-cane"]],
  ["Nerve", ["ill-be-right-up-there", "eight-years-old", "iceman", "her-hands"]],
  ["Surprises", ["the-man-who-ran-second", "drink-on-texas", "you-need-not-stop", "the-papers-exaggerate-so"]],
  ["Greetings", ["almost-an-hour-early", "in-cadence-wave", "kind-people", "three-days-a-year"]]
];
function filmRow(file) {
  const f = REELS.find((r) => r.file === file), x = E[f.page];
  return `<li style="--c:${x ? x.color : "var(--ink)"}"><div class="screen shot"><img src="video/thumbs/${file}.jpg" width="480" height="640" loading="lazy" alt=""><button data-reel="${file}" aria-label="Play: ${esc(f.title)}"><span class="tri" aria-hidden="true"></span></button><span class="len">${f.time}</span></div>
    <div class="words"><h3>${f.title}</h3><p>${f.lede}</p>${x ? `<a class="invite" href="${link(x)}">${f.invite} <span aria-hidden="true">→</span></a>` : ""}</div></li>`;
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
  start($("[data-play]", li)); // inside the real tap: iPhone and iPad refuse to start otherwise
});
/* the picture stays clean until it is asked to play; then the usual controls appear */
function start(b) {
  const v = b.previousElementSibling; v.controls = true; b.remove();
  v.load();
  v.play().catch(() => v.addEventListener("canplay", () => v.play().catch(() => {}), { once: true }));
  v.focus({ preventScroll: true });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-play]"); if (b) start(b);
});
/* one film at a time */
document.addEventListener("play", (e) => { $$("video").forEach((v) => v !== e.target && v.pause()); }, true);
