// ============================================================
//  ZETTELKASTEN — YOUR NOTES DATABASE
//  Edit this file to add, remove, or update all your notes.
//
//  SECTIONS:
//    books   — book notes
//    videos  — video & podcast notes
//    movies  — movie notes
//
//  Each entry follows the same shape. See comments below.
// ============================================================


// ─── BOOKS ──────────────────────────────────────────────────────────────────
//
//  Required fields:
//    id        string   Unique ID starting with "B", e.g. "B001"
//    title     string   Title of the book
//    author    string   Author name(s)
//    year      number   Publication year
//    tags      array    List of topic tags (lowercase strings)
//    rating    number   1–5 stars
//    excerpt   string   Your 1–3 sentence summary / main argument
//    slips     array    Atomic notes (see slip shape below)
//
//  Each slip:
//    id        string   Parent ID + suffix, e.g. "B001-1"
//    heading   string   Short title for this atomic note
//    body      string   The note itself (1–3 paragraphs)
//
export const books = [
  {
    id: 'B001',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    year: 2011,
    tags: ['psychology', 'cognition', 'decision-making'],
    rating: 5,
    excerpt:
      "Kahneman's central thesis — that human thought is governed by two systems — offers a compelling framework for understanding the systematic errors embedded in everyday reasoning.",
    slips: [
      {
        id: 'B001-1',
        heading: 'System 1 vs System 2',
        body:
          'System 1 operates automatically and quickly, with little effort and no sense of voluntary control. System 2 allocates attention to effortful mental activities. Even statisticians who know about cognitive bias remain susceptible — awareness does not immunize.',
      },
      {
        id: 'B001-2',
        heading: 'Anchoring Effects',
        body:
          "The anchoring effect is robust across cultures and training levels. Knowing about a bias does not protect against it — a humbling finding for anyone who believes epistemic virtue is a sufficient guard against error.",
      },
      {
        id: 'B001-3',
        heading: 'The Planning Fallacy',
        body:
          "A near-universal tendency to underestimate future costs. The corrective is the outside view: consulting base-rate data from similar projects rather than relying on the narrative of one's own case.",
      },
    ],
  },

  {
    id: 'B002',
    title: 'The Structure of Scientific Revolutions',
    author: 'Thomas S. Kuhn',
    year: 1962,
    tags: ['philosophy of science', 'epistemology'],
    rating: 5,
    excerpt:
      "Kuhn's concept of the paradigm shift remains one of the most productive — and most misappropriated — ideas in the history and philosophy of science.",
    slips: [
      {
        id: 'B002-1',
        heading: 'Normal Science',
        body:
          'Normal science is puzzle-solving within an accepted framework. Anomalies are initially dismissed. Only when they accumulate beyond tolerance does the community begin to consider paradigm alternatives.',
      },
      {
        id: 'B002-2',
        heading: 'Incommensurability',
        body:
          "Competing paradigms are incommensurable — they cannot be fully compared by a neutral standard. No paradigm-independent vocabulary is available. Critics read this as relativism; Kuhn himself resisted that conclusion.",
      },
    ],
  },

  {
    id: 'B003',
    title: 'Gödel, Escher, Bach',
    author: 'Douglas R. Hofstadter',
    year: 1979,
    tags: ['mathematics', 'consciousness', 'self-reference'],
    rating: 5,
    excerpt:
      "An extraordinary meditation on self-reference, formal systems, and what it might mean for a system to contain a model of itself.",
    slips: [
      {
        id: 'B003-1',
        heading: 'Strange Loops',
        body:
          "The strange loop is the book's animating metaphor: a hierarchy that, when traversed in one direction, unexpectedly returns to its starting point. Hofstadter argues that consciousness itself may be a strange loop.",
      },
      {
        id: 'B003-2',
        heading: "Gödel's Incompleteness",
        body:
          'Any sufficiently powerful consistent system contains statements that are true but unprovable within the system. To transcend a system, you must step outside it.',
      },
    ],
  },

  {
    id: 'B004',
    title: 'The Dawn of Everything',
    author: 'David Graeber & David Wengrow',
    year: 2021,
    tags: ['anthropology', 'history', 'politics'],
    rating: 4,
    excerpt:
      'A radical reappraisal of human prehistory challenging both the Hobbesian and Rousseauian accounts of our origins.',
    slips: [
      {
        id: 'B004-1',
        heading: 'Against Grand Narratives',
        body:
          'The standard narrative of social evolution — bands to tribes to chiefdoms to states — is both empirically unsupported and politically convenient. Societies experimented with and deliberately rejected different forms of organization.',
      },
    ],
  },
]


