import { award, photoSet, project, service, teamMember, testimonial } from "./documents";
import { galleryRow, videoAsset } from "./shared";
import { pageCopy, siteSettings } from "./singletons";

export const schemaTypes = [siteSettings, pageCopy, project, award, teamMember, testimonial, service, photoSet, videoAsset, galleryRow];
export const singletonTypes = new Set(["siteSettings", "pageCopy"]);
