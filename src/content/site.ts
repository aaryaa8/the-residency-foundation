// All words on the site live in this file, so copy is edited in one place and
// every design direction shows exactly the same text.
//
// Source: the approved boilerplate, pitches, FAQ bank and donor deck (Notion
// plan page, 13 to 15 November 2026). Lines marked NEW were drafted for the
// website and still need Aaryaa's sign-off.
//
// Numbers are never typed here. They come from figures.json through fig().
//
// Writing rules for every line (Aaryaa's): affirmative statements, complete
// sentences, no contractions, numerals for all numbers, no em dashes, no
// "rather than", American spelling (the site is US-facing), "they" for anyone
// whose pronouns are not stated. The filing mission in the FAQ is the one
// exception: it is quoted verbatim and must not be edited.

import figures from './figures.json';

type Figure = { value: string; spoken?: string; label: string; show: boolean };
const F = figures as unknown as Record<string, Figure>;

/** The display value of a figure, e.g. fig('houses') -> "14" */
export const fig = (key: string) => F[key].value;
/** The value as written inside a sentence, e.g. said('alumni') -> "over 400" */
export const said = (key: string) => F[key].spoken ?? F[key].value;
/** Whether a figure may be shown at all */
export const shown = (key: string) => F[key].show;
export { figures };

export const org = {
  name: 'The Residency Foundation',
  parent: 'The Residency',
  parentUrl: 'https://www.livetheresidency.com',
  donateUrl: 'https://hcb.hackclub.com/donations/start/the-residency-foundation',
  emails: ['nef@livetheresidency.com', 'aaryaa@livetheresidency.com'],
  majorGiftsEmail: 'nef@livetheresidency.com',
  draftLabel: 'draft for internal review',
  // The short description search engines and link previews show.
  description: 'The Residency Foundation enables human potential by educating people with limited financial means to address problems facing their communities.',
};

// Small interface words (buttons and screen-reader labels). Use these; do not invent others.
export const ui = {
  menu: 'menu',
  close: 'close',
  skip: 'Skip to content',
  home: 'The Residency Foundation, home',
  newTab: 'opens in a new tab',
  required: 'required',
  optional: 'optional',
  charactersLeft: 'characters left',
  updatesThanks: 'Thank you. You are on the list.',
  chooseOne: 'Choose one',
  requiredNote: 'Fields marked * are required.',
  linkHint: 'Start the link with https://',
  // NEW. Shown beside a field of the interest form or the updates form that still needs an answer.
  errors: {
    text: 'Please fill in this field.',
    email: 'Please enter an email address, for example name@example.com.',
    select: 'Please choose an option.',
    check: 'Please check this box to continue.',
  },
};

// The 2 forms (fellow interest, updates list) save to a Google Sheet through a small
// Google script. Paste the script's "Web app URL" between the quotes below. While it is
// empty, the forms tell the visitor that the response was not saved.
// Set-up steps and the script: tools/google-sheet/Code.gs
export const forms = {
  endpoint: 'https://script.google.com/macros/s/AKfycbwVQlVGzFtibgv3Q27bK9w5xEBqOtT4XOesCnuF9FiqVi7L0I9qF59RorszsIsFELS_/exec',
  sending: 'Sending',
  failed: 'Your response was not saved. Please try again, or write to',
  failedEmail: 'aaryaa@livetheresidency.com',
  privacyNote: 'How the Foundation handles this information is set out on the',
  privacyLink: { label: 'privacy page', slug: 'privacy' },
};

// NEW. Draft privacy page. It has had no legal review.
export const privacy = {
  label: 'privacy',
  heading: 'Privacy',
  sections: [
    {
      title: 'the information',
      text: [
        'The interest form asks for your name, your email, where you are, what you are building, and the other answers you choose to give. The updates form asks for your email. Each response is saved with the time it was sent, the page it was sent from, and the boxes you checked.',
        `The interest form is for people age ${fig('minimumAge')} or older.`,
      ],
    },
    {
      title: 'its use',
      text: [
        'The Residency Foundation plans to use answers from the interest form to shape its programs and to write to you when applications open. It plans to use the updates list to send news a few times a year.',
      ],
    },
    {
      title: 'storage',
      text: [
        'Responses are stored in a Google Sheet, a service provided by Google. The Foundation plans to limit access to the people working on the Foundation, and it does not sell this information.',
      ],
    },
    {
      title: 'your choices',
      text: [
        'To see, correct or delete your information, or to leave the updates list, write to',
      ],
      email: 'aaryaa@livetheresidency.com',
    },
  ],
  updated: 'This page is a draft and was last updated in November 2026.',
};

