export type Locale = "es" | "en";

export type MinistryId =
  | "worship"
  | "children"
  | "youth"
  | "bible"
  | "prayer"
  | "community";

export type EventId = "retreat" | "communityDay" | "christmas" | "newYear";

export type GalleryPhotoId =
  | "worship"
  | "praise"
  | "baptism"
  | "children"
  | "youthRetreat"
  | "community"
  | "christmas"
  | "youthPrayer"
  | "sanctuary"
  | "communityService";

export type SeoPageKey =
  | "root"
  | "home"
  | "nosotros"
  | "ministerios"
  | "eventos"
  | "galeria"
  | "contacto";

export type Translations = {
  common: {
    nav: {
      home: string;
      about: string;
      ministries: string;
      events: string;
      gallery: string;
      contact: string;
    };
    cta: {
      visitUs: string;
      openMenu: string;
      changeLanguage: string;
    };
    form: {
      name: string;
      phone: string;
      email: string;
      subject: string;
      message: string;
      sendMessage: string;
    };
    errors: {
      notFoundTitle: string;
      notFoundBody: string;
      errorTitle: string;
      errorBody: string;
      tryAgain: string;
      goHome: string;
    };
    links: {
      learnMore: string;
      addToCalendar: string;
      wantToJoin: string;
      seeAll: string;
      seeFullGallery: string;
      seeFullTeam: string;
      learnOurStory: string;
      seeOurMinistries: string;
      serviceSchedule: string;
    };
  };
  brand: {
    name: string;
    nameShort: string;
    subtitle: string;
    slogan: string;
    businessDescription: {
      title: string;
      body: string;
    };
  };
  seo: Record<
    SeoPageKey,
    {
      title: string;
      description: string;
      ogTitle: string;
      ogDescription: string;
    }
  >;
  footer: {
    visitUs: string;
    services: string;
    copyright: string;
    serviceTimes: string[];
    addressLine1: string;
    addressLine2: string;
    phone: string;
    email: string;
    followUs: string;
  };
  home: {
    heroAlt: string;
    welcomeTo: string;
    purposeEyebrow: string;
    purposeTitleBefore: string;
    purposeTitleEmphasis: string;
    purposeTitleAfter: string;
    purposeP1: string;
    purposeP2: string;
    purposeImgSanctuary: string;
    purposeImgCommunity: string;
    ministriesEyebrow: string;
    ministriesTitle: string;
    galleryEyebrow: string;
    galleryTitle: string;
    galleryAlts: {
      youthPrayer: string;
      praise: string;
      baptism: string;
      children: string;
    };
    scriptureQuote: string;
    scriptureRef: string;
    leadershipEyebrow: string;
    leadershipTitle: string;
    stats: { n: string; l: string }[];
    visitEyebrow: string;
    visitTitle: string;
    visitBody: string;
    visitServices: string;
    visitServiceTimes: string[];
    writeUs: string;
    writeUsBody: string;
    team: { name: string; title: string }[];
  };
  nosotros: {
    heroEyebrow: string;
    heroTitle: string;
    heroDescription: string;
    historyEyebrow: string;
    historyTitle: string;
    historyP1: string;
    historyP2: string;
    historyP3: string;
    sanctuaryAlt: string;
    missionEyebrow: string;
    mission: string;
    visionEyebrow: string;
    vision: string;
    beliefsEyebrow: string;
    beliefsTitle: string;
    beliefs: { t: string; d: string }[];
    leadershipEyebrow: string;
    leadershipTitle: string;
    team: { name: string; title: string }[];
  };
  ministerios: {
    heroEyebrow: string;
    heroTitle: string;
    heroDescription: string;
    items: {
      id: MinistryId;
      num: string;
      title: string;
      short: string;
      long: string;
    }[];
  };
  eventos: {
    heroEyebrow: string;
    heroTitle: string;
    heroDescription: string;
    items: {
      id: EventId;
      date: string;
      title: string;
      time: string;
      place: string;
      desc: string;
    }[];
  };
  galeria: {
    heroEyebrow: string;
    heroTitle: string;
    heroDescription: string;
    photos: { id: GalleryPhotoId; span?: string }[];
    alts: Record<GalleryPhotoId, string>;
  };
  contacto: {
    heroEyebrow: string;
    heroTitle: string;
    heroDescription: string;
    infoEyebrow: string;
    infoTitle: string;
    serviceSchedule: string;
    serviceTimes: string;
    address: string;
    phone: string;
    email: string;
    followUs: string;
    mapPlaceholder: string;
    formTitle: string;
    formBody: string;
  };
};
