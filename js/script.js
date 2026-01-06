
const categories = [
  { id: "main", title: "মূলপাতা" },
  { id: "bangladesh", title: "বাংলাদেশ" },
  { id: "politics", title: "রাজনীতি" },
  { id: "world", title: "বিশ্ব" },
  { id: "sports", title: "খেলা" },
  { id: "economics", title: "অর্থনীতি" },
  { id: "health", title: "স্বাস্থ্য" },
];


const news = [
  {
    id: "cx2gnwjegnjt",
    title:
      "লাইভ, ট্রাম্প 'নোবেল শান্তি পুরস্কারের যোগ্য'- বললেন নোবেলজয়ী মাচাদো",

    description:
      "ভেনেজুয়েলার বিরোধী নেত্রী ও নোবেলজয়ী মারিয়া কোরিনা মাচাদো ডোনাল্ড ট্রাম্পের প্রশংসা করে তাকে নোবেল শান্তি পুরস্কারের যোগ্য বলে মন্তব্য করেছেন। ভেনেজুয়েলা পরিস্থিতি নিয়ে সর্বশেষ আপডেট জানতে চোখ রাখুন।",
    time: "৩ ঘন্টা আগে",
    category: "world",
    image: {
      alt: "মারিয়া কোরিনা মাচাদোর পোস্টার নিয়ে দাঁড়িয়ে আছে কিছু মানুষ",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/abd7/live/bca3f240-ead5-11f0-b5f7-49f0357294ff.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/abd7/live/bca3f240-ead5-11f0-b5f7-49f0357294ff.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.137Z",
  },
  {
    id: "cjrz2xeg1x2o",
    title: "ভেনেজুয়েলার পর ট্রাম্পের নজরে থাকতে পারে যে পাঁচ দেশ",

    description:
      "ভেনেজুয়েলায় পদক্ষেপ নেওয়ার পর ডোনাল্ড ট্রাম্প আরও বেশ কিছু দেশের বিরুদ্ধে হুমকি দিয়েছেন। ট্রাম্পের পরবর্তী টার্গেট বা নজরদারিতে থাকতে পারে এমন পাঁচটি দেশের তালিকা ও বিশ্লেষণ নিয়ে এই প্রতিবেদন।",
    time: "এক ঘন্টা আগে",
    category: "world",
    image: {
      alt: "ডোনাল্ড ট্রাম্প কাালো কোট পরে পাশ ফিরে হেঁটে যাচ্ছেন",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/7d42/live/429d1a40-ea2f-11f0-bee8-cb37bc70a803.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/7d42/live/429d1a40-ea2f-11f0-bee8-cb37bc70a803.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.138Z",
  },
  {
    id: "c4gljze2pgvo",
    title:
      "মাদুরোকে যুক্তরাষ্ট্রের যে বন্দিশিবিরে রাখা হয়েছে তা যেন 'পৃথিবীর নরক'",

    description:
      "ভেনেজুয়েলার সাবেক প্রেসিডেন্ট নিকোলাস মাদুরো ও তার স্ত্রীকে যুক্তরাষ্ট্রের একটি অত্যন্ত কুখ্যাত কারাগারে রাখা হয়েছে। ব্রুকলিনের এই বন্দিশিবিরটির অমানবিক পরিবেশের কারণে আইনজীবীরা একে 'পৃথিবীর নরক' বলে অভিহিত করেছেন।",
    time: "৩ ঘন্টা আগে",
    category: "world",
    image: {
      alt: "ব্রুকলিনের এমডিসির সামনে কয়েকজন নিরাপত্তা কর্মী হেঁটে যাচ্ছেন",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/6fd6/live/3bea04c0-ea24-11f0-b67b-690eb873de1b.png.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/6fd6/live/3bea04c0-ea24-11f0-b67b-690eb873de1b.png.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.139Z",
  },
  {
    id: "c0q40v7kpygo",
    title: "'আমি একজন যুদ্ধবন্দি'- আদালতে নাটকীয় শুনানির সময় বললেন মাদুরো",

    description:
      "যুক্তরাষ্ট্রের আদালতে শুনানির সময় নিজেকে 'ভেনেজুয়েলা প্রজাতন্ত্রের প্রেসিডেন্ট' ও 'যুদ্ধবন্দি' হিসেবে দাবি করেছেন নিকোলাস মাদুরো। তিনি বিচারককে জানান, ৩রা জানুয়ারি থেকে তিনি অপহৃত হয়ে সেখানে আছেন।",
    time: "৪ ঘন্টা আগে",
    category: "world",
    image: {
      alt: "শিল্পীর তুলিতে আদালতে নিকোলাস মাদুরো",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/2075/live/88499500-eab1-11f0-a422-4ba8a094a8fa.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/2075/live/88499500-eab1-11f0-a422-4ba8a094a8fa.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.139Z",
  },
  {
    id: "c0lxgky9978o",
    title:
      "খালেদা জিয়া যেভাবে বদলে দিয়েছিলেন রাজনৈতিক নেতার সাজপোশাকের ধারণা",

    description:
      "বিএনপি চেয়ারপার্সন খালেদা জিয়ার আইকনিক শিফন শাড়ি ও সানগ্লাস পরা সাজপোশাক রাজনীতিতে নারীদের স্টাইলে এক নতুন মাত্রা যোগ করেছিল। তার এই স্বতন্ত্র ফ্যাশন স্টেটমেন্ট এবং রাজনৈতিক ব্যক্তিত্ব নিয়ে একটি বিশ্লেষণ।",
    time: "৭ ঘন্টা আগে",
    category: "politics",
    image: {
      alt: "পাশাপাশি খালেদা জিয়ার তিনটি ছবি",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/1662/live/0bdeb150-ea37-11f0-b385-5f48925de19a.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/1662/live/0bdeb150-ea37-11f0-b385-5f48925de19a.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.140Z",
  },
  {
    id: "bangladesh-election-2026-voting-for-the-first-time-all-you-need-to-know",
    title: "প্রথমবার ভোট দিতে যাচ্ছেন: যা জানা প্রয়োজন",

    description:
      "২০২৬ সালের ১২ই ফেব্রুয়ারির সাধারণ নির্বাচনে যারা প্রথমবারের মতো ভোট দেবেন, তাদের জন্য প্রয়োজনীয় সব তথ্য ও নির্দেশিকা। শেখ হাসিনা সরকারের পতনের পর এটিই হতে যাচ্ছে দেশের প্রথম জাতীয় নির্বাচন।",
    time: "",
    category: "bangladesh",
    image: {
      alt: "নির্বাচন নিয়ে ভাবনা",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/a999/live/505857c0-eac1-11f0-b5f7-49f0357294ff.png.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/a999/live/505857c0-eac1-11f0-b5f7-49f0357294ff.png.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.140Z",
  },
  {
    id: "cdre0v0plllo",
    title: "পত্রিকা: 'বিএনপির ৮৩ শতাংশ প্রার্থী কোটিপতি, শতকোটি ৭ জন'",

    description:
      "আসন্ন নির্বাচনে বিএনপি প্রার্থীদের বিশাল অংশের কোটিপতি হওয়া, তারেক রহমানের নির্বাচনী ব্যয় এবং জামায়াতের তহবিল নিয়ে সংবাদপত্রের পর্যালোচনামূলক প্রতিবেদন। এছাড়াও রাজনীতিতে ক্রিকেটার মুস্তাফিজের ইস্যু নিয়ে আলোচনা।",
    time: "৬ ঘন্টা আগে",
    category: "politics",
    image: {
      alt: "পত্রিকা",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/0813/live/909a1df0-eaa8-11f0-8a2a-d1a9417b49ab.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/0813/live/909a1df0-eaa8-11f0-8a2a-d1a9417b49ab.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.141Z",
  },
  {
    id: "cgl89xw0288t",
    title: "ভেনেজুয়েলার প্রেসিডেন্টকে তুলে নেওয়ার ঘটনায় বাংলাদেশের উদ্বেগ",

    description:
      "যুক্তরাষ্ট্র কর্তৃক ভেনেজুয়েলার প্রেসিডেন্টকে আটক ও সামরিক হস্তক্ষেপের ঘটনায় উদ্বেগ প্রকাশ করেছে বাংলাদেশ সরকার। পাশাপাশি, পরবর্তী নির্দেশ না দেওয়া পর্যন্ত বাংলাদেশে আইপিএল সম্প্রচার বন্ধ রাখার সিদ্ধান্ত নেওয়া হয়েছে।",
    time: "",
    category: "bangladesh",
    image: {
      alt: "ভেনেজুয়েলার প্রেসিডেন্ট নিকোলাস মাদুরোর মুক্তির দাবিতে দেশটির রাজধানীতে বিক্ষোভ",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/c0ee/live/c6de7780-ea35-11f0-a422-4ba8a094a8fa.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/c0ee/live/c6de7780-ea35-11f0-a422-4ba8a094a8fa.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.141Z",
  },
  {
    id: "c99kxg34xdxo",
    title:
      "জামায়াত, ইসলামী আন্দোলন, এনসিপি জোটের আসন ভাগাভাগি নিয়ে টানাপোড়েন",

    description:
      "আসন্ন নির্বাচনকে সামনে রেখে ১১ দলীয় জোটের শরিকদের মধ্যে আসন বণ্টন নিয়ে মতবিরোধ দেখা দিয়েছে। জামায়াতে ইসলামী ও ইসলামী আন্দোলনসহ জোটের ভবিষ্যৎ এবং সমঝোতার প্রচেষ্টা নিয়ে রাজনৈতিক বিশ্লেষণ।",
    time: "৫ জানুয়ারি ২০২৬",
    category: "politics",
    image: {
      alt: "ঢাকায় ইসলামী আন্দোলনের সমর্থকদের সমাবেশ",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/a7ab/live/42a054f0-ea37-11f0-a422-4ba8a094a8fa.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/a7ab/live/42a054f0-ea37-11f0-a422-4ba8a094a8fa.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.142Z",
  },
  {
    id: "c4gpg2dlynjo",
    title: "বাংলাদেশের গত ৩৫ বছরের জাতীয় নির্বাচনের ফলাফল এক নজরে",

    description:
      "১৯৯১ সাল থেকে শুরু করে গত ৩৫ বছরে বাংলাদেশে অনুষ্ঠিত আটটি জাতীয় নির্বাচনের ফলাফল ও রাজনৈতিক প্রেক্ষাপটের সংক্ষিপ্ত ইতিহাস।",
    time: "২৯ ডিসেম্বর ২০২৫",
    category: "politics",
    image: {
      alt: "সংসদ ভবন",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/aa2c/live/f63551d0-e4ad-11f0-86bc-7f4eee801597.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/aa2c/live/f63551d0-e4ad-11f0-86bc-7f4eee801597.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.150Z",
  },
  {
    id: "clyw4d28pj0o",
    title:
      "মোস্তাফিজ ইস্যু, বাংলাদেশ-ভারতের রাজনৈতিক টানাপোড়েনের ছায়া যখন ক্রিকেটে",

    description:
      "ক্রিকেটার মোস্তাফিজুর রহমানকে আইপিএল থেকে বাদ দেওয়া এবং পরবর্তীতে ভারতের মাটিতে বিশ্বকাপ বর্জনের হুমকির ঘটনায় বাংলাদেশ ও ভারতের ক্রিকেট সম্পর্কে রাজনৈতিক টানাপোড়েনের প্রভাব।",
    time: "৫ জানুয়ারি ২০২৬",
    category: "sports",
    image: {
      alt: "বিসিবি, মোস্তাফিজুর রহমান ",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/676a/live/d5297db0-ea1e-11f0-a8dc-93c15fe68710.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/676a/live/d5297db0-ea1e-11f0-a8dc-93c15fe68710.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.151Z",
  },
  {
    id: "c07xn9gpnzvo",
    title: "খালেদা-হাসিনার প্রতিদ্বন্দ্বিতার রাজনৈতিক অধ্যায়ের সমাপ্তি",

    description:
      "বাংলাদেশের রাজনীতিতে দীর্ঘ চার দশক ধরে চলা খালেদা জিয়া ও শেখ হাসিনার দ্বৈরথের অবসান। একজনের মৃত্যু এবং অন্যজনের ক্ষমতাচ্যুত হয়ে দেশত্যাগের মাধ্যমে একটি দীর্ঘ রাজনৈতিক অধ্যায়ের সমাপ্তি।",
    time: "২ জানুয়ারি ২০২৬",
    category: "politics",
    image: {
      alt: "সবুজ শাড়ি পরা খালেদা জিয়া ও নীল শাড়ি পরা শেখ হাসিনা পাশপাশি দুটি চেয়ারে বসে একে অন্যের দিকে তাকিয়ে আছেন",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/2cf2/live/1e227e50-e712-11f0-b3f3-41b296f9846e.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/2cf2/live/1e227e50-e712-11f0-b3f3-41b296f9846e.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.151Z",
  },
  {
    id: "cvgj7dk8veko",
    title: "ট্রাম্প কেন ভেনেজুয়েলায় হামলা চালালেন এবং মাদুরোকে 'আটক' করলেন?",

    description:
      "মার্কিন প্রেসিডেন্ট ডোনাল্ড ট্রাম্পের নির্দেশে ভেনেজুয়েলায় সামরিক অভিযান চালিয়ে নিকোলাস মাদুরো ও তার স্ত্রীকে আটক করে যুক্তরাষ্ট্রে নিয়ে আসার পেছনের কারণ ও ট্রাম্পের ভাষ্য।",
    time: "৪ জানুয়ারি ২০২৬",
    category: "world",
    image: {
      alt: "আটকের পর সামাজিক মাধ্যম ট্রুথ স্যোশালে নিকোলাস মাদুরোর এই ছবি প্রকাশ করেন ডোনাল্ড ট্রাম্প ",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/f8a5/live/cab94260-e911-11f0-851e-e9cd8f550a64.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/f8a5/live/cab94260-e911-11f0-851e-e9cd8f550a64.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.152Z",
  },
  {
    id: "c0l9lrjjnero",
    title: "বাংলাদেশে শীতকালে সর্বনিম্ন তাপমাত্রা ছিল কোন কোন বছরে?",

    description:
      "বাংলাদেশে বিভিন্ন সময়ে শীতের তীব্রতা ও সর্বনিম্ন তাপমাত্রার রেকর্ড। ২০১৮ সালে পঞ্চগড়ে দেশের ইতিহাসের সর্বনিম্ন তাপমাত্রা ২.৬ ডিগ্রি সেলসিয়াসে নামার ঘটনাসহ আবহাওয়ার পরিসংখ্যান।",
    time: "৩ জানুয়ারি ২০২৬",
    category: "bangladesh",
    image: {
      alt: "ছবিটি ২০২২ সালের পাঁচই জানুয়ারিতে তোলা, পাবনায় ",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/df6d/live/81911700-e7e2-11f0-b44a-2d5156cff513.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/df6d/live/81911700-e7e2-11f0-b44a-2d5156cff513.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.152Z",
  },
  {
    id: "cqxyj32j71no",
    title:
      "'এটা আমার নতুন অধ্যায়ের সূচনা'- বহিষ্কারের আদেশের পর বললেন রুমিন ফারহানা",

    description:
      "বিএনপি থেকে বহিষ্কৃত হওয়ার পর রুমিন ফারহানা তার প্রতিক্রিয়া ব্যক্ত করেছেন। খালেদা জিয়ার মৃত্যুর দিনে এমন সিদ্ধান্তে তিনি বিস্মিত হলেও একে তার জীবনের 'নতুন অধ্যায়ের সূচনা' হিসেবে অভিহিত করেছেন।",
    time: "৩১ ডিসেম্বর ২০২৫",
    category: "politics",
    image: {
      alt: "রুমিন ফারহানা",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/5dbb/live/3fe99db0-e637-11f0-a8dc-93c15fe68710.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/5dbb/live/3fe99db0-e637-11f0-a8dc-93c15fe68710.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.153Z",
  },
  {
    id: "cn5l5qxp602o",
    title:
      "বিএনপি জামায়াত এনসিপির শীর্ষ নেতারা ঢাকার যে সব আসনে প্রার্থী হয়েছেন",

    description:
      "জাতীয় সংসদ নির্বাচনে ঢাকার গুরুত্বপূর্ণ আসনগুলোতে বিএনপি, জামায়াত ও এনসিপির শীর্ষ নেতাদের মনোনয়ন জমা দেওয়ার তালিকা ও নির্বাচনী প্রস্তুতি।",
    time: "২৯ ডিসেম্বর ২০২৫",
    category: "politics",
    image: {
      alt: "ঢাকার বিভাগীয় কমিশনারের কার্যালয়ে মনোনয়ন জমা দেন বিভিন্ন রাজনৈতিক দল ও স্বতন্ত্র প্রার্থীরা",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/7d84/live/8d02a460-e4cb-11f0-b67b-690eb873de1b.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/7d84/live/8d02a460-e4cb-11f0-b67b-690eb873de1b.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.153Z",
  },
  {
    id: "cgexeqqyjndo",
    title: "জামায়াত-এনসিপির ঐক্যে কার কতটা লাভ হলো",

    description:
      "নির্বাচনী সমঝোতার মাধ্যমে জামায়াত ও এনসিপির মধ্যে আসন বণ্টন ও জোট গঠন প্রক্রিয়া কতটা ফলপ্রসূ হয়েছে এবং এতে কোন দল রাজনৈতিকভাবে বেশি লাভবান হয়েছে, তার বিশ্লেষণ।",
    time: "২৯ ডিসেম্বর ২০২৫",
    category: "politics",
    image: {
      alt: "জামায়াতে ইসলামী ও এনসিপির লোগো",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/a67e/live/c9a50ea0-e4b0-11f0-aae2-2191c0e48a3b.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/a67e/live/c9a50ea0-e4b0-11f0-aae2-2191c0e48a3b.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.154Z",
  },
  {
    id: "cy8j4l9n5jvo",
    title: "ভোট দিলেও গণনা হবে না- বাংলাদেশের নির্বাচনে এই আইন কেন?",

    description:
      "বাংলাদেশের নির্বাচনী আইনে 'টেন্ডার্ড ভোট' বা গণনা না হওয়া ভোটের বিধান সম্পর্কে বিস্তারিত। সাধারণ ভোটারদের অজ্ঞতা এবং এই বিশেষ আইনের প্রয়োগ ও কারণ নিয়ে আলোচনা।",
    time: "২৪ ডিসেম্বর ২০২৫",
    category: "politics",
    image: {
      alt: "একজন নারী ভোটের বাক্সে ব্যালট ফেলছেন, পেছনে দাঁড়িয়ে আছেন আরো একজন নারী ",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/8180/live/fae51970-c7bd-11f0-9fb5-5f3a3703a365.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/8180/live/fae51970-c7bd-11f0-9fb5-5f3a3703a365.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.154Z",
  },
  {
    id: "c1w95v7exdzo",
    title:
      "এই প্রথম নির্বাচনে পোস্টার মানা, প্রার্থীরা আর যা যা করতে পারবেন না",

    description:
      "আসন্ন ত্রয়োদশ জাতীয় সংসদ নির্বাচনে আচরণবিধিতে বড় পরিবর্তন আনা হয়েছে। এবার পোস্টার ব্যবহার নিষিদ্ধ করাসহ প্রার্থীদের প্রচারণায় আর কী কী বিধিনিষেধ থাকছে, তার তালিকা।",
    time: "২৩ ডিসেম্বর ২০২৫",
    category: "politics",
    image: {
      alt: "ত্রয়োদশ জাতীয় নির্বাচন থেকে ভোটের প্রচারণায় ব্যবহার করা যাবে না পোস্টার",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/8677/live/f34487c0-db1b-11f0-94c7-2d2719dc628b.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/8677/live/f34487c0-db1b-11f0-94c7-2d2719dc628b.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.171Z",
  },
  {
    id: "cgez9n1wgrdo",
    title: "ভেনেজুয়েলার তেল চান ট্রাম্প, তার পরিকল্পনা কাজ করবে?",

    description:
      "ভেনিজুয়েলার তেলের ওপর যুক্তরাষ্ট্রের নিয়ন্ত্রণ বা আগ্রহ এবং ট্রাম্পের পরিকল্পনা কতটা সফল হবে তা নিয়ে বিশ্লেষণ।",
    time: "৫ জানুয়ারি ২০২৬",
    category: "economics",
    image: {
      alt: "মার্কিন প্রেসিডেন্ট ডোনাল্ড ট্রাম্প",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/6d5f/live/aa1dd820-e9f4-11f0-a8dc-93c15fe68710.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/6d5f/live/aa1dd820-e9f4-11f0-a8dc-93c15fe68710.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.155Z",
  },
  {
    id: "c70lw1p73yro",
    title:
      "কনডমসহ জন্ম নিয়ন্ত্রণ সামগ্রীতে কর বাড়িয়ে জন্মহার বাড়ানোর উদ্যোগ চীনের",

    description:
      "জন্মহার কমে যাওয়ার সংকটের মুখে কনডমসহ জন্মনিয়ন্ত্রণ সামগ্রীর ওপর কর বাড়িয়ে জনসংখ্যা বাড়ানোর চীনা উদ্যোগ।",
    time: "২ জানুয়ারি ২০২৬",
    category: "economics",
    image: {
      alt: "একটি শিশু চীনের ঐতিহ্যবাহী লাল পোশাক পরে শুয়ে আছে, পাশে লাল রংয়ের ফুল",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/6ab0/live/ffca3ad0-e787-11f0-b67b-690eb873de1b.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/6ab0/live/ffca3ad0-e787-11f0-b67b-690eb873de1b.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.156Z",
  },
  {
    id: "cge5z48z957o",
    title: "পেঁয়াজের দাম দশ দিনেই কেন দ্বিগুণ?",

    description:
      "মাত্র দশ দিনের ব্যবধানে বাজারে পেঁয়াজের দাম দ্বিগুণ হওয়ার কারণ এবং বাজার পরিস্থিতির বিশ্লেষণ।",
    time: "৫ নভেম্বর ২০২৫",
    category: "economics",
    image: {
      alt: "একটি মুদি দোকানে পেঁয়াজ ও আলু পাশাপাশি রাখা। পেছনে অন্যান্য পণ্যের পাশে বসে আছেন দোকানী",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/eb79/live/420ad000-ba45-11f0-97e7-15dab51377c0.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/eb79/live/420ad000-ba45-11f0-97e7-15dab51377c0.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.157Z",
  },
  {
    id: "c3epz2151vgo",
    title: "বিশ্বের বিভিন্ন দেশ কেন রিজার্ভে হাজার-হাজার টন সোনা রাখে?",

    description:
      "অর্থনৈতিক স্থিতিশীলতা ও নিরাপত্তা নিশ্চিত করতে বিশ্বের বিভিন্ন দেশ কেন তাদের রিজার্ভে বিপুল পরিমাণ সোনা মজুদ রাখে তার কারণ।",
    time: "৩০ অক্টোবর ২০২৫",
    category: "economics",
    image: {
      alt: "স্বর্ণের বার ",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/b249/live/fec1c670-b53d-11f0-81e0-a1828a7b4122.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/b249/live/fec1c670-b53d-11f0-81e0-a1828a7b4122.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.158Z",
  },
  {
    id: "c4gp22zx201o",
    title: "খেলাপি ঋণ রেকর্ড ছাড়িয়েছে,পলাতক অনেকে, আদায় হবে কীভাবে?",

    description:
      "ব্যাংক খাতে খেলাপি ঋণের রেকর্ড পরিমাণ বৃদ্ধি এবং পলাতক ঋণখেলাপিদের কাছ থেকে টাকা আদায়ের চ্যালেঞ্জ নিয়ে প্রতিবেদন।",
    time: "২৪ অক্টোবর ২০২৫",
    category: "economics",
    image: {
      alt: "শেখ হাসিনা সরকার ক্ষমতাচ্যুত হওয়ার পর অনেক ব্যবসায়ী গ্রুপের মালিক পলাতক। তাদের খেলাপি ঋণ কীভাবেআদায় করা যাবে সেটা অনিশ্চিত ",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/4e60/live/e0769070-b00f-11f0-8317-a7963fdcfd4f.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/4e60/live/e0769070-b00f-11f0-8317-a7963fdcfd4f.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.159Z",
  },
  {
    id: "c231kzd1xk3o",
    title:
      "ভারত, পাকিস্তান ও নেপালের চেয়ে বাংলাদেশে স্বর্ণের দাম বেশি, এত বাড়ার কারণ কী?",

    description:
      "প্রতিবেশী দেশগুলোর তুলনায় বাংলাদেশে স্বর্ণের অস্বাভাবিক দাম এবং এর পেছনের কারণগুলো নিয়ে আলোচনা।",
    time: "১৬ অক্টোবর ২০২৫",
    category: "economics",
    image: {
      alt: "কতগুলো স্বর্ণের বার",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/0255/live/eef19d40-a9d7-11f0-b142-c350b61cfbce.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/0255/live/eef19d40-a9d7-11f0-b142-c350b61cfbce.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.160Z",
  },
  {
    id: "cj4qrlxwwn4o",
    title:
      "খালেদা জিয়াকে নিয়ে মধ্যরাতে ব্রিফিং, ভোরে দোয়া চাইলেন তারেক রহমান",

    description:
      "বিএনপি চেয়ারপারসন খালেদা জিয়ার শারীরিক অবস্থা নিয়ে চিকিৎসকদের জরুরি ব্রিফিং এবং দলীয় নেতাকর্মীদের কাছে তারেক রহমানের দোয়া চাওয়ার বিস্তারিত।",
    time: "২৮ ডিসেম্বর ২০২৫",
    category: "politics",
    image: {
      alt: "বিএনপি চেয়ারপার্সন খালেদা জিয়া",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/fe44/live/41383a60-e39d-11f0-aae2-2191c0e48a3b.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/fe44/live/41383a60-e39d-11f0-aae2-2191c0e48a3b.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.161Z",
  },
  {
    id: "c0q59k0808qo",
    title:
      "ওজন কমাতে টাইপ-২ ডায়াবেটিসের জন্য তৈরি ওষুধের ব্যবহার; কী বলছেন ভারতীয় বিশেষজ্ঞরা",

    description:
      "টাইপ-২ ডায়াবেটিসের ওষুধ ওজন কমানোর কাজে ব্যবহারের প্রবণতা এবং এর পার্শ্বপ্রতিক্রিয়া নিয়ে ভারতীয় চিকিৎসকদের মতামত।",
    time: "২২ ডিসেম্বর ২০২৫",
    category: "health",
    image: {
      alt: "স্থূলতাজনিত সমস্যা বোঝাতে ব্যবহৃত প্রতীকী ছবি। ",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/bebf/live/f7edd460-dbf3-11f0-a8dc-93c15fe68710.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/bebf/live/f7edd460-dbf3-11f0-a8dc-93c15fe68710.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.162Z",
  },
  {
    id: "cewjzzv4zz0o",
    title:
      "ক্যান্সার আক্রান্ত শিশুদের চিকিৎসায় তহবিল সংগ্রহে প্রতারণা, বিবিসির অনুসন্ধান",

    description:
      "ক্যান্সারাক্রান্ত শিশুদের সাহায্যের নামে অর্থ তুলে প্রতারণার অভিনব সব কৌশল নিয়ে বিবিসির অনুসন্ধানী প্রতিবেদন।",
    time: "১৭ ডিসেম্বর ২০২৫",
    category: "health",
    image: {
      alt: "Ana, Viktoriia, and Khalil - Ana has dark hair and hospital pjs on, Viktoriia is wearing a blue top and holding a teddy bear and Khalil is wearing a red, white and blue top and has a hat on. All of them are smiling.",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/0b73/live/a6481a60-d6a0-11f0-9fb5-5f3a3703a365.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/0b73/live/a6481a60-d6a0-11f0-9fb5-5f3a3703a365.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.163Z",
  },
  {
    id: "cx2540vg5dno",
    title:
      "বিশ্বজুড়ে ছড়িয়ে পড়তে থাকা মারাত্মক ফ্লু থেকে নিজেকে রক্ষা করবেন কীভাবে?",

    description:
      "বিশ্বব্যাপী ছড়িয়ে পড়া নতুন ও মারাত্মক ফ্লু ভাইরাসের সংক্রমণ থেকে বাঁচার উপায় ও সতর্কতামূলক ব্যবস্থা।",
    time: "১২ ডিসেম্বর ২০২৫",
    category: "health",
    image: {
      alt: "অন্ধকার ঘরে একজন ব্যক্তি লেপের নিচে শুয়ে টিস্যুতে নাক ঝাড়ছেন। পাশের টেবিলে এক গ্লাস পানি, থার্মোমিটার এবং ওষুধ রাখা আছে।",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/785e/live/20dc1ab0-d5e8-11f0-ab62-eb598af64ced.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/785e/live/20dc1ab0-d5e8-11f0-ab62-eb598af64ced.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.164Z",
  },
  {
    id: "cgqzl7ply59o",
    title: "দাতার শুক্রাণুতে ক্যান্সারের জিন, ঝুঁকিতে প্রায় ২০০ শিশু",

    description:
      "দাতার শুক্রাণুতে থাকা ক্যান্সারের জিনের কারণে ২০০ শিশুর স্বাস্থ্যঝুঁকিতে পড়ার ঘটনা এবং এ নিয়ে আইনি ও নৈতিক বিতর্ক।",
    time: "১১ ডিসেম্বর ২০২৫",
    category: "health",
    image: {
      alt: "Color light micrograph of a micro-needle (left) about to inject human sperm into a human egg cell being held in place by a pipette . IVF treatment.",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/906d/live/ff8d66c0-d4ed-11f0-8c06-f5d460985095.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/906d/live/ff8d66c0-d4ed-11f0-8c06-f5d460985095.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.165Z",
  },
  {
    id: "c8440dk0llko",
    title: "বয়সের আগেই মাসিক হওয়ার কারণ কী?এটা স্বাভাবিক নাকি সতর্ক সংকেত?",

    description:
      "মেয়েদের স্বাভাবিক বয়সের আগেই মাসিক শুরু হওয়ার কারণ এবং এটি কোনো জটিল রোগের লক্ষণ কি না, সে বিষয়ে বিশেষজ্ঞ পরামর্শ।",
    time: "৯ ডিসেম্বর ২০২৫",
    category: "health",
    image: {
      alt: "কালো ব্যাকগ্রাউন্ডে একটি শিশুর প্রতীকী ছবি",
      srcset: [
        {
          resolution: "base",
          url: "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/8e35/live/0ccf07b0-d4e1-11f0-9fb5-5f3a3703a365.jpg.webp",
        },
        {
          resolution: "800w",
          url: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/8e35/live/0ccf07b0-d4e1-11f0-9fb5-5f3a3703a365.jpg.webp",
        },
      ],
    },
    scrapedAt: "2026-01-06T09:17:10.166Z",
  },
];

const dateEl = document.getElementById("current-date");
const navContainer = document.getElementById("nav-links");
const categoryTitle = document.getElementById("category-title");
const cardContent = document.getElementById("card-content");
const detailsContainer = document.getElementById("news-details-container");


if (dateEl) {
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  dateEl.textContent = formattedDate;
}

const showCategories = () => {
  if (!navContainer) return; 

  navContainer.innerHTML = "";
  const isMobile = window.innerWidth <= 768;

  const visibleCategories = isMobile ? categories.slice(0, 4) : categories;
  const hiddenCategories = isMobile ? categories.slice(4) : [];

  visibleCategories.forEach((cat) => {
    navContainer.innerHTML += `<li id="${cat.id}">${cat.title}</li>`;
  });

  if (hiddenCategories.length > 0) {
    let dropdownHTML = `<ul id="dropdown-menu" class="dropdown-menu">`;
    hiddenCategories.forEach((cat) => {
      dropdownHTML += `<li id="${cat.id}">${cat.title}</li>`;
    });
    dropdownHTML += `</ul>`;

    navContainer.innerHTML += `
        <li id="more-btn" class="more-btn-container">
            আরও ▼
            ${dropdownHTML}
        </li>
    `;
  }
};

if (navContainer) {
  
  showCategories();

  loadNewsByCategory("main");
  const mainLink = document.getElementById("main");
  if(mainLink) mainLink.classList.add("active-category");

  window.addEventListener("resize", () => {
      showCategories();
  });

  navContainer.addEventListener("click", (event) => {
    if (event.target.id === "more-btn" || event.target.parentElement?.id === "more-btn") {
      const dropdown = document.getElementById("dropdown-menu");
      if (dropdown) {
        dropdown.classList.toggle("show");
      }
      return;
    }

    if (event.target.localName === "li") {
      const dropdown = document.getElementById("dropdown-menu");
      
      if (dropdown && dropdown.contains(event.target)) {
         dropdown.classList.remove("show");
      } else if (dropdown && dropdown.classList.contains("show")) {
          dropdown.classList.remove("show");
      }
      const allLi = document.querySelectorAll("#nav-links li");
      allLi.forEach((li) => li.classList.remove("active-category"));
      
      const dropdownLi = document.querySelectorAll(".dropdown-menu li");
      dropdownLi.forEach((li) => li.classList.remove("active-category"));

      const clickedCategory = event.target;
      clickedCategory.classList.add("active-category");

      loadNewsByCategory(clickedCategory.id);
    }
  });
}

function loadNewsByCategory(categoryId) {
  if (!cardContent) return;

  if (categoryId === "main") {
    displayNewsArticles({ categoryName: "মূলপাতা", articles: news });
    return;
  }

  const filteredCategory = news.filter((cat) => cat.category === categoryId);

  const catObj = categories.find(c => c.id === categoryId);
  const catName = catObj ? catObj.title : "";

  displayNewsArticles({
    categoryName: catName,
    articles: filteredCategory,
  });
}

function displayNewsArticles(data) {
  if (!cardContent) return;

  if(categoryTitle) categoryTitle.innerText = data.categoryName;
  cardContent.innerHTML = "";

  const articles = data.articles;

  if (articles.length === 0) {
      cardContent.innerHTML = "<p>এই ক্যাটাগরিতে কোনো খবর নেই।</p>";
      return;
  }

  articles.forEach((article) => {
    let imageUrl = "";
    if (article.image && article.image.srcset) {
        imageUrl = article.image.srcset[0].url;
        const highResImage = article.image.srcset.find((src) => src.resolution === "800w");
        if (highResImage) imageUrl = highResImage.url;
    }

    cardContent.innerHTML += `
      <div class="news-card">
        <div class="news-image">
            <img src="${imageUrl}" alt="${article.title}">
        </div>
        <div class="news-content">
            <h3 class="news-title">
                <a class="news-link" href="details.html?id=${article.id}" style="text-decoration: none; color: inherit;">
                    ${article.title}
                </a>
            </h3>
            <span class="news-time">
                ${article.time ? article.time : "সদ্য আপডেট"}
            </span>
        </div>
      </div>
    `;
  });
}

if (detailsContainer) {
  const params = new URLSearchParams(window.location.search);
  const newsId = params.get("id");

  const singleNews = news.find((item) => item.id == newsId);

  if (singleNews) {
    let imageUrl = "";
    if (singleNews.image && singleNews.image.srcset) {
        imageUrl = singleNews.image.srcset[0].url;
        const highResImage = singleNews.image.srcset.find((src) => src.resolution === "800w");
        if (highResImage) imageUrl = highResImage.url;
    }

    detailsContainer.innerHTML = `
        <div class="news-details-card">
            <h1 style="font-size: 2rem; margin-bottom: 10px;">${singleNews.title}</h1>
            
            <div style="width: 100%; max-height: 500px; overflow: hidden; margin-bottom: 20px;">
                <img src="${imageUrl}" alt="${singleNews.title}" style="width: 100%; height: auto; object-fit: cover;">
            </div>

            <div class="meta-info">
                 প্রকাশিত: ${singleNews.time ? singleNews.time : "অজানা সময়"}
            </div>

            <div class="category-info" style="margin: 10px 0; padding: 5px 10px; background: #e3f2fd; display: inline-block; border-radius: 20px; color: #1565c0; font-weight: bold;">
                বিষয়ে: ${categories.find(c => c.id === singleNews.category)?.title || singleNews.category}
            </div>

            <div class="full-description" style="margin-top: 20px; font-size: 1.1rem; line-height: 1.6;">
                ${singleNews.description}
            </div>
        </div>
    `;
  } else {
    detailsContainer.innerHTML = "<h2>দুঃখিত, খবরটি পাওয়া যায়নি!</h2>";
  }
}