const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export function toUrlSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return 'Only JPEG, PNG, WebP, or AVIF images are permitted.';
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return 'Image file size must not exceed 5 MB.';
  }
  return null;
}

export interface ProjectInput {
  title: string;
  slug: string;
  location: string;
  completionYear: string;
  typology: string;
  summary: string;
  structuralScope: string;
  isFeatured: boolean;
  isVerified: boolean;
}

export function validateProjectInput(
  input: ProjectInput,
): Partial<Record<keyof ProjectInput, string>> {
  const errors: Partial<Record<keyof ProjectInput, string>> = {};
  if (input.title.trim().length < 3) {
    errors.title = 'Project title must be at least 3 characters.';
  }
  if (toUrlSlug(input.slug || input.title).length < 3) {
    errors.slug = 'Provide a valid URL slug.';
  }
  if (input.location.trim().length < 2) {
    errors.location = 'Location is required.';
  }
  if (input.typology.trim().length < 2) {
    errors.typology = 'Typology is required.';
  }
  if (input.completionYear.trim()) {
    const yr = Number(input.completionYear);
    if (!Number.isInteger(yr) || yr < 1950 || yr > 2100) {
      errors.completionYear = 'Enter a valid year (1950–2100).';
    }
  }
  return errors;
}

export interface ServiceInput {
  code: string;
  slug: string;
  title: string;
  shortSummary: string;
  overview: string;
  deliverablesText: string;
  structuralFocusText: string;
  targetClients: string;
  sortOrder: string;
  isPublished: boolean;
}

export function validateServiceInput(
  input: ServiceInput,
): Partial<Record<keyof ServiceInput, string>> {
  const errors: Partial<Record<keyof ServiceInput, string>> = {};
  if (input.code.trim().length < 2) errors.code = 'Service code is required (e.g., SVC-01).';
  if (input.title.trim().length < 3) errors.title = 'Title must be at least 3 characters.';
  if (toUrlSlug(input.slug || input.title).length < 3) errors.slug = 'Valid slug required.';
  if (input.shortSummary.trim().length < 10) errors.shortSummary = 'Short summary is too brief.';
  if (input.overview.trim().length < 15) errors.overview = 'Overview must be at least 15 characters.';
  return errors;
}

export interface TestimonialInput {
  authorName: string;
  authorRole: string;
  commissionType: string;
  quote: string;
  isVerified: boolean;
  isPublished: boolean;
}

export function validateTestimonialInput(
  input: TestimonialInput,
): Partial<Record<keyof TestimonialInput, string>> {
  const errors: Partial<Record<keyof TestimonialInput, string>> = {};
  if (input.authorName.trim().length < 2) errors.authorName = 'Author name is required.';
  if (input.authorRole.trim().length < 2) errors.authorRole = 'Author role/company is required.';
  if (input.commissionType.trim().length < 3) errors.commissionType = 'Commission type is required.';
  if (input.quote.trim().length < 20) errors.quote = 'Quote must be at least 20 characters.';
  return errors;
}

export interface InsightInput {
  code: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  body: string;
  readTime: string;
  isPublished: boolean;
}

export function validateInsightInput(
  input: InsightInput,
): Partial<Record<keyof InsightInput, string>> {
  const errors: Partial<Record<keyof InsightInput, string>> = {};
  if (input.code.trim().length < 2) errors.code = 'Article code required (e.g., INS-01).';
  if (input.category.trim().length < 2) errors.category = 'Category is required.';
  if (input.title.trim().length < 5) errors.title = 'Title must be at least 5 characters.';
  if (toUrlSlug(input.slug || input.title).length < 3) errors.slug = 'Valid slug required.';
  if (input.excerpt.trim().length < 15) errors.excerpt = 'Excerpt must be at least 15 characters.';
  if (input.body.trim().length < 30) errors.body = 'Body must be at least 30 characters.';
  return errors;
}

export interface CareerApplicationInput {
  roleTitle: string;
  applicantName: string;
  applicantEmail: string;
  phone: string;
  portfolioUrl: string;
  coverNote: string;
}

export function validateCareerApplicationInput(
  input: CareerApplicationInput,
): Partial<Record<keyof CareerApplicationInput, string>> {
  const errors: Partial<Record<keyof CareerApplicationInput, string>> = {};
  if (!input.roleTitle.trim()) errors.roleTitle = 'Select a target role.';
  if (input.applicantName.trim().length < 2) errors.applicantName = 'Full name is required.';
  if (!EMAIL_REGEX.test(input.applicantEmail.trim())) {
    errors.applicantEmail = 'Enter a valid email address.';
  }
  if (input.portfolioUrl.trim() && !/^https?:\/\//i.test(input.portfolioUrl.trim())) {
    errors.portfolioUrl = 'Portfolio URL must start with http:// or https://.';
  }
  if (input.coverNote.trim().length < 20) {
    errors.coverNote = 'Provide a brief note on your experience (at least 20 characters).';
  }
  return errors;
}

export interface SiteSettingsInput {
  companyName: string;
  tagline: string;
  establishedYear: string;
  verificationNotice: string;
  contactEmail: string;
  contactPhone: string;
  officeAddress: string;
  whatsappNumber: string;
}

export function validateSiteSettingsInput(
  input: SiteSettingsInput,
): Partial<Record<keyof SiteSettingsInput, string>> {
  const errors: Partial<Record<keyof SiteSettingsInput, string>> = {};
  if (input.companyName.trim().length < 2) errors.companyName = 'Company name is required.';
  if (input.tagline.trim().length < 10) errors.tagline = 'Tagline must be at least 10 characters.';
  const yr = Number(input.establishedYear);
  if (!Number.isInteger(yr) || yr < 1900 || yr > 2100) {
    errors.establishedYear = 'Valid year required.';
  }
  if (input.contactEmail.trim() && !EMAIL_REGEX.test(input.contactEmail.trim())) {
    errors.contactEmail = 'Enter a valid contact email.';
  }
  return errors;
}
