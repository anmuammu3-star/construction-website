export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type InquiryStatus = 'new' | 'in_review' | 'archived';
export type ApplicationStatus = 'new' | 'shortlisted' | 'archived';

/**
 * Complete typed PostgreSQL contract matching supabase/migrations/0001_sakric_cms_schema.sql.
 */
export interface Database {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          user_id: string;
          email: string;
          role: 'admin' | 'editor';
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          user_id: string;
          email: string;
          role?: 'admin' | 'editor';
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          email?: string;
          role?: 'admin' | 'editor';
          is_active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          id: string;
          slug: string;
          title: string;
          location: string;
          completion_year: number | null;
          typology: string;
          summary: string | null;
          structural_scope: string | null;
          image_url: string | null;
          image_path: string | null;
          is_featured: boolean;
          is_verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          location: string;
          completion_year?: number | null;
          typology: string;
          summary?: string | null;
          structural_scope?: string | null;
          image_url?: string | null;
          image_path?: string | null;
          is_featured?: boolean;
          is_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: string;
          location?: string;
          completion_year?: number | null;
          typology?: string;
          summary?: string | null;
          structural_scope?: string | null;
          image_url?: string | null;
          image_path?: string | null;
          is_featured?: boolean;
          is_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      services: {
        Row: {
          id: string;
          slug: string;
          code: string;
          title: string;
          short_summary: string;
          overview: string;
          deliverables: string[];
          structural_focus: string[];
          target_clients: string;
          sort_order: number;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          code: string;
          title: string;
          short_summary: string;
          overview: string;
          deliverables?: string[];
          structural_focus?: string[];
          target_clients?: string;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          code?: string;
          title?: string;
          short_summary?: string;
          overview?: string;
          deliverables?: string[];
          structural_focus?: string[];
          target_clients?: string;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      testimonials: {
        Row: {
          id: string;
          author_name: string;
          author_role: string;
          commission_type: string;
          quote: string;
          is_verified: boolean;
          is_published: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          author_name: string;
          author_role: string;
          commission_type: string;
          quote: string;
          is_verified?: boolean;
          is_published?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          author_name?: string;
          author_role?: string;
          commission_type?: string;
          quote?: string;
          is_verified?: boolean;
          is_published?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      insights: {
        Row: {
          id: string;
          slug: string;
          code: string;
          category: string;
          title: string;
          excerpt: string;
          body: string;
          read_time: string;
          cover_image_url: string | null;
          is_published: boolean;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          code: string;
          category: string;
          title: string;
          excerpt: string;
          body: string;
          read_time?: string;
          cover_image_url?: string | null;
          is_published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          code?: string;
          category?: string;
          title?: string;
          excerpt?: string;
          body?: string;
          read_time?: string;
          cover_image_url?: string | null;
          is_published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      inquiries: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          organization: string | null;
          project_scope: string;
          location: string | null;
          message: string;
          status: InquiryStatus;
          admin_notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          email: string;
          organization?: string | null;
          project_scope: string;
          location?: string | null;
          message: string;
          status?: InquiryStatus;
          admin_notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          organization?: string | null;
          project_scope?: string;
          location?: string | null;
          message?: string;
          status?: InquiryStatus;
          admin_notes?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      career_applications: {
        Row: {
          id: string;
          role_title: string;
          applicant_name: string;
          applicant_email: string;
          phone: string | null;
          portfolio_url: string | null;
          cover_note: string;
          status: ApplicationStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          role_title: string;
          applicant_name: string;
          applicant_email: string;
          phone?: string | null;
          portfolio_url?: string | null;
          cover_note: string;
          status?: ApplicationStatus;
          created_at?: string;
        };
        Update: {
          id?: string;
          role_title?: string;
          applicant_name?: string;
          applicant_email?: string;
          phone?: string | null;
          portfolio_url?: string | null;
          cover_note?: string;
          status?: ApplicationStatus;
          created_at?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          id: string;
          company_name: string;
          tagline: string;
          established_year: number;
          verification_notice: string;
          contact_email: string | null;
          contact_phone: string | null;
          office_address: string | null;
          whatsapp_number: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_name?: string;
          tagline?: string;
          established_year?: number;
          verification_notice?: string;
          contact_email?: string | null;
          contact_phone?: string | null;
          office_address?: string | null;
          whatsapp_number?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_name?: string;
          tagline?: string;
          established_year?: number;
          verification_notice?: string;
          contact_email?: string | null;
          contact_phone?: string | null;
          office_address?: string | null;
          whatsapp_number?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_sakric_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
