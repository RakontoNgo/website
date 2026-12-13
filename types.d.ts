export interface SanityDocument {
  _id: string;
  _createdAt: string;
  _rev: string;
  _updatedAt: string;
  _type: string;
}

export interface Span {
  _key: string;
  _type: 'span';
  marks: string[];
  text: string;
}

export interface IColor {
  alpha: number;
  _type: string;
  hex: string;
}

export interface Slug {
  _type: 'slug';
  current: string;
}

export interface Block {
  _key: string;
  _type: 'block';
  children: Span[];
  markDefs: any[];
  style: 'normal' | 'h1' | 'h2' | 'h3' | 'h4' | 'bloclquote';
}

export interface SanityImage {
  _type: Image;
  alt?: string;
  asset: {
    _type: 'reference';
    _ref: string;
  };
}

export interface Subject extends SanityDocument {
  description: string;
  titleFr: string;
  titleEn: string;
  subjectColor: IColor;
}

export interface IPartners extends SanityDocument {
  name: string;
  link: string;
  logo: SanityImage;
}

export interface Author extends SanityDocument {
  bio: Block[];
  image: Image;
  name: string;
  slug: Slug;
}

export interface IYear extends SanityDocument {
  year: number;
  _type: string;
}

export interface SanityPage extends SanityDocument {
  keywords: string[];
  title: string;
  description: string;
  link: string;
  pageBuilder: any;
}

export interface INavLinks extends SanityDocument {
  nameEn: string;
  nameFr: string;
  link: string;
  orderPlace: string;
}

export interface ISocialMedia extends SanityDocument {
  name: string;
  link: string;
  icon: SanityImage;
  iconWhite: SanityImage;
}

export interface IHomePage extends SanityPage {
  pageBuilder: [
    {
      _type: string;
      _key: string;
      titleFr: string;
      titleEn: string;
      textEn: string;
      textFr: string;
      image: SanityImage;
    },
    {
      _type: string;
      _key: string;
      titleFr: string;
      titleEn: string;
      textEn: string;
      textFr: string;
      callToAction: {
        link: string;
        nameFr: string;
        nameEn: string;
      };
    },
  ];
}

export interface IHomePresentationSection {
  eyebrowEn?: string;
  eyebrowFr?: string;
  headlineEn?: string;
  headlineFr?: string;
  _type: string;
  _key: string;
  textEn: string;
  textFr: string;
  contentType: {
    _key: string;
    nameEn: string;
    nameFr: string;
    descriptionEn: string;
    descriptionFr: string;
    keywordsEn?: string[];
    keywordsFr?: string[];
    image: SanityImage;
    color: {
      hex: string;
    };
  }[];
}

export interface IHomeOurProjectSection {
  featuredProjects?: { _ref: string }[];
  _type: string;
  _key: string;
  titleFr: string;
  titleEn: string;
  textEn: string;
  textFr: string;
  projectCategories: {
    _key: string;
    nameFr: string;
    nameEn: string;
    link: string;
  }[];
  callToAction: {
    link: string;
    nameFr: string;
    nameEn: string;
  };
}

export interface IEngagementCard {
  titleEn: string;
  titleFr: string;
  descriptionEn: string;
  descriptionFr: string;
  href: string;
}

export interface IHomeHeader {
  engagementCards?: IEngagementCard[];
  eyebrowEn?: string;
  eyebrowFr?: string;
  headlineEn?: string;
  headlineFr?: string;
  subtitleEn?: string;
  subtitleFr?: string;
  heroImage?: SanityImage;
  textEn: string;
  textFr: string;
  callToAction: {
    link: string;
    nameFr: string;
    nameEn: string;
  };
}

export interface IHomeOurOffersSection {
  _type: string;
  _key: string;
  titleFr: string;
  titleEn: string;
  callToAction: {
    link: string;
    nameFr: string;
    nameEn: string;
  };
}

export interface IHomeGalleryImage {
  _type: string;
  _key: string;
  gallery: SanityImage[];
}

export interface IHomeSupportUs {
  _type: string;
  _key: string;
  titleFr: string;
  titleEn: string;
  callToAction: {
    _type: string;
    _key: string;
    nameFr: string;
    nameEn: string;
    TextEn: Block[];
    textFr: Block[];
    link: string;
    buttonNameFr: string;
    buttonNameEn: string;
  }[];
  donationSection: {
    textIntroFr: string;
    textIntroEn: string;
    cols: [
      {
        titleFr: string;
        titleEn: string;
        textFr: Block[];
        textEn: Block[];
      },
    ];
    textOutro: {
      textFr: string;
      textEn: string;
      titleFr: string;
      titleEn: string;
    };
    imageTitleFr: string;
    imageTitleEn: string;
  };
}

export interface IHomeOurLastestArticlesSection {
  featuredArticles?: { _ref: string }[];
  _type: string;
  _key: string;
  titleFr: string;
  titleEn: string;
  callToAction: {
    link: string;
    nameFr: string;
    nameEn: string;
  };
}

export interface IHomeOurGoalsSection {
  _type: string;
  _key: string;
  titleFr: string;
  titleEn: string;
  goals: {
    _key: string;
    descriptionFr: string;
    descriptionEn: string;
    number: number;
    keywordsFr: string;
    keywordsEn: string;
  }[];
}

