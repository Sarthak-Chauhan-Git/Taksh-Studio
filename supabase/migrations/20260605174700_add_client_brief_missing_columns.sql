-- Adds every field that the client brief form submits.
-- The NOTIFY asks PostgREST/Supabase API to reload its schema cache.

ALTER TABLE public.client_briefs
  ADD COLUMN IF NOT EXISTS client_name TEXT,
  ADD COLUMN IF NOT EXISTS business_name TEXT,
  ADD COLUMN IF NOT EXISTS brief_date DATE,
  ADD COLUMN IF NOT EXISTS project_tier TEXT,
  ADD COLUMN IF NOT EXISTS business_overview TEXT,
  ADD COLUMN IF NOT EXISTS years_in_business TEXT,
  ADD COLUMN IF NOT EXISTS location TEXT,
  ADD COLUMN IF NOT EXISTS has_physical_location TEXT,
  ADD COLUMN IF NOT EXISTS contact_phone TEXT,
  ADD COLUMN IF NOT EXISTS contact_name TEXT,
  ADD COLUMN IF NOT EXISTS contact_email TEXT,
  ADD COLUMN IF NOT EXISTS preferred_contact_method TEXT,
  ADD COLUMN IF NOT EXISTS best_time_to_reach TEXT,
  ADD COLUMN IF NOT EXISTS tagline TEXT,
  ADD COLUMN IF NOT EXISTS differentiator TEXT,
  ADD COLUMN IF NOT EXISTS awards TEXT,
  ADD COLUMN IF NOT EXISTS place_of_operation TEXT[],
  ADD COLUMN IF NOT EXISTS primary_cities TEXT,
  ADD COLUMN IF NOT EXISTS primary_sell_operate TEXT,
  ADD COLUMN IF NOT EXISTS deliver_outside_city TEXT,
  ADD COLUMN IF NOT EXISTS delivery_distance TEXT,
  ADD COLUMN IF NOT EXISTS primary_customer_type TEXT,
  ADD COLUMN IF NOT EXISTS typical_customer_profile TEXT,
  ADD COLUMN IF NOT EXISTS customer_base TEXT,
  ADD COLUMN IF NOT EXISTS goals TEXT[],
  ADD COLUMN IF NOT EXISTS main_goal TEXT,
  ADD COLUMN IF NOT EXISTS success_metrics TEXT,
  ADD COLUMN IF NOT EXISTS content_links TEXT,
  ADD COLUMN IF NOT EXISTS existing_content_available TEXT,
  ADD COLUMN IF NOT EXISTS pages_needed TEXT[],
  ADD COLUMN IF NOT EXISTS content_provided TEXT[],
  ADD COLUMN IF NOT EXISTS services_products TEXT,
  ADD COLUMN IF NOT EXISTS style_preference TEXT,
  ADD COLUMN IF NOT EXISTS color_theme TEXT,
  ADD COLUMN IF NOT EXISTS brand_colors TEXT,
  ADD COLUMN IF NOT EXISTS preferred_fonts TEXT,
  ADD COLUMN IF NOT EXISTS inspiration_1 TEXT,
  ADD COLUMN IF NOT EXISTS inspiration_1_notes TEXT,
  ADD COLUMN IF NOT EXISTS inspiration_2 TEXT,
  ADD COLUMN IF NOT EXISTS inspiration_2_notes TEXT,
  ADD COLUMN IF NOT EXISTS competitor_website TEXT,
  ADD COLUMN IF NOT EXISTS competitor_website_notes TEXT,
  ADD COLUMN IF NOT EXISTS features TEXT[],
  ADD COLUMN IF NOT EXISTS domain_has TEXT,
  ADD COLUMN IF NOT EXISTS domain_name TEXT,
  ADD COLUMN IF NOT EXISTS domain_registrar TEXT,
  ADD COLUMN IF NOT EXISTS hosting_has TEXT,
  ADD COLUMN IF NOT EXISTS hosting_provider TEXT,
  ADD COLUMN IF NOT EXISTS has_current_website TEXT,
  ADD COLUMN IF NOT EXISTS current_website TEXT,
  ADD COLUMN IF NOT EXISTS instagram_handle TEXT,
  ADD COLUMN IF NOT EXISTS facebook_url TEXT,
  ADD COLUMN IF NOT EXISTS google_business_listing TEXT,
  ADD COLUMN IF NOT EXISTS google_business_link TEXT,
  ADD COLUMN IF NOT EXISTS google_maps_listing TEXT,
  ADD COLUMN IF NOT EXISTS justdial_sulekha TEXT,
  ADD COLUMN IF NOT EXISTS ecommerce_product_count INTEGER,
  ADD COLUMN IF NOT EXISTS product_categories TEXT,
  ADD COLUMN IF NOT EXISTS price_display TEXT,
  ADD COLUMN IF NOT EXISTS payment_methods TEXT,
  ADD COLUMN IF NOT EXISTS shipping_needed TEXT,
  ADD COLUMN IF NOT EXISTS shipping_details TEXT,
  ADD COLUMN IF NOT EXISTS wholesale_pricing_tier TEXT,
  ADD COLUMN IF NOT EXISTS booking_requirements TEXT,
  ADD COLUMN IF NOT EXISTS languages_required TEXT,
  ADD COLUMN IF NOT EXISTS integrations TEXT[],
  ADD COLUMN IF NOT EXISTS competitors TEXT,
  ADD COLUMN IF NOT EXISTS competitor_advantage TEXT,
  ADD COLUMN IF NOT EXISTS brand_voice_tone TEXT[],
  ADD COLUMN IF NOT EXISTS brand_voice_sentences TEXT,
  ADD COLUMN IF NOT EXISTS timeline_need TEXT,
  ADD COLUMN IF NOT EXISTS important_deadline TEXT,
  ADD COLUMN IF NOT EXISTS preferred_tier TEXT,
  ADD COLUMN IF NOT EXISTS maintenance_plan TEXT,
  ADD COLUMN IF NOT EXISTS future_features TEXT,
  ADD COLUMN IF NOT EXISTS business_registration TEXT,
  ADD COLUMN IF NOT EXISTS certifications TEXT,
  ADD COLUMN IF NOT EXISTS privacy_policy_needed TEXT,
  ADD COLUMN IF NOT EXISTS terms_needed TEXT,
  ADD COLUMN IF NOT EXISTS seo_keywords TEXT,
  ADD COLUMN IF NOT EXISTS target_cities TEXT,
  ADD COLUMN IF NOT EXISTS hindi_content_needed TEXT,
  ADD COLUMN IF NOT EXISTS special_requirements TEXT,
  ADD COLUMN IF NOT EXISTS referral_sources TEXT[],
  ADD COLUMN IF NOT EXISTS terms_agreement TEXT,
  ADD COLUMN IF NOT EXISTS client_signature TEXT,
  ADD COLUMN IF NOT EXISTS signature_date TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS pdf_url TEXT;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'client-brief-pdfs',
  'client-brief-pdfs',
  true,
  10485760,
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Public can read client brief PDFs'
  ) THEN
    CREATE POLICY "Public can read client brief PDFs"
    ON storage.objects
    FOR SELECT
    USING (bucket_id = 'client-brief-pdfs');
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Public can upload client brief PDFs'
  ) THEN
    CREATE POLICY "Public can upload client brief PDFs"
    ON storage.objects
    FOR INSERT
    WITH CHECK (bucket_id = 'client-brief-pdfs');
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Public can update client brief PDFs'
  ) THEN
    CREATE POLICY "Public can update client brief PDFs"
    ON storage.objects
    FOR UPDATE
    USING (bucket_id = 'client-brief-pdfs')
    WITH CHECK (bucket_id = 'client-brief-pdfs');
  END IF;
END $$;

NOTIFY pgrst, 'reload schema';