// Descriptions of the placeholder statues, read aloud by screen readers.
// They are replaced together with the images when the Foundation's own imagery arrives.
export const placeholders: Record<string, string> = {
  sf2: 'This placeholder image shows a statue of a graduate in a cap, holding a scroll.',
  arcadia: 'This placeholder image shows a statue of a seated figure reading a book.',
  biopunk: 'This placeholder image shows a statue of a figure looking into a microscope.',
  inventors: 'This placeholder image shows a bust of a figure wearing goggles.',
  atlas: 'This placeholder image shows a statue of Atlas holding up a model of an atom.',
  odyssey: 'This placeholder image shows a statue of a figure in a crested helmet, seen from behind.',
  vienna: 'This placeholder image shows a bust of a figure wearing headphones.',
  // NEW (1 December 2026): the statue on the donate page, from the Foundation's gold set.
  'peer-lantern': 'This placeholder image shows statues of 2 figures, with 1 handing a lit lantern to the other.',
};

export const nav = {
  links: [
    { label: 'fellowship', slug: 'fellowship' },
    { label: 'about', slug: 'about' },
    { label: 'FAQ', slug: 'faq' },
  ],
  // DONATE opens the HCB form directly, in a new tab.
  // The nav link opens the donate page, which carries the button to the HCB form (Aaryaa, 1 December 2026).
  cta: { label: 'donate', slug: 'donate' },
};

// ---------------------------------------------------------------------------
// Lines that recur
// ---------------------------------------------------------------------------

export const lines = {
  master: 'We enable human potential.',
  // The subline, chosen by Aaryaa on 30 November 2026. It replaces "Opening the Residency's door to
  // people with limited means and the will to build." The home page and the donate page each have a version.
  subline: `The Residency Foundation runs a ${fig('programWeeks')}-week fellowship that gives builders the programming, community and connections to solve problems facing their communities.`,
  sublineDonate:
    'A gift to The Residency Foundation gives builders the programming, community and connections to solve problems facing their communities.',
  missionFirstSentence:
    'The Residency Foundation enables human potential by educating people with limited financial means to address problems facing their communities.',
  ownSelection:
    'The Residency Foundation runs its own selection and its own programming.',
  // Approved by Aaryaa, 30 November 2026. Replaces "Programs are free or need-based." Counsel has not
  // reviewed the fee, and the filing mission in the FAQ says "free programs" with "no fees".
  cost: 'The fellowship is free for fellows with limited financial means. Other fellows pay a fee based on what they can afford.',
  // Approved by Aaryaa, 30 November 2026, from the budget. It names no figure and no fee.
  adminCosts: 'A portion of every gift covers the administrative costs of running the Foundation, and the remainder funds the fellowship.',
  // How to route an employer match through the fiscal sponsor. Wording as in the donor deck
  // and one-pager, 24 November 2026.
  employerMatch:
    'Many employers match gifts. In your company’s giving portal, search for The Hack Foundation, EIN 81-2908499, and name The Residency Foundation.',
  // Approved disclosure line. Wording is unverified against HCB's requirements.
  disclosure:
    'The Residency Foundation is fiscally sponsored by The Hack Foundation (d.b.a. Hack Club), a 501(c)(3) nonprofit (EIN 81-2908499). Donations are tax-deductible to the extent allowed by law.',
  // Placeholder for Section 3(E) of the HCB agreement, approved by Aaryaa on 30 November 2026 for
  // review. Unverified: HCB's required wording is still pending. Shown in every footer and on the donate page.
  discretion: 'Gifts are made to The Hack Foundation, which holds discretion and control over their use.',
  // Giving through a donor-advised fund. Approved by Aaryaa, 30 November 2026.
  dafGift:
    'Gifts from a donor-advised fund are welcome. Recommend the grant to The Hack Foundation, EIN 81-2908499, and name The Residency Foundation in the grant note.',
  dafTell: {
    before: 'Please also write to',
    between: 'and',
    after: 'with the name of the fund and the amount, so the gift is credited to the Foundation.',
  },
  // Approved by Aaryaa, 30 November 2026. The interest form stays open to every country.
  firstYearPlace:
    'In the first year, the Foundation expects most fellows to be based in the United States. The interest form is open to people in every country.',
  status:
    'The Foundation is fiscally sponsored by Hack Club, a 501(c)(3), and its own 501(c)(3) is in progress.',
  deductibleToday:
    'Because the Foundation is fiscally sponsored by Hack Club, a 501(c)(3), your gift is tax-deductible to the extent allowed by law.',
  // NEW
  separate:
    'The Residency Foundation is separate from The Residency. It has its own board, runs its own selection and its own programming, and is forming its own 501(c)(3).',
  firstCohort: `The first cohort is planned for ${fig('firstCohortDate')}.`,
  // NEW (the approved sentence names the raise total, which is hidden)
  programmingMoney: `In the first year, the Foundation plans to direct ${fig('programming')} toward programming.`,
};

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------

