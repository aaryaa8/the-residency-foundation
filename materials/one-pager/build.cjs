// Builds the 2-page donor one-pager as a PDF, in the website's own type and colours.
// Numbers come from src/content/figures.json. The words mirror src/content/site.ts.
// Run from the repository root:  node materials/one-pager/build.cjs
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..', '..');
const figures = JSON.parse(fs.readFileSync(path.join(root, 'src/content/figures.json'), 'utf8'));
const fig = (k) => figures[k].value;
const said = (k) => figures[k].spoken || figures[k].value;
const file = (p) => 'file://' + path.join(root, p);

// Saigon is licensed and is not stored in the repository. It is fetched from The Residency's
// asset host at build time, as the website does. Without it the headings fall back to Newsreader.
const saigonUrl = 'https://framerusercontent.com/assets/dOORce9xYsgMYUcFdcKgY4lY7g.woff2';
const saigonFile = path.join(os.tmpdir(), 'trf-saigon-light.woff2');
if (!fs.existsSync(saigonFile)) {
  try { execFileSync('curl', ['-s', '-m', '30', '-o', saigonFile, saigonUrl]); } catch { /* fall back */ }
}
const saigon = fs.existsSync(saigonFile) && fs.statSync(saigonFile).size > 1000 ? 'file://' + saigonFile : '';

const donateUrl = 'https://hcb.hackclub.com/donations/start/the-residency-foundation';
const giveTo = (name) => `${donateUrl}?message=${encodeURIComponent(name)}`;
const site = 'https://theresidencyfoundation.org';
const emails = ['nef@livetheresidency.com', 'aaryaa@livetheresidency.com'];
const mail = (e) => `<a href="mailto:${e}">${e}</a>`;
const b = (s) => `<strong>${s}</strong>`;

const tracks = [
  ['Climate', '#4f6b45', 'Want to help someone from a wildfire-hit town build an early-warning tool for their neighbors?'],
  ['Health', '#9c4a2b', 'Want to back a rural clinic nurse building software that shortens the wait for a specialist?'],
  ['AI Safety for Communities', '#34567a', 'Want to help a former medical interpreter test whether AI chatbots give safe health answers in the languages their community speaks?'],
  ['Everyday Access', '#6b4466', 'Want to back a Deaf developer building real-time captioning tools for the Deaf community?'],
  ['Education and Opportunity', '#2f6a6a', 'Want to help someone who is first in their family to attend college build the app they are already coding between shifts?'],
];

