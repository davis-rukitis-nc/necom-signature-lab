const STORAGE_KEY = "necom-email-signature-lab-v8";
const MINIMAL_COLOR = "#d8dada";

// The app lives on an unlisted path under necom.lv. Images in a pasted signature are
// loaded by the recipient's mail client, so they must be absolute public URLs.
// Keep the old hosts serving the same files so already-pasted signatures keep working.
const APP_PATH = "/lab-7k4q2";
const ASSET_BASE = `https://www.necom.lv${APP_PATH}`;
const LEGACY_ASSET_HOSTS = ["https://signature-lab.necom.workers.dev"];
const asset = (file) => `${ASSET_BASE}/${file}`;

// Personal details that older versions shipped as defaults for everyone.
const LEGACY_PERSONAL_DEFAULTS = {
  name: "Dāvis Rūķītis",
  title: "Digital Operations Manager",
  phone: "+371 260 78809",
  email: "davis@necom.lv",
};

const BRAND_PRESETS = [
  {
    id: "necom",
    name: "NECom",
    shortName: "NECom",
    websiteLabel: "www.necom.lv",
    websiteUrl: "https://www.necom.lv",
    accentColor: "#B59A71",
    textColor: "#111111",
    linkColor: "#B59A71",
    cardBg: "#111111",
    cardLogoVariant: "minimal",
    logoVariants: {
      black: asset("necom-black-transp.png"),
      minimal: asset("necom-1.png"),
    },
    infoText: {
      en: {
        short: "Events that move, inspire, elevate Riga and Latvia.",
        full: "NECom is an event production, marketing and sponsorship agency creating experiences that are moving Riga and Latvia - literally and figuratively!",
      },
      lv: {
        short: "Notikumi, kas (ie)kustina Rīgu!",
        full: "Nords Event Communications (NECom) rada pieredzes, kas kustina, iedvesmo un ceļ Rīgu un Latviju.",
      },
    },
  },
  {
    id: "rrm",
    name: "Rimi Riga Marathon",
    shortName: "RRM",
    websiteLabel: "rimirigamarathon.com",
    websiteUrl: "https://rimirigamarathon.com/",
    accentColor: "#cc2128",
    textColor: "#111111",
    linkColor: "#cc2128",
    cardBg: "#cc2128",
    cardLogoVariant: "minimal",
    logoVariants: {
      black: asset("rrm-black-transp.png"),
      minimal: asset("rrm-logo-2.png"),
    },
    infoText: {
      en: {
        short: "Rimi Riga Marathon moves Riga and the Baltics.",
        full: "Rimi Riga Marathon is the biggest and most international running event in the Baltics, bringing runners and supporters together in Riga.",
      },
      lv: {
        short: "Rimi Rīgas maratons kustina Rīgu un Baltiju.",
        full: "Rimi Rīgas maratons ir lielākais un starptautiskākais skriešanas notikums Baltijā, kas Rīgā pulcē skrējējus un līdzjutējus.",
      },
    },
  },
  {
    id: "pink-noise",
    name: "Pink Noise Riga",
    shortName: "PNR",
    websiteLabel: "pinknoiseriga.com",
    websiteUrl: "https://pinknoiseriga.com/",
    accentColor: "#fa4100",
    textColor: "#111111",
    linkColor: "#fa4100",
    cardBg: "#fa4100",
    cardLogoVariant: "minimal",
    logoVariants: {
      black: asset("pnr-black.png"),
      minimal: asset("pnr-light.png"),
      orange: asset("pnr-orange.png"),
    },
    infoText: {
      en: {
        short: "Pink Noise Riga helps Riga shine bright in Europe’s music scene.",
        full: "Pink Noise Riga music festival offers a cocktail of world-class jazz, pop-rock, fusion, and contemporary improvised music. Festival’s main idea is to help Riga stand out & shine bright in Europe’s music scene.",
      },
      lv: {
        short: "Pink Noise Riga ar glanci pieskandina Rīgu.",
        full: "Pink Noise Riga jeb galvaspilsētas mūzikas festivāls, kas piedāvā pasaules klases džeza, poproka, fusion un laikmetīgās improvizētās mūzikas kokteili. Festivāla galvenā ideja ir ar glanci pieskandināt Rīgu, palīdzot Latvijas galvaspilsētai uzmirdzēt Eiropā!",
      },
    },
  },
  {
    id: "rwch",
    name: "Riga Wine & Champagne",
    shortName: "RWCH",
    websiteLabel: "rigawinechampagne.lv",
    websiteUrl: "https://rigawinechampagne.lv/",
    accentColor: "#e40521",
    textColor: "#111111",
    linkColor: "#e40521",
    cardBg: "#e40521",
    cardLogoVariant: "minimal",
    logoVariants: {
      black: asset("rwch-logo.png"),
      minimal: asset("rwch-logo-1.png"),
    },
    infoText: {
      en: {
        short: "The most luxurious champagne, wine, and gastronomy celebration in the Baltics.",
        full: 'The most luxurious champagne, wine, and gastronomy celebration in the Baltics, which includes the popular "Bubble Parade" in the spring, "Top 100 Wines + Chefs" in the autumn, as well as tastings, dinners, and unique masterclasses led by acclaimed winemakers and sommeliers!',
      },
      lv: {
        short: "Baltijas greznākie šampanieša, vīna un gardēdības svētki.",
        full: "Baltijas greznākie šampanieša, vīna un gardēdības svētki, kas ietver gan populāro “Burbuļu parādi” pavasarī, gan “Top 100 Wines + Chefs” rudenī, gan degustācijas, vakariņas un unikālas meistarklases atzītu vīndaru un vīnziņu vadībā!",
      },
    },
  },
  {
    id: "rwf",
    name: "Riga Whisky & Friends",
    shortName: "RWF",
    websiteLabel: "rigawhiskyfriends.com",
    websiteUrl: "https://rigawhiskyfriends.com/",
    accentColor: "#023047",
    textColor: "#111111",
    linkColor: "#023047",
    cardBg: "#023047",
    cardLogoVariant: "minimal",
    logoVariants: {
      black: asset("rwf-logo.png"),
      minimal: asset("rwf-logo-1.png"),
    },
    infoText: {
      en: {
        short: "The annual whisky culture festival returns on 12 September.",
        full: "The annual and gourmet beloved whisky culture festival “Riga Whisky & Friends” will return on 12 September, culminating for the third year in the historic Rīgas cirks.",
      },
      lv: {
        short: "Ikgadējais viskija kultūras festivāls atgriezīsies 12. septembrī.",
        full: "Ikgadējais viskija kultūras festivāls “Riga Whisky & Friends”, atgriezīsies 12. septembrī – trešo gadu pēc kārtas ar kulmināciju vēsturiskajā Rīgas cirkā.",
      },
    },
  },
  {
    id: "bwda",
    name: "Baltic Wine & Drinks Awards",
    shortName: "BWDA",
    websiteLabel: "balticwinelists.com",
    websiteUrl: "https://www.balticwinelists.com/baltic-wine-drinks-awards/winners",
    accentColor: "#fad0c5",
    textColor: "#111111",
    linkColor: "#231F20",
    cardBg: "#231F20",
    cardLogoVariant: "minimal",
    logoVariants: {
      black: asset("bwda-dark.png"),
      minimal: asset("bwda-light.png"),
      darkStars: asset("bwda-dark-stars.png"),
      lightStars: asset("bwda-light-stars.png"),
    },
    infoText: {
      en: {
        short: "Highlighting the best wine lists across Latvia, Lithuania, and Estonia.",
        full: "Baltic Wine & Drinks Awards highlight the best and most wine-lover-friendly wine restaurants and bars–in other words, the best wine lists in Latvia, Lithuania, and Estonia.",
      },
      lv: {
        short: "Izceļ labākās vīna kartes Latvijā, Lietuvā, Igaunijā.",
        full: "Baltic Wine & Drinks Awards sadarbībā ar Liebherr izceļ labākos un vīnmīļiem draudzīgākos vīna restorānus un bārus jeb labākās vīna kartes Latvijā, Lietuvā, Igaunijā.",
      },
    },
  },
  {
    id: "custom",
    name: "Custom",
    shortName: "Custom",
    websiteLabel: "your-site.com",
    websiteUrl: "https://example.com",
    accentColor: "#B59A71",
    textColor: "#111111",
    linkColor: "#B59A71",
    cardBg: "#f1f1f1",
    cardLogoVariant: "custom",
    logoVariants: {
      custom: asset("necom-1.png"),
    },
    infoText: {
      en: {
        short: "Custom signature info text.",
        full: "Custom signature info text.",
      },
      lv: {
        short: "Pielāgots paraksta informatīvais teksts.",
        full: "Pielāgots paraksta informatīvais teksts.",
      },
    },
  },
];