// The 5 cause tracks. Every line is NEW: Aaryaa, 30 November 2026 (Cowork: fellowship tracks).
// `colour` names a token in src/base/tokens.css; `image` is a file in public/img/tracks/.
const trackList = [
  {
    key: 'climate',
    name: 'Climate',
    colour: '--track-climate',
    image: 'climate',
    // NEW
    question: 'Want to help someone from a wildfire-hit town build an early-warning tool for their neighbors?',
    // NEW
    why: 'Heat, wildfire, flooding and polluted air often reach some neighborhoods first, and the people who live there tend to see the problem early and know what would help. The Foundation would like to give builders from these communities the training and support to research what their neighborhoods face and to build tools that cut emissions or help people prepare.',
    // NEW
    buildIntro: 'Fellows in this track might work on projects such as:',
    // NEW
    builds: [
      'an early-warning text service for wildfire smoke in their town',
      'a low-cost air-quality monitor for blocks next to a freeway',
      'a tool that helps renters and small landlords find rebates for heat pumps and solar panels',
    ],
    // NEW
    lookFor: 'people from wildfire-hit towns, neighborhoods next to freeways and ports, and coastal communities facing floods.',
  },
  {
    key: 'health',
    name: 'Health',
    colour: '--track-health',
    image: 'health',
    // NEW
    question: 'Want to back a rural clinic nurse building software that shortens the wait for a specialist?',
    // NEW
    why: 'Long waits for care and long drives to reach it often fall hardest on people far from major hospitals and on families caring for someone at home. The Foundation would like to give builders who see these gaps up close the training and support to research them and to build what makes care easier to reach.',
    // NEW
    buildIntro: 'Fellows in this track might work on projects such as:',
    // NEW
    builds: [
      'software that helps a small clinic book specialist visits by video',
      'a tool that lets a family caregiver coordinate medications and appointments with relatives',
      'a telehealth service designed with a tribal health clinic',
    ],
    // NEW
    lookFor: 'clinic nurses and medical assistants, family caregivers, and tribal citizens.',
  },
  {
    key: 'ai-safety',
    name: 'AI Safety for Communities',
    colour: '--track-ai-safety',
    image: 'ai-safety',
    // NEW
    question: 'Want to help a former medical interpreter test whether AI chatbots give safe health answers in the languages their community speaks?',
    // NEW
    why: 'AI systems answer health questions, screen job applications and explain public benefits for people across the country, and the research that tests whether they are safe is largely concentrated in a few labs and cities. The Foundation would like to give people from the communities these systems affect the training and support to research how AI fails there and to build what makes it safer.',
    // NEW
    buildIntro: 'Fellows in this track might work on projects such as:',
    // NEW
    builds: [
      'a set of tests that checks whether health chatbots give safe answers in the languages spoken in their neighborhood',
      'research into why language models give confident wrong answers about medication doses',
      'a tool that lets a small clinic or school check an AI product before they adopt it',
    ],
    // NEW
    lookFor: 'self-taught engineers, researchers without a PhD, and people who have seen AI systems fail in their own communities.',
  },
  {
    key: 'everyday-access',
    name: 'Everyday Access',
    colour: '--track-access',
    image: 'everyday-access',
    // NEW
    question: 'Want to back a Deaf developer building real-time captioning tools for the Deaf community?',
    // NEW
    why: 'Phone lines, forms and service counters often assume that a person hears, sees and reads English with ease, so a lot of people wait longer for help with basic tasks. The Foundation would like to give builders who live with these barriers the training and support to build tools that make everyday services work for more people.',
    // NEW
    buildIntro: 'Fellows in this track might work on projects such as:',
    // NEW
    builds: [
      'real-time captions for pharmacy and bank counters',
      'a translation tool for parent-teacher meetings and clinic visits',
      'a plain-language guide that walks people through a benefits application',
    ],
    // NEW
    lookFor: 'Deaf and disabled builders, people who grew up translating for their families, and people who have guided relatives through public benefits applications.',
  },
  {
    key: 'education-opportunity',
    name: 'Education and Opportunity',
    colour: '--track-education',
    image: 'education-opportunity',
    // NEW
    question: 'Want to help someone who is first in their family to attend college build the app they are already coding between shifts?',
    // NEW
    why: 'Testing an idea takes time and savings, and both are hard to find for someone working between shifts, aging out of foster care or starting over after a layoff. The Foundation would like to give these builders the training and support to start something of their own.',
    // NEW
    buildIntro: 'Fellows in this track might work on projects such as:',
    // NEW
    builds: [
      'a business started by a warehouse worker whose job was automated',
      'a logistics company built on skills a veteran gained in the military',
      'a business that hires other people coming home from prison',
    ],
    // NEW
    lookFor: 'people who are first in their family to attend college, former foster youth, and people starting over after a layoff, military service or prison.',
  },
];

