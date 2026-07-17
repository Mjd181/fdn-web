import { aboutAssets, corporateImages, industryImages } from "../assets";

export const contactImages = {
  hero: aboutAssets.contact,
  og: corporateImages.og,
  offices: industryImages.government,
  partners: aboutAssets.hero,
  investors: industryImages.investment,
  faq: aboutAssets.company,
  rfp: industryImages.construction,
  consultation: industryImages.technology,
} as const;
