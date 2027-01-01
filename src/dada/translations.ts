import { Language } from '../config/siteConfig';

export interface LegalSection {
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  afterBullets?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TranslationContent {
  meta: {
    pageTitles: {
      home: string;
      about: string;
      terms: string;
      privacy: string;
      contact: string;
    };
    pageDescriptions: {
      home: string;
      about: string;
      terms: string;
      privacy: string;
      contact: string;
    };
  };
  nav: {
    brandPrimary: string;
    home: string;
    about: string;
    features: string;
    screenshots: string;
    download: string;
    reviews: string;
    developer: string;
    contact: string;
    terms: string;
    privacy: string;
    openMenu: string;
    closeMenu: string;
    switchToDark: string;
    switchToLight: string;
  };
  hero: {
    categoryLine: string;
    title: string;
    subtitleBrand: string;
    tagline: string;
    supportingText: string;
    downloadBtn: string;
    exploreBtn: string;
    demoBtn: string;
    visualCaption: string;
    previewLabel: string;
  };
  aboutGame: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    readFullStory: string;
  };
  features: {
    kicker: string;
    heading: string;
    subheading: string;
    items: {
      id: string;
      index: string;
      title: string;
      description: string;
    }[];
  };
  gameplayDetails: {
    kicker: string;
    heading: string;
    subheading: string;
    mechanicsTitle: string;
    mechanics: {
      id: string;
      title: string;
      description: string;
    }[];
    trapsTitle: string;
    traps: {
      number: string;
      title: string;
      description: string;
    }[];
    tipsTitle: string;
    tips: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  screenshots: {
    kicker: string;
    heading: string;
    subheading: string;
    clickToExpand: string;
    closeLightbox: string;
    prevImage: string;
    nextImage: string;
  };
  demo: {
    kicker: string;
    heading: string;
    subheading: string;
    levelPrefix: string;
    livesLabel: string;
    deathsLabel: string;
    soundOn: string;
    soundOff: string;
    restartLabel: string;
    titleOverlayHeading: string;
    titleOverlayDesc: string;
    startDemoBtn: string;
    controlsHint: string;
    levelNames: [string, string, string];
    trapCaughtToast: string;
    doorRanAwayToast: string;
    levelClearTitle: string;
    levelClearSub: string;
    nextLevelBtn: string;
    victoryTitle: string;
    victorySub: string;
    gameOverTitle: string;
    gameOverSub: string;
    playAgainBtn: string;
    rateAfterDemoBtn: string;
    playStoreSoonHint: string;
  };
  download: {
    kicker: string;
    heading: string;
    subheading: string;
    ctaButton: string;
    playStoreComingSoonEyebrow: string;
    playStoreLabel: string;
    playStoreSoonTag: string;
    playStoreNotice: string;
    unconfiguredNotice: string;
    specs: {
      platformLabel: string;
      platformValue: string;
      versionLabel: string;
      sizeLabel: string;
      compatLabel: string;
    };
    installNote: string;
  };
  developer: {
    kicker: string;
    heading: string;
    name: string;
    role: string;
    highlightLabel: string;
    highlightText: string;
    storyParagraphs: string[];
    processTitle: string;
    processSteps: {
      step: string;
      title: string;
      detail: string;
    }[];
    signature: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  reviews: {
    kicker: string;
    heading: string;
    subheading: string;
    storeBadge: string;
    playStoreComingSoon: string;
    appTitle: string;
    developerBy: string;
    androidFreeTag: string;
    averageOutOfFive: string;
    noRatingsYet: string;
    totalReviewsSuffix: string;
    singleReviewSuffix: string;
    verifiedReviewsNote: string;
    rateThisGameTitle: string;
    rateThisGamePrompt: string;
    tapStarHint: string;
    starDescriptions: [string, string, string, string, string];
    signInWithGoogle: string;
    signingIn: string;
    signOut: string;
    signedInAs: string;
    unverifiedEmailError: string;
    yourReviewBadge: string;
    editingReviewLabel: string;
    displayNameLabel: string;
    displayNamePlaceholder: string;
    commentLabel: string;
    commentPlaceholder: string;
    submitReviewBtn: string;
    updateReviewBtn: string;
    submittingBtn: string;
    editMyReviewBtn: string;
    deleteReviewBtn: string;
    deletingBtn: string;
    adminDeleteBtn: string;
    cancelEditBtn: string;
    filterAll: string;
    sortNewest: string;
    sortHighest: string;
    sortLowest: string;
    loadingReviews: string;
    emptyAllReviews: string;
    emptyFilteredReviews: string;
    loadErrorMsg: string;
    retryBtn: string;
    validationStarRequired: string;
    validationNameRequired: string;
    validationCommentTooLong: string;
    submitSuccessMsg: string;
    updateSuccessMsg: string;
    deleteSuccessMsg: string;
    justNow: string;
    editedLabel: string;
    clearFilterBtn: string;
  };
  aboutPage: {
    kicker: string;
    heading: string;
    subtitle: string;
    introParagraphs: string[];
    sections: {
      title: string;
      body: string[];
      highlights?: {
        title: string;
        description: string;
      }[];
      developerCard?: {
        name: string;
        role: string;
      };
    }[];
    closingTitle: string;
    closingParagraphs: string[];
    closingPunchline: string;
    closingSubline: string;
    developerLinkLabel: string;
    downloadLinkLabel: string;
    backHome: string;
  };
  termsPage: {
    kicker: string;
    heading: string;
    lastUpdatedLabel: string;
    subtitle: string;
    sections: LegalSection[];
    projectNameLabel: string;
    projectNameValue: string;
    developerLabel: string;
    developerValue: string;
    contactButton: string;
  };
  privacyPage: {
    kicker: string;
    heading: string;
    lastUpdatedLabel: string;
    subtitle: string;
    sections: LegalSection[];
    projectNameLabel: string;
    projectNameValue: string;
    developerLabel: string;
    developerValue: string;
    trustStatement: string;
    contactButton: string;
  };
  contactPage: {
    kicker: string;
    heading: string;
    subheading: string;
    developerLabel: string;
    directChannelsTitle: string;
    emailLabel: string;
    emailNotConfigured: string;
    whatsappLabel: string;
    telegramLabel: string;
    formTitle: string;
    formFields: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
    };
    validationError: string;
    integrationRequiredTitle: string;
    integrationRequiredBody: string;
    openMailClientBtn: string;
    sendViaWhatsappBtn: string;
    sendViaTelegramBtn: string;
  };
  footer: {
    gameColumnTitle: string;
    infoColumnTitle: string;
    brandColumnTitle: string;
    tagline: string;
    copyright: string;
    backToTop: string;
    links: {
      home: string;
      aboutGame: string;
      features: string;
      screenshots: string;
      demo: string;
      download: string;
      reviews: string;
      aboutDeveloper: string;
      terms: string;
      privacy: string;
      contact: string;
    };
  };
  floatingChat: {
    label: string;
    ariaLabel: string;
    prefillMessage: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  bn: {
    meta: {
      pageTitles: {
        home: 'বাঁচলে বাপের নাম (Bachle Baper Nam) — অফিশিয়াল ওয়েবসাইট',
        about: 'গেম ও প্রজেক্ট সম্পর্কে — বাঁচলে বাপের নাম',
        terms: 'শর্তাবলী (Terms & Conditions) — বাঁচলে বাপের নাম',
        privacy: 'গোপনীয়তা নীতি (Privacy Policy) — বাঁচলে বাপের নাম',
        contact: 'যোগাযোগ করুন — বাঁচলে বাপের নাম',
      },
      pageDescriptions: {
        home: 'বাঁচলে বাপের নাম (Bachle Baper Nam) — মজার, চ্যালেঞ্জিং ও অপ্রত্যাশিত ট্র্যাপে ভরা স্বাধীন Android গেম। একটি Android ফোন দিয়ে তৈরি করেছেন মোঃ আতিক রহমান।',
        about: 'বাঁচলে বাপের নাম প্রজেক্টের পেছনের গল্প, উদ্দেশ্য এবং স্বাধীন ডেভেলপার মোঃ আতিক রহমান সম্পর্কে বিস্তারিত জানুন।',
        terms: 'বাঁচলে বাপের নাম (Bachle Baper Nam) ওয়েবসাইট এবং Android গেম ব্যবহারের শর্তাবলী।',
        privacy: 'বাঁচলে বাপের নাম ওয়েবসাইট ও গেমের স্বচ্ছ গোপনীয়তা নীতি (Privacy Policy)।',
        contact: 'বাঁচলে বাপের নাম গেমের ডেভেলপার মোঃ আতিক রহমান-এর সাথে যোগাযোগ করুন।',
      },
    },
    nav: {
      brandPrimary: 'বাঁচলে বাপের নাম',
      home: 'হোম',
      about: 'সম্পর্কে',
      features: 'বৈশিষ্ট্য',
      screenshots: 'স্ক্রিনশট',
      download: 'ডাউনলোড',
      reviews: 'রেটিং',
      developer: 'ডেভেলপার',
      contact: 'যোগাযোগ',
      terms: 'শর্তাবলী',
      privacy: 'গোপনীয়তা',
      openMenu: 'মেনু খুলুন',
      closeMenu: 'মেনু বন্ধ করুন',
      switchToDark: 'ডার্ক মোড চালু করুন',
      switchToLight: 'লাইট মোড চালু করুন',
    },
    hero: {
      categoryLine: 'Android ট্র্যাপ / ট্রল / প্ল্যাটফর্মার গেম',
      title: 'বাঁচলে বাপের নাম',
      subtitleBrand: 'BACHLE BAPER NAM',
      tagline: 'একটা ভুল, আর সব শেষ!',
      supportingText: 'তুমি কি পারবে সব ট্র্যাপ পেরিয়ে শেষ পর্যন্ত টিকে থাকতে?',
      downloadBtn: 'গেম ডাউনলোড করুন',
      exploreBtn: 'গেমটি ঘুরে দেখুন',
      demoBtn: 'লাইভ ডেমো খেলুন',
      visualCaption: 'অফিশিয়াল গেম আইকন ও সরাসরি ইন-গেম প্রিভিউ',
      previewLabel: 'ইন-গেম স্ক্রিন প্রিভিউ',
    },
    aboutGame: {
      kicker: 'গেম পরিচিতি',
      heading: 'গেমটি সম্পর্কে',
      paragraphs: [
        'বাঁচলে বাপের নাম একটি মজার, চ্যালেঞ্জিং এবং অপ্রত্যাশিত ট্র্যাপে ভরা Android গেম। এখানে প্রতিটি লেভেলে অপেক্ষা করছে নতুন চ্যালেঞ্জ, অদ্ভুত ফাঁদ এবং এমন কিছু মুহূর্ত, যা তোমাকে বারবার অবাক করবে।',
        'এই গেমে শুধু দ্রুত খেললেই হবে না, দরকার ধৈর্য, বুদ্ধি এবং সঠিক সময়ে সঠিক সিদ্ধান্ত নেওয়ার ক্ষমতা।',
        'তুমি কি সব বাধা পেরিয়ে শেষ পর্যন্ত টিকে থাকতে পারবে? নাকি প্রতিটি লেভেলে ট্র্যাপের শিকার হবে?',
      ],
      readFullStory: 'প্রজেক্টের পুরো গল্প পড়ুন',
    },
    features: {
      kicker: 'গেমের মূল দিক',
      heading: 'কী থাকছে গেমটিতে',
      subheading: 'প্রতিটি লেভেল সাজানো হয়েছে ধৈর্য, উপস্থিত বুদ্ধি এবং সঠিক সময়ের পরীক্ষার ওপর ভিত্তি করে।',
      items: [
        {
          id: 'deadly-traps',
          index: '০১.',
          title: 'মরণফাঁদ (Deadly Traps)',
          description: 'প্রতিটি পদক্ষেপে লুকিয়ে আছে অপ্রত্যাশিত স্পাইক, ধসে পড়া প্ল্যাটফর্ম আর হঠাৎ হাজির হওয়া বিপদ।',
        },
        {
          id: 'challenging-levels',
          index: '০২.',
          title: 'চ্যালেঞ্জিং লেভেল (Challenging Levels)',
          description: 'সহজ শুরু থেকে কঠিন পর্যায়ে পৌঁছানোর পথে প্রতিটি ধাপ আপনার মনোযোগ ও টাইমিং যাচাই করবে।',
        },
        {
          id: 'mind-games',
          index: '০৩.',
          title: 'বুদ্ধির খেলা (Mind Games)',
          description: 'শুধু দৌড়ে বা লাফ দিয়ে নয়, সামনে এগোতে হলে ফাঁদের ধরন বুঝে কৌশলী সিদ্ধান্ত নিতে হবে।',
        },
        {
          id: 'unexpected-trolls',
          index: '০৪.',
          title: 'অপ্রত্যাশিত ট্রল (Unexpected Trolls)',
          description: 'যখনই মনে হবে পথ একদম নিরাপদ, ঠিক তখনই এমন এক চমক আসবে যা আপনাকে নতুন করে ভাবতে বাধ্য করবে।',
        },
      ],
    },
    gameplayDetails: {
      kicker: 'গেমপ্লের গভীরতা',
      heading: 'কন্ট্রোল, ফাঁদ ও টিকে থাকার কৌশল',
      subheading: 'গেমের ভেতরের মূল মেকানিক্স, বিভিন্ন ধরনের বাধা এবং লেভেল পার হওয়ার জরুরি পরামর্শ।',
      mechanicsTitle: 'ইন-গেম কন্ট্রোল ও ইন্টারফেস',
      mechanics: [
        {
          id: 'touch-controls',
          title: 'সহজ টাচ কন্ট্রোল (বাঁ, ডান ও লাফ)',
          description: 'স্ক্রিনের নিচে থাকা বাম, ডান ও জাম্প বাটনের মাধ্যমে নিখুঁতভাবে চরিত্র নিয়ন্ত্রণ করা যায়।',
        },
        {
          id: 'life-death-hud',
          title: '১০ হেলথ ও মোট মৃত্যুর হিসাব',
          description: 'প্রতিটি লেভেলে আপনার হেলথ (১০/১০) ও মোট মৃত্যুর সংখ্যা সরাসরি স্ক্রিনে দেখা যায়—প্রতিটি ভুলই নতুন শিক্ষা।',
        },
        {
          id: 'bangla-voice',
          title: 'বাংলা ভয়েস ও সাউন্ড কন্ট্রোল',
          description: 'মূল মেনু থেকেই গেমের বাংলা ভয়েস ও সাউন্ড ইফেক্ট ইচ্ছেমতো চালু বা বন্ধ করার সুবিধা রয়েছে।',
        },
        {
          id: 'level-select',
          title: 'লেভেল সিলেক্ট ও রিস্টার্ট',
          description: 'আগের অতিক্রম করা লেভেলে ফিরে যাওয়া অথবা দ্রুত রিস্টার্ট বাটন চেপে নতুন করে চেষ্টা করার সহজ ব্যবস্থা।',
        },
      ],
      trapsTitle: 'যে ধরনের ফাঁদ সামনে পড়বে',
      traps: [
        {
          number: '০১.',
          title: 'ঝুলন্ত ও পতনশীল স্পাইক ব্লক',
          description: 'মাথার ওপর ঝুলে থাকা কাঁটাযুক্ত ব্লক হঠাৎ নিচে নেমে আসতে পারে—নিচ দিয়ে যাওয়ার আগে মুহূর্তের সময় বুঝে নিন।',
        },
        {
          number: '০২.',
          title: 'লাল লেজার ও দেয়াল বাধা',
          description: 'পথ আটকে থাকা লাল লেজার বা উঁচু বাধা পেরোতে সঠিক দূরত্ব থেকে লাফের টাইমিং ঠিক রাখতে হবে।',
        },
        {
          number: '০৩.',
          title: 'গোপন গর্ত ও বিভ্রান্তিকর প্ল্যাটফর্ম',
          description: 'কিছু ফাঁক বা প্ল্যাটফর্ম দেখতে সহজ মনে হলেও এক মুহূর্তের অসতর্কতায় নিচে পড়ে যাওয়ার ঝুঁকি থাকে।',
        },
        {
          number: '০৪.',
          title: 'ধোঁকা দেওয়া নিরাপদ পথ',
          description: 'যে জায়গাকে নিরাপদ ভেবে দৌড়ে যাবেন, ঠিক সেখানেই অপেক্ষা করতে পারে অপ্রত্যাশিত ট্রল।',
        },
      ],
      tipsTitle: 'টিকে থাকার ৩টি কার্যকর কৌশল',
      tips: [
        {
          number: '০১.',
          title: 'তাড়াহুড়ো না করে আগে পর্যবেক্ষণ করুন',
          description: 'নতুন লেভেলে ঢুকেই দৌড় দেবেন না। সামনের ব্লক, লেজার বা প্ল্যাটফর্মের নড়াচড়া এক নজর দেখে নিন।',
        },
        {
          number: '০২.',
          title: 'প্রতিটি ব্যর্থতা থেকে ফাঁদের অবস্থান মনে রাখুন',
          description: 'এই গেমে হেরে যাওয়া স্বাভাবিক; প্রতিটি ভুল আপনাকে জানিয়ে দেয় পরের ধাপে ঠিক কোথায় সতর্ক হতে হবে।',
        },
        {
          number: '০৩.',
          title: 'লাফের আগে সঠিক অবস্থান ঠিক করুন',
          description: 'ছোট প্ল্যাটফর্ম ও গর্তের কিনারায় পৌঁছে ছোট ও নিয়ন্ত্রিত পদক্ষেপ নিলে অপ্রত্যাশিত পতন এড়ানো সহজ হয়।',
        },
      ],
    },
    screenshots: {
      kicker: 'গেমপ্লে গ্যালারি',
      heading: 'গেমপ্লে স্ক্রিনশট',
      subheading: 'গেমের ভেতরের পরিবেশ, লেভেল ডিজাইন ও মেনু ইন্টারফেসের আসল স্ক্রিনশট। ছবিতে ক্লিক করে বড় করে দেখুন।',
      clickToExpand: 'বড় করে দেখুন',
      closeLightbox: 'বন্ধ করুন',
      prevImage: 'আগের ছবি',
      nextImage: 'পরের ছবি',
    },
    demo: {
      kicker: 'ইন্টার‍্যাক্টিভ ওয়েব প্রিভিউ',
      heading: 'ব্রাউজারেই মিনি ডেমো খেলুন',
      subheading:
        'ডাউনলোড ছাড়াই সরাসরি ওয়েবসাইটে ‘বাঁচলে বাপের নাম’ গেমের অপ্রত্যাশিত ট্র্যাপ ও কন্ট্রোলের স্বাদ নিন।',
      levelPrefix: 'লেভেল',
      livesLabel: 'লাইফ',
      deathsLabel: 'মৃত্যু',
      soundOn: 'সাউন্ড চালু',
      soundOff: 'সাউন্ড বন্ধ',
      restartLabel: 'রিস্টার্ট',
      titleOverlayHeading: 'বাঁচলে বাপের নাম — মিনি ডেমো',
      titleOverlayDesc:
        '৩টি মজার ট্র্যাপ লেভেল পার হয়ে সবুজ দরজায় পৌঁছান। সতর্ক থাকুন—নিরাপদ পথও আপনাকে ধোঁকা দিতে পারে!',
      startDemoBtn: 'ডেমো শুরু করুন',
      controlsHint: 'মোবাইলে নিচের বাটন অথবা পিসিতে Arrow / WASD / Space ব্যবহার করুন',
      levelNames: [
        'নিরাপদ পথের ধোঁকা',
        'ঝুলন্ত কাঁটা ও লেজার',
        'শেষ চমক',
      ],
      trapCaughtToast: 'ধরা খেয়েছেন! সাবধানে এগোন!',
      doorRanAwayToast: 'দরজা পালিয়েছে! পেছনে দেখুন!',
      levelClearTitle: 'লেভেল সম্পন্ন!',
      levelClearSub: 'দারুণ খেলেছেন! পরের লেভেলে আরও নতুন ফাঁদ অপেক্ষা করছে।',
      nextLevelBtn: 'পরের লেভেল',
      victoryTitle: 'অভিনন্দন! সব ডেমো লেভেল জয় করেছেন!',
      victorySub: 'আসল Android গেমে এমন আরও ৩০+ চ্যালেঞ্জিং লেভেল ও বাংলা ভয়েস অপেক্ষা করছে।',
      gameOverTitle: 'সব লাইফ শেষ!',
      gameOverSub: 'হাল ছাড়বেন না—ফাঁদগুলো চিনে ফেলেছেন, এবার সহজেই জিততে পারবেন!',
      playAgainBtn: 'আবার খেলুন',
      rateAfterDemoBtn: 'গেমটি রেট করুন',
      playStoreSoonHint: 'মূল Android গেম শীঘ্রই Google Play Store-এ আসছে!',
    },
    download: {
      kicker: 'অফিশিয়াল APK রিলিজ',
      heading: 'চ্যালেঞ্জ নিতে প্রস্তুত?',
      subheading: 'আপনার Android ডিভাইসে গেমটি ইনস্টল করে প্রতিটি ফাঁদ অতিক্রম করার লড়াইয়ে নামুন।',
      ctaButton: 'APK ডাউনলোড করুন',
      playStoreComingSoonEyebrow: 'শীঘ্রই আসছে',
      playStoreLabel: 'Google Play',
      playStoreSoonTag: 'Coming Soon',
      playStoreNotice:
        'গেমটি Google Play Store-এ প্রকাশের প্রস্তুতি চলছে। প্লে স্টোরে লাইভ হওয়ার সাথে সাথেই এখানে সরাসরি ডাউনলোড লিংক যুক্ত করা হবে।',
      unconfiguredNotice:
        'ডাউনলোড লিংক এখনো পাবলিকভাবে কনফিগার করা হয়নি। রিলিজের পর `src/config/siteConfig.ts` ফাইলে ডিরেক্ট APK লিংক যুক্ত করা হবে। আপডেটের জন্য ডেভেলপারের সাথে যোগাযোগ করতে পারেন।',
      specs: {
        platformLabel: 'প্ল্যাটফর্ম',
        platformValue: 'Android',
        versionLabel: 'সংস্করণ',
        sizeLabel: 'APK সাইজ',
        compatLabel: 'কম্প্যাটিবিলিটি',
      },
      installNote:
        'নোট: ডাউনলোড শেষে APK ফাইলটি ওপেন করে ইনস্টল করুন (প্রয়োজনে ব্রাউজার বা ফাইল ম্যানেজারের জন্য 'Install unknown apps' অনুমতি দিন)।',
    },
    developer: {
      kicker: 'ডেভেলপার পরিচিতি',
      heading: 'একটি ফোন, অসংখ্য স্বপ্ন।',
      name: 'মোঃ আতিক রহমান',
      role: 'গেম ডেভেলপার ও নির্মাতা',
      highlightLabel: 'স্মার্টফোন-ভিত্তিক যাত্রা',
      highlightText:
        'কোনো দামি পিসি বা বড় স্টুডিও ছাড়াই, শুরু থেকে শেষ পর্যন্ত পুরো গেমটি তৈরি করা হয়েছে শুধুমাত্র একটি Android স্মার্টফোন ব্যবহার করে।',
      storyParagraphs: [
        'আমি মোঃ আতিক রহমান। একজন শিক্ষার্থী, স্বপ্ন দেখতে ভালোবাসি এবং নতুন কিছু তৈরি করার প্রতি আমার সবসময়ই আলাদা আগ্রহ রয়েছে।',
        '‘বাঁচলে বাপের নাম’ শুধু একটি গেম নয়, এটি আমার নিজের চেষ্টা, আগ্রহ এবং স্বপ্নের একটি ছোট্ট বাস্তব রূপ।',
        'আমার কাছে কোনো বড় স্টুডিও নেই, নেই উন্নত কম্পিউটার বা দামি ডেভেলপমেন্ট সেটআপ। আমার পুরো কাজের সঙ্গী ছিল একটি Android ফোন।',
        'পড়াশোনা এবং অন্যান্য কাজের ব্যস্ততার মধ্যেও, কাজের ফাঁকে ফাঁকে, অবসর সময়ে নিজের ফোন দিয়েই গেমটি তৈরি করার চেষ্টা করেছি।',
        'কখনো নতুন কিছু শিখেছি, কখনো ভুল করেছি, আবার সেই ভুল থেকে শিখে সামনে এগিয়েছি। পুরো যাত্রাটি সহজ ছিল না। সীমিত সুযোগ-সুবিধার মধ্যেও নিজের চিন্তা ও পরিশ্রম দিয়ে একটি গেম তৈরি করার চেষ্টা করেছি।',
        'হয়তো এটি কোনো বড় গেম স্টুডিওর তৈরি গেম নয়। কিন্তু এর পেছনে রয়েছে একজন সাধারণ মানুষের অসাধারণ কিছু করার ইচ্ছা।',
        'আমার বিশ্বাস, বড় কিছু শুরু করতে সবসময় বড় আয়োজনের প্রয়োজন হয় না। প্রয়োজন ইচ্ছা, ধৈর্য এবং চেষ্টা।',
        '‘বাঁচলে বাপের নাম’ আমার সেই ছোট্ট স্বপ্নের একটি অংশ।',
        'যারা গেমটি খেলবেন, মতামত জানাবেন এবং আমার এই যাত্রায় পাশে থাকবেন, সবার প্রতি আন্তরিক কৃতজ্ঞতা।',
      ],
      processTitle: 'একটি ফোনে যেভাবে গড়ে উঠেছে প্রজেক্টটি',
      processSteps: [
        {
          step: 'ধাপ ০১',
          title: 'ভাবনা ও ফাঁদের পরিকল্পনা',
          detail: 'প্রতিটি লেভেলে খেলোয়াড়কে কীভাবে চমকে দেওয়া যায়—তার আইডিয়া তৈরি করা হয়েছে বাস্তব খেলার অভিজ্ঞতা ভেবে।',
        },
        {
          step: 'ধাপ ০২',
          title: 'ফোনেই ডিজাইন ও কোডিং',
          detail: 'পড়াশোনার ফাঁকে অবসর সময়ে শুধুমাত্র একটি Android ফোন ব্যবহার করেই গেমের ইন্টারফেস, লেভেল ও লজিক সাজানো হয়েছে।',
        },
        {
          step: 'ধাপ ০৩',
          title: 'বারবার খেলা ও ভুল সংশোধন',
          detail: 'নিজেই প্রতিটি লেভেল খেলে কঠিনতা, কন্ট্রোল ও ফাঁদের টাইমিং পরীক্ষা করে ক্রমাগত উন্নতি করা হয়েছে।',
        },
        {
          step: 'ধাপ ০৪',
          title: 'বাংলা অভিজ্ঞতা ও প্রকাশের প্রস্তুতি',
          detail: 'বাংলা ভাষা ও ভয়েসের ছোঁয়া যুক্ত করে গেমটিকে সবার জন্য উপভোগ্য করার প্রচেষ্টা চলছে।',
        },
      ],
      signature: 'Created with passion by Md. Atik Rahman.',
    },
    faq: {
      kicker: 'সচরাচর জিজ্ঞাসা',
      heading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন ও উত্তর',
      subheading:
        '‘বাঁচলে বাপের নাম’ গেম সম্পর্কে আপনাদের সাধারণ কিছু প্রশ্নের উত্তর নিচে দেওয়া হলো। নতুন তথ্য ও আপডেট যুক্ত হলে এই অংশটি হালনাগাদ করা হবে।',
      items: [
        {
          question: '১. ‘বাঁচলে বাপের নাম’ কী ধরনের গেম?',
          answer:
            '‘বাঁচলে বাপের নাম’ একটি মজার ও চ্যালেঞ্জিং Android ট্র্যাপ গেম। এখানে খেলোয়াড়কে বিভিন্ন বাধা, অপ্রত্যাশিত ফাঁদ এবং কঠিন পরিস্থিতি পার করে সামনে এগিয়ে যেতে হবে। প্রতিটি পদক্ষেপে থাকতে পারে নতুন চমক, অপ্রত্যাশিত বিপদ এবং মজার অভিজ্ঞতা!',
        },
        {
          question: '২. গেমটি কি বিনামূল্যে খেলা যাবে?',
          answer:
            'হ্যাঁ! ‘বাঁচলে বাপের নাম’ গেমটি সম্পূর্ণ বিনামূল্যে খেলা যাবে। গেমটি ডাউনলোড ও উপভোগ করার জন্য কোনো টাকা দিতে হবে না। আমাদের লক্ষ্য হলো সবার জন্য বিনোদনমূলক একটি গেমিং অভিজ্ঞতা তৈরি করা।',
        },
        {
          question: '৩. গেমটি কীভাবে ডাউনলোড করব?',
          answer:
            '‘বাঁচলে বাপের নাম’ খুব শীঘ্রই অফিশিয়াল Google Play Store-এ প্রকাশিত হতে যাচ্ছে! এছাড়া রিলিজের পর আমাদের অফিসিয়াল ওয়েবসাইটের Download Game সেকশন থেকেও ডাউনলোড বাটনের মাধ্যমে APK ফাইলটি সংগ্রহ করতে পারবেন।\n\nনিরাপত্তার জন্য সব সময় আমাদের অফিসিয়াল ওয়েবসাইট অথবা আসন্ন Google Play Store লিংক ব্যবহার করুন।',
        },
        {
          question: '৪. APK ফাইলটি কীভাবে ইনস্টল করব?',
          answer:
            'প্রথমে ডাউনলোড করা APK ফাইলটি আপনার Android ফোনে খুঁজে বের করুন। এরপর ফাইলটিতে ক্লিক করে ইনস্টলেশন প্রক্রিয়া অনুসরণ করুন। প্রয়োজনে ফোনের সেটিংস থেকে সংশ্লিষ্ট ব্রাউজার বা ফাইল ম্যানেজারের জন্য APK ইনস্টলেশনের অনুমতি দিতে হতে পারে। ইনস্টলেশন শেষ হলে গেমটি ওপেন করে খেলতে পারবেন।',
        },
        {
          question: '৫. গেমটি খেলতে কি ইন্টারনেট সংযোগ প্রয়োজন?',
          answer:
            'হ্যাঁ! গেমটির বর্তমান সংস্করণ খেলতে সক্রিয় ইন্টারনেট সংযোগ প্রয়োজন। তাই গেমটি উপভোগ করার সময় আপনার ফোনে ইন্টারনেট চালু রাখতে হবে।\n\nতবে ভবিষ্যতে গেমটিকে আরও উন্নত করার পরিকল্পনার অংশ হিসেবে অফলাইনে খেলার সুবিধাও যুক্ত করার চেষ্টা চলছে। আশা করছি, পরবর্তী কোনো আপডেটে ইন্টারনেট সংযোগ ছাড়াই গেমটি খেলার সুযোগ তৈরি করতে পারব।\n\nআপনাদের ভালোবাসা ও সহযোগিতাই আমাদের এগিয়ে যাওয়ার অনুপ্রেরণা। ❤️',
        },
        {
          question: '৬. ভবিষ্যতে কি আরও নতুন লেভেল যুক্ত হবে?',
          answer:
            'অবশ্যই! ভবিষ্যতে গেমটিকে আরও আকর্ষণীয় করার পরিকল্পনা রয়েছে। খেলোয়াড়দের মতামত ও পরামর্শ বিবেচনা করে নতুন লেভেল, চ্যালেঞ্জ এবং মজার ট্র্যাপ যুক্ত করার চেষ্টা করা হবে। গেমটির উন্নয়ন ও নতুন আপডেট সম্পর্কে জানতে আমাদের ওয়েবসাইটে নজর রাখুন।',
        },
        {
          question: '৭. এই গেমটি কে তৈরি করেছেন?',
          answer:
            '‘বাঁচলে বাপের নাম’ গেমটি তৈরি করেছেন মোঃ আতিক রহমান (Md. Atik Rahman)।\n\nকোনো বড় স্টুডিও, ব্যয়বহুল কম্পিউটার বা পেশাদার ডেভেলপমেন্ট টিম ছাড়াই, শুধুমাত্র একটি Android স্মার্টফোন ব্যবহার করে নিজের আগ্রহ, সময় ও পরিশ্রম দিয়ে গেমটি তৈরি করেছেন তিনি।\n\nসীমিত সুযোগ-সুবিধা নিয়ে নিজের স্বপ্নকে বাস্তবে রূপ দেওয়ার এটি একটি ছোট্ট প্রচেষ্টা।\nএকটি ফোন, অসংখ্য স্বপ্ন।',
        },
      ],
    },
    reviews: {
      kicker: 'প্লে স্টোর রেটিং সিস্টেম',
      heading: 'রেটিং ও প্লেয়ার রিভিউ',
      subheading:
        'গেমটি খেলে কেমন লাগল তা স্টার রেটিং ও মতামতের মাধ্যমে জানান। আপনার প্রতিটি রিভিউ গেমটিকে আরও উন্নত করতে সাহায্য করবে।',
      storeBadge: 'অফিশিয়াল স্টোর রেটিং',
      playStoreComingSoon: 'Google Play Store · Coming Soon',
      appTitle: 'বাঁচলে বাপের নাম (Bachle Baper Nam)',
      developerBy: 'ডেভেলপার: মোঃ আতিক রহমান',
      androidFreeTag: 'Android · সম্পূর্ণ ফ্রি',
      averageOutOfFive: '৫ এর মধ্যে',
      noRatingsYet: 'এখনো কোনো রেটিং নেই',
      totalReviewsSuffix: 'টি রিভিউ',
      singleReviewSuffix: 'টি রিভিউ',
      verifiedReviewsNote: 'Google অ্যাকাউন্ট দিয়ে যাচাইকৃত প্লেয়ার রিভিউ',
      rateThisGameTitle: 'এই গেমটি রেট করুন',
      rateThisGamePrompt: 'অন্যদের সাথে আপনার খেলার অভিজ্ঞতা শেয়ার করুন',
      tapStarHint: 'রেটিং দিতে নিচের যেকোনো স্টারে ট্যাপ করুন',
      starDescriptions: [
        'একদম ভালো লাগেনি',
        'মোটামুটি লেগেছে',
        'ভালো লেগেছে',
        'দারুণ গেম!',
        'অসাধারণ! মাস্টারপিস!',
      ],
      signInWithGoogle: 'রেটিং দিতে Google দিয়ে লগইন করুন',
      signingIn: 'লগইন হচ্ছে...',
      signOut: 'লগআউট',
      signedInAs: 'লগইন করা হয়েছে:',
      unverifiedEmailError: 'রিভিউ দেওয়ার জন্য যাচাইকৃত ইমেইলসহ Google অ্যাকাউন্ট প্রয়োজন।',
      yourReviewBadge: 'আপনার রিভিউ',
      editingReviewLabel: 'আপনার রিভিউ এডিট করছেন',
      displayNameLabel: 'আপনার নাম (পাবলিক)',
      displayNamePlaceholder: 'আপনার নাম লিখুন',
      commentLabel: 'আপনার অভিজ্ঞতা লিখুন (ঐচ্ছিক)',
      commentPlaceholder: 'গেমটির কোন লেভেল বা ট্র্যাপ আপনার সবচেয়ে বেশি ভালো লেগেছে বা কোথায় চ্যালেঞ্জিং মনে হয়েছে তা লিখুন...',
      submitReviewBtn: 'রিভিউ প্রকাশ করুন',
      updateReviewBtn: 'রিভিউ আপডেট করুন',
      submittingBtn: 'সংরক্ষণ হচ্ছে...',
      editMyReviewBtn: 'এডিট করুন',
      deleteReviewBtn: 'মুছে ফেলুন',
      deletingBtn: 'মুছে ফেলা হচ্ছে...',
      adminDeleteBtn: 'মডারেশন: মুছুন',
      cancelEditBtn: 'বাতিল করুন',
      filterAll: 'সবগুলো',
      sortNewest: 'সর্বশেষ',
      sortHighest: 'সর্বোচ্চ রেটিং',
      sortLowest: 'সর্বনিম্ন রেটিং',
      loadingReviews: 'রিভিউ লোড হচ্ছে...',
      emptyAllReviews: 'এখনো কোনো রিভিউ জমা পড়েনি। প্রথম প্লেয়ার হিসেবে আপনার রেটিং দিন!',
      emptyFilteredReviews: 'এই স্টার ক্যাটাগরিতে এখনো কোনো রিভিউ নেই।',
      loadErrorMsg: 'রিভিউগুলো লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
      retryBtn: 'আবার চেষ্টা করুন',
      validationStarRequired: 'অনুগ্রহ করে ১ থেকে ৫ স্টারের মধ্যে একটি রেটিং নির্বাচন করুন।',
      validationNameRequired: 'অনুগ্রহ করে আপনার নাম লিখুন (সর্বোচ্চ ৬০ অক্ষর)।',
      validationCommentTooLong: 'রিভিউ বার্তা সর্বোচ্চ ৫০০ অক্ষরের মধ্যে রাখুন।',
      submitSuccessMsg: 'ধন্যবাদ! আপনার রেটিং ও রিভিউ সফলভাবে প্রকাশ করা হয়েছে।',
      updateSuccessMsg: 'আপনার রিভিউ সফলভাবে আপডেট করা হয়েছে।',
      deleteSuccessMsg: 'রিভিউটি মুছে ফেলা হয়েছে।',
      justNow: 'এইমাত্র',
      editedLabel: 'সম্পাদিত',
      clearFilterBtn: 'সব রিভিউ দেখুন',
    },
    aboutPage: {
      kicker: 'বিস্তারিত পরিচিতি',
      heading: 'বাঁচলে বাপের নাম',
      subtitle: 'একটি গেম, অসংখ্য চ্যালেঞ্জ, আর টিকে থাকার লড়াই!',
      introParagraphs: [
        'বাঁচলে বাপের নাম (Bachle Baper Nam) একটি মজাদার, চ্যালেঞ্জিং এবং অপ্রত্যাশিত ট্র্যাপে ভরা Android গেম। এখানে প্রতিটি লেভেলে তোমার জন্য অপেক্ষা করছে নতুন নতুন বাধা, লুকানো ফাঁদ, কঠিন পরিস্থিতি এবং এমন কিছু অপ্রত্যাশিত চমক, যা তোমার গেম খেলার অভিজ্ঞতাকে করে তুলবে আরও উত্তেজনাপূর্ণ।',
        'এই গেমে শুধু সামনে এগিয়ে গেলেই হবে না, প্রতিটি পদক্ষেপ নিতে হবে ভেবেচিন্তে। কারণ যে পথটিকে নিরাপদ মনে হচ্ছে, সেটিই হয়তো তোমার জন্য পরবর্তী বিপদ হয়ে দাঁড়াবে। কখনো একটি সাধারণ প্ল্যাটফর্ম, কখনো একটি দরজা, আবার কখনো একটি নিরীহ জায়গার আড়ালেও লুকিয়ে থাকতে পারে বিপজ্জনক ট্র্যাপ।',
        'এখানে তোমার প্রতিপক্ষ শুধু বাধা নয়, বরং তোমার নিজের অসতর্কতা, তাড়াহুড়ো এবং ভুল সিদ্ধান্তও।',
      ],
      sections: [
        {
          title: 'গেমটির বিশেষত্ব',
          body: [
            'বাঁচলে বাপের নাম এমন একটি গেম, যেখানে প্রতিটি লেভেল তোমাকে নতুনভাবে ভাবতে বাধ্য করবে। গেমের বিভিন্ন পর্যায়ে অপেক্ষা করবে ভিন্ন ধরনের চ্যালেঞ্জ, অপ্রত্যাশিত ট্র্যাপ এবং মজার পরিস্থিতি।',
          ],
          highlights: [
            {
              title: 'অপ্রত্যাশিত ট্র্যাপ',
              description: 'যেকোনো মুহূর্তে সামনে আসতে পারে এমন ফাঁদ, যা তোমার পরিকল্পনা বদলে দিতে পারে।',
            },
            {
              title: 'কঠিন লেভেল',
              description: 'ধীরে ধীরে বাড়তে থাকা চ্যালেঞ্জের মধ্য দিয়ে নিজের দক্ষতা যাচাই করার সুযোগ।',
            },
            {
              title: 'বুদ্ধির পরীক্ষা',
              description: 'কখন এগোতে হবে, কখন অপেক্ষা করতে হবে এবং কীভাবে বাধা অতিক্রম করতে হবে, তা বুঝে সিদ্ধান্ত নিতে হবে।',
            },
            {
              title: 'ট্রল ও সারপ্রাইজ',
              description: 'এমন কিছু অপ্রত্যাশিত মুহূর্ত, যা তোমাকে অবাক করার পাশাপাশি হাসাতেও পারে!',
            },
          ],
        },
        {
          title: 'আমাদের লক্ষ্য',
          body: [
            'আমাদের লক্ষ্য হলো খেলোয়াড়দের জন্য এমন একটি গেমিং অভিজ্ঞতা তৈরি করা, যেখানে বিনোদনের পাশাপাশি থাকবে চ্যালেঞ্জ, উত্তেজনা এবং নতুন কিছু আবিষ্কারের আনন্দ।',
            'আমরা চাই, খেলোয়াড়রা প্রতিটি লেভেলে নতুন অভিজ্ঞতা অর্জন করুক, নিজেদের ভুল থেকে শিখুক এবং বারবার চেষ্টা করার মাধ্যমে সামনে এগিয়ে যাক।',
          ],
        },
        {
          title: 'ডেভেলপার পরিচিতি',
          developerCard: {
            name: 'মোঃ আতিক রহমান (Md. Atik Rahman)',
            role: 'Independent Game Developer & Creator',
          },
          body: [
            'বাঁচলে বাপের নাম গেমটির পেছনে রয়েছেন মোঃ আতিক রহমান। তিনি একজন শিক্ষার্থী, যিনি প্রযুক্তি, সৃজনশীলতা এবং নতুন কিছু তৈরি করার প্রতি আগ্রহ থেকে নিজের একটি গেম তৈরির স্বপ্ন দেখেছেন।',
            'তার কাছে ছিল না কোনো বড় গেম ডেভেলপমেন্ট স্টুডিও, ছিল না উন্নত কম্পিউটার কিংবা দামি ডেভেলপমেন্ট সরঞ্জাম। ছিল শুধু একটি Android স্মার্টফোন, নিজের কিছু চিন্তাভাবনা এবং নতুন কিছু তৈরি করার প্রবল ইচ্ছা।',
            'পড়াশোনা ও অন্যান্য কাজের ব্যস্ততার পাশাপাশি, কাজের ফাঁকে ফাঁকে এবং অবসর সময়ে নিজের সেই ছোট্ট ফোনটিকেই ডেভেলপমেন্টের প্রধান মাধ্যম হিসেবে ব্যবহার করে তিনি এই গেম তৈরির কাজ শুরু করেন।',
            'পুরো যাত্রাটি সহজ ছিল না। সীমিত সুযোগ-সুবিধার মধ্যে নতুন নতুন বিষয় শেখা, বিভিন্ন সমস্যার সমাধান খোঁজা, ভুল থেকে শিক্ষা নেওয়া এবং নিজের চিন্তাগুলোকে বাস্তবে রূপ দেওয়ার চেষ্টা করতে হয়েছে।',
            'কখনো কোনো কাজ করতে বেশি সময় লেগেছে, কখনো নতুন সমস্যার মুখোমুখি হতে হয়েছে। তবুও নিজের সামর্থ্য অনুযায়ী চেষ্টা চালিয়ে গেছেন।',
            'এই গেমটি কোনো বড় প্রতিষ্ঠানের বিশাল বাজেটের প্রজেক্ট নয়। এটি একজন সাধারণ শিক্ষার্থীর নিজের উদ্যোগে, সীমিত সুযোগের মধ্যে কিছু তৈরি করার প্রচেষ্টার একটি অংশ।',
            'আতিক রহমান বিশ্বাস করেন, নতুন কিছু শুরু করার জন্য সবসময় বড় আয়োজন বা দামি সরঞ্জামের প্রয়োজন হয় না। প্রয়োজন একটি ভালো ধারণা, শেখার আগ্রহ, ধৈর্য এবং নিজের স্বপ্নের পেছনে লেগে থাকার মানসিকতা।',
            'একটি ফোন দিয়ে শুরু হওয়া এই ছোট্ট উদ্যোগই হলো বাঁচলে বাপের নাম।',
          ],
        },
        {
          title: 'আমাদের ভবিষ্যৎ পরিকল্পনা',
          body: [
            'বাঁচলে বাপের নামকে আরও উন্নত এবং আকর্ষণীয় একটি গেম হিসেবে গড়ে তোলার ইচ্ছা রয়েছে। খেলোয়াড়দের মতামত, পরামর্শ এবং অভিজ্ঞতাকে গুরুত্ব দিয়ে ভবিষ্যতে নতুন লেভেল, নতুন চ্যালেঞ্জ এবং বিভিন্ন উন্নয়ন যুক্ত করার পরিকল্পনা রয়েছে।',
            'এই যাত্রায় প্রতিটি খেলোয়াড়ের মতামত আমাদের কাছে গুরুত্বপূর্ণ।',
          ],
        },
      ],
      closingTitle: 'শেষ কথা',
      closingParagraphs: [
        'গেমটি খেলুন, নিজের দক্ষতা যাচাই করুন এবং দেখুন আপনি কতদূর যেতে পারেন।',
        'মনে রাখবেন, এখানে প্রতিটি পদক্ষেপ গুরুত্বপূর্ণ, প্রতিটি লেভেল একটি নতুন পরীক্ষা এবং প্রতিটি ট্র্যাপ হতে পারে নতুন চমক!',
      ],
      closingPunchline: 'বাঁচলে বাপের নাম!',
      closingSubline: 'পারলে বেঁচে দেখাও!',
      developerLinkLabel: 'হোম পেজে ডেভেলপার সেকশন দেখুন',
      downloadLinkLabel: 'ডাউনলোড সেকশনে যান',
      backHome: 'হোম পেজে ফিরে যান',
    },
    termsPage: {
      kicker: 'আইনি নির্দেশিকা',
      heading: 'শর্তাবলি ও ব্যবহারের নিয়মাবলি',
      lastUpdatedLabel: 'সর্বশেষ হালনাগাদ:',
      subtitle: 'বাঁচলে বাপের নাম (Bachle Baper Nam)',
      sections: [
        {
          number: '১.',
          title: 'ভূমিকা',
          paragraphs: [
            'বাঁচলে বাপের নাম গেম এবং এর অফিসিয়াল ওয়েবসাইটে আপনাকে স্বাগতম। এই গেমটি তৈরি করেছেন মোঃ আতিক রহমান।',
            'এই শর্তাবলিতে আমাদের গেম ও ওয়েবসাইট ব্যবহারের নিয়ম, ব্যবহারকারীদের দায়িত্ব এবং সংশ্লিষ্ট বিষয়গুলো ব্যাখ্যা করা হয়েছে।',
            'আমাদের গেম বা ওয়েবসাইট ব্যবহার করার মাধ্যমে আপনি এই শর্তাবলিতে সম্মতি প্রদান করছেন। আপনি যদি কোনো শর্তের সঙ্গে একমত না হন, তাহলে গেম বা ওয়েবসাইট ব্যবহার করা থেকে বিরত থাকুন।',
          ],
        },
        {
          number: '২.',
          title: 'গেম সম্পর্কে',
          paragraphs: [
            'বাঁচলে বাপের নাম একটি Android-ভিত্তিক ট্র্যাপ ও চ্যালেঞ্জিং গেম। এখানে খেলোয়াড়দের বিভিন্ন বাধা, অপ্রত্যাশিত পরিস্থিতি এবং কঠিন চ্যালেঞ্জের মুখোমুখি হতে হয়।',
            'গেমটির মূল উদ্দেশ্য হলো খেলোয়াড়দের জন্য একটি মজাদার ও চ্যালেঞ্জিং গেমিং অভিজ্ঞতা তৈরি করা।',
            'গেমের বিভিন্ন ফিচার, লেভেল ও অন্যান্য বিষয় ভবিষ্যতে পরিবর্তন, সংযোজন বা উন্নত করা হতে পারে।',
          ],
        },
        {
          number: '৩.',
          title: 'ব্যবহারের যোগ্যতা',
          paragraphs: ['গেমটি ব্যবহার করার মাধ্যমে আপনি নিশ্চিত করছেন যে:'],
          bullets: [
            'আপনি গেমটি ব্যবহারের জন্য প্রযোজ্য আইনগত শর্ত পূরণ করছেন।',
            'গেমটি নিজের দায়িত্বে ব্যবহার করছেন।',
            'গেম ব্যবহারের ক্ষেত্রে প্রযোজ্য আইন ও নিয়ম মেনে চলবেন।',
            'অন্য কোনো ব্যক্তি বা প্রতিষ্ঠানের অধিকার ক্ষুণ্ণ করবেন না।',
          ],
          afterBullets: [
            'অপ্রাপ্তবয়স্ক ব্যবহারকারীদের ক্ষেত্রে অভিভাবকের তত্ত্বাবধানে গেম ব্যবহার করার পরামর্শ দেওয়া হচ্ছে।',
          ],
        },
        {
          number: '৪.',
          title: 'গ্রহণযোগ্য ব্যবহার',
          paragraphs: [
            'গেম ও ওয়েবসাইট ব্যবহারের সময় ব্যবহারকারীদের কিছু নিয়ম মেনে চলতে হবে। আপনি যা করতে পারবেন না:',
          ],
          bullets: [
            'গেমের কোড বা সিস্টেমে অননুমোদিত পরিবর্তন করা।',
            'গেম হ্যাক, ক্র্যাক বা অননুমোদিতভাবে পরিবর্তিত সংস্করণ তৈরি বা বিতরণ করা।',
            'গেমের নিরাপত্তা বা কার্যকারিতা নষ্ট করার চেষ্টা করা।',
            'ভাইরাস, ক্ষতিকর কোড বা অন্য কোনো ক্ষতিকর উপাদান ছড়ানো।',
            'অনুমতি ছাড়া গেমের নাম, লোগো বা অন্যান্য কনটেন্ট বাণিজ্যিকভাবে ব্যবহার করা।',
            'অন্য ব্যবহারকারীদের ক্ষতি করে এমন কোনো কার্যক্রম পরিচালনা করা।',
          ],
        },
        {
          number: '৫.',
          title: 'মেধাস্বত্ব ও কপিরাইট',
          paragraphs: [
            'বাঁচলে বাপের নাম গেমের নাম, ব্র্যান্ডিং, লোগো, ডিজাইন, গ্রাফিক্স, গেমের নিজস্ব কনটেন্ট, লেখা এবং অন্যান্য সৃজনশীল উপাদান সংশ্লিষ্ট অধিকার দ্বারা সুরক্ষিত হতে পারে।',
            'ডেভেলপারের পূর্বানুমতি ছাড়া এসব উপাদান কপি, পুনঃপ্রকাশ, পরিবর্তন, বিক্রি বা বাণিজ্যিক উদ্দেশ্যে ব্যবহার করা যাবে না।',
            'তবে প্রযোজ্য আইন অনুযায়ী অনুমোদিত ব্যক্তিগত ব্যবহার বা অন্যান্য বৈধ ব্যবহারের অধিকার অক্ষুণ্ণ থাকবে।',
          ],
        },
        {
          number: '৬.',
          title: 'গেম ডাউনলোড ও ইনস্টলেশন',
          paragraphs: [
            'গেম ডাউনলোড করার ক্ষেত্রে ব্যবহারকারীদের অফিসিয়াল ওয়েবসাইট বা অনুমোদিত ডাউনলোড লিংক ব্যবহার করার পরামর্শ দেওয়া হচ্ছে।',
            'অননুমোদিত উৎস থেকে APK ডাউনলোড করলে নিরাপত্তা ও কার্যকারিতা-সংক্রান্ত ঝুঁকি থাকতে পারে।',
            'APK ইনস্টল করার আগে ব্যবহারকারীকে নিজের ডিভাইসের নিরাপত্তা সেটিংস এবং ইনস্টলেশন অনুমতি সম্পর্কে সচেতন থাকতে হবে।',
          ],
        },
        {
          number: '৭.',
          title: 'আপডেট ও পরিবর্তন',
          paragraphs: [
            'গেমের উন্নয়ন ও ব্যবহারকারীদের অভিজ্ঞতা আরও ভালো করার জন্য ভবিষ্যতে নতুন লেভেল, ফিচার, ডিজাইন বা অন্যান্য পরিবর্তন যুক্ত করা হতে পারে।',
            'প্রয়োজনে কোনো ফিচার পরিবর্তন, সীমিত বা বন্ধ করার অধিকার ডেভেলপার সংরক্ষণ করেন।',
            'সব আপডেট সব ডিভাইসে একইভাবে কাজ করবে—এমন নিশ্চয়তা দেওয়া হচ্ছে না।',
          ],
        },
        {
          number: '৮.',
          title: 'তৃতীয় পক্ষের সেবা',
          paragraphs: [
            'গেম বা ওয়েবসাইটে ভবিষ্যতে বিজ্ঞাপন, অ্যানালিটিক্স, হোস্টিং, ডাউনলোড বা অন্যান্য তৃতীয় পক্ষের সেবা যুক্ত হতে পারে।',
            'এসব সেবার নিজস্ব শর্তাবলি ও গোপনীয়তা নীতিমালা থাকতে পারে। ব্যবহারকারীদের সংশ্লিষ্ট সেবা ব্যবহারের আগে সেগুলো পড়ে নেওয়ার পরামর্শ দেওয়া হচ্ছে।',
            'তৃতীয় পক্ষের সেবার কার্যক্রমের ওপর ডেভেলপারের সরাসরি নিয়ন্ত্রণ নাও থাকতে পারে।',
          ],
        },
        {
          number: '৯.',
          title: 'সেবার প্রাপ্যতা',
          paragraphs: [
            'গেম বা ওয়েবসাইট সব সময় নিরবচ্ছিন্নভাবে কাজ করবে, এমন নিশ্চয়তা দেওয়া সম্ভব নয়।',
            'সার্ভার, হোস্টিং, প্রযুক্তিগত সমস্যা, রক্ষণাবেক্ষণ, ইন্টারনেট সংযোগ বা অন্যান্য অনিবার্য কারণে সাময়িকভাবে সেবা বন্ধ বা সীমিত হতে পারে।',
            'এ ধরনের পরিস্থিতিতে ব্যবহারকারীদের ধৈর্য ধরার অনুরোধ জানানো হচ্ছে।',
          ],
        },
        {
          number: '১০.',
          title: 'দায়বদ্ধতার সীমাবদ্ধতা',
          paragraphs: [
            'গেমটি বিনোদনের উদ্দেশ্যে তৈরি করা হয়েছে। গেম ব্যবহারের ফলে ডিভাইসের কোনো সমস্যা, ডেটা হারানো, ডাউনলোডজনিত ঝুঁকি বা তৃতীয় পক্ষের সেবার কারণে কোনো ক্ষতি হলে প্রযোজ্য আইন অনুযায়ী দায়বদ্ধতা নির্ধারিত হবে।',
            'গেমটি নিজের দায়িত্বে ব্যবহার করুন এবং ডিভাইসের গুরুত্বপূর্ণ তথ্যের ব্যাকআপ রাখুন।',
            'এই শর্তাবলির কোনো কিছুই প্রযোজ্য আইন অনুযায়ী বাদ দেওয়া যায় না এমন অধিকার বা দায়বদ্ধতা বাতিল করে না।',
          ],
        },
        {
          number: '১১.',
          title: 'শর্তাবলির পরিবর্তন',
          paragraphs: [
            'প্রয়োজন অনুযায়ী যেকোনো সময় এই শর্তাবলি পরিবর্তন বা হালনাগাদ করা হতে পারে।',
            'পরিবর্তিত শর্তাবলি এই পেজে প্রকাশ করা হবে এবং সর্বশেষ হালনাগাদের তারিখ সংশোধন করা হবে।',
            'পরিবর্তনের পর গেম বা ওয়েবসাইট ব্যবহার অব্যাহত রাখলে সংশোধিত শর্তাবলি প্রযোজ্য হবে, যেখানে আইন অনুযায়ী এমন সম্মতি গ্রহণযোগ্য।',
          ],
        },
        {
          number: '১২.',
          title: 'যোগাযোগ',
          paragraphs: [
            'এই শর্তাবলি সম্পর্কে কোনো প্রশ্ন, মতামত বা অভিযোগ থাকলে আমাদের সঙ্গে যোগাযোগ করুন।',
          ],
        },
      ],
      projectNameLabel: 'প্রকল্পের নাম:',
      projectNameValue: 'বাঁচলে বাপের নাম',
      developerLabel: 'ডেভেলপার:',
      developerValue: 'মোঃ আতিক রহমান',
      contactButton: 'যোগাযোগ পেজে যান',
    },
    privacyPage: {
      kicker: 'তথ্য সুরক্ষা নীতি',
      heading: 'গোপনীয়তা নীতিমালা',
      lastUpdatedLabel: 'সর্বশেষ হালনাগাদ:',
      subtitle: 'বাঁচলে বাপের নাম (Bachle Baper Nam)',
      sections: [
        {
          number: '১.',
          title: 'ভূমিকা',
          paragraphs: [
            'বাঁচলে বাপের নাম গেম এবং এর অফিসিয়াল ওয়েবসাইটে আপনাকে স্বাগতম। গেমটি তৈরি করেছেন মোঃ আতিক রহমান।',
            'আপনার ব্যক্তিগত গোপনীয়তা আমাদের কাছে অত্যন্ত গুরুত্বপূর্ণ। এই গোপনীয়তা নীতিমালায় আমাদের ওয়েবসাইট ও অ্যান্ড্রয়েড গেম ব্যবহারের সময় কী ধরনের তথ্য সংগ্রহ করা হতে পারে, সেই তথ্য কীভাবে ব্যবহার করা হতে পারে এবং কীভাবে সুরক্ষিত রাখার চেষ্টা করা হয়, তা বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।',
            'আমাদের ওয়েবসাইট বা গেম ব্যবহার করার আগে অনুগ্রহ করে এই নীতিমালাটি পড়ুন।',
          ],
        },
        {
          number: '২.',
          title: 'কী ধরনের তথ্য সংগ্রহ করা হতে পারে?',
          paragraphs: [
            'ওয়েবসাইট ও গেমের বিভিন্ন সুবিধা এবং সংযুক্ত সেবার ওপর নির্ভর করে কিছু তথ্য সংগ্রহ করা হতে পারে। যেমন:',
          ],
          bullets: [
            'ডিভাইস সম্পর্কিত সাধারণ তথ্য।',
            'মোবাইল বা কম্পিউটারের অপারেটিং সিস্টেমের তথ্য।',
            'ব্রাউজার সম্পর্কিত তথ্য।',
            'ওয়েবসাইট ব্যবহারের সাধারণ তথ্য।',
            'যোগাযোগের ফর্ম বা ইমেইলের মাধ্যমে স্বেচ্ছায় প্রদান করা তথ্য।',
            'প্রযুক্তিগত সমস্যা শনাক্ত ও সমাধানের জন্য প্রয়োজনীয় তথ্য।',
          ],
          afterBullets: [
            'কোনো নির্দিষ্ট সুবিধার জন্য প্রয়োজন না হলে আমরা ইচ্ছাকৃতভাবে সংবেদনশীল ব্যক্তিগত তথ্য সংগ্রহ করার উদ্দেশ্য রাখি না।',
          ],
        },
        {
          number: '৩.',
          title: 'সংগৃহীত তথ্য কীভাবে ব্যবহার করা হতে পারে?',
          paragraphs: [
            'যেসব তথ্য সংগ্রহ করা হয়, সেগুলো প্রয়োজন অনুযায়ী নিম্নলিখিত কাজে ব্যবহার করা হতে পারে:',
          ],
          bullets: [
            'গেম ও ওয়েবসাইটের কার্যকারিতা উন্নত করা।',
            'গেমের বিভিন্ন প্রযুক্তিগত সমস্যা শনাক্ত ও সমাধান করা।',
            'ব্যবহারকারীদের প্রশ্ন ও মতামতের উত্তর দেওয়া।',
            'ওয়েবসাইটের নিরাপত্তা বজায় রাখা।',
            'ব্যবহারকারীদের অভিজ্ঞতা আরও ভালো করা।',
            'গেমের কার্যকারিতা ও ব্যবহার সম্পর্কে সাধারণ ধারণা নেওয়া।',
          ],
          afterBullets: [
            'ব্যক্তিগত তথ্য ব্যবহারের ক্ষেত্রে সংশ্লিষ্ট উদ্দেশ্য এবং প্রযোজ্য আইন অনুসরণ করার চেষ্টা করা হবে।',
          ],
        },
        {
          number: '৪.',
          title: 'কুকিজ ও অনুরূপ প্রযুক্তি',
          paragraphs: [
            'ওয়েবসাইটের কার্যকারিতা, ব্যবহারকারীর পছন্দ সংরক্ষণ, পরিসংখ্যান বিশ্লেষণ অথবা অন্যান্য সংযুক্ত সেবার প্রয়োজনে কুকিজ বা অনুরূপ প্রযুক্তি ব্যবহার করা হতে পারে।',
            'তৃতীয় পক্ষের কোনো সেবা যুক্ত থাকলে তারাও নিজস্ব নীতিমালা অনুযায়ী কুকিজ বা অনুরূপ প্রযুক্তি ব্যবহার করতে পারে।',
            'ব্যবহারকারীরা চাইলে নিজেদের ব্রাউজারের সেটিংস থেকে কুকিজ নিয়ন্ত্রণ বা বন্ধ করতে পারবেন। তবে কিছু ক্ষেত্রে কুকিজ বন্ধ করলে ওয়েবসাইটের নির্দিষ্ট সুবিধা ব্যবহারে সমস্যা হতে পারে।',
          ],
        },
        {
          number: '৫.',
          title: 'তৃতীয় পক্ষের সেবা',
          paragraphs: [
            'ভবিষ্যতে আমাদের ওয়েবসাইট বা গেমে বিভিন্ন তৃতীয় পক্ষের সেবা যুক্ত হতে পারে। উদাহরণস্বরূপ:',
          ],
          bullets: [
            'বিজ্ঞাপন প্রদর্শনকারী প্রতিষ্ঠান।',
            'ব্যবহার বিশ্লেষণকারী সেবা।',
            'ওয়েবসাইট হোস্টিং সেবা।',
            'ফাইল সংরক্ষণ ও ডাউনলোড সেবা।',
            'অন্যান্য বাহ্যিক অনলাইন প্ল্যাটফর্ম।',
          ],
          afterBullets: [
            'এসব সেবা তাদের নিজস্ব গোপনীয়তা নীতিমালা অনুযায়ী তথ্য সংগ্রহ বা ব্যবহার করতে পারে।',
            'তৃতীয় পক্ষের সেবার তথ্য ব্যবহারের পদ্ধতির ওপর আমাদের সরাসরি নিয়ন্ত্রণ নাও থাকতে পারে। তাই ব্যবহারকারীদের সংশ্লিষ্ট সেবার গোপনীয়তা নীতিমালা পড়ার পরামর্শ দেওয়া হচ্ছে।',
          ],
        },
        {
          number: '৬.',
          title: 'তথ্যের নিরাপত্তা',
          paragraphs: [
            'ব্যবহারকারীদের তথ্যের নিরাপত্তা বজায় রাখা আমাদের কাছে গুরুত্বপূর্ণ।',
            'তথ্যের অননুমোদিত ব্যবহার, পরিবর্তন, প্রকাশ বা অপব্যবহার প্রতিরোধের জন্য যুক্তিসংগত নিরাপত্তা ব্যবস্থা গ্রহণের চেষ্টা করা হয়।',
            'তবে ইন্টারনেটের মাধ্যমে তথ্য আদান-প্রদান বা ডিজিটাল তথ্য সংরক্ষণের ক্ষেত্রে শতভাগ নিরাপত্তার নিশ্চয়তা দেওয়া সম্ভব নয়।',
          ],
        },
        {
          number: '৭.',
          title: 'শিশুদের গোপনীয়তা',
          paragraphs: [
            'বাঁচলে বাপের নাম সাধারণ গেমিং দর্শকদের জন্য তৈরি করা হয়েছে।',
            'শিশুদের ব্যক্তিগত তথ্যের নিরাপত্তাকে আমরা গুরুত্ব দিই। প্রযোজ্য আইন অনুযায়ী প্রয়োজনীয় অনুমতি ছাড়া শিশুদের ব্যক্তিগত তথ্য জেনেশুনে সংগ্রহ করার উদ্দেশ্য আমাদের নেই।',
            'কোনো অভিভাবক যদি মনে করেন, কোনো শিশু যথাযথ অনুমতি ছাড়া ব্যক্তিগত তথ্য প্রদান করেছে, তাহলে আমাদের সঙ্গে যোগাযোগ করতে পারেন।',
          ],
        },
        {
          number: '৮.',
          title: 'বাহ্যিক ওয়েবসাইটের লিংক',
          paragraphs: [
            'আমাদের ওয়েবসাইটে অন্যান্য ওয়েবসাইট, গেম ডাউনলোড প্ল্যাটফর্ম বা তৃতীয় পক্ষের সেবার লিংক থাকতে পারে।',
            'এসব লিংকে প্রবেশ করলে ব্যবহারকারী সংশ্লিষ্ট বাহ্যিক ওয়েবসাইটে চলে যেতে পারেন।',
            'বাহ্যিক ওয়েবসাইটগুলোর নিজস্ব গোপনীয়তা নীতি ও ব্যবহারের শর্তাবলি থাকতে পারে। সেসব ওয়েবসাইটের তথ্য সংগ্রহ, ব্যবহার বা নিরাপত্তা ব্যবস্থার জন্য আমরা দায়ী নই।',
          ],
        },
        {
          number: '৯.',
          title: 'তথ্য সংরক্ষণ ও মুছে ফেলা',
          paragraphs: [
            'কোনো ব্যক্তিগত তথ্য সংগ্রহ করা হলে সংশ্লিষ্ট উদ্দেশ্য পূরণের জন্য যতদিন যুক্তিসংগতভাবে প্রয়োজন, অথবা প্রযোজ্য আইন অনুযায়ী যতদিন সংরক্ষণ করা দরকার, ততদিন রাখা হতে পারে।',
            'তথ্যের ধরন ও ব্যবহৃত সেবার ওপর নির্ভর করে সংরক্ষণের সময়সীমা ভিন্ন হতে পারে।',
            'প্রযোজ্য আইন ও সংশ্লিষ্ট সেবার সুযোগ অনুযায়ী ব্যবহারকারীরা নিজেদের ব্যক্তিগত তথ্য সংশোধন বা মুছে ফেলার অনুরোধ জানাতে পারবেন।',
          ],
        },
        {
          number: '১০.',
          title: 'ব্যবহারকারীর গোপনীয়তার অধিকার',
          paragraphs: [
            'প্রযোজ্য আইন অনুযায়ী ব্যবহারকারীরা কিছু গোপনীয়তা-সংক্রান্ত অধিকার পেতে পারেন। যেমন:',
          ],
          bullets: [
            'নিজের ব্যক্তিগত তথ্য সম্পর্কে জানতে চাওয়া।',
            'ভুল বা অসম্পূর্ণ তথ্য সংশোধনের অনুরোধ করা।',
            'মুছে ফেলার উপযুক্ত ব্যক্তিগত তথ্য মুছে দেওয়ার অনুরোধ করা।',
            'যেখানে প্রযোজ্য, তথ্য ব্যবহারের সম্মতি প্রত্যাহার করা।',
          ],
          afterBullets: [
            'এ ধরনের অনুরোধের জন্য নিচে দেওয়া যোগাযোগের মাধ্যমে আমাদের জানাতে পারেন।',
          ],
        },
        {
          number: '১১.',
          title: 'গোপনীয়তা নীতিমালার পরিবর্তন',
          paragraphs: [
            'গেম বা ওয়েবসাইটে নতুন সুবিধা যুক্ত হলে, প্রযুক্তিগত পরিবর্তন এলে অথবা তথ্য ব্যবহারের পদ্ধতিতে পরিবর্তন হলে এই গোপনীয়তা নীতিমালা হালনাগাদ করা হতে পারে।',
            'যেকোনো পরিবর্তন এই পেজে প্রকাশ করা হবে এবং সর্বশেষ হালনাগাদের তারিখ পরিবর্তন করা হবে।',
            'ব্যবহারকারীদের সময়ে সময়ে এই পেজটি পর্যালোচনা করার অনুরোধ জানানো হচ্ছে।',
          ],
        },
        {
          number: '১২.',
          title: 'আমাদের সঙ্গে যোগাযোগ',
          paragraphs: [
            'এই গোপনীয়তা নীতিমালা, ব্যক্তিগত তথ্যের ব্যবহার অথবা গোপনীয়তা-সংক্রান্ত কোনো প্রশ্ন, মতামত বা অভিযোগ থাকলে আমাদের সঙ্গে যোগাযোগ করুন।',
          ],
        },
      ],
      projectNameLabel: 'প্রকল্পের নাম:',
      projectNameValue: 'বাঁচলে বাপের নাম',
      developerLabel: 'ডেভেলপার:',
      developerValue: 'মোঃ আতিক রহমান',
      trustStatement: 'আপনাদের গোপনীয়তা ও আস্থাকে আমরা গুরুত্ব দিই।',
      contactButton: 'যোগাযোগ পেজে যান',
    },
    contactPage: {
      kicker: 'সরাসরি বার্তা ও মতামত',
      heading: 'যোগাযোগ করুন',
      subheading: 'গেম সম্পর্কে আপনার মতামত, বাগ রিপোর্ট অথবা যেকোনো প্রশ্নের জন্য সরাসরি যোগাযোগ করতে পারেন।',
      developerLabel: 'ডেভেলপার',
      directChannelsTitle: 'সরাসরি যোগাযোগের মাধ্যম',
      emailLabel: 'ইমেইল (কনফিগারযোগ্য প্লেসহোল্ডার)',
      emailNotConfigured: 'অফিশিয়াল ইমেইল ঠিকানা কনফিগার ফাইল থেকে যুক্ত করা যাবে',
      whatsappLabel: 'হোয়াটসঅ্যাপ (WhatsApp)',
      telegramLabel: 'টেলিগ্রাম (Telegram)',
      formTitle: 'বার্তা পাঠান',
      formFields: {
        nameLabel: 'আপনার নাম',
        namePlaceholder: 'আপনার পুরো নাম লিখুন',
        emailLabel: 'আপনার ইমেইল',
        emailPlaceholder: 'example@mail.com',
        subjectLabel: 'বিষয়',
        subjectPlaceholder: 'যেমন: গেম সম্পর্কে মতামত / বাগ রিপোর্ট',
        messageLabel: 'বার্তা',
        messagePlaceholder: 'আপনার বার্তা বিস্তারিত লিখুন...',
        submitButton: 'বার্তা প্রস্তুত করুন',
      },
      validationError: 'অনুগ্রহ করে আপনার নাম, সঠিক ইমেইল, বিষয় এবং বার্তা পূরণ করুন।',
      integrationRequiredTitle: 'ফর্ম সার্ভিস এখনো সংযুক্ত নয়',
      integrationRequiredBody:
        'এই স্ট্যাটিক ওয়েবসাইটে কোনো ব্যাকএন্ড বা ফর্ম সার্ভিস (যেমন Formspree) এখনো কনফিগার করা হয়নি। তাই ভুয়া সফলতার বার্তা না দেখিয়ে, নিচের বাটনের মাধ্যমে আপনি সরাসরি আপনার তৈরি করা বার্তাটি WhatsApp, Telegram অথবা ইমেইলে পাঠাতে পারবেন।',
      openMailClientBtn: 'ইমেইল অ্যাপে পাঠান',
      sendViaWhatsappBtn: 'WhatsApp-এ পাঠান',
      sendViaTelegramBtn: 'Telegram-এ খুলুন',
    },
    footer: {
      gameColumnTitle: 'গেম',
      infoColumnTitle: 'তথ্য ও নীতি',
      brandColumnTitle: 'বাঁচলে বাপের নাম',
      tagline: 'Created with passion by Md. Atik Rahman.',
      copyright: '© 2026 Bachle Baper Nam. All Rights Reserved.',
      backToTop: 'উপরে ফিরে যান',
      links: {
        home: 'হোম',
        aboutGame: 'গেম সম্পর্কে',
        features: 'বৈশিষ্ট্য',
        screenshots: 'স্ক্রিনশট',
        demo: 'লাইভ ডেমো',
        download: 'ডাউনলোড',
        reviews: 'রেটিং ও রিভিউ',
        aboutDeveloper: 'ডেভেলপার সম্পর্কে',
        terms: 'শর্তাবলী',
        privacy: 'গোপনীয়তা নীতি',
        contact: 'যোগাযোগ',
      },
    },
    floatingChat: {
      label: 'WhatsApp-এ চ্যাট',
      ariaLabel: 'WhatsApp-এ মোঃ আতিক রহমানের সাথে চ্যাট করুন (01631331043)',
      prefillMessage: 'আসসালামু আলাইকুম আতিক ভাই, "বাঁচলে বাপের নাম" গেম সম্পর্কে কথা বলতে চাই।',
    },
  },

  en: {
    meta: {
      pageTitles: {
        home: 'Bachle Baper Nam — Official Android Game Portfolio',
        about: 'About the Game & Project — Bachle Baper Nam',
        terms: 'Terms & Conditions — Bachle Baper Nam',
        privacy: 'Privacy Policy — Bachle Baper Nam',
        contact: "Let's Connect — Bachle Baper Nam",
      },
      pageDescriptions: {
        home: 'Official website for Bachle Baper Nam (বাঁচলে বাপের নাম), an independent Android trap & troll platformer crafted on a smartphone by Md. Atik Rahman.',
        about: 'Learn about the story, vision, and independent creation behind Bachle Baper Nam by Md. Atik Rahman.',
        terms: 'Terms and Conditions for the official Bachle Baper Nam website and Android game.',
        privacy: 'Transparent Privacy Policy for Bachle Baper Nam and its official portfolio website.',
        contact: 'Get in touch with Md. Atik Rahman, creator of Bachle Baper Nam, via WhatsApp, Telegram, or email.',
      },
    },
    nav: {
      brandPrimary: 'BACHLE BAPER NAM',
      home: 'Home',
      about: 'About',
      features: 'Features',
      screenshots: 'Screenshots',
      download: 'Download',
      reviews: 'Ratings',
      developer: 'Developer',
      contact: 'Contact',
      terms: 'Terms',
      privacy: 'Privacy',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchToDark: 'Switch to Dark mode',
      switchToLight: 'Switch to Light mode',
    },
    hero: {
      categoryLine: 'Android Trap / Troll / Platformer Game',
      title: 'বাঁচলে বাপের নাম',
      subtitleBrand: 'BACHLE BAPER NAM',
      tagline: 'ONE GAME. ZERO MERCY.',
      supportingText: 'Think you can survive every trap and make it to the end?',
      downloadBtn: 'DOWNLOAD GAME',
      exploreBtn: 'EXPLORE GAME',
      demoBtn: 'PLAY LIVE DEMO',
      visualCaption: 'Official game emblem & real in-game preview',
      previewLabel: 'In-game screen preview',
    },
    aboutGame: {
      kicker: 'Game Overview',
      heading: 'ABOUT THE GAME',
      paragraphs: [
        'Bachle Baper Nam is a fun, challenging Android game packed with unexpected traps. Every level brings fresh obstacles, clever surprises, and tense moments designed to catch you off guard.',
        'Speed alone will not carry you through. Surviving takes patience, sharp observation, and the ability to make the right decision at the exact moment.',
        'Think you can outsmart every obstacle and reach the finish line, or will the traps get the better of you on every stage?',
      ],
      readFullStory: 'Read the full project story',
    },
    features: {
      kicker: 'Core Gameplay',
      heading: 'GAME FEATURES',
      subheading: 'Built around precision timing, patience, and playful deception at every turn.',
      items: [
        {
          id: 'deadly-traps',
          index: '01.',
          title: 'Deadly Traps',
          description: 'Hidden spikes, collapsing ledges, and sudden hazards waiting at every step you take.',
        },
        {
          id: 'challenging-levels',
          index: '02.',
          title: 'Challenging Levels',
          description: 'Carefully paced stages that test your reflexes, focus, and rhythm from start to finish.',
        },
        {
          id: 'mind-games',
          index: '03.',
          title: 'Mind Games',
          description: 'Running blindly leads straight into danger—read the trap patterns and think before you leap.',
        },
        {
          id: 'unexpected-trolls',
          index: '04.',
          title: 'Unexpected Trolls',
          description: 'Just when a path looks completely safe, a clever twist forces you to rethink your strategy.',
        },
      ],
    },
    gameplayDetails: {
      kicker: 'Inside the Gameplay',
      heading: 'CONTROLS, TRAPS & SURVIVAL STRATEGY',
      subheading: 'A closer look at the controls, trap mechanics, and practical mindset needed to clear tricky stages.',
      mechanicsTitle: 'Controls & Interface',
      mechanics: [
        {
          id: 'touch-controls',
          title: 'Responsive Touch Controls (Left, Right, Jump)',
          description: 'Clean on-screen directional and jump buttons built for immediate thumb control on Android screens.',
        },
        {
          id: 'life-death-hud',
          title: '10-Health Run & Live Death Counter',
          description: 'Track your remaining hearts (10/10) alongside your cumulative death counter in real time as you learn each stage.',
        },
        {
          id: 'bangla-voice',
          title: 'Bangla Voice & Sound Toggles',
          description: 'Toggle Bangla voice lines and sound effects directly from the main menu to match how you want to play.',
        },
        {
          id: 'level-select',
          title: 'Level Selection & Instant Reset',
          description: 'Jump into unlocked levels or hit quick restart to immediately test a new approach after hitting a trap.',
        },
      ],
      trapsTitle: 'Trap Archetypes You Will Encounter',
      traps: [
        {
          number: '01.',
          title: 'Hanging & Falling Spike Blocks',
          description: 'Suspended spiked hazards can drop when you least expect it—wait and read the timing before crossing underneath.',
        },
        {
          number: '02.',
          title: 'Red Laser Pillars & Tall Barriers',
          description: 'Vertical laser obstacles force you to judge jump arc and landing distance with care.',
        },
        {
          number: '03.',
          title: 'Sudden Pitfalls & Narrow Platforms',
          description: 'Clean-looking floor paths split abruptly into deep gaps where one mistimed step ends the run.',
        },
        {
          number: '04.',
          title: 'Deceptive Safe Zones',
          description: 'Spots that look calm at first glance often hide a surprise twist designed to punish autopilot movement.',
        },
      ],
      tipsTitle: '3 Practical Survival Tips',
      tips: [
        {
          number: '01.',
          title: 'Observe Before You Sprint',
          description: 'Resist rushing forward at the start of a stage—scan overhead blocks, red beams, and floor gaps first.',
        },
        {
          number: '02.',
          title: 'Use Every Failure as Information',
          description: 'Trial and error is part of the design. Remember where each trap triggers so your next attempt clears it cleanly.',
        },
        {
          number: '03.',
          title: 'Time Your Edge Jumps Carefully',
          description: 'Approach narrow ledges with deliberate taps rather than holding movement down past the safe landing zone.',
        },
      ],
    },
    screenshots: {
      kicker: 'Gameplay Gallery',
      heading: 'GAMEPLAY SCREENSHOTS',
      subheading: 'Actual screens from the menu and trap-filled stages. Click any frame to inspect full size.',
      clickToExpand: 'Expand view',
      closeLightbox: 'Close viewer',
      prevImage: 'Previous screenshot',
      nextImage: 'Next screenshot',
    },
    demo: {
      kicker: 'Interactive Web Preview',
      heading: 'PLAY THE MINI DEMO RIGHT HERE',
      subheading:
        'Test your reflexes right in the browser with 3 bite-sized trap stages inspired by the Android release.',
      levelPrefix: 'Level',
      livesLabel: 'Lives',
      deathsLabel: 'Deaths',
      soundOn: 'Sound On',
      soundOff: 'Sound Off',
      restartLabel: 'Restart',
      titleOverlayHeading: 'Bachle Baper Nam — Mini Demo',
      titleOverlayDesc:
        'Outsmart 3 cheeky trap stages and reach the green exit door. Stay alert—even calm platforms can fool you!',
      startDemoBtn: 'Start Demo',
      controlsHint: 'Use on-screen buttons or keyboard Arrow / WASD / Space keys',
      levelNames: [
        'Too Easy To Be True',
        'Hanging Spikes & Laser',
        'The Final Troll',
      ],
      trapCaughtToast: 'Caught by a trap! Watch your step!',
      doorRanAwayToast: 'The exit door ran away! Look back!',
      levelClearTitle: 'Stage Cleared!',
      levelClearSub: 'Nice reflexes! Ready for the next set of traps?',
      nextLevelBtn: 'Next Level',
      victoryTitle: 'You Survived All 3 Demo Stages!',
      victorySub: 'The full Android game packs 30+ trap-filled stages and Bangla voice lines.',
      gameOverTitle: 'Out of Lives!',
      gameOverSub: 'Now that you know where the traps hide, give it another shot!',
      playAgainBtn: 'Play Again',
      rateAfterDemoBtn: 'Rate the Game',
      playStoreSoonHint: 'Full Android game coming soon to Google Play Store!',
    },
    download: {
      kicker: 'Official Android Release',
      heading: 'READY TO TAKE THE CHALLENGE?',
      subheading: 'Get the Android package and see how far you can survive without falling for the traps.',
      ctaButton: 'Download APK',
      playStoreComingSoonEyebrow: 'COMING SOON ON',
      playStoreLabel: 'Google Play',
      playStoreSoonTag: 'Coming Soon',
      playStoreNotice:
        'Bachle Baper Nam is being prepared for release on Google Play Store. Once live, this badge will link directly to the official Play Store listing.',
      unconfiguredNotice:
        'The public APK download URL has not been configured yet. Once published, update `apkUrl` in `src/config/siteConfig.ts` or reach out to the developer directly for the latest build.',
      specs: {
        platformLabel: 'Platform',
        platformValue: 'Android',
        versionLabel: 'Version',
        sizeLabel: 'APK Size',
        compatLabel: 'Compatibility',
      },
      installNote:
        'Note: After downloading, open the APK file to install (allow 'Install unknown apps' for your browser or file manager if prompted).',
    },
    developer: {
      kicker: 'Developer Story',
      heading: 'ONE PHONE. COUNTLESS DREAMS.',
      name: 'Md. Atik Rahman',
      role: 'Game Developer & Creator',
      highlightLabel: 'Smartphone-Only Development',
      highlightText:
        'Built without an expensive PC or studio setup—created entirely on an Android smartphone during free hours between studies.',
      storyParagraphs: [
        "Hi, I'm Md. Atik Rahman, a student with a passion for creativity, technology and building something of my own.",
        'Bachle Baper Nam is more than just a game. It represents my personal effort, curiosity and dream of creating something meaningful.',
        "I don't have a big game studio, an expensive computer or a professional development setup. My only development companion throughout this journey has been an Android smartphone.",
        'Alongside my studies and other responsibilities, I worked on this game whenever I could find some free time, often between work and everyday activities.',
        'There were challenges, mistakes and plenty of things to learn. But I kept trying, learning and improving with the resources I had.',
        'This may not be a game made by a large development studio, but it carries the passion and dedication of an individual who wanted to build something independently.',
        "I believe you don't always need expensive equipment or a big team to start creating something. Sometimes, all you need is an idea, patience and the determination to keep going.",
        'Bachle Baper Nam is a small part of that dream.',
        'Thank you to everyone who plays the game, shares feedback and supports this journey.',
      ],
      processTitle: 'How It Was Built on One Smartphone',
      processSteps: [
        {
          step: 'Step 01',
          title: 'Concept & Trap Design',
          detail: 'Planning surprising level twists and fair challenges meant to make players think twice on every jump.',
        },
        {
          step: 'Step 02',
          title: 'Mobile-Only Development',
          detail: 'Building the UI, level layouts, and gameplay logic entirely on an Android phone between study hours.',
        },
        {
          step: 'Step 03',
          title: 'Hands-On Testing & Tuning',
          detail: 'Playing through each stage repeatedly on the phone to fine-tune control responsiveness and trap timing.',
        },
        {
          step: 'Step 04',
          title: 'Local Flavor & Polish',
          detail: 'Adding Bangla text and voice touches to give the game an unmistakable local personality.',
        },
      ],
      signature: 'Created with passion by Md. Atik Rahman.',
    },
    reviews: {
      kicker: 'Play Store Rating System',
      heading: 'RATINGS & REVIEWS',
      subheading:
        'Rate the game and share your survival story. Every review helps improve upcoming levels and traps.',
      storeBadge: 'Official Store Rating',
      playStoreComingSoon: 'Google Play Store · Coming Soon',
      appTitle: 'Bachle Baper Nam (বাঁচলে বাপের নাম)',
      developerBy: 'By Md. Atik Rahman',
      androidFreeTag: 'Android · Free to Play',
      averageOutOfFive: 'out of 5',
      noRatingsYet: 'No ratings yet',
      totalReviewsSuffix: 'reviews',
      singleReviewSuffix: 'review',
      verifiedReviewsNote: 'Player reviews verified via Google Sign-In',
      rateThisGameTitle: 'Rate this game',
      rateThisGamePrompt: 'Tell others what you think',
      tapStarHint: 'Tap a star below to rate',
      starDescriptions: [
        'Hated it',
        "Didn't like it",
        "It's OK",
        'Liked it',
        'Loved it!',
      ],
      signInWithGoogle: 'Sign in with Google to rate',
      signingIn: 'Signing in...',
      signOut: 'Sign out',
      signedInAs: 'Signed in as',
      unverifiedEmailError: 'A verified Google account email is required to post a review.',
      yourReviewBadge: 'Your review',
      editingReviewLabel: 'Editing your review',
      displayNameLabel: 'Display Name (Public)',
      displayNamePlaceholder: 'Enter your name',
      commentLabel: 'Describe your experience (optional)',
      commentPlaceholder: 'Which trap caught you off guard or what did you enjoy most?',
      submitReviewBtn: 'Post review',
      updateReviewBtn: 'Update review',
      submittingBtn: 'Saving...',
      editMyReviewBtn: 'Edit',
      deleteReviewBtn: 'Delete',
      deletingBtn: 'Deleting...',
      adminDeleteBtn: 'Moderate: Delete',
      cancelEditBtn: 'Cancel',
      filterAll: 'All',
      sortNewest: 'Newest',
      sortHighest: 'Highest rating',
      sortLowest: 'Lowest rating',
      loadingReviews: 'Loading reviews...',
      emptyAllReviews: 'No reviews submitted yet. Be the first player to rate Bachle Baper Nam!',
      emptyFilteredReviews: 'No reviews found for this star filter yet.',
      loadErrorMsg: 'Could not load reviews right now. Please try again.',
      retryBtn: 'Try again',
      validationStarRequired: 'Please select a star rating from 1 to 5.',
      validationNameRequired: 'Please enter a display name (up to 60 characters).',
      validationCommentTooLong: 'Please keep your review under 500 characters.',
      submitSuccessMsg: 'Thank you! Your rating and review are now live.',
      updateSuccessMsg: 'Your review has been updated.',
      deleteSuccessMsg: 'The review has been removed.',
      justNow: 'Just now',
      editedLabel: 'Edited',
      clearFilterBtn: 'Show all reviews',
    },
    faq: {
      kicker: 'Common Questions',
      heading: 'FREQUENTLY ASKED QUESTIONS',
      subheading:
        'Answers to common questions about Bachle Baper Nam. This section will continue to be updated as new features and details arrive.',
      items: [
        {
          question: '1. What kind of game is Bachle Baper Nam?',
          answer:
            'Bachle Baper Nam is a fun and challenging Android trap game. Players must overcome tricky obstacles, unexpected traps, and tough situations to advance—with surprises, sudden dangers, and entertaining moments around every step!',
        },
        {
          question: '2. Is the game free to play?',
          answer:
            'Yes! Bachle Baper Nam is completely free to play. You do not have to pay anything to download or enjoy the game. Our goal is to create an entertaining gaming experience accessible to everyone.',
        },
        {
          question: '3. How can I download the game?',
          answer:
            'Bachle Baper Nam is coming soon to the official Google Play Store! Once released, you can install it directly from Google Play or get the APK from the Download section on our official website.\n\nFor your safety, always use our official website or upcoming Google Play Store listing.',
        },
        {
          question: '4. How do I install the APK file?',
          answer:
            'First, locate the downloaded APK file on your Android phone, tap it, and follow the installation prompts. If needed, allow APK installation permission for your browser or file manager in device settings. Once installed, open the game and start playing.',
        },
        {
          question: '5. Does the game require an internet connection?',
          answer:
            'Yes! The current version requires an active internet connection, so please keep internet turned on while playing.\n\nHowever, as part of our plans to improve the game, we are working toward adding offline play in a future update so you can enjoy it without an internet connection.\n\nYour love and support keep us moving forward. ❤️',
        },
        {
          question: '6. Will more levels be added in the future?',
          answer:
            'Definitely! We plan to make the game even more engaging over time. Based on player feedback and suggestions, new levels, challenges, and clever traps will be added. Keep an eye on our website for updates.',
        },
        {
          question: '7. Who developed this game?',
          answer:
            'Bachle Baper Nam was created by Md. Atik Rahman (মোঃ আতিক রহমান).\n\nWithout a big studio, expensive computer, or professional development team, he built this game using only an Android smartphone through his own dedication, time, and passion.\n\nIt is a humble effort to turn a dream into reality with limited resources.\nOne phone, countless dreams.',
        },
      ],
    },
    aboutPage: {
      kicker: 'Project & Brand Story',
      heading: 'BACHLE BAPER NAM',
      subtitle: 'One Game, Countless Challenges, and the Fight to Survive!',
      introParagraphs: [
        'Bachle Baper Nam (বাঁচলে বাপের নাম) is a fun, challenging Android game packed with unexpected traps. On every level, fresh obstacles, hidden hazards, tough situations, and surprising twists await to make your gameplay even more thrilling.',
        'Simply rushing forward will not get you through this game—every single step demands careful thought. Often, the path that looks safest becomes your very next danger. A trap might lurk behind an ordinary platform, a harmless-looking doorway, or an unassuming corner.',
        'Here, your opponent is not just the obstacle course itself, but also your own carelessness, impatience, and split-second mistakes.',
      ],
      sections: [
        {
          title: 'What Makes the Game Special',
          body: [
            'Bachle Baper Nam is built to force you to think differently on every stage. Across levels, distinct challenges, unexpected traps, and lighthearted surprises wait around every corner.',
          ],
          highlights: [
            {
              title: 'Unexpected Traps',
              description: 'Sudden hazards can spring into action at any moment and instantly upend your plan.',
            },
            {
              title: 'Challenging Levels',
              description: 'Steadily escalating stages that put your timing, patience, and skill to the test.',
            },
            {
              title: 'Test of Wit',
              description: 'Decide carefully when to push forward, when to wait, and how to clear each obstacle.',
            },
            {
              title: 'Trolls & Surprises',
              description: 'Catch-off-guard twists designed to shock you—and make you laugh along the way!',
            },
          ],
        },
        {
          title: 'Our Goal',
          body: [
            'Our goal is to deliver a gaming experience that combines pure entertainment with genuine challenge, excitement, and the joy of discovering something unexpected.',
            'We want players to gain a fresh experience on every level, learn from every mistake, and keep pushing forward through persistence.',
          ],
        },
        {
          title: 'Meet the Developer',
          developerCard: {
            name: 'Md. Atik Rahman (মোঃ আতিক রহমান)',
            role: 'Independent Game Developer & Creator',
          },
          body: [
            'Behind Bachle Baper Nam is Md. Atik Rahman—a student driven by curiosity for technology, creativity, and the dream of building a game of his own.',
            'He did not have a large game studio, an expensive desktop computer, or commercial development gear. All he had was a single Android smartphone, his own ideas, and the determination to create something meaningful.',
            'Between academic studies and daily responsibilities, whenever spare moments opened up, he used that smartphone as his primary development workstation to bring this game to life.',
            'The journey was never easy. Learning new skills with limited tools, solving bugs, learning from mistakes, and turning ideas into playable levels took steady effort.',
            'Some tasks took far longer than expected, and new roadblocks popped up constantly—yet he kept working forward with everything he had.',
            'This is not a high-budget corporate production. It is the independent effort of an ordinary student striving to create something memorable with modest resources.',
            'Atik Rahman believes you do not always need grand setups or expensive hardware to get started. What matters most is a clear idea, eagerness to learn, patience, and refusing to quit on your dream.',
            'That small initiative started on a single phone became Bachle Baper Nam.',
          ],
        },
        {
          title: 'Future Plans',
          body: [
            'We aim to keep growing Bachle Baper Nam into an even stronger and more engaging game. Guided by player feedback, suggestions, and real gameplay experiences, future updates will introduce new levels, fresh challenges, and ongoing polish.',
            'Every player’s feedback plays a vital role in this journey.',
          ],
        },
      ],
      closingTitle: 'Final Words',
      closingParagraphs: [
        'Play the game, test your limits, and see just how far you can survive.',
        'Remember: every step counts, every level is a new test, and every trap can bring a brand-new surprise!',
      ],
      closingPunchline: 'Bachle Baper Nam!',
      closingSubline: 'Survive If You Can!',
      developerLinkLabel: 'View Developer Section on Home',
      downloadLinkLabel: 'Go to Download Section',
      backHome: 'Back to Home',
    },
    termsPage: {
      kicker: 'Legal Notice',
      heading: 'Terms & Conditions',
      lastUpdatedLabel: 'Last Updated:',
      subtitle: 'Bachle Baper Nam (বাঁচলে বাপের নাম)',
      sections: [
        {
          number: '1.',
          title: 'Introduction',
          paragraphs: [
            'Welcome to the Bachle Baper Nam game and its official website. This game is created by Md. Atik Rahman.',
            'These Terms & Conditions explain the rules for using our game and website, user responsibilities, and related matters.',
            'By accessing or using our game or website, you agree to be bound by these terms. If you do not agree with any part of them, please refrain from using the game or website.',
          ],
        },
        {
          number: '2.',
          title: 'About the Game',
          paragraphs: [
            'Bachle Baper Nam is an Android-based trap and challenge platformer game where players face unexpected obstacles, surprises, and demanding stages.',
            'The primary purpose of the game is to deliver a fun and challenging gaming experience.',
            'Features, levels, and other aspects of the game may be updated, expanded, or modified over time.',
          ],
        },
        {
          number: '3.',
          title: 'Eligibility',
          paragraphs: ['By using the game, you confirm that:'],
          bullets: [
            'You meet any applicable legal requirements to use the game.',
            'You use the game at your own responsibility.',
            'You will abide by all applicable laws and rules while using the game.',
            'You will not infringe upon the rights of any other individual or organization.',
          ],
          afterBullets: [
            'For underage users, playing under parental or guardian supervision is recommended.',
          ],
        },
        {
          number: '4.',
          title: 'Acceptable Use',
          paragraphs: [
            'Users must follow fair usage guidelines when accessing the game and website. You agree NOT to:',
          ],
          bullets: [
            'Make unauthorized modifications to the game’s code or system.',
            'Hack, crack, or create/distribute unauthorized modified versions of the game.',
            'Attempt to disrupt the security or normal operation of the game or website.',
            'Spread viruses, malicious scripts, or any harmful content.',
            'Use the game’s name, logo, or assets commercially without permission.',
            'Engage in any activity that harms other users.',
          ],
        },
        {
          number: '5.',
          title: 'Intellectual Property & Copyright',
          paragraphs: [
            'The name Bachle Baper Nam, its branding, logo, design, graphics, original content, written text, and other creative elements may be protected under applicable intellectual property rights.',
            'Without prior permission from the developer, these materials may not be copied, republished, modified, sold, or used for commercial purposes.',
            'Permitted personal or lawful fair use rights under applicable law remain unaffected.',
          ],
        },
        {
          number: '6.',
          title: 'Game Download & Installation',
          paragraphs: [
            'Users are advised to download the game only through the official website or authorized download links.',
            'Downloading APK files from unverified third-party sources may carry security and performance risks.',
            'Before installing an APK, users should stay mindful of their device security settings and installation permissions.',
          ],
        },
        {
          number: '7.',
          title: 'Updates & Changes',
          paragraphs: [
            'To improve gameplay and user experience, new levels, features, visual refinements, or other updates may be added in the future.',
            'The developer reserves the right to modify, limit, or discontinue any feature when necessary.',
            'We do not guarantee that every update will perform identically across all Android devices.',
          ],
        },
        {
          number: '8.',
          title: 'Third-Party Services',
          paragraphs: [
            'Future versions of the game or website may integrate advertising, analytics, hosting, download mirrors, or other third-party services.',
            'Such services may have their own terms and privacy policies, and users are encouraged to review them before use.',
            'The developer may not have direct control over the operations of external third-party services.',
          ],
        },
        {
          number: '9.',
          title: 'Service Availability',
          paragraphs: [
            'We cannot guarantee uninterrupted, round-the-clock availability of the game or website.',
            'Access may occasionally be paused or limited due to server maintenance, hosting issues, technical faults, internet connectivity, or other unavoidable circumstances.',
            'We appreciate your patience in such situations.',
          ],
        },
        {
          number: '10.',
          title: 'Limitation of Liability',
          paragraphs: [
            'This game is created for entertainment purposes. Responsibility for any device issue, data loss, download risk, or harm linked to third-party services will be governed by applicable law.',
            'Please play responsibly and keep backups of important files on your device.',
            'Nothing in these terms excludes any rights or liabilities that cannot legally be waived under applicable law.',
          ],
        },
        {
          number: '11.',
          title: 'Changes to These Terms',
          paragraphs: [
            'These Terms & Conditions may be revised or updated whenever necessary.',
            'Updated terms will be published on this page alongside an updated revision date.',
            'Continued use of the game or website after updates constitutes acceptance of the revised terms where permitted by applicable law.',
          ],
        },
        {
          number: '12.',
          title: 'Contact',
          paragraphs: [
            'If you have any questions, feedback, or complaints regarding these Terms & Conditions, please reach out to us.',
          ],
        },
      ],
      projectNameLabel: 'Project Name:',
      projectNameValue: 'Bachle Baper Nam',
      developerLabel: 'Developer:',
      developerValue: 'Md. Atik Rahman',
      contactButton: 'Go to Contact Page',
    },
    privacyPage: {
      kicker: 'Data Transparency',
      heading: 'Privacy Policy',
      lastUpdatedLabel: 'Last Updated:',
      subtitle: 'Bachle Baper Nam (বাঁচলে বাপের নাম)',
      sections: [
        {
          number: '1.',
          title: 'Introduction',
          paragraphs: [
            'Welcome to the Bachle Baper Nam game and its official website. This game is created by Md. Atik Rahman.',
            'Your personal privacy is deeply important to us. This Privacy Policy explains in detail what types of information may be collected when you use our website or Android game, how that information may be used, and how we strive to protect it.',
            'Please read this policy carefully before using our website or game.',
          ],
        },
        {
          number: '2.',
          title: 'What Information May Be Collected?',
          paragraphs: [
            'Depending on the features of the website, the game, and connected services, certain information may be collected. For example:',
          ],
          bullets: [
            'General device-related information.',
            'Operating system details of your mobile device or computer.',
            'Browser-related information.',
            'General website usage information.',
            'Information voluntarily submitted via contact forms or email.',
            'Technical information needed to diagnose and resolve issues.',
          ],
          afterBullets: [
            'Unless specifically required for a particular feature, we do not intend to knowingly collect sensitive personal information.',
          ],
        },
        {
          number: '3.',
          title: 'How Collected Information May Be Used',
          paragraphs: [
            'Collected information may be used, as appropriate, for the following purposes:',
          ],
          bullets: [
            'Improving game and website performance and functionality.',
            'Identifying and fixing technical issues within the game.',
            'Responding to user questions and feedback.',
            'Maintaining the security of the website.',
            'Enhancing overall user experience.',
            'Understanding general gameplay performance and usage trends.',
          ],
          afterBullets: [
            'All use of personal information will follow the stated purposes and applicable laws.',
          ],
        },
        {
          number: '4.',
          title: 'Cookies and Similar Technologies',
          paragraphs: [
            'Cookies or similar technologies (such as browser localStorage) may be used to support site functionality, remember your preferences, perform analytics, or enable connected services.',
            'If third-party services are integrated, they may also use cookies or similar technologies under their own privacy policies.',
            'You can control or disable cookies through your browser settings at any time; however, disabling them may affect certain site features.',
          ],
        },
        {
          number: '5.',
          title: 'Third-Party Services',
          paragraphs: [
            'In the future, various third-party services may be integrated into our website or game. For example:',
          ],
          bullets: [
            'Advertising providers.',
            'Usage analytics services.',
            'Website hosting providers.',
            'File storage and download delivery services.',
            'Other external online platforms.',
          ],
          afterBullets: [
            'These services may collect or process information according to their own privacy policies.',
            'We may not have direct control over how third-party services handle information, so users are encouraged to review the privacy policies of those respective services.',
          ],
        },
        {
          number: '6.',
          title: 'Data Security',
          paragraphs: [
            'Protecting user information is important to us.',
            'We take reasonable measures aimed at preventing unauthorized access, alteration, disclosure, or misuse of information.',
            'However, no method of online transmission or digital storage can be guaranteed 100% secure.',
          ],
        },
        {
          number: '7.',
          title: "Children's Privacy",
          paragraphs: [
            'Bachle Baper Nam is built for general gaming audiences.',
            'We value the safety of children’s personal data and do not intend to knowingly collect personal information from children without required consent under applicable laws.',
            'If a parent or guardian believes a child has provided personal information without proper consent, please contact us promptly.',
          ],
        },
        {
          number: '8.',
          title: 'External Website Links',
          paragraphs: [
            'Our website may include links to external websites, game download hosts, or third-party platforms.',
            'Clicking those links will take you to those external websites.',
            'External sites operate under their own privacy policies and terms of use, and we are not responsible for their data collection, usage, or security practices.',
          ],
        },
        {
          number: '9.',
          title: 'Data Retention & Deletion',
          paragraphs: [
            'If any personal information is collected, it may be retained only for as long as reasonably necessary to fulfill the intended purpose or as required by applicable law.',
            'Retention periods may vary depending on the type of information and the services involved.',
            'Subject to applicable law and service capabilities, users may request correction or deletion of their personal information.',
          ],
        },
        {
          number: '10.',
          title: 'User Privacy Rights',
          paragraphs: [
            'Under applicable laws, users may hold specific privacy rights, such as:',
          ],
          bullets: [
            'Requesting access to or details about their personal information.',
            'Requesting correction of inaccurate or incomplete information.',
            'Requesting deletion of eligible personal information.',
            'Withdrawing consent for data processing where applicable.',
          ],
          afterBullets: [
            'You may submit such requests using the contact details provided below.',
          ],
        },
        {
          number: '11.',
          title: 'Changes to This Privacy Policy',
          paragraphs: [
            'Whenever new game or website features are introduced, technical changes occur, or data handling practices evolve, this Privacy Policy may be updated.',
            'Any changes will be published on this page with an updated revision date.',
            'Users are encouraged to review this page periodically.',
          ],
        },
        {
          number: '12.',
          title: 'Contact Us',
          paragraphs: [
            'If you have any questions, feedback, or concerns regarding this Privacy Policy or how personal information is handled, please contact us.',
          ],
        },
      ],
      projectNameLabel: 'Project Name:',
      projectNameValue: 'Bachle Baper Nam',
      developerLabel: 'Developer:',
      developerValue: 'Md. Atik Rahman',
      trustStatement: 'We value your privacy and trust.',
      contactButton: 'Go to Contact Page',
    },
    contactPage: {
      kicker: 'Feedback & Support',
      heading: "LET'S CONNECT",
      subheading: 'Have feedback, found a bug, or want to reach out? Connect directly with the developer.',
      developerLabel: 'Developer',
      directChannelsTitle: 'Direct Contact Channels',
      emailLabel: 'Email (Configurable Placeholder)',
      emailNotConfigured: 'Configure your email address in `src/config/siteConfig.ts`',
      whatsappLabel: 'WhatsApp',
      telegramLabel: 'Telegram',
      formTitle: 'Send a Message',
      formFields: {
        nameLabel: 'Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Feedback, bug report, or inquiry',
        messageLabel: 'Message',
        messagePlaceholder: 'Write your message here...',
        submitButton: 'Prepare Message',
      },
      validationError: 'Please fill in your name, a valid email address, a subject, and a message.',
      integrationRequiredTitle: 'Form Service Integration Required',
      integrationRequiredBody:
        'No backend or third-party form endpoint (such as Formspree) is connected yet in `siteConfig.ts`. Rather than showing a fake confirmation, you can send the message you just wrote directly via WhatsApp, Telegram, or your email app below.',
      openMailClientBtn: 'Send via Email Client',
      sendViaWhatsappBtn: 'Send via WhatsApp',
      sendViaTelegramBtn: 'Open Telegram',
    },
    footer: {
      gameColumnTitle: 'GAME',
      infoColumnTitle: 'INFORMATION',
      brandColumnTitle: 'Bachle Baper Nam',
      tagline: 'Created with passion by Md. Atik Rahman.',
      copyright: '© 2026 Bachle Baper Nam. All Rights Reserved.',
      backToTop: 'Back to top',
      links: {
        home: 'Home',
        aboutGame: 'About Game',
        features: 'Features',
        screenshots: 'Screenshots',
        demo: 'Live Demo',
        download: 'Download',
        reviews: 'Ratings & Reviews',
        aboutDeveloper: 'About Developer',
        terms: 'Terms & Conditions',
        privacy: 'Privacy Policy',
        contact: 'Contact',
      },
    },
    floatingChat: {
      label: 'Chat on WhatsApp',
      ariaLabel: 'Chat with Md. Atik Rahman on WhatsApp (01631331043)',
      prefillMessage: 'Hi Atik, I would like to chat about the game "Bachle Baper Nam".',
    },
  },
};
