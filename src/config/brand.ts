export interface BrandConfig {
  readonly name: string;
  readonly shortName: string;
  readonly establishedYear: number;
  readonly verificationNotice: string;
  readonly tagline: string;
  readonly architectureNote: string;
}

export const BRAND_CONFIG: BrandConfig = {
  name: 'SAKRIC CONSTRUCTION',
  shortName: 'SAKRIC',
  establishedYear: 2013,
  verificationNotice:
    'Temporary brand identity and foundation content since 2013 (demo specification, subject to client verification).',
  tagline: 'Structural clarity and disciplined residential engineering built for longevity.',
  architectureNote:
    'Photography, film reels, CAD assemblies, and historical project records await verified client assets.',
} as const;