/** The address of the donation form with a track's name already in its message field. */
export const giveTo = (name: string) => `${org.donateUrl}?message=${encodeURIComponent(name)}`;

export const home = {
  hero: {
    heading: lines.master,
    subline: lines.subline,
    // The subline now says what the Foundation offers, so the boilerplate sentence that used to
    // open this block is no longer repeated here (30 November 2026). It remains on the donate and about pages.
    body: ['Selection of fellows and the programming are both run by the Foundation itself.'],
    primary: { label: 'donate', href: org.donateUrl },
    secondary: { label: 'for fellows', slug: 'fellowship' },
    disclosure: lines.disclosure,
  },

  problem: {
    title: 'the problem',
    // The section states the problem directly, with no outside figures (Aaryaa, 30 November 2026).
    // The 3 sourced figures used until then are in the repository history.
    items: [
      {
        text: 'Higher education tends to focus on theory, so many graduates have had limited practice in researching a problem, testing an idea and building something that addresses it.',
      },
      {
        // NEW
        text: 'Testing an idea can take years and a lot of money, and many people lack the savings for it.',
      },
      {
        // NEW
        text: 'Founders, investors and operators are concentrated in a few cities such as San Francisco and New York, and so are the communities, events and connections that help a new company start. Those cities are among the most expensive places to live in the country, and many people lack the means to move there.',
      },
    ],
  },

  // "The fellowship" is the 12-week program. A "track" is 1 of the 5 causes below.
  // Aaryaa, 30 November 2026 (Cowork: fellowship tracks). The 5 tracks replace the earlier
  // list of track names and its categories.
  tracks: {
    title: 'the tracks',
    // NEW. Aaryaa, 30 November 2026 (Cowork: fellowship tracks). The number is counted from the list.
    intro: [`Fellows work in ${trackList.length} tracks, and each track pairs a cause with the builders who know it firsthand.`],
    // NEW. Aaryaa, 30 November 2026 (Cowork: fellowship tracks). Shown once on a page.
    funds: `A gift to any track funds the same program for its fellows: entrepreneurship programming, a stipend of up to ${fig('stipend')}, and access to compute, tools and mentors.`,
    // NEW. Aaryaa, 30 November 2026 (Cowork: fellowship tracks). Shown once on a page.
    illustrations: 'The builders described in these tracks are illustrations of who the Foundation would like to support.',
    // NEW. Aaryaa, 30 November 2026 (Cowork: fellowship tracks). Shown once on a page.
    directed: `A donor can direct a gift to 1 or more tracks by naming them in the message field of the donation form. Gifts with no track named support all ${trackList.length} tracks.`,
    // PLACEHOLDER. A gift to a track that does not run: the wording waits on HCB under Section 3(E)
    // of the fiscal sponsorship agreement. Nothing is shown while this is empty.
    notRun: '',
    // NEW. Labels inside a track's card. Aaryaa, 30 November 2026 (Cowork: fellowship tracks).
    labels: { give: 'give to', why: 'why it matters', lookFor: 'builders we look for' },
    list: trackList,
    // Wording approved by Aaryaa, 19 November 2026.
    close:
      'The Foundation would like to create pathways for builders in these tracks to learn entrepreneurship, find a community and receive guided introductions to investors, researchers and operators.',
  },

  get: {
    title: 'the program',
    leadIn: `for ${fig('programWeeks')} weeks, fellows get:`,
    items: [
      {
        label: 'programming',
        text: 'Hands-on entrepreneurship programming built on project-based learning, peer teaching and AI-personalized learning.',
      },
      {
        label: 'cohort',
        // The cohort size is stated on the fellowship page only (Aaryaa, 30 November 2026).
        text: `Other builders to work alongside for the full ${fig('programWeeks')} weeks.`,
      },
      { label: 'stipend and resources', text: `A stipend of up to ${fig('stipend')}, plus access to compute, tools and mentors.` },
      {
        label: 'introductions',
        text: 'Guided introductions to investors, researchers and operators in San Francisco.',
      },
    ],
    close:
      'Fellows can take part in person, remote or hybrid, and they work on areas such as health, climate and the environment, basic services, and education and economic mobility.',
    areas: [
      'health',
      'climate and the environment',
      'basic services',
      'education and economic mobility',
    ],
  },

  cost: {
    title: 'the cost',
    statement: lines.cost,
  },

  lineage: {
    title: 'the team',
    figures: ['houses', 'alumni', 'acceptance'], // keys in figures.json
    // A small line above the 3 figures, saying whose they are (Aaryaa, 30 November 2026).
    source: 'the residency',
    // Approved lineage line with 14 houses. Investor and advisor names appear
    // only in the FAQ answer, never here.
    text: `The Foundation was started by the team behind The Residency, whose ${fig('houses')} houses worldwide have hosted ${said('alumni')} founders and researchers.`,
  },

  report: {
    // No headline here by design: the lead-in introduces the list.
    leadIn: 'success is measured by:',
    items: [
      'Fellows served',
      'Curriculum completed',
      'Skills gained',
      'What fellows go on to do in the 2 years after the program',
    ],
    note: 'The Foundation plans to publish these figures here once the first cohort is under way.',
  },

  give: {
    title: 'donate',
    text: [lines.programmingMoney, lines.firstCohort],
    button: { label: 'donate', href: org.donateUrl },
    more: { label: 'ways to give', slug: 'donate' },
    disclosure: lines.disclosure,
  },

  faq: {
    title: 'questions',
    // ids from faq.donors below
    ids: ['what', 'why', 'deductible', 'where', 'residency', 'who', 'worked', 'when'],
    more: { label: 'all questions', slug: 'faq' },
  },
};

