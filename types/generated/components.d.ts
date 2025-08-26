import type { Schema, Struct } from '@strapi/strapi';

export interface SharedAuthor extends Struct.ComponentSchema {
  collectionName: 'components_shared_authors';
  info: {
    displayName: 'author';
    icon: 'user';
  };
  attributes: {
    address: Schema.Attribute.Text;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    userImage: Schema.Attribute.Media<'images' | 'files'>;
  };
}

export interface SharedContentBlock extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_blocks';
  info: {
    displayName: 'ContentBlock';
  };
  attributes: {
    description: Schema.Attribute.Text;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedDaySummary extends Struct.ComponentSchema {
  collectionName: 'components_shared_day_summaries';
  info: {
    displayName: 'DaySummary';
  };
  attributes: {
    day: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SharedDescriptionSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_description_sections';
  info: {
    displayName: 'DescriptionSection';
  };
  attributes: {
    Description: Schema.Attribute.Text & Schema.Attribute.Required;
    SubTitle: Schema.Attribute.String & Schema.Attribute.Required;
    Title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedDestinations extends Struct.ComponentSchema {
  collectionName: 'components_shared_destinations';
  info: {
    displayName: 'Destinations';
  };
  attributes: {
    days: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'files'> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    tours: Schema.Attribute.Component<'shared.content-block', true>;
  };
}

export interface SharedDuration extends Struct.ComponentSchema {
  collectionName: 'components_shared_durations';
  info: {
    displayName: 'Duration';
  };
  attributes: {
    days: Schema.Attribute.String & Schema.Attribute.Required;
    night: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedEligibility extends Struct.ComponentSchema {
  collectionName: 'components_shared_eligibilities';
  info: {
    displayName: 'Eligibility';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFeaturesIncluded extends Struct.ComponentSchema {
  collectionName: 'components_shared_features_includeds';
  info: {
    displayName: 'FeaturesIncluded';
  };
  attributes: {
    icon: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedGridImages extends Struct.ComponentSchema {
  collectionName: 'components_shared_grid_images';
  info: {
    displayName: 'GridImages';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    > &
      Schema.Attribute.Required;
    position: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedHeaderContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_header_contents';
  info: {
    displayName: 'headerContent';
  };
  attributes: {
    subTitle: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedHeroText extends Struct.ComponentSchema {
  collectionName: 'components_shared_hero_texts';
  info: {
    displayName: 'HeroText';
    icon: 'bulletList';
  };
  attributes: {
    emphasized: Schema.Attribute.String;
    primary: Schema.Attribute.String;
  };
}

export interface SharedImage extends Struct.ComponentSchema {
  collectionName: 'components_shared_images';
  info: {
    displayName: 'image';
    icon: 'landscape';
  };
  attributes: {
    classes: Schema.Attribute.String;
    img: Schema.Attribute.Media<'images' | 'files', true>;
    state: Schema.Attribute.String;
  };
}

export interface SharedItinerary extends Struct.ComponentSchema {
  collectionName: 'components_shared_itineraries';
  info: {
    displayName: 'Itinerary';
  };
  attributes: {
    additionalDesc: Schema.Attribute.Text;
    day: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text;
    details: Schema.Attribute.Component<'shared.itinerary-day-detail', true>;
    note: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedItineraryDayDetail extends Struct.ComponentSchema {
  collectionName: 'components_shared_itinerary_day_details';
  info: {
    displayName: 'ItineraryDayDetail';
  };
  attributes: {
    description: Schema.Attribute.Text;
    link: Schema.Attribute.String;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    type: Schema.Attribute.String;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    Text: Schema.Attribute.String;
    Url: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.DefaultTo<'#'>;
  };
}

export interface SharedList extends Struct.ComponentSchema {
  collectionName: 'components_shared_lists';
  info: {
    displayName: 'list';
    icon: 'bulletList';
  };
  attributes: {
    Text: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {};
}

export interface SharedPricing extends Struct.ComponentSchema {
  collectionName: 'components_shared_pricings';
  info: {
    displayName: 'Pricing';
  };
  attributes: {
    currency: Schema.Attribute.String & Schema.Attribute.Required;
    discountedPrice: Schema.Attribute.Integer & Schema.Attribute.Required;
    discountPercentage: Schema.Attribute.Integer;
    originalPrice: Schema.Attribute.Integer & Schema.Attribute.Required;
    perPerson: Schema.Attribute.Boolean & Schema.Attribute.Required;
    taxesIncluded: Schema.Attribute.Boolean & Schema.Attribute.Required;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface SharedValue extends Struct.ComponentSchema {
  collectionName: 'components_shared_values';
  info: {
    displayName: 'Value';
    icon: 'chartCircle';
  };
  attributes: {
    description: Schema.Attribute.String;
    img: Schema.Attribute.Media<'images' | 'files'>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.author': SharedAuthor;
      'shared.content-block': SharedContentBlock;
      'shared.day-summary': SharedDaySummary;
      'shared.description-section': SharedDescriptionSection;
      'shared.destinations': SharedDestinations;
      'shared.duration': SharedDuration;
      'shared.eligibility': SharedEligibility;
      'shared.features-included': SharedFeaturesIncluded;
      'shared.grid-images': SharedGridImages;
      'shared.header-content': SharedHeaderContent;
      'shared.hero-text': SharedHeroText;
      'shared.image': SharedImage;
      'shared.itinerary': SharedItinerary;
      'shared.itinerary-day-detail': SharedItineraryDayDetail;
      'shared.link': SharedLink;
      'shared.list': SharedList;
      'shared.media': SharedMedia;
      'shared.pricing': SharedPricing;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'shared.value': SharedValue;
    }
  }
}