const BRAND_COLORS = [
  { label: "NECom", value: "#B59A71" },
  { label: "RRM", value: "#cc2128" },
  { label: "PNR", value: "#fa4100" },
  { label: "PNR blue", value: "#73b6ff" },
  { label: "RWCH", value: "#e40521" },
  { label: "RWCH light", value: "#f5f5f5" },
  { label: "RWF", value: "#023047" },
  { label: "RWF orange", value: "#ff792c" },
  { label: "BWDA", value: "#fad0c5" },
  { label: "BWDA dark", value: "#231F20" },
  { label: "Minimal", value: MINIMAL_COLOR },
];

const TEXT_COLORS = [
  { label: "Black", value: "#111111" },
  { label: "Dark grey", value: "#222222" },
  { label: "Gmail grey", value: "#5f6368" },
  { label: "BWDA dark", value: "#231F20" },
  { label: "RWF navy", value: "#023047" },
  { label: "Minimal", value: MINIMAL_COLOR },
];

const LINK_COLORS = [
  { label: "NECom", value: "#B59A71" },
  { label: "RRM", value: "#cc2128" },
  { label: "PNR", value: "#fa4100" },
  { label: "PNR blue", value: "#73b6ff" },
  { label: "RWCH", value: "#e40521" },
  { label: "RWF", value: "#023047" },
  { label: "RWF orange", value: "#ff792c" },
  { label: "BWDA dark", value: "#231F20" },
  { label: "Minimal", value: MINIMAL_COLOR },
];

const EMAIL_EXAMPLES = {
  en: [
    {
      email: "aigars@necom.lv",
      subject: "Breakfast with Bordeaux?",
      text: `Friends,
this morning the coffee tasted like Monday, and Monday tasted like badly chilled prosecco.

So I suggest we start the day culturally. Not necessarily with Bordeaux, although dismissing the idea this early would be premature. We could also begin with a noble commitment not to send emails with attachments named “final_final_v12”.

A small step for mankind. A giant leap for inbox civilization.

Cheers,`,
    },
    {
      email: "aigars@necom.lv",
      subject: "A meeting with potential",
      text: `Colleagues,
today’s meeting was like a young Chablis — promising at first, a little sharp in the middle, but by the end you realize there is potential.

Next time, let’s bring fewer slides, more thoughts and, in an ideal world, something edible. Strategy does not happen on an empty stomach. Irritation does.

Life is beautiful,`,
    },
    {
      email: "aigars@necom.lv",
      subject: "On lunch and civilization",
      text: `Friends,
a reminder that lunch is not a sign of weakness. It is a form of civilization.

A person who has not eaten between 12:00 and 15:00 cannot make strategic decisions. They can only move calendar invites around and look at colleagues with a sadness worthy of Burgundy.

Go eat. The world can wait.
`,
    },
    {
      email: "aigars@necom.lv",
      subject: "It is not a crisis if there is cheese",
      text: `Good afternoon,
the situation is, of course, complicated. As always.

But before we call it a crisis, please check three things: is there cheese, is there bread, and is there something that can be opened. If the answer is “yes” to at least two of these, we are still in Europe.

Let’s continue with dignity, calm and a small dose of theatrical confidence.

Cheers,`,
    },
    {
      email: "maveriks@necom.lv",
      subject: "vau?",
      text: "Vau. I honestly didn’t know what to write here. He’s never told me anything memorable enough to stay in my head.",
    },
    {
      email: "tako@necom.lv",
      subject: "vau?",
      text: "VAU. I honestly didn’t know what to write here either. He’s never told me anything memorable enough to stay in my head, either. But his bark is uppercase because he’s a more powerful barker than maveriks@necom.lv.",
    },
    {
      email: "valda@necom.lv",
      subject: "che palle!",
      text: "va fanculo!! si si si si (haha sisi mentioned)",
    },
  ],
  lv: [
    {
      email: "aigars@necom.lv",
      subject: "Brokastis ar bordo?",
      text: `Draugi,
šorīt kafija garšoja pēc pirmdienas, bet pirmdiena — pēc slikti atdzesēta proseko.

Tāpēc ierosinu dienu sākt kulturāli. Ne obligāti ar bordo, lai gan ideju noraidīt būtu pāragri. Var arī ar apņemšanos šodien nesūtīt e-pastus, kuru pielikumi saucas “final_final_v12”.

Mazs solis cilvēcei. Liels solis inbox civilizācijai.

Priekā,`,
    },
    {
      email: "aigars@necom.lv",
      subject: "Sapulce, kurai bija potenciāls",
      text: `Kolēģi,
šodienas sapulce bija kā jauns šablī — sākumā cerīga, vidū mazliet skāba, beigās tomēr saproti, ka potenciāls ir.

Nākamreiz paņemam mazāk slaidu, vairāk domu un, ideālā pasaulē, arī kaut ko ēdamu. Tukšā dūšā stratēģija nerodas. Rodas tikai aizkaitinājums.

Dzīve ir skaista,`,
    },
    {
      email: "aigars@necom.lv",
      subject: "Par pusdienām un civilizāciju",
      text: `Draugi,
atgādinu, ka pusdienas nav vājuma pazīme. Tā ir civilizācijas forma.

Cilvēks, kurš starp 12:00 un 15:00 nav ēdis, nevar pieņemt stratēģiskus lēmumus. Viņš var tikai pārvietot kalendāra ielūgumus un skatīties uz kolēģiem ar burgundieša cienīgu skumju pilnu skatienu.

Ejiet ēst. Pasaule pagaidīs.
`,
    },
    {
      email: "aigars@necom.lv",
      subject: "Krīze nav krīze, ja ir siers",
      text: `Labdien,
situācija, protams, ir sarežģīta. Kā vienmēr.

Bet pirms saucam to par krīzi, lūdzu, pārbaudām trīs lietas: vai ir siers, vai ir maize, vai ir kaut kas atkorķējams. Ja atbilde ir “jā” vismaz uz diviem jautājumiem, mēs vēl esam Eiropā.

Turpinām ar cieņu, mieru un nelielu devu teatrālas pašpārliecības.

Priekā,`,
    },
    {
      email: "maveriks@necom.lv",
      subject: "vau?",
      text: "vau. īsti nezināju, ko te rakstīt. Viņš man nekad nav neko tādu stāstījis, lai būtu palicis atmiņā.",
    },
    {
      email: "tako@necom.lv",
      subject: "vau?",
      text: "VAU. īsti nezināju, ko te rakstīt. Viņš arī man nekad nav neko tādu stāstījis, lai būtu palicis atmiņā. Bet viņam bija uppercase rējiens, jo jaudīgāks rējējs nekā maveriks@necom.lv.",
    },
    {
      email: "valda@necom.lv",
      subject: "che palle!",
      text: "va fanculo!! si si si si (haha sisi mentioned)",
    },
  ],
};