// ---------------------------------------------------------------------------
// Donate
// ---------------------------------------------------------------------------

export const donate = {
  label: 'donate',
  heading: lines.sublineDonate,
  body: [
    'The Residency Foundation gives people with limited financial means the entrepreneurial programming and resources to build solutions to problems facing their communities.',
    'Fellows are selected on need and receive the Foundation’s programming, community and network.',
  ],
  money: lines.programmingMoney,
  levelsLabel: 'ways to give',
  // Gift levels from the 2027 budget. Pending Nick and Nef; shown on the draft site at Aaryaa's word,
  // 30 November 2026. The project grant is left out of the scholarship's description for now, and the
  // stipend gift appears as a sentence with no figure of its own.
  levels: [
    {
      key: 'scholarship',
      label: 'full scholarship',
      amount: fig('scholarship'),
      text: `A full scholarship is expected to fund what 1 fellow receives during the ${fig('programWeeks')}-week program: a stipend and access to compute, tools and mentors, and it can carry your name.`,
    },
    {
      key: 'cohortSponsorship',
      label: 'cohort sponsorship',
      amount: fig('cohortSponsorship'),
      text: `A cohort sponsorship is expected to fund what a full cohort of ${said('cohortSize')} fellows receives during the ${fig('programWeeks')}-week program, and the cohort can carry your name.`,
    },
  ],
  // NEW, on Aaryaa's direction: a smaller gift is described in words, with no second figure beside the stipend.
  partStipend: 'A gift of any amount can also fund part of a fellow’s stipend.',
  // NEW (1 December 2026): the row labels beside the 6 notes on giving, which were a run of paragraphs before.
  // The sentences themselves are unchanged.
  noteLabels: {
    any: 'any amount',
    admin: 'administrative costs',
    tax: 'tax deduction',
    match: 'employer matching',
    daf: 'donor-advised funds',
    larger: 'larger gifts',
  },
  admin: lines.adminCosts,
  button: { label: 'donate', href: org.donateUrl },
  // NEW
  buttonNote: 'The donation form opens in a new tab on HCB, the fiscal sponsorship platform run by Hack Club.',
  // NEW. Uses the optional message field on the HCB donation form.
  // NEW
  larger: 'To talk about a larger gift, write to',
  deductible: lines.deductibleToday,
  match: lines.employerMatch,
  daf: lines.dafGift,
  dafTell: lines.dafTell,
  disclosure: `${lines.disclosure} ${lines.discretion}`,
  when: lines.firstCohort,
};

// ---------------------------------------------------------------------------
// Fellowship
// ---------------------------------------------------------------------------

