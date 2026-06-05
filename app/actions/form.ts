"use server";

import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

const getText = (formData: FormData, key: string) => {
  const value = formData.get(key);
  if (value === null) return null;
  const text = value.toString().trim();
  return text.length ? text : null;
};

const getNumber = (formData: FormData, key: string) => {
  const value = getText(formData, key);
  if (!value) return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
};

const getList = (formData: FormData, key: string) => {
  const values = formData.getAll(key).map((item) => item.toString().trim());
  return values.filter((item) => item.length > 0);
};

export async function submitClientBrief(formData: FormData) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const payload = {
    client_name: getText(formData, "client_name"),
    business_name: getText(formData, "business_name"),
    brief_date: getText(formData, "brief_date"),
    project_tier: getText(formData, "project_tier"),
    business_overview: getText(formData, "business_overview"),
    years_in_business: getText(formData, "years_in_business"),
    location: getText(formData, "location"),
    has_physical_location: getText(formData, "has_physical_location"),
    contact_phone: getText(formData, "contact_phone"),
    contact_name: getText(formData, "contact_name"),
    contact_email: getText(formData, "contact_email"),
    preferred_contact_method: getText(formData, "preferred_contact_method"),
    tagline: getText(formData, "tagline"),
    differentiator: getText(formData, "differentiator"),
    awards: getText(formData, "awards"),
    place_of_operation: getList(formData, "place_of_operation"),
    primary_cities: getText(formData, "primary_cities"),
    primary_sell_operate: getText(formData, "primary_sell_operate"),
    deliver_outside_city: getText(formData, "deliver_outside_city"),
    delivery_distance: getText(formData, "delivery_distance"),
    primary_customer_type: getText(formData, "primary_customer_type"),
    typical_customer_profile: getText(formData, "typical_customer_profile"),
    goals: getList(formData, "goals"),
    main_goal: getText(formData, "main_goal"),
    success_metrics: getText(formData, "success_metrics"),
    content_links: getText(formData, "content_links"),
    existing_content_available: getText(formData, "existing_content_available"),
    pages_needed: getList(formData, "pages_needed"),
    content_provided: getList(formData, "content_provided"),
    services_products: getText(formData, "services_products"),
    style_preference: getText(formData, "style_preference"),
    color_theme: getText(formData, "color_theme"),
    brand_colors: getText(formData, "brand_colors"),
    preferred_fonts: getText(formData, "preferred_fonts"),
    inspiration_1: getText(formData, "inspiration_1"),
    inspiration_1_notes: getText(formData, "inspiration_1_notes"),
    inspiration_2: getText(formData, "inspiration_2"),
    inspiration_2_notes: getText(formData, "inspiration_2_notes"),
    competitor_website: getText(formData, "competitor_website"),
    competitor_website_notes: getText(formData, "competitor_website_notes"),
    features: getList(formData, "features"),
    domain_has: getText(formData, "domain_has"),
    domain_name: getText(formData, "domain_name"),
    domain_registrar: getText(formData, "domain_registrar"),
    hosting_has: getText(formData, "hosting_has"),
    hosting_provider: getText(formData, "hosting_provider"),
    has_current_website: getText(formData, "has_current_website"),
    current_website: getText(formData, "current_website"),
    instagram_handle: getText(formData, "instagram_handle"),
    facebook_url: getText(formData, "facebook_url"),
    google_business_listing: getText(formData, "google_business_listing"),
    google_business_link: getText(formData, "google_business_link"),
    google_maps_listing: getText(formData, "google_maps_listing"),
    justdial_sulekha: getText(formData, "justdial_sulekha"),
    ecommerce_product_count: getNumber(formData, "ecommerce_product_count"),
    product_categories: getText(formData, "product_categories"),
    price_display: getText(formData, "price_display"),
    payment_methods: getText(formData, "payment_methods"),
    shipping_needed: getText(formData, "shipping_needed"),
    shipping_details: getText(formData, "shipping_details"),
    wholesale_pricing_tier: getText(formData, "wholesale_pricing_tier"),
    booking_requirements: getText(formData, "booking_requirements"),
    languages_required: getText(formData, "languages_required"),
    integrations: getList(formData, "integrations"),
    competitors: getText(formData, "competitors"),
    competitor_advantage: getText(formData, "competitor_advantage"),
    brand_voice_tone: getList(formData, "brand_voice_tone"),
    timeline_need: getText(formData, "timeline_need"),
    important_deadline: getText(formData, "important_deadline"),
    preferred_tier: getText(formData, "preferred_tier"),
    maintenance_plan: getText(formData, "maintenance_plan"),
    future_features: getText(formData, "future_features"),
    business_registration: getText(formData, "business_registration"),
    certifications: getText(formData, "certifications"),
    privacy_policy_needed: getText(formData, "privacy_policy_needed"),
    terms_needed: getText(formData, "terms_needed"),
    seo_keywords: getText(formData, "seo_keywords"),
    target_cities: getText(formData, "target_cities"),
    hindi_content_needed: getText(formData, "hindi_content_needed"),
    special_requirements: getText(formData, "special_requirements"),
    terms_agreement: getText(formData, "terms_agreement"),
    client_signature: getText(formData, "client_signature"),
    signature_date: new Date().toISOString(),
  };

  try {
    const { data, error } = await supabase
      .from("client_briefs")
      .insert([payload])
      .select("id")
      .single();

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, submissionId: data?.id };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "An error occurred.";
    return { success: false, error: message };
  }
}
