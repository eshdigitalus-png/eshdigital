export type BusinessKey = "retail" | "wholesale" | "restaurant" | "startup";
export type ServiceKey = "web" | "ecommerce" | "software" | "ai" | "creative";

export interface AudienceOption {
  key: BusinessKey;
  label: string;
  outcome: string;
}

export interface RealityShift {
  index: string;
  before: string;
  after: string;
  detail: string;
}

export interface ServiceSystem {
  index: string;
  key: ServiceKey;
  title: string;
  summary: string;
  highlights: string[];
}

export interface LocaleDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    work: string;
    process: string;
    faq: string;
    cta: string;
    switchLabel: string;
    switchAria: string;
    menuOpen: string;
    menuClose: string;
  };
  preloader: {
    label: string;
  };
  hero: {
    line1: string;
    line2: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    audiences: AudienceOption[];
  };
  reality: {
    label: string;
    headline: string;
    beforeLabel: string;
    afterLabel: string;
    shifts: RealityShift[];
  };
  services: {
    label: string;
    headline: string;
    subline: string;
    ongoingNote: string;
    systems: ServiceSystem[];
    visuals: {
      webTitle: string;
      webSubtitle: string;
      webTags: string[];
      storeItems: { name: string; tag: string }[];
      softwareLabel: string;
      softwareStats: string[];
      aiUserMsg: string;
      aiBotMsg: string;
      aiBadge: string;
      brandTitle: string;
      brandTags: string[];
    };
    wedding: {
      badge: string;
      title: string;
      summary: string;
      features: string[];
      cta: string;
      sampleTag: string;
      themeDark: string;
      themeIvory: string;
      coupleNames: string;
      inviteLine: string;
      dateLine: string;
      venueLine: string;
      countdownLabels: [string, string, string];
      rsvpIdle: string;
      rsvpConfirmed: string;
    };
  };
  work: {
    label: string;
    headline: string;
    subline: string;
    inspectLabel: string;
    drawerLabels: {
      close: string;
      nature: string;
      problem: string;
      solution: string;
      features: string;
      experience: string;
      founderBadge: string;
    };
  };
  prototype: {
    label: string;
    headline: string;
    subline: string;
    timeline: { index: string; title: string }[];
    composer: {
      stepLabel: string;
      step1Title: string;
      step2Title: string;
      step3Title: string;
      businessLabel: string;
      goalLabel: string;
      goalPlaceholder: string;
      languageLabel: string;
      languages: { value: string; label: string }[];
      linkLabel: string;
      linkPlaceholder: string;
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      next: string;
      back: string;
      submit: string;
      submitting: string;
      validationError: string;
      confirmTitle: string;
      confirmBody: string;
      emailFallbackLabel: string;
      resetLabel: string;
    };
  };
  faq: {
    label: string;
    headline: string;
    subline: string;
    searchPlaceholder: string;
    allTab: string;
    noResults: string;
    policyNote: string;
    clearSearch: string;
  };
  finale: {
    headline: string;
    subline: string;
    cta: string;
    directLabel: string;
    channelsLabel: string;
    privacy: string;
    terms: string;
    copyright: string;
    foundersLine: string;
  };
}