export interface Article extends SanityDocument {
  author: Author;
  keywords: string[];
  bodyEn: Block[];
  bodyFr: Block[];
  subjects: Subject[];
  partners: IPartners[];
  mainImage: SanityImage;
  banner: SanityImage;
  slug: Slug;
  title: string;
  titleEn: string;
  url: string;
  gallery: SanityImage[];
  descriptionEN: string;
  descriptionFR: string;
  publishedAt: string;
}

export interface IExternalsLinks extends SanityDocument {
  titleFr: string;
  titleEn: string;
  link: string;
}

export interface IContactInfos extends SanityDocument {
  email: string;
  phoneNumber: string;
  contactPageTitleEn: string;
  contactPageTitleFr: string;
  contactPageTextFr: string;
  contactPageTextEn: string;
}

export interface IFile extends SanityDocument {
  author: Author;
  title: string;
  titleEn: string;
  asset: {
    _type: 'reference';
    _ref: string;
  };
  manuscriptURL: string;
}

export interface IProjectCategories extends SanityDocument {
  titleFr: string;
  titleEn: string;
  projectColor: IColor;
}

export interface ISubject extends SanityDocument {
  titleFr: string;
  titleEn: string;
}

export interface IProjectYear extends SanityDocument {
  year: number;
}

export interface IProject extends SanityDocument {
  startDate?: string;
  endDate?: string;
  title: string;
  titleEn: string;
  descriptionFR: string;
  descriptionEN: string;
  keywords: string[];
  slug: Slug;
  url?: string;
  mainImage: SanityImage;
  banner: SanityImage;
  subjects?: Subject[];
  partners?: IPartners[];
  categories: IProjectCategories[];
  files?: IFile[];
  externalsLinks?: IExternalsLinks[];
  projectYear: IProjectYear;
  content: {
    _key: string;
    title: string;
    titleEn: string;
    textFR?: Block[];
    textEn?: Block[];
    gallery?: SanityImage[];
    url?: string;
    externalsLinks?: IExternalsLinks[];
    files?: IFile[];
  }[];
}

export interface IOffer extends SanityDocument {
  opportunityType?: string;
  fundingType?: string;
  isArtisticGrant?: boolean;
  title: string;
  titleEn: string;
  descriptionFR: string;
  descriptionEN: string;
  keywords: string[];
  slug: Slug;
  mainImage: SanityImage;
  bodyEn: Block[];
  bodyFr: Block[];
  startDate: string;
  endDate: string;
  files?: IFile[];
  formLink: string;
  mondayArrayName: string;
  mondayGroupName: string;
  placesOccupied: number;
  PlacesAvailable: number;
  location: string;
  googleFormLink: string;
}

export interface IMondayClmnArray {
  title: string;
  id: string;
  type: string;
  settings_str: string;
  value?: string | number;
}

export interface ITeam extends SanityDocument {
  teamGroup?: string;
  firstName: string;
  lastName?: string;
  roleFr: string;
  roleEn: string;
  s;
  descriptionFr: string;
  descriptionEn: string;
  profilPicture: SanityImage;
  pronounsFr?: string;
  pronounsEn?: string;
}

export interface IOurHistoryTextSection {
  homePlaceTitleEn?: string;
  homePlaceTitleFr?: string;
  homePlaceTextEn?: string;
  homePlaceTextFr?: string;
  homeHeadingEn?: string;
  homeHeadingFr?: string;
  homeHighlightEn?: string;
  homeHighlightFr?: string;
  homePhotos?: SanityImage[];
  communityPhoto?: SanityImage;
  keywordsEn?: string;
  keywordsFr?: string;
  _type: string;
  _key: string;
  titleEn: string;
  titleFr: string;
  textFr: Block[];
  TextEn: Block[];
  image: SanityImage;
}

export interface IRakontoNumbers {
  titleEn: string;
  titleFr: string;
  titleBisFr: string;
  titleBisEn: string;
  textImageFR: string;
  textImageEn: string;
  image: SanityImage;
  numbers: {
    animationDuration: number;
    number: number;
    titleEn: string;
    _type: string;
    _key: string;
    titleFr: string;
  }[];
}

export interface ICommunityPage {
  participation?: { titleFr?: string; titleEn?: string; introFr?: string; introEn?: string; entries?: { titleFr?: string; titleEn?: string; textFr?: string; textEn?: string; actionFr?: string; actionEn?: string; link?: string }[] };
  headlineFr?: string;
  headlineEn?: string;
  introFr?: string;
  introEn?: string;
  memberButtonFr?: string;
  memberButtonEn?: string;
  discordButtonFr?: string;
  discordButtonEn?: string;
  diagramLabelFr?: string;
  diagramLabelEn?: string;
  involvementLabelFr?: string;
  involvementLabelEn?: string;
  joinLabelFr?: string;
  joinLabelEn?: string;
  expectLabelFr?: string;
  expectLabelEn?: string;
  teamLabelFr?: string;
  teamLabelEn?: string;
  teamTitleFr?: string;
  teamTitleEn?: string;
  teamTextFr?: string;
  teamTextEn?: string;
  teamButtonFr?: string;
  teamButtonEn?: string;
  donationTitleFr?: string;
  donationTitleEn?: string;
  donationTextFr?: string;
  donationTextEn?: string;
  donationButtonFr?: string;
  donationButtonEn?: string;
  membershipLink?: string;
  discordLink?: string;
  teamLink?: string;
  donationLink?: string;
  circles?: { nameFr?: string; nameEn?: string; taglineFr?: string; taglineEn?: string; joinFr?: string; joinEn?: string; expectFr?: string; expectEn?: string; actionFr?: string; actionEn?: string; actionLink?: string }[];
}