const disclosure = 'The Residency Foundation is fiscally sponsored by The Hack Foundation (d.b.a. Hack Club), a 501(c)(3) nonprofit (EIN 81-2908499). Donations are tax-deductible to the extent allowed by law.';
const play = '<svg class="play" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M8 6.2v7.6l6-3.8z"/></svg>';
const button = `<a class="btn" href="${donateUrl}"><span>donate</span>${play}</a>`;
const give = (name) => `<a class="go" href="${giveTo(name)}"><span>give</span>${play}</a>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>The Residency Foundation</title>
<style>
${saigon ? `@font-face { font-family: 'Saigon'; font-weight: 300; src: url('${saigon}') format('woff2'); }` : ''}
@font-face { font-family: 'Newsreader'; font-weight: 200 800; font-style: normal;
  src: url('${file('node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2')}') format('woff2-variations'); }
@font-face { font-family: 'Newsreader'; font-weight: 200 800; font-style: normal; unicode-range: U+0100-02BA, U+1E00-1E9F, U+2020, U+20A0-20AB, U+2113;
  src: url('${file('node_modules/@fontsource-variable/newsreader/files/newsreader-latin-ext-opsz-normal.woff2')}') format('woff2-variations'); }
@page { size: 8.5in 11in; margin: 0; }
:root { --ink: #0c0e11; --ink-70: rgba(12,14,17,.7); --ink-15: rgba(12,14,17,.15); --gold: #b67f29; --gold-deep: #8a5d17;
  --ivory: #faf9e8; --ivory-70: rgba(250,249,232,.74); --ivory-15: rgba(250,249,232,.2);
  --display: 'Saigon', 'Newsreader', Georgia, serif; --serif: 'Newsreader', Georgia, serif; --pad: 0.62in; --label: 1.42in; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: var(--serif); font-size: 9.6pt; line-height: 1.4; color: var(--ink); font-variant-numeric: lining-nums proportional-nums; font-variation-settings: 'opsz' 15; }
.sub, .statement, .lead, .btn { font-variation-settings: 'opsz' 28; }
p { text-wrap: pretty; }
a { color: inherit; text-decoration: none; }
strong { font-weight: 600; }
.page { width: 8.5in; height: 11in; display: flex; flex-direction: column; overflow: hidden; break-after: page; }
.page:last-child { break-after: auto; }
h1, h2, .num, .amount, .track .name { font-family: var(--display); font-weight: 300; letter-spacing: -0.035em; }
h1 { font-size: 46pt; line-height: 0.98; }
h2 { font-size: 20pt; line-height: 1.02; }
.label { font-size: 9.4pt; font-weight: 600; }

/* page 1 */
.top { display: flex; justify-content: space-between; align-items: flex-end; padding: 0.38in var(--pad) 0; }
.top img { height: 0.5in; display: block; }
.top a { font-size: 8.5pt; color: var(--ink-70); padding-bottom: 3pt; }
.hero { display: grid; grid-template-columns: 1fr 1.78in; gap: 0.3in; align-items: end; padding: 0.18in var(--pad) 0.22in; }
.sub { font-size: 12.5pt; line-height: 1.33; margin-top: 0.15in; max-width: 4.7in; text-wrap: balance; }
.plate { width: 1.78in; height: 1.78in; border: 0.6pt solid var(--ink-15); position: relative; }
.plate img { width: 100%; height: 100%; object-fit: cover; display: block; }
.plate::before, .plate::after { content: ''; position: absolute; width: 3pt; height: 3pt; background: var(--gold); top: -1.5pt; }
.plate::before { left: -1.5pt; } .plate::after { right: -1.5pt; }
.row { display: grid; grid-template-columns: var(--label) 1fr; gap: 0 0.28in; margin: 0 var(--pad); padding: 0.13in 0 0.165in; border-top: 0.75pt solid var(--ink); }
.statement { font-size: 13.4pt; line-height: 1.28; font-weight: 300; text-wrap: pretty; }
.facts p + p { margin-top: 0.085in; }
.facts .label { color: var(--gold-deep); margin-right: 3pt; }

/* dark bands */
.band { background: var(--ink); color: var(--ivory); padding: 0.27in var(--pad) 0.27in; flex: 1; display: flex; flex-direction: column; }
.band h2 { color: var(--gold); font-size: 31pt; }
.fine { font-size: 7.3pt; line-height: 1.36; color: var(--ivory-70); }
.btn { display: flex; align-items: center; justify-content: space-between; background: var(--ivory); color: var(--ink); font-size: 16pt; font-weight: 600; padding: 13pt 17pt; }
.play { width: 20pt; height: 20pt; flex: none; } .play circle { fill: var(--gold); } .play path { fill: var(--ink); }
.url { font-size: 7.6pt; color: var(--ivory-70); margin-top: 5pt; display: block; white-space: nowrap; }
.ways .url { font-size: 6.9pt; }
.ask { display: grid; grid-template-columns: 1fr 2.95in; gap: 0.45in; align-items: end; }
.ask .lead { font-size: 11.5pt; line-height: 1.36; margin-top: 0.08in; text-wrap: balance; }
.levels { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.3in; margin-top: 0.17in; }
.level { border-top: 0.6pt solid var(--ivory-15); padding-top: 0.1in; }
.amount { color: var(--gold); font-size: 27pt; line-height: 1; white-space: nowrap; }
.level .label { margin: 4pt 0 2pt; }
.level .amount + p { margin-top: 5pt; }
.level p { font-size: 8.9pt; line-height: 1.38; color: var(--ivory-70); }
.level p strong { color: var(--ivory); }
.match { border: 0.75pt solid var(--gold); padding: 0.1in 0.17in 0.11in; margin-top: 0.17in; display: grid; grid-template-columns: 1.45in 1fr; gap: 0.2in; align-items: baseline; }
.match .label { color: var(--gold); font-size: 10.5pt; }
.match p { font-size: 10.6pt; line-height: 1.38; }
.band > .fine { margin-top: auto; padding-top: 0.14in; }

/* page 2 */
.page2 .band { padding-top: 0.22in; }
.page2 .ways h2 { font-size: 28pt; margin-bottom: 0.1in; }
.page2 .ways .side { padding-top: 0.42in; }
.page2 .row { padding: 0.115in 0 0.14in; }
.page2 .row:first-child { margin-top: 0.32in; }
strong { white-space: nowrap; }
.level strong, .match strong, .ways strong, .facts strong { white-space: normal; }
.intro { font-size: 10.2pt; align-self: end; text-wrap: balance; }
.wide { grid-column: 1 / -1; }
.tracks { margin-top: 0.13in; }
.track { display: grid; grid-template-columns: 2.3in 1fr 0.55in; gap: 0.22in; align-items: center; padding: 0.062in 0 0.068in; border-top: 0.6pt solid var(--ink-15); }
.track .name { font-size: 17pt; letter-spacing: -0.03em; line-height: 1.05; }
.track p { font-size: 9.4pt; line-height: 1.36; }
.go { font-size: 8.8pt; font-weight: 600; white-space: nowrap; display: flex; align-items: center; justify-content: flex-end; gap: 4pt; }
.go .play { width: 10pt; height: 10pt; }
.note { font-size: 8.3pt; color: var(--ink-70); padding-top: 0.07in; border-top: 0.6pt solid var(--ink-15); }
.src { font-size: 8pt; color: var(--ink-70); }
.figs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.2in; margin: 1pt 0 0.11in; }
.num { font-size: 28pt; line-height: 1; }
.figs .label { margin-top: 3pt; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 0.3in; }
.two h3 { font-size: 9.4pt; font-weight: 600; margin-bottom: 3pt; }
.two li { list-style: none; padding: 2.4pt 0; border-top: 0.6pt solid var(--ink-15); }
.two li:first-of-type { border-top: 0; padding-top: 0; }
.ways { display: grid; grid-template-columns: 2.6in 1fr 1.12fr; gap: 0.34in; align-items: start; }
.ways h2 { margin-bottom: 0.12in; }
.ways .label { color: var(--gold); margin-bottom: 3pt; }
.ways .side { padding-top: 0.5in; }
.ways p { font-size: 9.3pt; line-height: 1.4; }
.ways p a { text-decoration: underline; text-decoration-color: var(--ivory-15); text-underline-offset: 2pt; }
.sign { display: flex; justify-content: space-between; align-items: flex-end; margin-top: auto; padding-top: 0.14in; gap: 0.5in; }
.sign img { height: 0.34in; display: block; }
.sign .fine { max-width: 4.9in; }
</style></head><body>

<section class="page">
  <header class="top"><img src="${file('public/img/logo/foundation-ink.png')}" alt="The Residency Foundation"><a href="${site}">theresidencyfoundation.org</a></header>
  <div class="hero">
    <div>
      <h1>We enable<br>human potential.</h1>
      <p class="sub">The Residency Foundation runs a ${fig('programWeeks')}-week fellowship that gives builders the programming, community and connections to solve problems facing their communities.</p>
    </div>
    <figure class="plate"><img src="${file('public/img/statues/sf2-ochre.webp')}" alt=""></figure>
  </div>
  <div class="row">
    <h2>the mission</h2>
    <p class="statement">The Residency Foundation enables human potential by educating people with limited financial means to address problems facing their communities.</p>
  </div>
  <div class="row">
    <h2>the fellowship</h2>
    <div class="facts">
      <p><span class="label">the program</span> Fellows get the Foundation’s hands-on entrepreneurship programming, a cohort of builders and ${b(`a stipend of up to ${fig('stipend')}`)}. Fellows also get access to compute, tools and mentors, and guided introductions to the investors, researchers and operators in San Francisco.</p>
      <p><span class="label">the cost</span> The fellowship is ${b('free for fellows with limited financial means')}. Other fellows pay a fee based on what they can afford. The Foundation takes no equity, and fellows retain ownership of what they build.</p>
      <p><span class="label">selection</span> The Foundation runs the selection process, which is ${b('open and need-based')}, and it plans to publish the rubric. Each cohort is expected to have ${said('cohortSize')} fellows. In the first year, the Foundation expects most fellows to be based in the United States.</p>
    </div>
  </div>
  <div class="band">
    <div class="ask">
      <div>
        <h2>donate</h2>
        <p class="lead">A gift to The Residency Foundation gives builders the programming, community and connections to solve problems facing their communities.</p>
      </div>
      <div>
        ${button}
        <a class="url" href="${donateUrl}">${donateUrl.replace('https://', '')}</a>
      </div>
    </div>
    <div class="levels">
      <div class="level"><div class="amount">any amount</div><p>${b('A gift of any amount')} can also fund part of a fellow’s stipend.</p></div>
      <div class="level"><div class="amount">${fig('scholarship')}</div><div class="label">full scholarship</div><p>A full scholarship is expected to fund ${b('what 1 fellow receives')} during the ${fig('programWeeks')}-week program: a stipend and access to compute, tools and mentors, and it can carry your name.</p></div>
      <div class="level"><div class="amount">${fig('cohortSponsorship')}</div><div class="label">cohort sponsorship</div><p>A cohort sponsorship is expected to fund ${b(`what a full cohort of ${said('cohortSize')} fellows receives`)} during the ${fig('programWeeks')}-week program, and the cohort can carry your name.</p></div>
    </div>
    <div class="match">
      <div class="label">employer matching</div>
      <p>Many employers match gifts. In your company’s giving portal, search for ${b('The Hack Foundation, EIN 81-2908499')}, and name The Residency Foundation.</p>
    </div>
    <p class="fine">The first cohort is planned for ${fig('firstCohortDate')}, and gifts made now go toward funding it. ${disclosure}</p>
  </div>
</section>

<section class="page page2">
  <div class="row">
    <h2>the tracks</h2>
    <p class="intro">Fellows work in ${b(`${tracks.length} tracks`)}, and each track pairs a cause with the builders who know it firsthand.</p>
    <div class="tracks wide">
      ${tracks.map(([name, colour, q]) => `<div class="track"><div class="name" style="color:${colour}">${name}</div><p>${q}</p>${give(name)}</div>`).join('\n      ')}
      <p class="note">A donor can direct a gift to 1 or more tracks by naming them in the message field of the donation form. Gifts with no track named support all ${tracks.length} tracks. The builders described in these tracks are illustrations of who the Foundation would like to support.</p>
    </div>
  </div>
  <div class="row">
    <h2>the team</h2>
    <div>
      <div class="src">the residency</div>
      <div class="figs">
        <div><div class="num">${fig('houses')}</div><div class="label">houses worldwide</div></div>
        <div><div class="num">${fig('alumni')}</div><div class="label">alumni</div></div>
        <div><div class="num">${fig('acceptance')}</div><div class="label">of applicants accepted</div></div>
      </div>
      <p>The Foundation was started by ${b('the team behind The Residency')}, whose ${fig('houses')} houses worldwide have hosted ${said('alumni')} founders and researchers who have raised from Sequoia and a16z and built alongside advisors like Sam Altman. Selection of fellows and the programming are both run by the Foundation itself.</p>
    </div>
  </div>
  <div class="row">
    <h2>timeline</h2>
    <div class="two">
      <div>
        <h3>dates</h3>
        <ul>
          <li>Applications are expected to open in ${b(fig('applicationsOpen'))}.</li>
          <li>The first cohort is planned for ${b(fig('firstCohortDate'))}.</li>
        </ul>
      </div>
      <div>
        <h3>success is measured by:</h3>
        <ul>
          <li>Fellows served</li><li>Curriculum completed</li><li>Skills gained</li><li>What fellows go on to do in the 2 years after the program</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="band">
    <div class="ways">
      <div>
        <h2>ways to give</h2>
        ${button}
        <a class="url" href="${donateUrl}">${donateUrl.replace('https://', '')}</a>
      </div>
      <div class="side">
        <div class="label">donor-advised funds</div>
        <p>Gifts from a donor-advised fund are welcome. Recommend the grant to ${b('The Hack Foundation, EIN 81-2908499')}, and name The Residency Foundation in the grant note.</p>
        <div class="label" style="margin-top:0.1in">contact</div>
        <p>${mail(emails[0])}<br>${mail(emails[1])}</p>
      </div>
      <div class="side">
        <div class="label">where a gift goes</div>
        <p>In the first year, the Foundation plans to direct ${b(`${fig('programming')} toward programming`)}. A portion of every gift covers the administrative costs of running the Foundation, and the remainder funds the fellowship.</p>
      </div>
    </div>
    <div class="sign">
      <p class="fine">${disclosure}</p>
      <img src="${file('public/img/logo/foundation-white.png')}" alt="">
    </div>
  </div>
</section>
</body></html>`;

(async () => {
  const out = path.join(__dirname, 'the-residency-foundation-one-pager.pdf');
  const tmp = path.join(os.tmpdir(), 'trf-one-pager.html');
  fs.writeFileSync(tmp, html);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, width: '8.5in', height: '11in', printBackground: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
  await browser.close();
  console.log('wrote', path.relative(root, out), saigon ? '(Saigon headings)' : '(Newsreader headings: Saigon was not reachable)');
})();
