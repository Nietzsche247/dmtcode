export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      admin_notifications: {
        Row: {
          created_at: string | null
          id: string
          is_read: boolean | null
          message: string
          metadata: Json | null
          symbol_id: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message: string
          metadata?: Json | null
          symbol_id?: string | null
          type: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message?: string
          metadata?: Json | null
          symbol_id?: string | null
          type?: string
        }
        Relationships: []
      }
      api_access_log: {
        Row: {
          accessed_at: string | null
          endpoint: string
          filters: Json | null
          format: string | null
          id: number
          ip_address: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          accessed_at?: string | null
          endpoint: string
          filters?: Json | null
          format?: string | null
          id?: number
          ip_address?: string | null
          user_agent?: string | null
        }
        Update: {
          accessed_at?: string | null
          endpoint?: string
          filters?: Json | null
          format?: string | null
          id?: number
          ip_address?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      article_leads: {
        Row: {
          ai_enriched_at: string | null
          ai_key_points: string[] | null
          ai_model: string | null
          ai_summary: string | null
          ai_tags: string[] | null
          author: string | null
          compounds: string[]
          created_at: string
          excerpt: string | null
          id: string
          is_approved: boolean
          outlet: string | null
          published_at: string | null
          relevance_score: number
          source: string
          title: string
          topic_tags: string[]
          triage_reason: string | null
          triage_status: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          ai_enriched_at?: string | null
          ai_key_points?: string[] | null
          ai_model?: string | null
          ai_summary?: string | null
          ai_tags?: string[] | null
          author?: string | null
          compounds?: string[]
          created_at?: string
          excerpt?: string | null
          id?: string
          is_approved?: boolean
          outlet?: string | null
          published_at?: string | null
          relevance_score?: number
          source?: string
          title: string
          topic_tags?: string[]
          triage_reason?: string | null
          triage_status?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          ai_enriched_at?: string | null
          ai_key_points?: string[] | null
          ai_model?: string | null
          ai_summary?: string | null
          ai_tags?: string[] | null
          author?: string | null
          compounds?: string[]
          created_at?: string
          excerpt?: string | null
          id?: string
          is_approved?: boolean
          outlet?: string | null
          published_at?: string | null
          relevance_score?: number
          source?: string
          title?: string
          topic_tags?: string[]
          triage_reason?: string | null
          triage_status?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      articles: {
        Row: {
          archived_at: string | null
          author: string
          body_md: string
          compounds: string[]
          created_at: string
          dek: string
          id: string
          is_published: boolean
          published_at: string | null
          related_bibliography: string[]
          related_protocols: string[]
          related_symbols: string[]
          related_trials: string[]
          reviewed_by: string | null
          slug: string
          source_outlet: string | null
          source_published_at: string | null
          source_url: string | null
          target_query: string | null
          title: string
          topic_tags: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          author?: string
          body_md: string
          compounds?: string[]
          created_at?: string
          dek: string
          id?: string
          is_published?: boolean
          published_at?: string | null
          related_bibliography?: string[]
          related_protocols?: string[]
          related_symbols?: string[]
          related_trials?: string[]
          reviewed_by?: string | null
          slug: string
          source_outlet?: string | null
          source_published_at?: string | null
          source_url?: string | null
          target_query?: string | null
          title: string
          topic_tags?: string[]
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          author?: string
          body_md?: string
          compounds?: string[]
          created_at?: string
          dek?: string
          id?: string
          is_published?: boolean
          published_at?: string | null
          related_bibliography?: string[]
          related_protocols?: string[]
          related_symbols?: string[]
          related_trials?: string[]
          reviewed_by?: string | null
          slug?: string
          source_outlet?: string | null
          source_published_at?: string | null
          source_url?: string | null
          target_query?: string | null
          title?: string
          topic_tags?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      assessments: {
        Row: {
          brain_scan_url: string | null
          ceq7_score: number | null
          context_jsonb: Json | null
          created_at: string | null
          gad7_score: number | null
          id: string
          is_shared: boolean | null
          log_id: string | null
          meq4_score: number | null
          mood_post: number | null
          mood_pre: number | null
          phq9_score: number | null
          share_token: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          brain_scan_url?: string | null
          ceq7_score?: number | null
          context_jsonb?: Json | null
          created_at?: string | null
          gad7_score?: number | null
          id?: string
          is_shared?: boolean | null
          log_id?: string | null
          meq4_score?: number | null
          mood_post?: number | null
          mood_pre?: number | null
          phq9_score?: number | null
          share_token?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          brain_scan_url?: string | null
          ceq7_score?: number | null
          context_jsonb?: Json | null
          created_at?: string | null
          gad7_score?: number | null
          id?: string
          is_shared?: boolean | null
          log_id?: string | null
          meq4_score?: number | null
          mood_post?: number | null
          mood_pre?: number | null
          phq9_score?: number | null
          share_token?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assessments_log_id_fkey"
            columns: ["log_id"]
            isOneToOne: false
            referencedRelation: "voice_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_events: {
        Row: {
          actor_id: string | null
          actor_kind: string
          created_at: string
          event_name: string
          id: string
          properties: NonNullable<Json>
          subject_id: string | null
          subject_type: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          actor_kind?: string
          created_at?: string
          event_name: string
          id?: string
          properties?: NonNullable<Json>
          subject_id?: string | null
          subject_type: string
        }
        Update: {
          actor_id?: string | null
          actor_kind?: string
          created_at?: string
          event_name?: string
          id?: string
          properties?: NonNullable<Json>
          subject_id?: string | null
          subject_type?: string
        }
        Relationships: []
      }
      badges: {
        Row: {
          category: string
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          name: string
          threshold: number | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          threshold?: number | null
        }
        Update: {
          category?: string
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          threshold?: number | null
        }
        Relationships: []
      }
      bibliography: {
        Row: {
          abstract: string | null
          authority_type: string | null
          authors: string | null
          compounds: string[] | null
          content_type: string | null
          created_at: string
          doi: string | null
          featured: boolean
          full_text: string | null
          full_text_license: string | null
          full_text_retrieved_at: string | null
          full_text_source: string | null
          id: string
          is_approved: boolean
          isbn: string | null
          issue_date: string | null
          journal: string | null
          online_publication_date: string | null
          pmid: string | null
          publication_date: string | null
          publication_status: string | null
          relation_to_core_question: string | null
          source: string
          source_date: string | null
          stance_score: number | null
          stance_unverified: boolean
          summary: string | null
          tags: string[] | null
          title: string
          transcript: string | null
          triage_at: string | null
          triage_confidence: number | null
          triage_model: string | null
          triage_reason: string | null
          triage_status: string | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          abstract?: string | null
          authority_type?: string | null
          authors?: string | null
          compounds?: string[] | null
          content_type?: string | null
          created_at?: string
          doi?: string | null
          featured?: boolean
          full_text?: string | null
          full_text_license?: string | null
          full_text_retrieved_at?: string | null
          full_text_source?: string | null
          id?: string
          is_approved?: boolean
          isbn?: string | null
          issue_date?: string | null
          journal?: string | null
          online_publication_date?: string | null
          pmid?: string | null
          publication_date?: string | null
          publication_status?: string | null
          relation_to_core_question?: string | null
          source?: string
          source_date?: string | null
          stance_score?: number | null
          stance_unverified?: boolean
          summary?: string | null
          tags?: string[] | null
          title: string
          transcript?: string | null
          triage_at?: string | null
          triage_confidence?: number | null
          triage_model?: string | null
          triage_reason?: string | null
          triage_status?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          abstract?: string | null
          authority_type?: string | null
          authors?: string | null
          compounds?: string[] | null
          content_type?: string | null
          created_at?: string
          doi?: string | null
          featured?: boolean
          full_text?: string | null
          full_text_license?: string | null
          full_text_retrieved_at?: string | null
          full_text_source?: string | null
          id?: string
          is_approved?: boolean
          isbn?: string | null
          issue_date?: string | null
          journal?: string | null
          online_publication_date?: string | null
          pmid?: string | null
          publication_date?: string | null
          publication_status?: string | null
          relation_to_core_question?: string | null
          source?: string
          source_date?: string | null
          stance_score?: number | null
          stance_unverified?: boolean
          summary?: string | null
          tags?: string[] | null
          title?: string
          transcript?: string | null
          triage_at?: string | null
          triage_confidence?: number | null
          triage_model?: string | null
          triage_reason?: string | null
          triage_status?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      bundle_items: {
        Row: {
          bundle_id: string
          component_name: string
          created_at: string
          id: string
          is_digital: boolean
          is_shared: boolean
          qty: number
          retail_cents: number
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          bundle_id: string
          component_name: string
          created_at?: string
          id?: string
          is_digital?: boolean
          is_shared?: boolean
          qty?: number
          retail_cents?: number
          sort_order?: number
        }
        Update: {
          bundle_id?: string
          component_name?: string
          created_at?: string
          id?: string
          is_digital?: boolean
          is_shared?: boolean
          qty?: number
          retail_cents?: number
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "bundle_items_bundle_id_fkey"
            columns: ["bundle_id"]
            isOneToOne: false
            referencedRelation: "bundles"
            referencedColumns: ["id"]
          },
        ]
      }
      bundles: {
        Row: {
          created_at: string
          id: string
          is_best: boolean
          is_published: boolean
          kind: string
          markup_pct: number | null
          name: string
          parts_sum_cents: number
          people: number
          price_cents: number
          related_links: Json | null
          ships_status: string
          slug: string
          sort_order: number
          tagline: string | null
          tier: string
          updated_at: string
          wave: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_best?: boolean
          is_published?: boolean
          kind: string
          markup_pct?: number | null
          name: string
          parts_sum_cents: number
          people?: number
          price_cents: number
          related_links?: Json | null
          ships_status: string
          slug: string
          sort_order?: number
          tagline?: string | null
          tier: string
          updated_at?: string
          wave: number
        }
        Update: {
          created_at?: string
          id?: string
          is_best?: boolean
          is_published?: boolean
          kind?: string
          markup_pct?: number | null
          name?: string
          parts_sum_cents?: number
          people?: number
          price_cents?: number
          related_links?: Json | null
          ships_status?: string
          slug?: string
          sort_order?: number
          tagline?: string | null
          tier?: string
          updated_at?: string
          wave?: number
        }
        Relationships: []
      }
      clinical_trials: {
        Row: {
          application_url: string | null
          compounds: string[]
          confirmed_status: string
          created_at: string
          description: string | null
          doi: string | null
          eligibility: string | null
          end_date: string | null
          id: string
          institution: string
          is_approved: boolean
          location: string | null
          notes: string | null
          organizer_lead: string | null
          phase: string | null
          principal_investigator: string | null
          record_type: string
          relevance: string | null
          source: string | null
          start_date: string
          status: string
          submitted_by: string | null
          title: string
          trial_registry_id: string | null
          trial_type: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          application_url?: string | null
          compounds?: string[]
          confirmed_status?: string
          created_at?: string
          description?: string | null
          doi?: string | null
          eligibility?: string | null
          end_date?: string | null
          id?: string
          institution: string
          is_approved?: boolean
          location?: string | null
          notes?: string | null
          organizer_lead?: string | null
          phase?: string | null
          principal_investigator?: string | null
          record_type?: string
          relevance?: string | null
          source?: string | null
          start_date: string
          status: string
          submitted_by?: string | null
          title: string
          trial_registry_id?: string | null
          trial_type?: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          application_url?: string | null
          compounds?: string[]
          confirmed_status?: string
          created_at?: string
          description?: string | null
          doi?: string | null
          eligibility?: string | null
          end_date?: string | null
          id?: string
          institution?: string
          is_approved?: boolean
          location?: string | null
          notes?: string | null
          organizer_lead?: string | null
          phase?: string | null
          principal_investigator?: string | null
          record_type?: string
          relevance?: string | null
          source?: string | null
          start_date?: string
          status?: string
          submitted_by?: string | null
          title?: string
          trial_registry_id?: string | null
          trial_type?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      co_witness_high_fives: {
        Row: {
          created_at: string
          from_user: string
          id: string
          symbol_id: string
          to_user: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_user: string
          id?: string
          symbol_id: string
          to_user: string
        }
        Update: {
          created_at?: string
          from_user?: string
          id?: string
          symbol_id?: string
          to_user?: string
        }
        Relationships: [
          {
            foreignKeyName: "co_witness_high_fives_symbol_id_fkey"
            columns: ["symbol_id"]
            isOneToOne: false
            referencedRelation: "symbol_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      co_witness_prefs: {
        Row: {
          allow_high_five: boolean
          created_at: string
          updated_at: string
          user_id: string
          visibility: Database["public"]["Enums"]["co_witness_visibility"]
        }
        ComputedFields: never
        Insert: {
          allow_high_five?: boolean
          created_at?: string
          updated_at?: string
          user_id: string
          visibility?: Database["public"]["Enums"]["co_witness_visibility"]
        }
        Update: {
          allow_high_five?: boolean
          created_at?: string
          updated_at?: string
          user_id?: string
          visibility?: Database["public"]["Enums"]["co_witness_visibility"]
        }
        Relationships: []
      }
      co_witness_recollections: {
        Row: {
          body: string
          context_term: string | null
          created_at: string
          id: string
          symbol_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          context_term?: string | null
          created_at?: string
          id?: string
          symbol_id: string
          user_id: string
        }
        Update: {
          body?: string
          context_term?: string | null
          created_at?: string
          id?: string
          symbol_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "co_witness_recollections_context_term_fkey"
            columns: ["context_term"]
            isOneToOne: false
            referencedRelation: "tag_vocabulary"
            referencedColumns: ["term"]
          },
          {
            foreignKeyName: "co_witness_recollections_symbol_id_fkey"
            columns: ["symbol_id"]
            isOneToOne: false
            referencedRelation: "symbol_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      community_notes: {
        Row: {
          author_id: string
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          is_approved: boolean
          note_text: string
          updated_at: string
          upvotes: number
        }
        ComputedFields: never
        Insert: {
          author_id: string
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          is_approved?: boolean
          note_text: string
          updated_at?: string
          upvotes?: number
        }
        Update: {
          author_id?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          is_approved?: boolean
          note_text?: string
          updated_at?: string
          upvotes?: number
        }
        Relationships: []
      }
      content_translations: {
        Row: {
          created_at: string
          field: string
          id: string
          locale: string
          record_id: string
          reviewed: boolean
          source_hash: string
          table_name: string
          translated_at: string
          translated_text: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          field: string
          id?: string
          locale: string
          record_id: string
          reviewed?: boolean
          source_hash: string
          table_name: string
          translated_at?: string
          translated_text?: string | null
        }
        Update: {
          created_at?: string
          field?: string
          id?: string
          locale?: string
          record_id?: string
          reviewed?: boolean
          source_hash?: string
          table_name?: string
          translated_at?: string
          translated_text?: string | null
        }
        Relationships: []
      }
      crawler_hits: {
        Row: {
          bot_class: string | null
          bot_name: string | null
          id: string
          ip_address: string | null
          path: string | null
          referer: string | null
          status_code: number | null
          ts: string
          user_agent: string | null
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          bot_class?: string | null
          bot_name?: string | null
          id?: string
          ip_address?: string | null
          path?: string | null
          referer?: string | null
          status_code?: number | null
          ts?: string
          user_agent?: string | null
          verified?: boolean
        }
        Update: {
          bot_class?: string | null
          bot_name?: string | null
          id?: string
          ip_address?: string | null
          path?: string | null
          referer?: string | null
          status_code?: number | null
          ts?: string
          user_agent?: string | null
          verified?: boolean
        }
        Relationships: []
      }
      door_taps: {
        Row: {
          created_at: string
          id: string
          segment: string
          session_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          segment: string
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          segment?: string
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      earth2_scoring_rulings: {
        Row: {
          answer: string
          answered_at: string
          answered_by: string
          call_id: string
          pick: string
          question: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          answered_at?: string
          answered_by?: string
          call_id: string
          pick: string
          question: string
        }
        Update: {
          answer?: string
          answered_at?: string
          answered_by?: string
          call_id?: string
          pick?: string
          question?: string
        }
        Relationships: []
      }
      event_leads: {
        Row: {
          created_at: string
          email: string
          event_id: string | null
          id: string
          message: string | null
          name: string | null
          retreat_id: string | null
          source_path: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          event_id?: string | null
          id?: string
          message?: string | null
          name?: string | null
          retreat_id?: string | null
          source_path?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          event_id?: string | null
          id?: string
          message?: string | null
          name?: string | null
          retreat_id?: string | null
          source_path?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_leads_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_leads_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          created_at: string
          description: string | null
          details: string | null
          edition_year: number | null
          end_date: string | null
          erowid_flag: boolean | null
          event_date: string
          event_status: string | null
          event_type: string
          festival_id: string | null
          geo_lat: number | null
          geo_lng: number | null
          id: string
          image_url: string | null
          intake_enabled: boolean
          is_approved: boolean
          jurisdiction_legal_status: string | null
          last_scraped_at: string | null
          lineup: Json | null
          location: string | null
          medical_screening: boolean
          organizer: string | null
          price_band: string | null
          promo_code: string | null
          referral_url: string | null
          relevance_type: string | null
          scrape_confidence: string | null
          scraped_from: string | null
          submitted_by: string | null
          ticket_availability: string | null
          ticket_currency: string | null
          ticket_price: number | null
          ticket_url: string | null
          title: string
          updated_at: string
          url: string | null
          verification_status: string | null
          vetting_status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          details?: string | null
          edition_year?: number | null
          end_date?: string | null
          erowid_flag?: boolean | null
          event_date: string
          event_status?: string | null
          event_type: string
          festival_id?: string | null
          geo_lat?: number | null
          geo_lng?: number | null
          id?: string
          image_url?: string | null
          intake_enabled?: boolean
          is_approved?: boolean
          jurisdiction_legal_status?: string | null
          last_scraped_at?: string | null
          lineup?: Json | null
          location?: string | null
          medical_screening?: boolean
          organizer?: string | null
          price_band?: string | null
          promo_code?: string | null
          referral_url?: string | null
          relevance_type?: string | null
          scrape_confidence?: string | null
          scraped_from?: string | null
          submitted_by?: string | null
          ticket_availability?: string | null
          ticket_currency?: string | null
          ticket_price?: number | null
          ticket_url?: string | null
          title: string
          updated_at?: string
          url?: string | null
          verification_status?: string | null
          vetting_status?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          details?: string | null
          edition_year?: number | null
          end_date?: string | null
          erowid_flag?: boolean | null
          event_date?: string
          event_status?: string | null
          event_type?: string
          festival_id?: string | null
          geo_lat?: number | null
          geo_lng?: number | null
          id?: string
          image_url?: string | null
          intake_enabled?: boolean
          is_approved?: boolean
          jurisdiction_legal_status?: string | null
          last_scraped_at?: string | null
          lineup?: Json | null
          location?: string | null
          medical_screening?: boolean
          organizer?: string | null
          price_band?: string | null
          promo_code?: string | null
          referral_url?: string | null
          relevance_type?: string | null
          scrape_confidence?: string | null
          scraped_from?: string | null
          submitted_by?: string | null
          ticket_availability?: string | null
          ticket_currency?: string | null
          ticket_price?: number | null
          ticket_url?: string | null
          title?: string
          updated_at?: string
          url?: string | null
          verification_status?: string | null
          vetting_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_festival_id_fkey"
            columns: ["festival_id"]
            isOneToOne: false
            referencedRelation: "festival_watchlist"
            referencedColumns: ["id"]
          },
        ]
      }
      falsification_criteria: {
        Row: {
          consequence: string
          created_at: string
          criterion: string
          deadline: string | null
          event_name: string
          id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          consequence: string
          created_at?: string
          criterion: string
          deadline?: string | null
          event_name: string
          id?: string
          status?: string
          updated_at?: string
        }
        Update: {
          consequence?: string
          created_at?: string
          criterion?: string
          deadline?: string | null
          event_name?: string
          id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      festival_scrape_log: {
        Row: {
          checked: number | null
          detail: Json | null
          errors: number | null
          found: number | null
          id: string
          inserted: number | null
          run_at: string | null
          skipped: number | null
          updated: number | null
        }
        ComputedFields: never
        Insert: {
          checked?: number | null
          detail?: Json | null
          errors?: number | null
          found?: number | null
          id?: string
          inserted?: number | null
          run_at?: string | null
          skipped?: number | null
          updated?: number | null
        }
        Update: {
          checked?: number | null
          detail?: Json | null
          errors?: number | null
          found?: number | null
          id?: string
          inserted?: number | null
          run_at?: string | null
          skipped?: number | null
          updated?: number | null
        }
        Relationships: []
      }
      festival_watchlist: {
        Row: {
          active: boolean | null
          cadence: string | null
          category: string
          created_at: string | null
          festival_name: string
          id: string
          last_checked_at: string | null
          last_result: string | null
          official_url: string | null
          region: string | null
          relevance: string
          source_url: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          cadence?: string | null
          category?: string
          created_at?: string | null
          festival_name: string
          id?: string
          last_checked_at?: string | null
          last_result?: string | null
          official_url?: string | null
          region?: string | null
          relevance: string
          source_url: string
        }
        Update: {
          active?: boolean | null
          cadence?: string | null
          category?: string
          created_at?: string | null
          festival_name?: string
          id?: string
          last_checked_at?: string | null
          last_result?: string | null
          official_url?: string | null
          region?: string | null
          relevance?: string
          source_url?: string
        }
        Relationships: []
      }
      follows: {
        Row: {
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      forecast_changelog: {
        Row: {
          event_name: string
          id: string
          new_probability: number | null
          new_quarter: string
          new_year: number
          previous_probability: number | null
          previous_quarter: string | null
          previous_year: number | null
          trigger_reason: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          event_name: string
          id?: string
          new_probability?: number | null
          new_quarter: string
          new_year: number
          previous_probability?: number | null
          previous_quarter?: string | null
          previous_year?: number | null
          trigger_reason: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          event_name?: string
          id?: string
          new_probability?: number | null
          new_quarter?: string
          new_year?: number
          previous_probability?: number | null
          previous_quarter?: string | null
          previous_year?: number | null
          trigger_reason?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      glyph_annotations: {
        Row: {
          body: string
          created_at: string
          glyph_id: string
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          glyph_id: string
          id?: string
          user_id?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          glyph_id?: string
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "glyph_annotations_glyph_id_fkey"
            columns: ["glyph_id"]
            isOneToOne: false
            referencedRelation: "registry_glyphs"
            referencedColumns: ["id"]
          },
        ]
      }
      glyph_votes: {
        Row: {
          created_at: string
          glyph_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          glyph_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          glyph_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "glyph_votes_glyph_id_fkey"
            columns: ["glyph_id"]
            isOneToOne: false
            referencedRelation: "glyphs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "glyph_votes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      glyphs: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string
          title: string
          updated_at: string
          upvotes: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url: string
          title: string
          updated_at?: string
          upvotes?: number
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string
          title?: string
          updated_at?: string
          upvotes?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "glyphs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      guides: {
        Row: {
          body_md: string | null
          created_at: string
          evidence_grade: string | null
          evidence_grade_note: string | null
          id: string
          is_published: boolean
          last_reviewed: string | null
          question: string
          related_paths: NonNullable<Json>
          safety_note: string | null
          short_answer: string
          slug: string
          sort_order: number
          updated_at: string
          what_is_unknown: NonNullable<Json>
          what_supports: NonNullable<Json>
          what_weakens: NonNullable<Json>
          what_would_change: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          body_md?: string | null
          created_at?: string
          evidence_grade?: string | null
          evidence_grade_note?: string | null
          id?: string
          is_published?: boolean
          last_reviewed?: string | null
          question: string
          related_paths?: NonNullable<Json>
          safety_note?: string | null
          short_answer: string
          slug: string
          sort_order?: number
          updated_at?: string
          what_is_unknown?: NonNullable<Json>
          what_supports?: NonNullable<Json>
          what_weakens?: NonNullable<Json>
          what_would_change?: NonNullable<Json>
        }
        Update: {
          body_md?: string | null
          created_at?: string
          evidence_grade?: string | null
          evidence_grade_note?: string | null
          id?: string
          is_published?: boolean
          last_reviewed?: string | null
          question?: string
          related_paths?: NonNullable<Json>
          safety_note?: string | null
          short_answer?: string
          slug?: string
          sort_order?: number
          updated_at?: string
          what_is_unknown?: NonNullable<Json>
          what_supports?: NonNullable<Json>
          what_weakens?: NonNullable<Json>
          what_would_change?: NonNullable<Json>
        }
        Relationships: []
      }
      intel_metrics: {
        Row: {
          captured_at: string
          delta_pct: number | null
          domain: string
          id: number
          label: string
          metric_key: string
          note: string | null
          prior_value: number | null
          quality: string
          snapshot_id: string | null
          unit: string | null
          value: number | null
        }
        ComputedFields: never
        Insert: {
          captured_at: string
          delta_pct?: number | null
          domain: string
          id?: number
          label: string
          metric_key: string
          note?: string | null
          prior_value?: number | null
          quality?: string
          snapshot_id?: string | null
          unit?: string | null
          value?: number | null
        }
        Update: {
          captured_at?: string
          delta_pct?: number | null
          domain?: string
          id?: number
          label?: string
          metric_key?: string
          note?: string | null
          prior_value?: number | null
          quality?: string
          snapshot_id?: string | null
          unit?: string | null
          value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "intel_metrics_snapshot_id_fkey"
            columns: ["snapshot_id"]
            isOneToOne: false
            referencedRelation: "intel_snapshots"
            referencedColumns: ["id"]
          },
        ]
      }
      intel_snapshots: {
        Row: {
          captured_at: string
          data_health: NonNullable<Json>
          duration_ms: number | null
          error: string | null
          id: string
          payload: NonNullable<Json>
          period_days: number
          status: string
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          data_health: NonNullable<Json>
          duration_ms?: number | null
          error?: string | null
          id?: string
          payload: NonNullable<Json>
          period_days?: number
          status?: string
        }
        Update: {
          captured_at?: string
          data_health?: NonNullable<Json>
          duration_ms?: number | null
          error?: string | null
          id?: string
          payload?: NonNullable<Json>
          period_days?: number
          status?: string
        }
        Relationships: []
      }
      market_disagreements: {
        Row: {
          created_at: string
          event_name: string
          id: string
          market_source: string
          our_position: string
          reasoning: string
          their_position: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          id?: string
          market_source: string
          our_position: string
          reasoning: string
          their_position: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          event_name?: string
          id?: string
          market_source?: string
          our_position?: string
          reasoning?: string
          their_position?: string
          updated_at?: string
        }
        Relationships: []
      }
      market_predictions: {
        Row: {
          forecaster_count: number | null
          id: number
          last_scraped: string | null
          mapped_event_name: string
          median_date: string | null
          percentile_25: string | null
          percentile_75: string | null
          prediction_type: string
          probability: number | null
          question_title: string | null
          source: string
          source_url: string | null
          volume_usd: number | null
        }
        ComputedFields: never
        Insert: {
          forecaster_count?: number | null
          id?: number
          last_scraped?: string | null
          mapped_event_name: string
          median_date?: string | null
          percentile_25?: string | null
          percentile_75?: string | null
          prediction_type: string
          probability?: number | null
          question_title?: string | null
          source: string
          source_url?: string | null
          volume_usd?: number | null
        }
        Update: {
          forecaster_count?: number | null
          id?: number
          last_scraped?: string | null
          mapped_event_name?: string
          median_date?: string | null
          percentile_25?: string | null
          percentile_75?: string | null
          prediction_type?: string
          probability?: number | null
          question_title?: string | null
          source?: string
          source_url?: string | null
          volume_usd?: number | null
        }
        Relationships: []
      }
      media_items: {
        Row: {
          channel: string | null
          first_seen: string
          id: string
          kind: string
          last_seen: string
          prior_views: number | null
          published_date: string | null
          published_raw: string | null
          title: string
          updated_at: string
          url: string | null
          views: number | null
          views_gain: number | null
        }
        ComputedFields: never
        Insert: {
          channel?: string | null
          first_seen: string
          id: string
          kind: string
          last_seen: string
          prior_views?: number | null
          published_date?: string | null
          published_raw?: string | null
          title: string
          updated_at?: string
          url?: string | null
          views?: number | null
          views_gain?: never
        }
        Update: {
          channel?: string | null
          first_seen?: string
          id?: string
          kind?: string
          last_seen?: string
          prior_views?: number | null
          published_date?: string | null
          published_raw?: string | null
          title?: string
          updated_at?: string
          url?: string | null
          views?: number | null
          views_gain?: never
        }
        Relationships: []
      }
      metaculus_comparisons: {
        Row: {
          forecast_event_name: string
          id: number
          last_updated: string | null
          metaculus_25th_date: string | null
          metaculus_75th_date: string | null
          metaculus_forecasters: number | null
          metaculus_median_date: string | null
          metaculus_question_id: number
          metaculus_title: string | null
          metaculus_url: string | null
        }
        ComputedFields: never
        Insert: {
          forecast_event_name: string
          id?: number
          last_updated?: string | null
          metaculus_25th_date?: string | null
          metaculus_75th_date?: string | null
          metaculus_forecasters?: number | null
          metaculus_median_date?: string | null
          metaculus_question_id: number
          metaculus_title?: string | null
          metaculus_url?: string | null
        }
        Update: {
          forecast_event_name?: string
          id?: number
          last_updated?: string | null
          metaculus_25th_date?: string | null
          metaculus_75th_date?: string | null
          metaculus_forecasters?: number | null
          metaculus_median_date?: string | null
          metaculus_question_id?: number
          metaculus_title?: string | null
          metaculus_url?: string | null
        }
        Relationships: []
      }
      oas_viewers: {
        Row: {
          email: string
        }
        ComputedFields: never
        Insert: {
          email: string
        }
        Update: {
          email?: string
        }
        Relationships: []
      }
      polymarket_predictions: {
        Row: {
          end_date: string | null
          forecast_event_name: string
          id: number
          last_updated: string | null
          liquidity_usd: number | null
          probability: number | null
          question_title: string | null
          question_url: string | null
          volume_usd: number | null
        }
        ComputedFields: never
        Insert: {
          end_date?: string | null
          forecast_event_name: string
          id?: number
          last_updated?: string | null
          liquidity_usd?: number | null
          probability?: number | null
          question_title?: string | null
          question_url?: string | null
          volume_usd?: number | null
        }
        Update: {
          end_date?: string | null
          forecast_event_name?: string
          id?: number
          last_updated?: string | null
          liquidity_usd?: number | null
          probability?: number | null
          question_title?: string | null
          question_url?: string | null
          volume_usd?: number | null
        }
        Relationships: []
      }
      product_ratings: {
        Row: {
          accuracy_rating: number
          created_at: string
          id: string
          product_id: string
          quality_rating: number
          research_rating: number
          review_text: string | null
          updated_at: string
          user_id: string
          value_rating: number
        }
        ComputedFields: never
        Insert: {
          accuracy_rating: number
          created_at?: string
          id?: string
          product_id: string
          quality_rating: number
          research_rating: number
          review_text?: string | null
          updated_at?: string
          user_id: string
          value_rating: number
        }
        Update: {
          accuracy_rating?: number
          created_at?: string
          id?: string
          product_id?: string
          quality_rating?: number
          research_rating?: number
          review_text?: string | null
          updated_at?: string
          user_id?: string
          value_rating?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_ratings_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_signups: {
        Row: {
          bundle_slug: string
          created_at: string
          email: string
          id: string
          notified_at: string | null
        }
        ComputedFields: never
        Insert: {
          bundle_slug: string
          created_at?: string
          email: string
          id?: string
          notified_at?: string | null
        }
        Update: {
          bundle_slug?: string
          created_at?: string
          email?: string
          id?: string
          notified_at?: string | null
        }
        Relationships: []
      }
      products: {
        Row: {
          affiliate_only: boolean | null
          affiliate_url: string | null
          category: string
          created_at: string
          description: string
          id: string
          image_url: string
          is_affiliate: boolean
          is_approved: boolean
          manufacturer_url: string | null
          price: number
          specs: Json | null
          submitted_by: string | null
          title: string
          updated_at: string
          wavelength: string | null
        }
        ComputedFields: never
        Insert: {
          affiliate_only?: boolean | null
          affiliate_url?: string | null
          category: string
          created_at?: string
          description: string
          id?: string
          image_url: string
          is_affiliate?: boolean
          is_approved?: boolean
          manufacturer_url?: string | null
          price: number
          specs?: Json | null
          submitted_by?: string | null
          title: string
          updated_at?: string
          wavelength?: string | null
        }
        Update: {
          affiliate_only?: boolean | null
          affiliate_url?: string | null
          category?: string
          created_at?: string
          description?: string
          id?: string
          image_url?: string
          is_affiliate?: boolean
          is_approved?: boolean
          manufacturer_url?: string | null
          price?: number
          specs?: Json | null
          submitted_by?: string | null
          title?: string
          updated_at?: string
          wavelength?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_seed: string
          avatar_url: string | null
          created_at: string
          display_name: string
          handle: string
          id: string
          reputation_score: number
          symbol_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_seed: string
          avatar_url?: string | null
          created_at?: string
          display_name: string
          handle: string
          id: string
          reputation_score?: number
          symbol_count?: number
          updated_at?: string
        }
        Update: {
          avatar_seed?: string
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          handle?: string
          id?: string
          reputation_score?: number
          symbol_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      protocols: {
        Row: {
          compound: string
          content_jsonb: Json | null
          created_at: string
          hero_image: string | null
          id: string
          is_published: boolean | null
          slug: string
          status: string
          tagline: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          compound: string
          content_jsonb?: Json | null
          created_at?: string
          hero_image?: string | null
          id?: string
          is_published?: boolean | null
          slug: string
          status?: string
          tagline?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          compound?: string
          content_jsonb?: Json | null
          created_at?: string
          hero_image?: string | null
          id?: string
          is_published?: boolean | null
          slug?: string
          status?: string
          tagline?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      referral_clicks: {
        Row: {
          clicked_at: string
          id: string
          is_bot: boolean
          referrer: string | null
          slug: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string
          id?: string
          is_bot?: boolean
          referrer?: string | null
          slug: string
          user_agent?: string | null
        }
        Update: {
          clicked_at?: string
          id?: string
          is_bot?: boolean
          referrer?: string | null
          slug?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      referral_slugs: {
        Row: {
          active: boolean
          affiliate_param: string | null
          created_at: string
          event_id: string | null
          retreat_id: string | null
          slug: string
          target_url: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          affiliate_param?: string | null
          created_at?: string
          event_id?: string | null
          retreat_id?: string | null
          slug: string
          target_url: string
        }
        Update: {
          active?: boolean
          affiliate_param?: string | null
          created_at?: string
          event_id?: string | null
          retreat_id?: string | null
          slug?: string
          target_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_slugs_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_slugs_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      registry_confirmations: {
        Row: {
          confirmation_type: string
          created_at: string
          glyph_id: string
          id: string
          session_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          confirmation_type: string
          created_at?: string
          glyph_id: string
          id?: string
          session_id: string
          user_id?: string | null
        }
        Update: {
          confirmation_type?: string
          created_at?: string
          glyph_id?: string
          id?: string
          session_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registry_confirmations_glyph_id_fkey"
            columns: ["glyph_id"]
            isOneToOne: false
            referencedRelation: "registry_glyphs"
            referencedColumns: ["id"]
          },
        ]
      }
      registry_glyphs: {
        Row: {
          approximate_dose: string | null
          body_position: string | null
          capture_route: string | null
          catalog_exposure_before_submission: string | null
          clarity_rating: number | null
          communicative_intent: string | null
          confidence_rating: number | null
          confirmation_count: number
          context_note: string | null
          created_at: string
          depth: string | null
          drawing_duration_seconds: number | null
          emotional_valence: string | null
          field_anchoring: string | null
          field_attachment: string | null
          field_band: string | null
          field_locations: string | null
          field_x: number | null
          field_y: number | null
          free_text_notes: string | null
          id: string
          image_data: string
          is_null_report: boolean | null
          is_sober_baseline: boolean | null
          is_unique: boolean
          lighting_conditions: string | null
          motif_tags: string[] | null
          motion: string | null
          observation_duration_seconds: number | null
          offline_captured_at: string | null
          orcid: string | null
          orientation: string | null
          original_record_hash: string | null
          other_method_text: string | null
          perceived_surface: string | null
          post_seal_details: Json | null
          prior_exposure: boolean | null
          privacy_level: string
          protocol_id: string | null
          pseudonym: string | null
          publication_consent: boolean
          route_of_administration: string | null
          sealed_at: string | null
          source: string
          stimulus_photo_paths: string[] | null
          stroke_data: Json | null
          svg_data: string | null
          symbol_recurrence: string | null
          symmetry: string | null
          time_since_appearance: string | null
          time_since_observation: string | null
          updated_at: string
          user_id: string | null
          vector_json: Json | null
          voice_note_url: string | null
          wavelength_nm: number | null
          wavelength_text: string | null
          registry_glyph_content: Json | null
        }
        ComputedFields: "registry_glyph_content"
        Insert: {
          approximate_dose?: string | null
          body_position?: string | null
          capture_route?: string | null
          catalog_exposure_before_submission?: string | null
          clarity_rating?: number | null
          communicative_intent?: string | null
          confidence_rating?: number | null
          confirmation_count?: number
          context_note?: string | null
          created_at?: string
          depth?: string | null
          drawing_duration_seconds?: number | null
          emotional_valence?: string | null
          field_anchoring?: string | null
          field_attachment?: string | null
          field_band?: string | null
          field_locations?: string | null
          field_x?: number | null
          field_y?: number | null
          free_text_notes?: string | null
          id?: string
          image_data: string
          is_null_report?: boolean | null
          is_sober_baseline?: boolean | null
          is_unique?: boolean
          lighting_conditions?: string | null
          motif_tags?: string[] | null
          motion?: string | null
          observation_duration_seconds?: number | null
          offline_captured_at?: string | null
          orcid?: string | null
          orientation?: string | null
          original_record_hash?: string | null
          other_method_text?: string | null
          perceived_surface?: string | null
          post_seal_details?: Json | null
          prior_exposure?: boolean | null
          privacy_level?: string
          protocol_id?: string | null
          pseudonym?: string | null
          publication_consent?: boolean
          route_of_administration?: string | null
          sealed_at?: string | null
          source: string
          stimulus_photo_paths?: string[] | null
          stroke_data?: Json | null
          svg_data?: string | null
          symbol_recurrence?: string | null
          symmetry?: string | null
          time_since_appearance?: string | null
          time_since_observation?: string | null
          updated_at?: string
          user_id?: string | null
          vector_json?: Json | null
          voice_note_url?: string | null
          wavelength_nm?: number | null
          wavelength_text?: string | null
        }
        Update: {
          approximate_dose?: string | null
          body_position?: string | null
          capture_route?: string | null
          catalog_exposure_before_submission?: string | null
          clarity_rating?: number | null
          communicative_intent?: string | null
          confidence_rating?: number | null
          confirmation_count?: number
          context_note?: string | null
          created_at?: string
          depth?: string | null
          drawing_duration_seconds?: number | null
          emotional_valence?: string | null
          field_anchoring?: string | null
          field_attachment?: string | null
          field_band?: string | null
          field_locations?: string | null
          field_x?: number | null
          field_y?: number | null
          free_text_notes?: string | null
          id?: string
          image_data?: string
          is_null_report?: boolean | null
          is_sober_baseline?: boolean | null
          is_unique?: boolean
          lighting_conditions?: string | null
          motif_tags?: string[] | null
          motion?: string | null
          observation_duration_seconds?: number | null
          offline_captured_at?: string | null
          orcid?: string | null
          orientation?: string | null
          original_record_hash?: string | null
          other_method_text?: string | null
          perceived_surface?: string | null
          post_seal_details?: Json | null
          prior_exposure?: boolean | null
          privacy_level?: string
          protocol_id?: string | null
          pseudonym?: string | null
          publication_consent?: boolean
          route_of_administration?: string | null
          sealed_at?: string | null
          source?: string
          stimulus_photo_paths?: string[] | null
          stroke_data?: Json | null
          svg_data?: string | null
          symbol_recurrence?: string | null
          symmetry?: string | null
          time_since_appearance?: string | null
          time_since_observation?: string | null
          updated_at?: string
          user_id?: string | null
          vector_json?: Json | null
          voice_note_url?: string | null
          wavelength_nm?: number | null
          wavelength_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registry_glyphs_protocol_id_fkey"
            columns: ["protocol_id"]
            isOneToOne: false
            referencedRelation: "protocols"
            referencedColumns: ["id"]
          },
        ]
      }
      research_preregistrations: {
        Row: {
          affiliation: string | null
          contact_email: string
          created_at: string
          hypothesis: string
          id: string
          instruments: string | null
          method_summary: string
          orcid: string | null
          reviewed_at: string | null
          reviewer_note: string | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          affiliation?: string | null
          contact_email: string
          created_at?: string
          hypothesis: string
          id?: string
          instruments?: string | null
          method_summary: string
          orcid?: string | null
          reviewed_at?: string | null
          reviewer_note?: string | null
          status?: string
          title: string
        }
        Update: {
          affiliation?: string | null
          contact_email?: string
          created_at?: string
          hypothesis?: string
          id?: string
          instruments?: string | null
          method_summary?: string
          orcid?: string | null
          reviewed_at?: string | null
          reviewer_note?: string | null
          status?: string
          title?: string
        }
        Relationships: []
      }
      retreats: {
        Row: {
          contact_email: string | null
          country: string | null
          created_at: string
          description: string | null
          details: string | null
          id: string
          image_url: string | null
          intake_enabled: boolean
          is_approved: boolean
          jurisdiction_legal_status: string | null
          laser_protocol: string
          laser_protocol_last_verified: string | null
          laser_protocol_source: string | null
          location: string
          medical_screening: boolean
          name: string
          next_end_date: string | null
          next_start_date: string | null
          price_band: string | null
          promo_code: string | null
          referral_url: string | null
          submitted_by: string | null
          tags: string[] | null
          updated_at: string
          vetting_status: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          details?: string | null
          id?: string
          image_url?: string | null
          intake_enabled?: boolean
          is_approved?: boolean
          jurisdiction_legal_status?: string | null
          laser_protocol?: string
          laser_protocol_last_verified?: string | null
          laser_protocol_source?: string | null
          location: string
          medical_screening?: boolean
          name: string
          next_end_date?: string | null
          next_start_date?: string | null
          price_band?: string | null
          promo_code?: string | null
          referral_url?: string | null
          submitted_by?: string | null
          tags?: string[] | null
          updated_at?: string
          vetting_status?: string
          website_url?: string | null
        }
        Update: {
          contact_email?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          details?: string | null
          id?: string
          image_url?: string | null
          intake_enabled?: boolean
          is_approved?: boolean
          jurisdiction_legal_status?: string | null
          laser_protocol?: string
          laser_protocol_last_verified?: string | null
          laser_protocol_source?: string | null
          location?: string
          medical_screening?: boolean
          name?: string
          next_end_date?: string | null
          next_start_date?: string | null
          price_band?: string | null
          promo_code?: string | null
          referral_url?: string | null
          submitted_by?: string | null
          tags?: string[] | null
          updated_at?: string
          vetting_status?: string
          website_url?: string | null
        }
        Relationships: []
      }
      review_activity: {
        Row: {
          activity_date: string
          created_at: string
          id: string
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_date?: string
          created_at?: string
          id?: string
          source?: string
          user_id: string
        }
        Update: {
          activity_date?: string
          created_at?: string
          id?: string
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      route_health: {
        Row: {
          alternates_broken: string[] | null
          bot_name: string | null
          canonical_href: string | null
          canonical_status: number | null
          checked_at: string
          id: string
          issue: string | null
          path: string
          source: string
          status_code: number | null
        }
        ComputedFields: never
        Insert: {
          alternates_broken?: string[] | null
          bot_name?: string | null
          canonical_href?: string | null
          canonical_status?: number | null
          checked_at?: string
          id?: string
          issue?: string | null
          path: string
          source: string
          status_code?: number | null
        }
        Update: {
          alternates_broken?: string[] | null
          bot_name?: string | null
          canonical_href?: string | null
          canonical_status?: number | null
          checked_at?: string
          id?: string
          issue?: string | null
          path?: string
          source?: string
          status_code?: number | null
        }
        Relationships: []
      }
      saved_symbols: {
        Row: {
          created_at: string
          id: string
          symbol_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          symbol_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          symbol_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_symbols_symbol_id_fkey"
            columns: ["symbol_id"]
            isOneToOne: false
            referencedRelation: "symbol_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      scraper_runs: {
        Row: {
          created_at: string
          email_sent: boolean | null
          error_message: string | null
          id: string
          last_run_at: string
          new_trials_count: number | null
          query_used: string | null
          scraper_name: string
          source: string | null
          status: string
          trials_added: number | null
          trials_found: number | null
          trials_updated: number | null
          write_failures: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_sent?: boolean | null
          error_message?: string | null
          id?: string
          last_run_at?: string
          new_trials_count?: number | null
          query_used?: string | null
          scraper_name: string
          source?: string | null
          status: string
          trials_added?: number | null
          trials_found?: number | null
          trials_updated?: number | null
          write_failures?: number | null
        }
        Update: {
          created_at?: string
          email_sent?: boolean | null
          error_message?: string | null
          id?: string
          last_run_at?: string
          new_trials_count?: number | null
          query_used?: string | null
          scraper_name?: string
          source?: string | null
          status?: string
          trials_added?: number | null
          trials_found?: number | null
          trials_updated?: number | null
          write_failures?: number | null
        }
        Relationships: []
      }
      store_products: {
        Row: {
          compare_at_price: number | null
          created_at: string
          handle: string | null
          id: string
          inventory_quantity: number | null
          last_synced_at: string | null
          price: number | null
          shopify_id: string
          sold_out: boolean | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          compare_at_price?: number | null
          created_at?: string
          handle?: string | null
          id?: string
          inventory_quantity?: number | null
          last_synced_at?: string | null
          price?: number | null
          shopify_id: string
          sold_out?: boolean | null
          title: string
          updated_at?: string
        }
        Update: {
          compare_at_price?: number | null
          created_at?: string
          handle?: string | null
          id?: string
          inventory_quantity?: number | null
          last_synced_at?: string | null
          price?: number | null
          shopify_id?: string
          sold_out?: boolean | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      surface_tags: {
        Row: {
          created_at: string
          glyph_id: string
          id: string
          tag_name: string
          upvotes: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          glyph_id: string
          id?: string
          tag_name: string
          upvotes?: number
          user_id?: string | null
        }
        Update: {
          created_at?: string
          glyph_id?: string
          id?: string
          tag_name?: string
          upvotes?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "surface_tags_glyph_id_fkey"
            columns: ["glyph_id"]
            isOneToOne: false
            referencedRelation: "glyphs"
            referencedColumns: ["id"]
          },
        ]
      }
      symbol_responses: {
        Row: {
          created_at: string
          id: string
          linked_glyph_id: string | null
          note: string | null
          response_type: string
          review_status: string
          reviewed_at: string | null
          target: string
          target_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          linked_glyph_id?: string | null
          note?: string | null
          response_type: string
          review_status?: string
          reviewed_at?: string | null
          target: string
          target_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          linked_glyph_id?: string | null
          note?: string | null
          response_type?: string
          review_status?: string
          reviewed_at?: string | null
          target?: string
          target_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "symbol_responses_linked_glyph_id_fkey"
            columns: ["linked_glyph_id"]
            isOneToOne: false
            referencedRelation: "registry_glyphs"
            referencedColumns: ["id"]
          },
        ]
      }
      symbol_submissions: {
        Row: {
          catalog_exposure_before_submission: string | null
          confidence_rating: number | null
          context_note: string | null
          created_at: string
          description: string | null
          dose_level: string | null
          downvotes: number
          duration_seconds: number | null
          emotional_valence: string | null
          evidence_status: Database["public"]["Enums"]["symbol_evidence_status"]
          id: string
          image_url: string
          is_curated_example: boolean
          is_null_report: boolean | null
          is_sober_baseline: boolean
          moderated_at: string | null
          moderated_by: string | null
          moderation_status: Database["public"]["Enums"]["symbol_moderation_status"]
          other_method_text: string | null
          post_seal_details: Json | null
          prior_exposure: string | null
          privacy_level: string | null
          publication_consent: boolean
          published_at: string | null
          recurrence: string | null
          registry_glyph_id: string | null
          rejection_reason: string | null
          review_due_at: string | null
          source_method: string | null
          status: Database["public"]["Enums"]["submission_status"]
          stimulus_photo_paths: string[] | null
          surface_type: string | null
          svg_data: string | null
          symmetry: string | null
          tags: string[] | null
          time_since_observation: string | null
          updated_at: string
          upvotes: number
          user_id: string | null
          vector_json: Json | null
          visibility_status: Database["public"]["Enums"]["symbol_visibility_status"]
          wavelength: string | null
        }
        ComputedFields: never
        Insert: {
          catalog_exposure_before_submission?: string | null
          confidence_rating?: number | null
          context_note?: string | null
          created_at?: string
          description?: string | null
          dose_level?: string | null
          downvotes?: number
          duration_seconds?: number | null
          emotional_valence?: string | null
          evidence_status?: Database["public"]["Enums"]["symbol_evidence_status"]
          id?: string
          image_url: string
          is_curated_example?: boolean
          is_null_report?: boolean | null
          is_sober_baseline?: boolean
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_status?: Database["public"]["Enums"]["symbol_moderation_status"]
          other_method_text?: string | null
          post_seal_details?: Json | null
          prior_exposure?: string | null
          privacy_level?: string | null
          publication_consent?: boolean
          published_at?: string | null
          recurrence?: string | null
          registry_glyph_id?: string | null
          rejection_reason?: string | null
          review_due_at?: string | null
          source_method?: string | null
          status?: Database["public"]["Enums"]["submission_status"]
          stimulus_photo_paths?: string[] | null
          surface_type?: string | null
          svg_data?: string | null
          symmetry?: string | null
          tags?: string[] | null
          time_since_observation?: string | null
          updated_at?: string
          upvotes?: number
          user_id?: string | null
          vector_json?: Json | null
          visibility_status?: Database["public"]["Enums"]["symbol_visibility_status"]
          wavelength?: string | null
        }
        Update: {
          catalog_exposure_before_submission?: string | null
          confidence_rating?: number | null
          context_note?: string | null
          created_at?: string
          description?: string | null
          dose_level?: string | null
          downvotes?: number
          duration_seconds?: number | null
          emotional_valence?: string | null
          evidence_status?: Database["public"]["Enums"]["symbol_evidence_status"]
          id?: string
          image_url?: string
          is_curated_example?: boolean
          is_null_report?: boolean | null
          is_sober_baseline?: boolean
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_status?: Database["public"]["Enums"]["symbol_moderation_status"]
          other_method_text?: string | null
          post_seal_details?: Json | null
          prior_exposure?: string | null
          privacy_level?: string | null
          publication_consent?: boolean
          published_at?: string | null
          recurrence?: string | null
          registry_glyph_id?: string | null
          rejection_reason?: string | null
          review_due_at?: string | null
          source_method?: string | null
          status?: Database["public"]["Enums"]["submission_status"]
          stimulus_photo_paths?: string[] | null
          surface_type?: string | null
          svg_data?: string | null
          symmetry?: string | null
          tags?: string[] | null
          time_since_observation?: string | null
          updated_at?: string
          upvotes?: number
          user_id?: string | null
          vector_json?: Json | null
          visibility_status?: Database["public"]["Enums"]["symbol_visibility_status"]
          wavelength?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "symbol_submissions_registry_glyph_id_fkey"
            columns: ["registry_glyph_id"]
            isOneToOne: true
            referencedRelation: "registry_glyphs"
            referencedColumns: ["id"]
          },
        ]
      }
      symbol_tag_votes: {
        Row: {
          created_at: string | null
          id: string
          tag_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          tag_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          tag_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "symbol_tag_votes_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "symbol_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      symbol_tags: {
        Row: {
          created_at: string | null
          glyph_id: string | null
          id: string
          kind: Database["public"]["Enums"]["tag_kind"]
          symbol_id: string | null
          tag_name: string
          upvotes: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          glyph_id?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["tag_kind"]
          symbol_id?: string | null
          tag_name: string
          upvotes?: number | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          glyph_id?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["tag_kind"]
          symbol_id?: string | null
          tag_name?: string
          upvotes?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "symbol_tags_glyph_id_fkey"
            columns: ["glyph_id"]
            isOneToOne: false
            referencedRelation: "registry_glyphs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "symbol_tags_symbol_id_fkey"
            columns: ["symbol_id"]
            isOneToOne: false
            referencedRelation: "symbol_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      symbol_votes: {
        Row: {
          created_at: string
          id: string
          session_id: string | null
          symbol_id: string
          user_id: string | null
          vote_type: Database["public"]["Enums"]["symbol_vote_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          session_id?: string | null
          symbol_id: string
          user_id?: string | null
          vote_type: Database["public"]["Enums"]["symbol_vote_type"]
        }
        Update: {
          created_at?: string
          id?: string
          session_id?: string | null
          symbol_id?: string
          user_id?: string | null
          vote_type?: Database["public"]["Enums"]["symbol_vote_type"]
        }
        Relationships: [
          {
            foreignKeyName: "symbol_votes_symbol_id_fkey"
            columns: ["symbol_id"]
            isOneToOne: false
            referencedRelation: "symbol_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      symbols: {
        Row: {
          article_slug: string | null
          created_at: string
          date_note: string | null
          family: string
          figure_order: number | null
          file_path: string
          id: string
          phonetic_value: string | null
          provenance: string | null
          semantic_value: string | null
          sources: string | null
          status: string
          symbol_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          article_slug?: string | null
          created_at?: string
          date_note?: string | null
          family: string
          figure_order?: number | null
          file_path: string
          id?: string
          phonetic_value?: string | null
          provenance?: string | null
          semantic_value?: string | null
          sources?: string | null
          status: string
          symbol_id: string
          title: string
        }
        Update: {
          article_slug?: string | null
          created_at?: string
          date_note?: string | null
          family?: string
          figure_order?: number | null
          file_path?: string
          id?: string
          phonetic_value?: string | null
          provenance?: string | null
          semantic_value?: string | null
          sources?: string | null
          status?: string
          symbol_id?: string
          title?: string
        }
        Relationships: []
      }
      tag_vocabulary: {
        Row: {
          category: string
          created_at: string
          promoted_at: string | null
          status: string
          term: string
          updated_at: string
          usage_count: number
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          promoted_at?: string | null
          status?: string
          term: string
          updated_at?: string
          usage_count?: number
        }
        Update: {
          category?: string
          created_at?: string
          promoted_at?: string | null
          status?: string
          term?: string
          updated_at?: string
          usage_count?: number
        }
        Relationships: []
      }
      tag_votes: {
        Row: {
          created_at: string
          id: string
          tag_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          tag_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          tag_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tag_votes_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "surface_tags"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tag_votes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      theories: {
        Row: {
          applied_to_dmtcode_by: string | null
          content: string
          created_at: string
          directly_addresses_dmt_laser: boolean | null
          dmtcode_application_year: number | null
          framework_originator: string | null
          id: string
          is_approved: boolean
          origin: string
          original_publication_year: number | null
          primary_source: string | null
          probability_percentage: number | null
          proponent: string | null
          source_title: string | null
          source_type: string | null
          source_url: string | null
          summary: string
          tags: string[] | null
          theory_class: string | null
          title: string
          updated_at: string
          upvotes: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          applied_to_dmtcode_by?: string | null
          content: string
          created_at?: string
          directly_addresses_dmt_laser?: boolean | null
          dmtcode_application_year?: number | null
          framework_originator?: string | null
          id?: string
          is_approved?: boolean
          origin?: string
          original_publication_year?: number | null
          primary_source?: string | null
          probability_percentage?: number | null
          proponent?: string | null
          source_title?: string | null
          source_type?: string | null
          source_url?: string | null
          summary: string
          tags?: string[] | null
          theory_class?: string | null
          title: string
          updated_at?: string
          upvotes?: number
          user_id?: string | null
        }
        Update: {
          applied_to_dmtcode_by?: string | null
          content?: string
          created_at?: string
          directly_addresses_dmt_laser?: boolean | null
          dmtcode_application_year?: number | null
          framework_originator?: string | null
          id?: string
          is_approved?: boolean
          origin?: string
          original_publication_year?: number | null
          primary_source?: string | null
          probability_percentage?: number | null
          proponent?: string | null
          source_title?: string | null
          source_type?: string | null
          source_url?: string | null
          summary?: string
          tags?: string[] | null
          theory_class?: string | null
          title?: string
          updated_at?: string
          upvotes?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "theories_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      theory_votes: {
        Row: {
          created_at: string
          id: string
          theory_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          theory_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          theory_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "theory_votes_theory_id_fkey"
            columns: ["theory_id"]
            isOneToOne: false
            referencedRelation: "theories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "theory_votes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      translation_runs: {
        Row: {
          checked: number
          errors: number
          finished_at: string
          id: string
          locale: string | null
          note: string | null
          pending: boolean
          resume_cursor: Json | null
          skipped: number
          started_at: string
          table_name: string | null
          translated: number
        }
        ComputedFields: never
        Insert: {
          checked?: number
          errors?: number
          finished_at?: string
          id?: string
          locale?: string | null
          note?: string | null
          pending?: boolean
          resume_cursor?: Json | null
          skipped?: number
          started_at: string
          table_name?: string | null
          translated?: number
        }
        Update: {
          checked?: number
          errors?: number
          finished_at?: string
          id?: string
          locale?: string | null
          note?: string | null
          pending?: boolean
          resume_cursor?: Json | null
          skipped?: number
          started_at?: string
          table_name?: string | null
          translated?: number
        }
        Relationships: []
      }
      trends_metrics: {
        Row: {
          anchor_ratio: number | null
          delta_pct: number | null
          delta28_pct: number | null
          id: number
          keyword: string
          keyword_group: string | null
          last28: number | null
          last7: number | null
          peak_date: string | null
          peak_val: number | null
          prior28: number | null
          prior7: number | null
          run_date: string
          run_id: string
          source: string
        }
        ComputedFields: never
        Insert: {
          anchor_ratio?: number | null
          delta_pct?: number | null
          delta28_pct?: number | null
          id?: number
          keyword: string
          keyword_group?: string | null
          last28?: number | null
          last7?: number | null
          peak_date?: string | null
          peak_val?: number | null
          prior28?: number | null
          prior7?: number | null
          run_date: string
          run_id: string
          source: string
        }
        Update: {
          anchor_ratio?: number | null
          delta_pct?: number | null
          delta28_pct?: number | null
          id?: number
          keyword?: string
          keyword_group?: string | null
          last28?: number | null
          last7?: number | null
          peak_date?: string | null
          peak_val?: number | null
          prior28?: number | null
          prior7?: number | null
          run_date?: string
          run_id?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "trends_metrics_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "trends_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      trends_runs: {
        Row: {
          id: string
          media_new: number
          media_total: number
          media_updated: number
          metrics_count: number
          received_at: string
          run_date: string
          source: string
          summary: Json | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          media_new?: number
          media_total?: number
          media_updated?: number
          metrics_count?: number
          received_at?: string
          run_date: string
          source?: string
          summary?: Json | null
        }
        Update: {
          id?: string
          media_new?: number
          media_total?: number
          media_updated?: number
          metrics_count?: number
          received_at?: string
          run_date?: string
          source?: string
          summary?: Json | null
        }
        Relationships: []
      }
      trial_backfill_runs: {
        Row: {
          errors: NonNullable<Json>
          failed: number
          finished_at: string | null
          id: string
          not_found: number
          run_by: string | null
          started_at: string
          title_mismatches: NonNullable<Json>
          total: number
          updated: number
        }
        ComputedFields: never
        Insert: {
          errors?: NonNullable<Json>
          failed?: number
          finished_at?: string | null
          id?: string
          not_found?: number
          run_by?: string | null
          started_at?: string
          title_mismatches?: NonNullable<Json>
          total?: number
          updated?: number
        }
        Update: {
          errors?: NonNullable<Json>
          failed?: number
          finished_at?: string | null
          id?: string
          not_found?: number
          run_by?: string | null
          started_at?: string
          title_mismatches?: NonNullable<Json>
          total?: number
          updated?: number
        }
        Relationships: []
      }
      trial_watchlist: {
        Row: {
          created_at: string
          email: string
          id: string
          trial_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          trial_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          trial_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trial_watchlist_trial_id_fkey"
            columns: ["trial_id"]
            isOneToOne: false
            referencedRelation: "clinical_trials"
            referencedColumns: ["id"]
          },
        ]
      }
      trust_ratings: {
        Row: {
          authenticity_rating: number
          created_at: string
          id: string
          integration_rating: number
          retreat_id: string
          review_text: string | null
          safety_rating: number
          updated_at: string
          user_id: string
          value_rating: number
        }
        ComputedFields: never
        Insert: {
          authenticity_rating: number
          created_at?: string
          id?: string
          integration_rating: number
          retreat_id: string
          review_text?: string | null
          safety_rating: number
          updated_at?: string
          user_id: string
          value_rating: number
        }
        Update: {
          authenticity_rating?: number
          created_at?: string
          id?: string
          integration_rating?: number
          retreat_id?: string
          review_text?: string | null
          safety_rating?: number
          updated_at?: string
          user_id?: string
          value_rating?: number
        }
        Relationships: [
          {
            foreignKeyName: "trust_ratings_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      user_badges: {
        Row: {
          badge_name: string
          earned_at: string | null
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          badge_name: string
          earned_at?: string | null
          id?: string
          user_id?: string | null
        }
        Update: {
          badge_name?: string
          earned_at?: string | null
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_stats: {
        Row: {
          badges_earned: string[] | null
          created_at: string | null
          id: string
          rank: number | null
          session_id: string | null
          total_submissions: number | null
          total_tags_added: number | null
          total_validations: number | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          badges_earned?: string[] | null
          created_at?: string | null
          id?: string
          rank?: number | null
          session_id?: string | null
          total_submissions?: number | null
          total_tags_added?: number | null
          total_validations?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          badges_earned?: string[] | null
          created_at?: string | null
          id?: string
          rank?: number | null
          session_id?: string | null
          total_submissions?: number | null
          total_tags_added?: number | null
          total_validations?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      voice_logs: {
        Row: {
          analysis_jsonb: Json | null
          archetype_matches: Json | null
          assessment_id: string | null
          audio_url: string | null
          created_at: string
          duration_seconds: number | null
          glyph_id: string | null
          id: string
          integration_prompts: Json | null
          is_analyzed: boolean | null
          protocol_id: string | null
          protocol_match_score: number | null
          session_id: string
          symbol_id: string | null
          tags: string[] | null
          transcript: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          analysis_jsonb?: Json | null
          archetype_matches?: Json | null
          assessment_id?: string | null
          audio_url?: string | null
          created_at?: string
          duration_seconds?: number | null
          glyph_id?: string | null
          id?: string
          integration_prompts?: Json | null
          is_analyzed?: boolean | null
          protocol_id?: string | null
          protocol_match_score?: number | null
          session_id: string
          symbol_id?: string | null
          tags?: string[] | null
          transcript?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          analysis_jsonb?: Json | null
          archetype_matches?: Json | null
          assessment_id?: string | null
          audio_url?: string | null
          created_at?: string
          duration_seconds?: number | null
          glyph_id?: string | null
          id?: string
          integration_prompts?: Json | null
          is_analyzed?: boolean | null
          protocol_id?: string | null
          protocol_match_score?: number | null
          session_id?: string
          symbol_id?: string | null
          tags?: string[] | null
          transcript?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "voice_logs_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voice_logs_glyph_id_fkey"
            columns: ["glyph_id"]
            isOneToOne: false
            referencedRelation: "registry_glyphs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voice_logs_protocol_id_fkey"
            columns: ["protocol_id"]
            isOneToOne: false
            referencedRelation: "protocols"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voice_logs_symbol_id_fkey"
            columns: ["symbol_id"]
            isOneToOne: false
            referencedRelation: "symbol_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      volunteers: {
        Row: {
          admin_note: string | null
          consent_contact: boolean
          created_at: string
          email: string
          experience_level: string | null
          handle: string | null
          id: string
          languages: string[] | null
          roles: string[]
          skills: string | null
          status: string
          updated_at: string
          user_id: string | null
          welcomed_at: string | null
          why: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          consent_contact?: boolean
          created_at?: string
          email: string
          experience_level?: string | null
          handle?: string | null
          id?: string
          languages?: string[] | null
          roles: string[]
          skills?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
          welcomed_at?: string | null
          why?: string | null
        }
        Update: {
          admin_note?: string | null
          consent_contact?: boolean
          created_at?: string
          email?: string
          experience_level?: string | null
          handle?: string | null
          id?: string
          languages?: string[] | null
          roles?: string[]
          skills?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
          welcomed_at?: string | null
          why?: string | null
        }
        Relationships: []
      }
      waitlist: {
        Row: {
          created_at: string
          email: string
          id: string
          locale: string | null
          source: string
          source_path: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          locale?: string | null
          source?: string
          source_path?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          locale?: string | null
          source?: string
          source_path?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      crawler_bot_health: {
        Row: {
          active_days: number | null
          bot_name: string | null
          days_silent: number | null
          prev_week: number | null
          status: string | null
          this_week: number | null
          typical_gap_days: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      crawler_hits_clean: {
        Row: {
          bot_class: string | null
          bot_name: string | null
          id: string | null
          ip_address: string | null
          path: string | null
          referer: string | null
          status_code: number | null
          ts: string | null
          user_agent: string | null
          verified: boolean | null
        }
        ComputedFields: never
        Insert: {
          bot_class?: string | null
          bot_name?: string | null
          id?: string | null
          ip_address?: string | null
          path?: string | null
          referer?: string | null
          status_code?: number | null
          ts?: string | null
          user_agent?: string | null
          verified?: boolean | null
        }
        Update: {
          bot_class?: string | null
          bot_name?: string | null
          id?: string | null
          ip_address?: string | null
          path?: string | null
          referer?: string | null
          status_code?: number | null
          ts?: string | null
          user_agent?: string | null
          verified?: boolean | null
        }
        Relationships: []
      }
      retreat_referral_stats: {
        Row: {
          clicks_human: number | null
          clicks_human_30d: number | null
          clicks_total: number | null
          last_click: string | null
          name: string | null
          retreat_id: string | null
          slug: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "referral_slugs_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      v_exposure_reports: {
        Row: {
          created_at: string | null
          exposure: string | null
          id: string | null
          priming_detail: string | null
          source_table: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      claim_anon_vote: {
        Args: { p_session_id: string; p_symbol_id: string }
        Returns: number
      }
      generate_handle: { Args: Record<PropertyKey, never>; Returns: string }
      get_co_witnesses: {
        Args: { _symbol_id: string }
        Returns: {
          avatar_seed: string
          context_note: string
          handle: string
          surface_type: string
          user_id: string
          visibility: Database["public"]["Enums"]["co_witness_visibility"]
        }[]
      }
      get_my_co_witnesses: {
        Args: { _user_id: string }
        Returns: {
          avatar_seed: string
          handle: string
          other_user_id: string
          symbol_id: string
          visibility: Database["public"]["Enums"]["co_witness_visibility"]
        }[]
      }
      get_review_streak: {
        Args: { _user_id: string }
        Returns: {
          freeze_active: boolean
          last_activity: string
          streak: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      intel_crawler_health: {
        Args: { _days?: number; _window_days?: number }
        Returns: Json
      }
      intel_crawler_window: {
        Args: { _from: string; _to: string }
        Returns: Json
      }
      registry_glyph_content: {
        Args: {
          rec: Omit<
            Database["public"]["Tables"]["registry_glyphs"]["Row"],
            Database["public"]["Tables"]["registry_glyphs"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      symbol_response_counts: {
        Args: { p_target: string; p_target_id: string }
        Returns: Json
      }
      translation_candidates: {
        Args: {
          p_after: string
          p_fields: string[]
          p_gate_sql: string
          p_key: string
          p_limit: number
          p_locale: string
          p_table: string
        }
        Returns: Json[]
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      co_witness_visibility: "private" | "pairs_only" | "wall"
      submission_status: "pending" | "approved" | "rejected"
      symbol_evidence_status:
        | "raw"
        | "eligible"
        | "ineligible"
        | "candidate_match"
        | "reviewed_convergence"
        | "controlled_replication"
      symbol_moderation_status:
        | "unreviewed"
        | "reviewed"
        | "denied"
        | "reported"
      symbol_visibility_status: "private" | "public" | "hidden"
      symbol_vote_type: "upvote" | "downvote" | "seen_it" | "similar"
      tag_kind: "context" | "general"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      co_witness_visibility: ["private", "pairs_only", "wall"],
      submission_status: ["pending", "approved", "rejected"],
      symbol_evidence_status: [
        "raw",
        "eligible",
        "ineligible",
        "candidate_match",
        "reviewed_convergence",
        "controlled_replication",
      ],
      symbol_moderation_status: [
        "unreviewed",
        "reviewed",
        "denied",
        "reported",
      ],
      symbol_visibility_status: ["private", "public", "hidden"],
      symbol_vote_type: ["upvote", "downvote", "seen_it", "similar"],
      tag_kind: ["context", "general"],
    },
  },
} as const