export const fellowship = {
  label: 'fellowship',
  // NEW
  heading: `Applications are expected to open in ${fig('applicationsOpen')}.`,
  intro: `The fellowship is ${fig('programWeeks')} weeks of entrepreneurial programming for people selected on need.`,
  sections: [
    {
      title: 'the program',
      text: `Fellows get the Foundation’s hands-on entrepreneurship programming, a cohort of builders and a stipend of up to ${fig('stipend')}. Fellows also get access to compute, tools and mentors, and guided introductions to the investors, researchers and operators in San Francisco.`,
    },
    {
      title: 'the cost',
      text: lines.cost,
    },
    {
      title: 'the format',
      text: 'A fellowship can run in person, remote or hybrid, and the Foundation plans to agree on the format with each fellow at selection.',
    },
    {
      title: 'selection',
      text: `The Foundation runs the selection process, which is open and need-based, and it plans to publish the rubric. Each cohort is expected to have ${said('cohortSize')} fellows. ${lines.firstYearPlace}`,
    },
    {
      title: 'after the program',
      text: 'After the program, fellows continue to own their work and can stay connected to their cohort and the wider network. The Foundation plans to follow what they go on to do for 2 years and to include that record in its reports to donors.',
    },
  ],
  form: {
    title: 'interest form',
    // NEW
    intro:
      'Until applications open, this form tells us who you are and what you are building, and we plan to write to you when they do.',
    fields: [
      { id: 'name', label: 'Full name', type: 'text', required: true },
      { id: 'email', label: 'Email', type: 'email', required: true },
      { id: 'country', label: 'Country', type: 'text', required: true },
      { id: 'state', label: 'State, if you are in the United States', type: 'text', required: false },
      { id: 'city', label: 'City or town', type: 'text', required: true },
      {
        id: 'building',
        label:
          'What are you building, or what do you want to build, and what problem in your community does it address?',
        hint: 'You can write up to 600 characters.',
        type: 'textarea',
        maxLength: 600,
        required: true,
      },
      {
        id: 'area',
        label: 'Which area is it in?',
        type: 'select',
        required: true,
        options: [
          'Health',
          'Climate and the environment',
          'Basic services',
          'Education and economic mobility',
          'Something else',
          'Not sure yet',
        ],
      },
      {
        id: 'stage',
        label: 'How far along are you?',
        type: 'select',
        required: true,
        options: ['Not sure yet', 'An idea', 'A prototype', 'People are using it'],
      },
      {
        id: 'now',
        label: 'What do you do now?',
        type: 'select',
        required: true,
        options: ['Studying', 'Working', 'Between jobs', 'Caring for family', 'Something else'],
      },
      {
        id: 'barriers',
        label: `What would make it hard for you to take part in a ${fig('programWeeks')}-week program?`,
        hint: 'Choose any that apply. Your answer helps us design the program and plays no part in selection.',
        type: 'checkboxes',
        required: false,
        options: [
          'Travel costs',
          'Living costs away from home',
          'Time away from paid work',
          'Equipment',
          'Internet access',
          'Caring responsibilities',
          'Something else',
        ],
      },
      {
        id: 'format',
        label: 'Which format would suit you?',
        type: 'select',
        required: false,
        options: ['In person', 'Remote', 'Hybrid', 'Not sure yet'],
      },
      { id: 'link', label: 'A link to something you have made', type: 'url', required: false },
      { id: 'heard', label: 'How did you hear about the Foundation?', type: 'text', required: false },
      {
        id: 'age',
        label: `I am ${fig('minimumAge')} or over.`,
        type: 'checkbox',
        required: true,
      },
      {
        id: 'consent',
        label: 'The Residency Foundation may store this information and email me about the fellowship.',
        type: 'checkbox',
        required: true,
      },
    ],
    submit: 'send',
    // NEW
    thanks: 'Thank you. We plan to write to you when applications open.',
  },
};

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const about = {
  label: 'about',
  heading: lines.missionFirstSentence,
  body: `The Foundation gives people with limited financial means the entrepreneurial programming and resources to build solutions to problems facing their communities. Fellows are selected on need and receive the Foundation’s programming, community and network. ${lines.cost} The first cohort is planned for ${fig('firstCohortDate')}.`,
  governance: {
    title: 'governance',
    items: [
      { label: 'board', text: 'The board is structured so that independent directors hold the majority of seats.' },
      { label: 'selection and programming', text: 'The Foundation chooses its own fellows and runs its own programming.' },
      {
        label: 'dealings',
        // Approved by Aaryaa, 30 November 2026. Replaces "priced at cost", which is ambiguous.
        text: 'When the Foundation uses staff time from The Residency, it plans to repay the cost of that time. The Residency provides its curriculum and its name free of charge. The independent directors approve each arrangement, and the Foundation discloses it.',
      },
    ],
    status: lines.status,
  },
  // Shown low on the about page as a collapsed row. Nowhere else on the site.
  board: {
    // Label changed by Aaryaa on 1 December 2026, when her own role joined the list.
    label: 'board and team',
    people: [
      // Roles given by Aaryaa on 1 December 2026. Each role is the office alone, with no further detail.
      { name: 'Neftalí Vélez', role: 'President' },
      { name: 'Jessica Hansen', role: 'Treasurer' },
      { name: 'Carolena León', role: 'Secretary' },
      // NEW: added on Aaryaa's word of 1 December 2026 that this is her role.
      { name: 'Aaryaa Kamdar', role: 'Head of Programs and Strategy' },
    ],
  },
  contact: { label: 'contact', emails: org.emails },
};

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export const faq = {
  label: 'FAQ',
  heading: 'Questions and answers',
  donorsLabel: 'donors',
  fellowsLabel: 'fellows',
  foundationLabel: 'the foundation',
  donors: [
    {
      id: 'what',
      q: 'What does The Residency Foundation do?',
      a: ['It gives people with limited financial means the entrepreneurial programming and resources to build solutions to problems facing their communities. Fellows are selected on need and receive the Foundation’s programming, community and network.'],
    },
    {
      id: 'why',
      q: 'Why did the team behind The Residency start a nonprofit?',
      a: ['A lot of capable builders cannot afford the programming, community and resources that can help turn an idea into a company. The Foundation is being set up to reach people with limited financial means, with fellows selected on need and programs funded by donations. The Foundation has its own board with an independent majority and runs its own selection and its own programming, and the independent directors approve each arrangement with The Residency.'],
    },
    {
      id: 'deductible',
      q: 'Is my donation tax-deductible?',
      a: ['Yes, the Foundation is fiscally sponsored by The Hack Foundation (d.b.a. Hack Club), a 501(c)(3) nonprofit (EIN 81-2908499), so gifts are tax-deductible to the extent allowed by law. The Foundation is forming its own 501(c)(3).'],
    },
    {
      id: 'match',
      q: 'Can my employer match my gift?',
      a: [lines.employerMatch],
    },
    {
      id: 'daf',
      q: 'Can I give through a donor-advised fund?',
      a: [`${lines.dafGift} ${lines.dafTell.before} ${org.emails[1]} ${lines.dafTell.between} ${org.emails[0]} ${lines.dafTell.after}`],
    },
    {
      id: 'where',
      q: 'Where does my money go?',
      // Edited for the website: the raise total is removed and the gift levels
      // appear on the donate page only.
      a: [`${lines.adminCosts} The fellowship covers the curriculum, the cohort, stipends of up to ${fig('stipend')}, resources such as compute, tools and mentors, and introductions. ${lines.programmingMoney}`],
    },
    {
      id: 'residency',
      q: 'Does any of it go to The Residency?',
      a: ['Donations fund the Foundation’s programming. When the Foundation uses staff time from The Residency, it plans to repay the cost of that time, and The Residency provides its curriculum and its name free of charge. The independent directors approve each arrangement, and the Foundation discloses it in its filings.'],
    },
    {
      id: 'who',
      q: 'Who runs it?',
      // Edited for the website: the President's name appears on the about page only.
      a: ['The Foundation is run by a board on which independent directors hold the majority of seats. The team that built The Residency started the Foundation and supports it, and the Foundation runs its own selection and its own programming.'],
    },
    {
      id: 'worked',
      q: 'How will I know it worked?',
      a: ['The Foundation plans to measure 4 things: fellows served, curriculum completed, skills gained, and what fellows go on to do in the 2 years after the program. It plans to report on each to donors.'],
    },
    {
      id: 'when',
      q: 'When does the first cohort start?',
      a: [`The first cohort is planned for ${fig('firstCohortDate')}, and gifts made now go toward funding it.`],
    },
  ],
  fellows: [
    {
      id: 'get',
      q: 'What do fellows get?',
      a: [`Fellows get the Foundation’s hands-on entrepreneurship programming, a cohort of builders and a stipend of up to ${fig('stipend')}. Fellows also get access to compute, tools and mentors, and guided introductions to the investors, researchers and operators in San Francisco. Fellows can take part in person, remote or hybrid.`],
    },
    {
      id: 'cost',
      q: 'What does it cost?',
      a: [`${lines.cost} The Foundation takes no equity, and fellows retain ownership of what they build.`],
    },
    {
      id: 'move',
      q: 'Do I have to move to San Francisco?',
      a: ['A fellowship can run in person, remote or hybrid, and the Foundation plans to agree on the format with each fellow at selection.'],
    },
    {
      id: 'apply',
      q: 'Who can apply?',
      a: [`Applications are expected to open in ${fig('applicationsOpen')}. The Foundation runs the selection process, which is open and need-based, and it plans to publish the rubric.`, lines.firstYearPlace],
    },
    {
      id: 'after',
      q: 'What happens after the program?',
      a: ['After the program, fellows continue to own their work and can stay connected to their cohort and the wider network. The Foundation plans to follow what they go on to do for 2 years and to include that record in its reports to donors.'],
    },
  ],
  // FAQ page only. Never on the home page.
  foundation: [
    {
      id: 'started',
      // NEW question; the answer is the approved lineage line with 14 houses.
      q: 'Who started the Foundation?',
      a: [`The Foundation was started by the team behind The Residency, whose ${fig('houses')} houses worldwide have hosted ${said('alumni')} founders and researchers who have raised from Sequoia and a16z and built alongside advisors like Sam Altman.`, lines.ownSelection],
    },
    {
      id: 'mission',
      // NEW question; the answer is the filing version of the mission, verbatim.
      q: 'What is the Foundation’s mission?',
      a: [
        'The Residency Foundation enables human potential by educating people with limited financial means to address problems facing their communities.',
        'Through free programs, beginning in the United States, fellows selected by the Foundation through an open, need-based process receive practical skills that higher education rarely provides and few can afford, along with the support needed to take part. Each program includes a structured curriculum built on project-based learning, peer teaching and AI-personalized learning, which trains fellows to research a problem, test an idea and build what addresses it, and helps them develop a purpose they can sustain. Fellows work on problems in areas such as health, climate and the environment, basic services, and education and economic mobility, and owe nothing to the Foundation in return - no equity, no fees, no obligation of any kind. We measure our impact by the number of fellows served, completion of the curriculum, skills gained, and what fellows go on to do in the two years after the program. By building skills and purpose in people who have been priced out, we aim to increase the innovation that improves quality of life for everyone and help more people flourish.',
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Bold phrases
// ---------------------------------------------------------------------------

// Phrases set in bold wherever they appear in a body paragraph, so a reader who skims a page
// still meets the facts. The words of each line stay as they are above; this list only marks them.
// It applies to section paragraphs and to answers. It never applies to headings, statements,
// the disclosure, the footer or the filing mission.
// Chosen by Claude on 1 December 2026 at Aaryaa's request, and approved by her the same day.
// The build stops if a phrase here no longer appears in the copy.
export const emphasis: string[] = [
  // home: the problem, the tracks
  'focus on theory',
  'years and a lot of money',
  'concentrated in a few cities',
  'among the most expensive places to live',
  `${trackList.length} tracks`,
  // fellowship: the facts rows
  `a stipend of up to ${fig('stipend')}`,
  'guided introductions',
  'free for fellows with limited financial means',
  'a fee based on what they can afford',
  'in person, remote or hybrid',
  'open and need-based',
  `${said('cohortSize')} fellows`,
  'based in the United States',
  'continue to own their work',
  'for 2 years',
  // fellowship: why each track matters
  'reach some neighborhoods first',
  'Long waits for care and long drives to reach it',
  'largely concentrated in a few labs and cities',
  'wait longer for help with basic tasks',
  'time and savings',
  // giving to a track
  'funds the same program',
  'naming them in the message field',
  `support all ${trackList.length} tracks`,
  // donate
  'what 1 fellow receives',
  `what a full cohort of ${said('cohortSize')} fellows receives`,
  'A gift of any amount',
  'administrative costs',
  'tax-deductible to the extent allowed by law',
  'The Hack Foundation, EIN 81-2908499',
  'name The Residency Foundation',
  // about and the answers
  'independent directors hold the majority of seats',
  'repay the cost of that time',
  'free of charge',
  'entrepreneurial programming and resources',
  'selected on need',
  'cannot afford the programming, community and resources',
  'its own board with an independent majority',
  `stipends of up to ${fig('stipend')}`,
  `${fig('programming')} toward programming`,
  'Donations fund the Foundation’s programming',
  '4 things',
  'report on each to donors',
  fig('firstCohortDate'),
  'takes no equity',
  fig('applicationsOpen'),
  'the team behind The Residency',
  // added on 1 December 2026 so that every answer carries at least 2 bold phrases; approved by Aaryaa the same day.
  'forming its own 501(c)(3)',
  'The team that built The Residency',
  'gifts made now go toward funding it',
  'agree on the format with each fellow',
  `${fig('houses')} houses worldwide`,
  // privacy
  `age ${fig('minimumAge')} or older`,
  'write to you when applications open',
  'stored in a Google Sheet',
  'does not sell this information',
  'see, correct or delete your information',
];

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export const footer = {
  name: org.name,
  disclosure: `${lines.disclosure} ${lines.discretion}`,
  separate: lines.separate,
  links: [
    { label: 'donate', slug: 'donate' },
    { label: 'fellowship', slug: 'fellowship' },
    { label: 'about', slug: 'about' },
    { label: 'FAQ', slug: 'faq' },
    { label: 'privacy', slug: 'privacy' },
  ],
  contactLabel: 'contact',
  emails: org.emails,
  updates: {
    label: 'updates',
    // NEW
    text: 'The Foundation plans to send news a few times a year.',
    placeholder: 'your email',
    submit: 'sign up',
    // NEW
    consent: 'The Residency Foundation may email me its news.',
  },
  copyright: `© 2026 the residency foundation`,
};