const PASTE_GUIDE = {
  en: [
    {
      client: "Gmail",
      steps: [
        "Open Gmail in a browser, click the gear icon, then See all settings.",
        "In General, scroll to Signature and click Create new.",
        "Paste with Ctrl+V (Cmd+V on Mac).",
        "Pick it under Signature defaults for new emails and replies.",
        "Scroll down and click Save Changes.",
      ],
    },
    {
      client: "Outlook",
      steps: [
        "New Outlook and Outlook on the web: Settings, Account, Signatures.",
        "Classic Outlook for Windows: File, Options, Mail, Signatures.",
        "Outlook for Mac: Outlook menu, Settings, Signatures.",
        "Create a new signature, paste it, set it as default and save.",
      ],
    },
    {
      client: "Apple Mail",
      steps: [
        "Mail menu, Settings, Signatures. Select your account and click +.",
        "Untick Always match my default message font.",
        "Paste the signature into the right-hand box.",
        "If logos do not show, copy again from Safari and paste once more.",
      ],
    },
  ],
  lv: [
    {
      client: "Gmail",
      steps: [
        "Atver Gmail pārlūkā, spied zobrata ikonu un See all settings.",
        "Cilnē General atrodi Signature un spied Create new.",
        "Ielīmē ar Ctrl+V (Mac: Cmd+V).",
        "Sadaļā Signature defaults izvēlies to jauniem e-pastiem un atbildēm.",
        "Lapas apakšā spied Save Changes.",
      ],
    },
    {
      client: "Outlook",
      steps: [
        "Jaunais Outlook un Outlook pārlūkā: Settings, Account, Signatures.",
        "Klasiskais Outlook Windows: File, Options, Mail, Signatures.",
        "Outlook Mac: Outlook izvēlne, Settings, Signatures.",
        "Izveido jaunu parakstu, ielīmē, iestati kā noklusējumu un saglabā.",
      ],
    },
    {
      client: "Apple Mail",
      steps: [
        "Mail izvēlne, Settings, Signatures. Izvēlies kontu un spied +.",
        "Noņem ķeksi Always match my default message font.",
        "Ielīmē parakstu labajā laukā.",
        "Ja logo nerādās, nokopē vēlreiz no Safari un ielīmē no jauna.",
      ],
    },
  ],
};

const DEFAULT_STATE = {
  language: "en",
  previewViewport: "desktop",
  brandId: "necom",
  name: "",
  title: "",
  phone: "",
  email: "",
  showEmail: false,
  address1: "Brīvības iela 40-34, Rīga",
  address2: "LV-1050, Latvia",
  websiteLabel: "www.necom.lv",
  websiteUrl: "https://www.necom.lv",
  infoVariant: "full",
  infoText: BRAND_PRESETS[0].infoText.en.full,
  logoVariant: "minimal",
  logoUrl: BRAND_PRESETS[0].logoVariants.minimal,
  logoSize: 72,
  signatureStyle: "leftBorder",
  contactLayout: "stacked",
  accentColor: BRAND_PRESETS[0].accentColor,
  textColor: "#111111",
  linkColor: BRAND_PRESETS[0].linkColor,
  signatureWidth: 560,
  bannerUrl: "",
  bannerLink: "",
  bannerPosition: "bottom",
  bannerSpacer: 12,
  rows: {
    logo: true,
    contact: true,
    address: true,
    website: true,
    info: true,
    banner: false,
  },
  activeEmailIndex: 0,
};

