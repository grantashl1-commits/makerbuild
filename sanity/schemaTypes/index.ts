import { award, enquiry, photoSet, project, service, teamMember, testimonial } from "./documents";
import { galleryRow, videoAsset } from "./shared";
import { pageCopy, siteSettings } from "./singletons";

export const schemaTypes = [siteSettings, pageCopy, project, award, teamMember, testimonial, service, photoSet, enquiry, videoAsset, galleryRow];
export const singletonTypes = new Set(["siteSettings", "pageCopy"]);
