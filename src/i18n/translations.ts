export type Language = "en" | "ar";

export interface TranslationShape {
  nav: {
    home: string;
    work: string;
    resume: string;
    sayHi: string;
  };
  hero: {
    collection: string;
    brand: string;
    roles: string[];
    // {role} gets replaced by the animated rotating word
    sentenceTemplate: string;
    description: string;
    seeWorks: string;
    reachOut: string;
    scroll: string;
  };
  selectedWorks: {
    label: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    viewAll: string;
  };
  explorations: {
    label: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    cta: string;
  };
  resume: {
    label: string;
    brand: string;
    statements: string[];
  };
  work: {
    label: string;
    title: string;
  };
  contact: {
    marqueeText: string;
    label: string;
    title: string;
    email: string;
    phones: string[];
    socials: {
      facebook: string;
      instagram: string;
      tiktok: string;
      whatsapp: string;
    };
  };
}

export const translations: Record<Language, TranslationShape> = {
  en: {
    nav: {
      home: "Home",
      work: "Work",
      resume: "Resume",
      sayHi: "Say hi",
    },
    hero: {
      collection: "COLLECTION '26",
      brand: "RaX",
      roles: ["Rebel", "Dream", "Sound", "Style"],
      sentenceTemplate: "A {role} deserves a t-shirt that speaks for it.",
      description:
        "Designing seamless digital interactions by focusing on the unique nuances which bring systems to life.",
      seeWorks: "See Works",
      reachOut: "Reach out...",
      scroll: "Scroll",
    },
    selectedWorks: {
      label: "Selected Work",
      titlePrefix: "Featured",
      titleHighlight: "t-shirt",
      description:
        "A selection of t-shirt I've worked on, from concept to launch.",
      viewAll: "View All T-shirt",
    },
    explorations: {
      label: "Explorations",
      titlePrefix: "Visual",
      titleHighlight: "playground",
      description:
        "A running collection of visual experiments, studies, and unreleased ideas.",
      cta: "View All T-shirt",
    },
    resume: {
      label: "Resume",
      brand: "RaX",
      statements: [
        "🔥 Every design is made to express confidence, creativity, and a style that speaks before you do.",
        "🎨 Premium prints, modern fits, and bold ideas crafted for people who refuse to blend in.",
        "🚀 Wear more than a T-shirt—wear a statement that reflects your personality and ambition.",
      ],
    },
    work: {
      label: "All Work",
      title: "Every project",
    },
    contact: {
      marqueeText: "BUILDING THE FUTURE • ",
      label: "Get in touch",
      title: "Let's build something together",
      email: "hello@michaelsmith.com",
      phones: ["01227101754", "01280377285"],
      socials: {
        facebook: "Facebook",
        instagram: "Instagram",
        tiktok: "Tiktok",
        whatsapp: "WhatsApp",
      },
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      work: "أعمالنا",
      resume: "نبذة",
      sayHi: "تواصل معنا",
    },
    hero: {
      collection: "تشكيلة ٢٦",
      brand: "RaX",
      roles: ["متمرد", "حالم", "صوت", "أسلوب"],
      sentenceTemplate: "{role} يستحق تيشيرت يحكي عنه.",
      description:
        "تصميم تفاعلات رقمية سلسة من خلال التركيز على التفاصيل الدقيقة الفريدة التي تبعث الحياة في الأنظمة.",
      seeWorks: "شاهد الأعمال",
      reachOut: "تواصل معنا...",
      scroll: "مرّر للأسفل",
    },
    selectedWorks: {
      label: "أعمال مختارة",
      titlePrefix: "تيشيرتات",
      titleHighlight: "مميزة",
      description: "تشكيلة من التيشيرتات اللي صممناها، من الفكرة لحد الإطلاق.",
      viewAll: "شوف كل التيشيرتات",
    },
    explorations: {
      label: "استكشافات",
      titlePrefix: "ساحة",
      titleHighlight: "اللعب البصري",
      description:
        "تجميعة مستمرة من التجارب البصرية والدراسات والأفكار اللي لسه مانزلتش.",
      cta: "شوف كل التيشيرتات",
    },
    resume: {
      label: "نبذة",
      brand: "RaX",
      statements: [
        "🔥 كل تصميم معمول ليعبّر عن الثقة والإبداع وأسلوب بيتكلم قبل ما تتكلم.",
        "🎨 طباعة مميزة، قصّات عصرية، وأفكار جريئة لناس مرفوضين يكونوا زي الكل.",
        "🚀 إلبس أكتر من تيشيرت—إلبس تصريح يعبّر عن شخصيتك وطموحك.",
      ],
    },
    work: {
      label: "كل الأعمال",
      title: "كل مشروع",
    },
    contact: {
      marqueeText: "نبني المستقبل • ",
      label: "تواصل معنا",
      title: "يلا نبني حاجة سوا",
      email: "hello@michaelsmith.com",
      phones: ["01227101754", "01280377285"],
      socials: {
        facebook: "فيسبوك",
        instagram: "إنستجرام",
        tiktok: "تيك توك",
        whatsapp: "واتساب",
      },
    },
  },
};