const TRANSLATIONS = {
  en: {
    appTitle: "Email signature",
    language: "Language",
    stepBrand: "Brand",
    stepBrandHint: "Logo, colours, website and info text follow the brand you pick.",
    stepYou: "Your details",
    stepCompany: "Company details",
    stepLook: "Appearance",
    moreOptions: "More options",
    nameLabel: "Name",
    titleLabel: "Job title",
    phoneLabel: "Phone",
    emailLabel: "Email",
    showEmailLabel: "Show email in the signature",
    address1Label: "Address",
    address2Label: "Postcode and country",
    websiteLabelLabel: "Website text",
    websiteUrlLabel: "Website link",
    infoTextLabel: "Info text",
    infoShort: "Short",
    infoFull: "Full",
    styleLabel: "Border",
    styleLeftBorder: "Left",
    styleTopBorder: "Top",
    contactLayoutLabel: "Contacts",
    contactLayoutStacked: "Stacked",
    contactLayoutInline: "One line",
    logoVariantLabel: "Logo version",
    logoBlack: "Black",
    logoMinimal: "Minimal",
    logoOrange: "Orange",
    logoDarkStars: "Dark stars",
    logoLightStars: "Light stars",
    logoCustom: "Custom",
    logoSizeLabel: "Logo size",
    signatureWidthLabel: "Max width",
    accentLabel: "Accent colour",
    linkColorLabel: "Link colour",
    textColorLabel: "Text colour",
    customColor: "Pick another colour",
    rowsLabel: "Show in signature",
    rowLogo: "Logo",
    rowContact: "Phone and email",
    rowAddress: "Address",
    rowWebsite: "Website",
    rowInfo: "Info text",
    rowBanner: "Banner",
    bannerTitle: "Banner",
    bannerUrlLabel: "Banner image URL",
    bannerLinkLabel: "Banner link",
    bannerPositionLabel: "Position",
    bannerTop: "Top",
    bannerAfterHeader: "After name",
    bannerAfterContact: "After contacts",
    bannerBottom: "Bottom",
    bannerSpacerLabel: "Spacing above",
    logoUrlLabel: "Logo image URL",
    logoUrlHint: "Must be a public https:// address, or the logo will not show for recipients.",
    resetDesign: "Reset appearance",
    previewTitle: "Preview",
    desktopView: "Desktop",
    mobileView: "Mobile",
    shuffleEmail: "Try another example email",
    copyRendered: "Copy signature",
    copyHtml: "Copy HTML",
    copiedShort: "Copied",
    copiedRendered: "Copied. Now paste it into your email signature settings.",
    copiedHtml: "HTML copied.",
    copiedFallback: "Copied as HTML text. Your browser blocked rich copying.",
    copyFailed: "Copy failed. Select the preview and copy it manually.",
    nameMissing: "Add your name first, then copy.",
    installTitle: "Add it to your email",
    installNote: "After saving, send yourself one test email.",
    namePlaceholder: "Your name",
    titlePlaceholder: "Your job title",
    phonePlaceholder: "+371 2000 0000",
    emailPlaceholder: "name@necom.lv",
    toMe: "to me",
    jumpToPreview: "Preview and copy",
  },
  lv: {
    appTitle: "E-pasta paraksts",
    language: "Valoda",
    stepBrand: "Zīmols",
    stepBrandHint: "Logo, krāsas, mājaslapa un info teksts mainās līdz ar zīmolu.",
    stepYou: "Tavi dati",
    stepCompany: "Uzņēmuma dati",
    stepLook: "Izskats",
    moreOptions: "Papildu iestatījumi",
    nameLabel: "Vārds",
    titleLabel: "Amats",
    phoneLabel: "Telefons",
    emailLabel: "E-pasts",
    showEmailLabel: "Rādīt e-pastu parakstā",
    address1Label: "Adrese",
    address2Label: "Pasta indekss un valsts",
    websiteLabelLabel: "Mājaslapas teksts",
    websiteUrlLabel: "Mājaslapas saite",
    infoTextLabel: "Info teksts",
    infoShort: "Īss",
    infoFull: "Pilns",
    styleLabel: "Mala",
    styleLeftBorder: "Kreisā",
    styleTopBorder: "Augšējā",
    contactLayoutLabel: "Kontakti",
    contactLayoutStacked: "Rindās",
    contactLayoutInline: "Vienā rindā",
    logoVariantLabel: "Logo versija",
    logoBlack: "Melns",
    logoMinimal: "Minimāls",
    logoOrange: "Oranžs",
    logoDarkStars: "Tumšas zvaigznes",
    logoLightStars: "Gaišas zvaigznes",
    logoCustom: "Pielāgots",
    logoSizeLabel: "Logo izmērs",
    signatureWidthLabel: "Maks. platums",
    accentLabel: "Akcenta krāsa",
    linkColorLabel: "Saites krāsa",
    textColorLabel: "Teksta krāsa",
    customColor: "Izvēlēties citu krāsu",
    rowsLabel: "Rādīt parakstā",
    rowLogo: "Logo",
    rowContact: "Telefonu un e-pastu",
    rowAddress: "Adresi",
    rowWebsite: "Mājaslapu",
    rowInfo: "Info tekstu",
    rowBanner: "Baneri",
    bannerTitle: "Baneris",
    bannerUrlLabel: "Banera attēla URL",
    bannerLinkLabel: "Banera saite",
    bannerPositionLabel: "Novietojums",
    bannerTop: "Augšā",
    bannerAfterHeader: "Pēc vārda",
    bannerAfterContact: "Pēc kontaktiem",
    bannerBottom: "Apakšā",
    bannerSpacerLabel: "Atstarpe virs",
    logoUrlLabel: "Logo attēla URL",
    logoUrlHint: "Jābūt publiskai https:// adresei, citādi saņēmējiem logo nerādīsies.",
    resetDesign: "Atiestatīt izskatu",
    previewTitle: "Priekšskatījums",
    desktopView: "Dators",
    mobileView: "Telefons",
    shuffleEmail: "Cits piemēra e-pasts",
    copyRendered: "Kopēt parakstu",
    copyHtml: "Kopēt HTML",
    copiedShort: "Nokopēts",
    copiedRendered: "Nokopēts. Tagad ielīmē to e-pasta paraksta iestatījumos.",
    copiedHtml: "HTML nokopēts.",
    copiedFallback: "Nokopēts kā HTML teksts. Pārlūks bloķēja pilno kopēšanu.",
    copyFailed: "Kopēšana neizdevās. Iezīmē priekšskatījumu un nokopē to pats.",
    nameMissing: "Vispirms ieraksti savu vārdu.",
    installTitle: "Pievieno parakstu e-pastam",
    installNote: "Pēc saglabāšanas nosūti sev testa e-pastu.",
    namePlaceholder: "Vārds Uzvārds",
    titlePlaceholder: "Amats",
    phonePlaceholder: "+371 2000 0000",
    emailPlaceholder: "vards@necom.lv",
    toMe: "man",
    jumpToPreview: "Priekšskatījums un kopēšana",
  },
};

const CHOICES = {
  signatureStyle: [
    { value: "leftBorder", labelKey: "styleLeftBorder" },
    { value: "topBorder", labelKey: "styleTopBorder" },
  ],
  contactLayout: [
    { value: "stacked", labelKey: "contactLayoutStacked" },
    { value: "inline", labelKey: "contactLayoutInline" },
  ],
  infoVariant: [
    { value: "short", labelKey: "infoShort" },
    { value: "full", labelKey: "infoFull" },
  ],
  previewViewport: [
    { value: "desktop", labelKey: "desktopView" },
    { value: "mobile", labelKey: "mobileView" },
  ],
  language: [
    { value: "en", label: "EN" },
    { value: "lv", label: "LV" },
  ],
};

const BANNER_POSITIONS = [
  { value: "top", labelKey: "bannerTop" },
  { value: "afterHeader", labelKey: "bannerAfterHeader" },
  { value: "afterContact", labelKey: "bannerAfterContact" },
  { value: "bottom", labelKey: "bannerBottom" },
];

const APPEARANCE_KEYS = ["signatureStyle", "contactLayout", "logoSize", "signatureWidth", "rows", "bannerPosition", "bannerSpacer"];