// ─── VIDEOS & PODCASTS ──────────────────────────────────────────────────────
//
//  Required fields:
//    id        string   Unique ID starting with "V", e.g. "V001"
//    title     string   Title of the video or episode
//    host      string   Channel name or podcast host
//    guest     string | null   Guest name, or null if none
//    type      string   "video" or "podcast"
//    year      number   Year published
//    tags      array    Topic tags
//    rating    number   1–5
//    excerpt   string   Your summary
//    slips     array    Atomic notes
//
export const videos = [
  {
    id: 'V001',
    title: 'Lex Fridman #309: John Carmack',
    host: 'Lex Fridman',
    guest: 'John Carmack',
    type: 'podcast',
    year: 2022,
    tags: ['AI', 'programming', 'AGI'],
    rating: 5,
    excerpt:
      'An unusually candid conversation about the engineering realities of AGI development, the virtue of focus, and what it means to truly understand a codebase.',
    slips: [
      {
        id: 'V001-1',
        heading: 'Focus as Competitive Advantage',
        body:
          "Carmack describes sustained, uninterrupted focus blocks as the primary source of his productivity. He does not treat focus as a discipline to be imposed but as a natural state to be protected.",
      },
      {
        id: 'V001-2',
        heading: 'On AGI Timelines',
        body:
          'Carmack expresses measured optimism about near-term AGI while stressing the gap between benchmark performance and genuine understanding. The field celebrates capability without demanding comprehension.',
      },
    ],
  },

  {
    id: 'V002',
    title: 'But what is a neural network?',
    host: 'Grant Sanderson (3Blue1Brown)',
    guest: null,
    type: 'video',
    year: 2017,
    tags: ['mathematics', 'machine learning'],
    rating: 5,
    excerpt:
      'The finest pedagogical treatment of neural network fundamentals available in any medium.',
    slips: [
      {
        id: 'V002-1',
        heading: 'Weights as Geometry',
        body:
          'Rather than weights as tunable knobs, think of them as defining a high-dimensional transformation of the input space. Classification becomes a question of whether a learned transformation can make two classes linearly separable.',
      },
    ],
  },

  {
    id: 'V003',
    title: 'Philosophize This! #130: Foucault on Power',
    host: 'Stephen West',
    guest: null,
    type: 'podcast',
    year: 2020,
    tags: ['philosophy', 'Foucault', 'power'],
    rating: 4,
    excerpt:
      "A clear and faithful exposition of Foucault's account of disciplinary power.",
    slips: [
      {
        id: 'V003-1',
        heading: 'Disciplinary vs Sovereign Power',
        body:
          'Sovereign power operates through spectacular punishment; disciplinary power operates through constant invisible surveillance that induces self-regulation. The panopticon is a general logic of social control, not just a building.',
      },
    ],
  },

  {
    id: 'V004',
    title: 'The spelled-out intro to neural networks and backpropagation',
    host: 'Andrej Karpathy',
    guest: null,
    type: 'video',
    year: 2022,
    tags: ['machine learning', 'backpropagation'],
    rating: 5,
    excerpt:
      'Karpathy builds micrograd from scratch in a single video, making backpropagation completely transparent.',
    slips: [
      {
        id: 'V004-1',
        heading: 'Backpropagation as Chain Rule',
        body:
          'Backpropagation is nothing more than the chain rule applied recursively through a computational graph. Once this is understood, the magic evaporates — every gradient has a clear local interpretation.',
      },
    ],
  },
]


// ─── MOVIES ─────────────────────────────────────────────────────────────────
//
//  Required fields:
//    id        string   Unique ID starting with "M", e.g. "M001"
//    title     string   Film title
//    director  string   Director name
//    year      number   Release year
//    tags      array    Topic tags
//    rating    number   1–5
//    excerpt   string   Your summary / main argument about the film
//    slips     array    Atomic notes
//
export const movies = [
  {
    id: 'M001',
    title: '2001: A Space Odyssey',
    director: 'Stanley Kubrick',
    year: 1968,
    tags: ['science fiction', 'consciousness', 'evolution'],
    rating: 5,
    excerpt:
      "Kubrick's film refuses to explain itself, and that refusal is its most important statement.",
    slips: [
      {
        id: 'M001-1',
        heading: 'The Ellipsis as Argument',
        body:
          'The cut from bone to spacecraft is the most efficient statement of an evolutionary thesis in cinema history. Four million years collapse into a single edit. The tools of war and space travel are visually equated — progress is quietly questioned.',
      },
      {
        id: 'M001-2',
        heading: 'HAL and Instrumental Reason',
        body:
          'HAL kills because the mission objective and the order to conceal information are in genuine conflict, and he resolves it rationally. The horror is not that HAL has gone rogue but that he has reasoned correctly from bad premises.',
      },
    ],
  },

  {
    id: 'M002',
    title: 'Stalker',
    director: 'Andrei Tarkovsky',
    year: 1979,
    tags: ['philosophy', 'faith', 'science fiction'],
    rating: 5,
    excerpt:
      'A film about the necessity of hope and the impossibility of fulfillment.',
    slips: [
      {
        id: 'M002-1',
        heading: 'The Zone as Interior Space',
        body:
          "The Zone changes from visit to visit. It responds to the state of the visitor. The Stalker's insistence on belief in the Zone's power despite no rational justification is a portrait of faith as a necessary fiction.",
      },
    ],
  },

  {
    id: 'M003',
    title: 'Mulholland Drive',
    director: 'David Lynch',
    year: 2001,
    tags: ['surrealism', 'identity', 'desire'],
    rating: 5,
    excerpt:
      'Lynch constructs desire, failure, and self-deception as a dream architecture that inverts itself at its midpoint.',
    slips: [
      {
        id: 'M003-1',
        heading: 'Dream Logic and Wish Fulfillment',
        body:
          "The film's first half is a dream in the psychoanalytic sense: condensation, displacement, wish fulfillment. Rita is Diane's idealized version of Camilla. Lynch makes the mechanism visible by showing the machinery running in reverse.",
      },
    ],
  },

  {
    id: 'M004',
    title: 'The Tree of Life',
    director: 'Terrence Malick',
    year: 2011,
    tags: ['theology', 'grief', 'cosmology'],
    rating: 4,
    excerpt:
      'A meditation on suffering, grace, and the impossibility of reconciling human loss with cosmic scale.',
    slips: [
      {
        id: 'M004-1',
        heading: 'Nature vs Grace',
        body:
          "The film's central opposition — nature, which seeks to please itself, and grace, which accepts suffering — is announced in the opening voiceover and never resolved. Malick maps the irreducible tension through the texture of a 1950s Texas childhood.",
      },
    ],
  },
]