const elements = {};
let state = loadState();
let activeInstallClient = 0;

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[id]").forEach((node) => {
    elements[node.id] = node;
  });
  renderBrandTiles();
  bindEvents();
  render();
});

// ---------------------------------------------------------------------------
// State helpers

function t(key) {
  return TRANSLATIONS[state.language]?.[key] ?? TRANSLATIONS.en[key] ?? key;
}

function currentBrand() {
  return BRAND_PRESETS.find((brand) => brand.id === state.brandId) || BRAND_PRESETS[0];
}

function getBrandLogo(brand) {
  return brand.logoVariants[brand.cardLogoVariant] || Object.values(brand.logoVariants)[0];
}

function update(changes) {
  Object.assign(state, changes);
  saveState();
  render();
}

function applyBrand(brandId) {
  const brand = BRAND_PRESETS.find((item) => item.id === brandId);
  if (!brand) return;

  update({
    brandId: brand.id,
    websiteLabel: brand.websiteLabel,
    websiteUrl: brand.websiteUrl,
    accentColor: brand.accentColor,
    textColor: brand.textColor,
    linkColor: brand.linkColor || brand.accentColor,
    logoVariant: brand.cardLogoVariant,
    logoUrl: getBrandLogo(brand),
    infoText: getBrandInfoText(brand, state.language, state.infoVariant),
  });
}

function resetAppearance() {
  const defaults = structuredClone(DEFAULT_STATE);
  APPEARANCE_KEYS.forEach((key) => {
    state[key] = defaults[key];
  });
  applyBrand(state.brandId);
}

// ---------------------------------------------------------------------------
// Events

function bindEvents() {
  document.addEventListener("input", (event) => {
    const field = event.target.dataset.field;
    if (field) {
      const value = event.target.type === "range" ? Number(event.target.value) : event.target.value;
      update({ [field]: value });
      return;
    }

    const colorTarget = event.target.dataset.customColor;
    if (colorTarget) {
      update({ [colorTarget]: normalizeHex(event.target.value) });
    }
  });

  document.addEventListener("change", (event) => {
    const { row, toggle } = event.target.dataset;
    if (row) {
      update({ rows: { ...state.rows, [row]: event.target.checked } });
    } else if (toggle) {
      update({ [toggle]: event.target.checked });
    } else if (event.target.id === "bannerPositionInput") {
      update({ bannerPosition: event.target.value });
    }
  });

  document.addEventListener("click", (event) => {
    const choice = event.target.closest("[data-choice-value]");
    if (choice) {
      handleChoice(choice.closest("[data-choice]").dataset.choice, choice.dataset.choiceValue);
      return;
    }

    const swatch = event.target.closest("[data-swatch]");
    if (swatch) {
      update({ [swatch.closest("[data-swatches]").dataset.swatches]: swatch.dataset.swatch });
      return;
    }

    const brand = event.target.closest("[data-brand-id]");
    if (brand) {
      applyBrand(brand.dataset.brandId);
      return;
    }

    const installTab = event.target.closest("[data-install-index]");
    if (installTab) {
      activeInstallClient = Number(installTab.dataset.installIndex);
      renderInstallGuide();
    }
  });

  elements.copyRenderedButton.addEventListener("click", copyRenderedSignature);
  elements.copyHtmlButton.addEventListener("click", copyHtmlSignature);
  elements.shuffleEmailButton.addEventListener("click", shuffleEmail);
  elements.resetDesignButton.addEventListener("click", resetAppearance);
  elements.installTabs.addEventListener("keydown", handleInstallTabKeys);

  // On narrow screens the preview sits below the form; hide the shortcut once it is in view.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      elements.jumpToPreview.classList.toggle("is-hidden", entry.isIntersecting);
    }).observe(elements.output);
  }
}

function handleChoice(name, value) {
  if (name === "language") {
    const brand = currentBrand();
    update({ language: value, activeEmailIndex: 0, infoText: getBrandInfoText(brand, value, state.infoVariant) });
  } else if (name === "infoVariant") {
    update({ infoVariant: value, infoText: getCurrentBrandInfoText(value) });
  } else if (name === "logoVariant") {
    update({ logoVariant: value, logoUrl: currentBrand().logoVariants[value] || state.logoUrl });
  } else {
    update({ [name]: value });
  }
}

function handleInstallTabKeys(event) {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  const count = (PASTE_GUIDE[state.language] || PASTE_GUIDE.en).length;
  activeInstallClient = (activeInstallClient + (event.key === "ArrowRight" ? 1 : count - 1)) % count;
  renderInstallGuide();
  elements.installTabs.querySelector(`[data-install-index="${activeInstallClient}"]`)?.focus();
}

// ---------------------------------------------------------------------------
// Rendering

function render() {
  document.documentElement.lang = state.language;
  translateStaticText();
  syncFields();
  renderChoices();
  renderSwatches();
  renderBrandState();
  renderInstallGuide();
  renderPreview();
}

function translateStaticText() {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
  });
  document.title = `${t("appTitle")} · NECom`;
}

// Only touch inputs whose value differs, so the caret never jumps while typing.
function syncFields() {
  document.querySelectorAll("[data-field]").forEach((input) => {
    const value = String(state[input.dataset.field] ?? "");
    if (input.value !== value) input.value = value;
  });
  document.querySelectorAll("[data-row]").forEach((input) => {
    input.checked = Boolean(state.rows[input.dataset.row]);
  });
  document.querySelectorAll("[data-toggle]").forEach((input) => {
    input.checked = Boolean(state[input.dataset.toggle]);
  });
  document.querySelectorAll("[data-value-for]").forEach((node) => {
    node.textContent = `${state[node.dataset.valueFor]}px`;
  });

  const position = elements.bannerPositionInput;
  position.innerHTML = BANNER_POSITIONS.map(
    (option) => `<option value="${option.value}">${escapeHtml(t(option.labelKey))}</option>`,
  ).join("");
  position.value = state.bannerPosition;

  elements.bannerFields.hidden = !state.rows.banner;
}

function renderChoices() {
  const logoOptions = Object.keys(currentBrand().logoVariants).map((key) => ({
    value: key,
    labelKey: `logo${capitalize(key)}`,
  }));
  const groups = { ...CHOICES, logoVariant: logoOptions };

  document.querySelectorAll("[data-choice]").forEach((group) => {
    const name = group.dataset.choice;
    const options = groups[name] || [];
    group.hidden = options.length < 2;
    group.innerHTML = options
      .map((option) => {
        const selected = String(state[name]) === option.value;
        return `<button type="button" role="radio" aria-checked="${selected}" data-choice-value="${option.value}">${escapeHtml(option.label || t(option.labelKey))}</button>`;
      })
      .join("");
  });

  elements.logoVariantField.hidden = logoOptions.length < 2;
}

function renderSwatches() {
  const sets = { accentColor: BRAND_COLORS, linkColor: LINK_COLORS, textColor: TEXT_COLORS };

  Object.entries(sets).forEach(([key, colors]) => {
    const container = document.querySelector(`[data-swatches="${key}"]`);
    const current = normalizeHex(state[key]);
    const isPreset = colors.some((color) => normalizeHex(color.value) === current);

    container.innerHTML = `
      ${colors
        .map(({ label, value }) => {
          const selected = normalizeHex(value) === current;
          return `<button type="button" class="swatch" role="radio" aria-checked="${selected}" title="${escapeAttribute(label)}" aria-label="${escapeAttribute(label)}" data-swatch="${normalizeHex(value)}" style="--swatch:${normalizeHex(value)}"></button>`;
        })
        .join("")}
      <label class="swatch swatch--custom" title="${escapeAttribute(t("customColor"))}" aria-checked="${!isPreset}" style="--swatch:${current}">
        <span class="visually-hidden">${escapeHtml(t("customColor"))}</span>
        <input type="color" data-custom-color="${key}" value="${current}" />
      </label>
    `;

    document.querySelector(`[data-hex-for="${key}"]`).textContent = current;
  });
}

function renderBrandTiles() {
  elements.brandGrid.innerHTML = BRAND_PRESETS.map((brand) => {
    const logo =
      brand.id === "custom"
        ? `<span class="brand-tile__plus" aria-hidden="true">+</span>`
        : `<img src="${escapeAttribute(getBrandLogo(brand))}" alt="" loading="lazy" />`;
    return `
      <button type="button" class="brand-tile${brand.id === "custom" ? " brand-tile--custom" : ""}" role="radio" data-brand-id="${brand.id}" style="--tile-bg:${brand.cardBg}">
        <span class="brand-tile__mark">${logo}</span>
        <span class="brand-tile__name">${escapeHtml(brand.shortName)}</span>
      </button>
    `;
  }).join("");
}

function renderBrandState() {
  document.querySelectorAll("[data-brand-id]").forEach((tile) => {
    const selected = tile.dataset.brandId === state.brandId;
    tile.setAttribute("aria-checked", String(selected));
    tile.title = BRAND_PRESETS.find((brand) => brand.id === tile.dataset.brandId)?.name || "";
  });
  elements.logoUrlField.hidden = state.brandId !== "custom";
}

function renderInstallGuide() {
  const guide = PASTE_GUIDE[state.language] || PASTE_GUIDE.en;
  activeInstallClient = Math.min(activeInstallClient, guide.length - 1);

  elements.installTabs.innerHTML = guide
    .map(({ client }, index) => {
      const selected = index === activeInstallClient;
      return `<button type="button" role="tab" id="install-tab-${index}" aria-controls="installPanel" aria-selected="${selected}" tabindex="${selected ? 0 : -1}" data-install-index="${index}">${escapeHtml(client)}</button>`;
    })
    .join("");

  elements.installPanel.setAttribute("aria-labelledby", `install-tab-${activeInstallClient}`);
  elements.installPanel.innerHTML = `<ol>${guide[activeInstallClient].steps
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join("")}</ol>`;
}

function renderPreview() {
  const examples = EMAIL_EXAMPLES[state.language] || EMAIL_EXAMPLES.en;
  const example = examples[state.activeEmailIndex % examples.length];
  const senderName = state.name.trim() || t("namePlaceholder");
  const senderEmail = state.email.trim() || t("emailPlaceholder");

  elements.previewSubject.textContent = example.subject;
  elements.previewSenderName.textContent = senderName;
  elements.previewSenderEmail.textContent = `<${senderEmail}>`;
  elements.previewTo.textContent = t("toMe");
  elements.previewAvatar.textContent = senderName.trim().charAt(0).toUpperCase() || "N";
  elements.previewAvatar.style.background = sanitizeColor(state.accentColor, "#b59a71");
  elements.previewAvatar.style.color = isLightColor(sanitizeColor(state.accentColor, "#b59a71")) ? "#111111" : "#ffffff";
  elements.previewBody.textContent = example.text;
  elements.previewFrame.dataset.viewport = state.previewViewport;
  elements.signaturePreview.innerHTML = buildSignatureHtml({ editable: true });
}

function shuffleEmail() {
  const examples = EMAIL_EXAMPLES[state.language] || EMAIL_EXAMPLES.en;
  update({ activeEmailIndex: (state.activeEmailIndex + 1) % examples.length });
}

// ---------------------------------------------------------------------------
// Saved state (shared key with v1.0 so people keep their details)

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") {
      return structuredClone(DEFAULT_STATE);
    }

    const merged = {
      ...structuredClone(DEFAULT_STATE),
      ...saved,
      rows: { ...DEFAULT_STATE.rows, ...(saved.rows || {}) },
    };

    if (!BRAND_PRESETS.some((brand) => brand.id === merged.brandId)) {
      merged.brandId = "necom";
    }

    if (merged.signatureStyle === "classic") {
      merged.signatureStyle = "leftBorder";
    }

    if (merged.signatureStyle === "modern") {
      merged.signatureStyle = "topBorder";
    }

    if (!["stacked", "inline"].includes(merged.contactLayout)) {
      merged.contactLayout = "stacked";
    }

    if (!merged.linkColor) {
      const mergedBrand = BRAND_PRESETS.find((brand) => brand.id === merged.brandId) || BRAND_PRESETS[0];
      merged.linkColor = mergedBrand.linkColor || merged.accentColor;
    }

    if (merged.logoVariant === "white") {
      merged.logoVariant = "minimal";
    }

    merged.logoUrl = migrateAssetUrl(merged.logoUrl);

    // Never hand one person's untouched sample details to the rest of the team.
    const hasLegacySample = Object.entries(LEGACY_PERSONAL_DEFAULTS).every(
      ([key, value]) => merged[key] === value,
    );
    if (hasLegacySample) {
      Object.keys(LEGACY_PERSONAL_DEFAULTS).forEach((key) => {
        merged[key] = "";
      });
    }

    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

// Relative paths only work inside this app, never in a recipient's inbox, and our own
// logos should always point at the current asset host.
function migrateAssetUrl(url) {
  if (typeof url !== "string" || !url) return url;
  if (url.startsWith("/")) return asset(url.replace(/^\/+/, "").split("/").pop());
  const legacyHost = LEGACY_ASSET_HOSTS.find((host) => url.startsWith(`${host}/`));
  return legacyHost ? asset(url.slice(legacyHost.length + 1)) : url;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ---------------------------------------------------------------------------
// Signature HTML. Table layout + inline CSS for Gmail, Outlook and Apple Mail.

function buildSignatureHtml(options = {}) {
  const editable = Boolean(options.editable);
  const accent = sanitizeColor(state.accentColor, DEFAULT_STATE.accentColor);
  const text = sanitizeColor(state.textColor, DEFAULT_STATE.textColor);
  const link = sanitizeColor(state.linkColor, DEFAULT_STATE.linkColor);
  const width = clamp(Number(state.signatureWidth), 300, 620);
  const logoSize = clamp(Number(state.logoSize), 40, 160);
  const logoCellWidth = logoSize + 20;
  const borderStyle =
    state.signatureStyle === "topBorder"
      ? `border:1px solid #e8e8e8; border-top:5px solid ${accent};`
      : `border:1px solid #e6e6e6; border-left:6px solid ${accent};`;

  const rows = [];
  maybeAddBanner(rows, "top", width);

  rows.push(`
    <tr>
      <td style="padding:14px 14px 12px 14px; font-family:Arial, Helvetica, sans-serif; color:${text};">
        ${renderHeaderTable({ editable, logoSize, logoCellWidth, text })}
      </td>
    </tr>
  `);

  maybeAddBanner(rows, "afterHeader", width);

  const detailRows = renderDetailRows({ editable, link, text });
  if (detailRows) {
    rows.push(`
      <tr>
        <td style="padding:0 14px 12px 14px; font-family:Arial, Helvetica, sans-serif; color:${text};">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%; border-collapse:collapse;">
            <tr>
              <td style="border-top:1px solid #efefef; padding-top:10px; font-size:13px; line-height:18px; color:${text};">
                ${detailRows}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `);
  }

  maybeAddBanner(rows, "afterContact", width);

  if (state.rows.info && state.infoText.trim()) {
    rows.push(`
      <tr>
        <td style="padding:0 14px 14px 14px; font-family:Arial, Helvetica, sans-serif; color:${text};">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%; border-collapse:collapse;">
            <tr>
              <td style="border-top:1px solid #efefef; padding-top:10px; font-size:12px; line-height:16px; color:#444444;">
                <div${editableAttr(editable, "infoText")} style="font-size:12px; line-height:16px; color:#444444;">${escapeHtml(state.infoText).replace(/\n/g, "<br>")}</div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `);
  }

  maybeAddBanner(rows, "bottom", width);

  // The width attribute is what classic Outlook (Word engine) uses; webmail and phones
  // follow the inline width/max-width instead, so the signature can shrink on mobile.
  // Borders sit on a cell rather than the table because Outlook draws those reliably.
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="${width}" style="border-collapse:collapse; width:100%; max-width:${width}px; mso-table-lspace:0pt; mso-table-rspace:0pt;">
      <tr>
        <td style="padding:0; ${borderStyle}">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse; width:100%;">
            ${rows.join("")}
          </table>
        </td>
      </tr>
    </table>
  `.trim();
}

function renderHeaderTable({ editable, logoSize, logoCellWidth, text }) {
  const logoHtml =
    state.rows.logo && state.logoUrl.trim()
      ? `
        <td width="${logoCellWidth}" valign="middle" align="right" style="padding:0 0 0 12px; width:${logoCellWidth}px; min-width:${logoCellWidth}px; text-align:right; vertical-align:middle; white-space:nowrap;">
          <img src="${escapeAttribute(state.logoUrl.trim())}" alt="${escapeAttribute(currentBrand().name)}" width="${logoSize}" style="display:block; width:${logoSize}px; max-width:${logoSize}px; height:auto; margin:0 0 0 auto; border:0; outline:none; text-decoration:none;" />
        </td>
      `
      : "";

  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%; border-collapse:collapse; table-layout:fixed;">
      <tr>
        <td valign="middle" style="padding:0; vertical-align:middle; font-size:16px; line-height:20px; color:${text};">
          ${editable || state.name.trim() ? `<div${editableAttr(editable, "name")} style="font-weight:700; color:${text};">${escapeHtml(state.name)}</div>` : ""}
          ${editable || state.title.trim() ? `<div${editableAttr(editable, "title")} style="margin-top:2px; font-size:12px; line-height:16px; color:#222222;">${escapeHtml(state.title)}</div>` : ""}
        </td>
        ${logoHtml}
      </tr>
    </table>
  `;
}

function renderDetailRows({ editable, link, text }) {
  const blocks = [];

  if (state.rows.address) {
    if (state.address1.trim()) {
      blocks.push(`<div${editableAttr(editable, "address1")} style="color:${text};">${escapeHtml(state.address1)}</div>`);
    }
    if (state.address2.trim()) {
      blocks.push(`<div${editableAttr(editable, "address2")} style="color:${text};">${escapeHtml(state.address2)}</div>`);
    }
  }

  const contactHtml =
    state.contactLayout === "inline"
      ? renderInlineContact({ link, text })
      : renderStackedContact({ link, text });

  if (contactHtml) {
    blocks.push(contactHtml);
  }

  return blocks.join("");
}

function renderStackedContact({ link, text }) {
  const rows = [];

  if (state.rows.contact && state.phone.trim()) {
    rows.push(`
      <tr>
        <td width="18" valign="top" style="width:18px; padding:0 8px 2px 0; color:#5f6368; font-weight:700;">T</td>
        <td valign="top" style="padding:0 0 2px 0;">
          <a href="tel:${escapeAttribute(phoneHref(state.phone))}" style="color:${text}; text-decoration:none; white-space:nowrap;">${escapeHtml(state.phone)}</a>
        </td>
      </tr>
    `);
  }

  if (state.rows.contact && state.showEmail && state.email.trim()) {
    rows.push(`
      <tr>
        <td width="18" valign="top" style="width:18px; padding:0 8px 2px 0; color:#5f6368; font-weight:700;">E</td>
        <td valign="top" style="padding:0 0 2px 0;">
          <a href="mailto:${escapeAttribute(state.email.trim())}" style="color:${text}; text-decoration:none; word-break:break-word;">${escapeHtml(state.email.trim())}</a>
        </td>
      </tr>
    `);
  }

  if (state.rows.website && state.websiteUrl.trim() && state.websiteLabel.trim()) {
    rows.push(`
      <tr>
        <td width="18" valign="top" style="width:18px; padding:0 8px 0 0; color:#5f6368; font-weight:700;">W</td>
        <td valign="top" style="padding:0;">
          <a href="${escapeAttribute(normalizeUrl(state.websiteUrl))}" style="color:${link}; text-decoration:underline; word-break:break-word;">${escapeHtml(state.websiteLabel)}</a>
        </td>
      </tr>
    `);
  }

  if (!rows.length) return "";

  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; margin-top:4px;">
      ${rows.join("")}
    </table>
  `;
}

function renderInlineContact({ link, text }) {
  const items = [];

  if (state.rows.contact && state.phone.trim()) {
    items.push(`
      <span style="display:inline-block; white-space:nowrap;">
        <span style="color:#5f6368; font-weight:700;">T</span>&nbsp;
        <a href="tel:${escapeAttribute(phoneHref(state.phone))}" style="color:${text}; text-decoration:none;">${escapeHtml(state.phone)}</a>
      </span>
    `);
  }

  if (state.rows.contact && state.showEmail && state.email.trim()) {
    items.push(`
      <span style="display:inline-block;">
        <span style="color:#5f6368; font-weight:700;">E</span>&nbsp;
        <a href="mailto:${escapeAttribute(state.email.trim())}" style="color:${text}; text-decoration:none; word-break:break-word;">${escapeHtml(state.email.trim())}</a>
      </span>
    `);
  }

  if (state.rows.website && state.websiteUrl.trim() && state.websiteLabel.trim()) {
    items.push(`
      <span style="display:inline-block;">
        <span style="color:#5f6368; font-weight:700;">W</span>&nbsp;
        <a href="${escapeAttribute(normalizeUrl(state.websiteUrl))}" style="color:${link}; text-decoration:underline; word-break:break-word;">${escapeHtml(state.websiteLabel)}</a>
      </span>
    `);
  }

  if (!items.length) return "";

  return `
    <div style="margin-top:4px; color:${text};">
      ${items.join(`<span style="color:#c0c0c0;">&nbsp;&nbsp;|&nbsp;&nbsp;</span>`)}
    </div>
  `;
}

function maybeAddBanner(rows, position, width) {
  if (!state.rows.banner || state.bannerPosition !== position || !state.bannerUrl.trim()) return;

  const spacer = clamp(Number(state.bannerSpacer), 0, 32);
  const image = `<img src="${escapeAttribute(state.bannerUrl.trim())}" alt="Banner" width="${width}" style="display:block; width:100%; max-width:${width}px; height:auto; border:0; outline:none; text-decoration:none;" />`;
  const linked = state.bannerLink.trim()
    ? `<a href="${escapeAttribute(normalizeUrl(state.bannerLink))}" style="display:block; border:0; text-decoration:none;">${image}</a>`
    : image;

  rows.push(`
    <tr>
      <td style="padding:${position === "top" ? "0" : `${spacer}px 0 0 0`}; font-family:Arial, Helvetica, sans-serif;">
        ${linked}
      </td>
    </tr>
  `);
}

// ---------------------------------------------------------------------------
// Clipboard

async function copyRenderedSignature() {
  if (!state.name.trim()) {
    setCopyStatus(t("nameMissing"));
    elements.nameInput.focus();
    return;
  }

  const html = buildSignatureHtml({ editable: false });

  try {
    if (navigator.clipboard && window.ClipboardItem) {
      const item = new ClipboardItem({
        "text/html": new Blob([html], { type: "text/html" }),
        "text/plain": new Blob([signaturePlainText()], { type: "text/plain" }),
      });
      await navigator.clipboard.write([item]);
      setCopyStatus(t("copiedRendered"), elements.copyRenderedButton);
      return;
    }

    await navigator.clipboard.writeText(html);
    setCopyStatus(t("copiedFallback"), elements.copyRenderedButton);
  } catch {
    const copied = legacyCopyHtml(html);
    setCopyStatus(copied ? t("copiedRendered") : t("copyFailed"), elements.copyRenderedButton);
  }
}

async function copyHtmlSignature() {
  if (!state.name.trim()) {
    setCopyStatus(t("nameMissing"));
    elements.nameInput.focus();
    return;
  }

  try {
    await navigator.clipboard.writeText(buildSignatureHtml({ editable: false }));
    setCopyStatus(t("copiedHtml"), elements.copyHtmlButton);
  } catch {
    setCopyStatus(t("copyFailed"));
  }
}

function legacyCopyHtml(html) {
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.left = "-9999px";
  container.innerHTML = html;
  document.body.appendChild(container);

  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(container);
  selection.removeAllRanges();
  selection.addRange(range);

  let success = false;
  try {
    success = document.execCommand("copy");
  } finally {
    selection.removeAllRanges();
    container.remove();
  }

  return success;
}

function setCopyStatus(message, button) {
  elements.copyStatus.textContent = message;
  window.clearTimeout(setCopyStatus.timeoutId);

  const done = button && [t("copiedRendered"), t("copiedHtml"), t("copiedFallback")].includes(message);
  [elements.copyRenderedButton, elements.copyHtmlButton].forEach((node) => node.classList.remove("is-done"));
  if (done) {
    button.classList.add("is-done");
    button.querySelector("[data-copy-label]").textContent = t("copiedShort");
  }

  setCopyStatus.timeoutId = window.setTimeout(() => {
    elements.copyStatus.textContent = "";
    [elements.copyRenderedButton, elements.copyHtmlButton].forEach((node) => {
      node.classList.remove("is-done");
      const label = node.querySelector("[data-copy-label]");
      label.textContent = t(label.dataset.i18n);
    });
  }, 3200);
}

function signaturePlainText() {
  const parts = [state.name, state.title];

  if (state.rows.address) {
    parts.push(state.address1, state.address2);
  }

  if (state.rows.contact) {
    parts.push(state.phone);
    if (state.showEmail) parts.push(state.email);
  }

  if (state.rows.website) {
    parts.push(state.websiteLabel);
  }

  if (state.rows.info) {
    parts.push(state.infoText);
  }

  return parts.filter(Boolean).join("\n");
}

// ---------------------------------------------------------------------------
// Helpers

function getCurrentBrandInfoText(variant) {
  return getBrandInfoText(currentBrand(), state.language, variant);
}

function getBrandInfoText(brand, language, variant) {
  return (
    brand.infoText?.[language]?.[variant] ||
    brand.infoText?.[language]?.full ||
    brand.infoText?.en?.[variant] ||
    brand.infoText?.en?.full ||
    ""
  );
}

// In the on-page preview, empty name/title fields show a grey placeholder.
// The copied signature (editable = false) never carries these attributes.
function editableAttr(preview, field) {
  if (!preview) return "";
  const placeholderKey = `${field}Placeholder`;
  return TRANSLATIONS.en[placeholderKey] ? ` data-placeholder="${escapeAttribute(t(placeholderKey))}"` : "";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

function sanitizeColor(value, fallback) {
  return /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback;
}

function normalizeHex(value) {
  const trimmed = String(value || "").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
    return trimmed.toUpperCase();
  }
  return "#000000";
}

function isLightColor(hex) {
  const rgb = hexToRgb(hex);
  return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000 > 205;
}

function hexToRgb(hex) {
  const normalized = normalizeHex(hex).replace("#", "");
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  };
}

function rgbToHex(r, g, b) {
  return `#${[r, g, b]
    .map((value) => clamp(Number(value), 0, 255).toString(16).padStart(2, "0"))
    .join("")}`.toUpperCase();
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function phoneHref(phone) {
  return phone.replace(/[^\d+]/g, "");
}

function normalizeUrl(url) {
  const trimmed = String(url || "").trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed) || /^tel:/i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
