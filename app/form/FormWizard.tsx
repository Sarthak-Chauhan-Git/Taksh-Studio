"use client";

import { useEffect, useState, useRef, type ReactNode } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import styles from "./form.module.css";

type StepDefinition = {
  key: string;
  title: string;
  description: string;
  content: ReactNode;
};

type FormWizardProps = {
  action: (formData: FormData) => Promise<{
    success: boolean;
    error?: string;
    submissionId?: string | number;
  }>;
};

type PdfResponse = {
  pdfUrl?: string;
  fileName?: string;
  error?: string;
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <div className={styles.sectionGrid}>{children}</div>
    </section>
  );
};

const FullWidth = ({ children }: { children: ReactNode }) => {
  return <div className={styles.fullWidth}>{children}</div>;
};

const Stepper = ({
  steps,
  currentStep,
}: {
  steps: StepDefinition[];
  currentStep: number;
}) => {
  const progressClass = styles[`progress${currentStep}`] || "";

  return (
    <div className={`${styles.stepperContainer} ${progressClass}`}>
      <div className={styles.stepperScroll}>
        <ol className={styles.stepper}>
          {steps.map((step, index) => {
            const state =
              index < currentStep
                ? "completed"
                : index === currentStep
                  ? "active"
                  : "upcoming";

            return (
              <li
                key={step.key}
                className={styles.stepperItem}
                data-state={state}
              >
                <div className={styles.stepCircle} aria-hidden="true">
                  {index + 1}
                </div>
                <div className={styles.stepMeta}>
                  <span className={styles.stepTitle}>{step.title}</span>
                  <span className={styles.stepCaption}>{step.description}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

export default function FormWizard({ action }: FormWizardProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Conditional field tracking
  const [domainHas, setDomainHas] = useState("");
  const [hostingHas, setHostingHas] = useState("");
  const [hasCurrentWebsite, setHasCurrentWebsite] = useState("");
  const [googleBizListing, setGoogleBizListing] = useState("");
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedPages, setSelectedPages] = useState<string[]>([]);
  const [existingContent, setExistingContent] = useState("");

  const isEcommerce =
    selectedGoals.includes("Sell products online") ||
    selectedFeatures.includes("Online product catalogue with cart") ||
    selectedFeatures.includes("Online payment gateway");

  const isWholesale =
    selectedGoals.includes("Attract wholesale or B2B clients") ||
    selectedPages.includes("Contact for wholesale rates");

  const isBooking =
    selectedGoals.includes("Accept online bookings or appointments") ||
    selectedFeatures.includes("Booking or appointment system") ||
    selectedPages.includes("Booking or Appointment");

  const isMultiLang = selectedFeatures.includes("Multi-language");

  const toggleGoal = (goal: string) =>
    setSelectedGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal],
    );

  const toggleFeature = (f: string) =>
    setSelectedFeatures((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f],
    );

  const togglePage = (page: string) =>
    setSelectedPages((prev) =>
      prev.includes(page) ? prev.filter((p) => p !== page) : [...prev, page],
    );

  const steps: StepDefinition[] = [
    {
      key: "business-overview",
      title: "Business Overview",
      description: "Intro, business profile, and contacts",
      content: (
        <>
          <Section title="Basic Information">
            <div>
              <label>
                Client Name <span className={styles.required}>*</span>
              </label>
              <input name="client_name" type="text" />
            </div>
            <div>
              <label>
                Business Name <span className={styles.required}>*</span>
              </label>
              <input name="business_name" type="text" />
            </div>
            <div>
              <label>Date</label>
              <input name="brief_date" type="date" />
            </div>
            <div>
              <label>
                Project Tier <span className={styles.required}>*</span>
              </label>
              <select name="project_tier">
                <option value="">Select a tier</option>
                <option value="Starter">Starter</option>
                <option value="Professional">Professional</option>
                <option value="Enterprise">Enterprise</option>
                <option value="Custom">Custom</option>
              </select>
            </div>
          </Section>

          <Section title="Business Overview">
            <FullWidth>
              <label>
                What does your business do?{" "}
                <span className={styles.required}>*</span>
              </label>
              <textarea name="business_overview" rows={3} />
            </FullWidth>
            <div>
              <label>How long in business?</label>
              <input name="years_in_business" type="text" />
            </div>
            <div>
              <label>Location</label>
              <input name="location" type="text" />
            </div>
            <div>
              <label>Physical shop or office?</label>
              <select name="has_physical_location">
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            <div>
              <label>Tagline</label>
              <input name="tagline" type="text" />
            </div>
            <FullWidth>
              <label>What makes you different from others?</label>
              <textarea name="differentiator" rows={3} />
            </FullWidth>
            <FullWidth>
              <label>Awards, certifications, or notable achievements</label>
              <textarea name="awards" rows={2} />
            </FullWidth>
            <FullWidth>
              <label>Place of operation</label>
              <div className={styles.optionGrid}>
                <label className={styles.optionLabel}>
                  <input
                    type="checkbox"
                    name="place_of_operation"
                    value="Physical shop or office"
                  />
                  Physical shop or office
                </label>
                <label className={styles.optionLabel}>
                  <input
                    type="checkbox"
                    name="place_of_operation"
                    value="Online local city"
                  />
                  Online local city
                </label>
                <label className={styles.optionLabel}>
                  <input
                    type="checkbox"
                    name="place_of_operation"
                    value="Phone or WhatsApp orders"
                  />
                  Phone or WhatsApp orders
                </label>
              </div>
            </FullWidth>
            <FullWidth>
              <label>Primary cities or areas served</label>
              <input name="primary_cities" type="text" />
            </FullWidth>
            <FullWidth>
              <label>
                Where do you primarily sell or operate?
                <span className={styles.required}>*</span>
              </label>
              <input name="primary_sell_operate" type="text" />
            </FullWidth>
            <div>
              <label>Deliver outside city?</label>
              <select name="deliver_outside_city">
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            <div>
              <label>If yes, how far?</label>
              <input name="delivery_distance" type="text" />
            </div>
          </Section>

          <Section title="Contact Details">
            <div>
              <label>
                Phone number <span className={styles.required}>*</span>
              </label>
              <input name="contact_phone" type="tel" />
            </div>
            <div>
              <label>
                Owner or contact person{" "}
                <span className={styles.required}>*</span>
              </label>
              <input name="contact_name" type="text" />
            </div>
            <div>
              <label>
                Email address <span className={styles.required}>*</span>
              </label>
              <input name="contact_email" type="email" />
            </div>
            <div>
              <label>
                Preferred contact method{" "}
                <span className={styles.required}>*</span>
              </label>
              <select name="preferred_contact_method">
                <option value="">Select</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Call">Call</option>
                <option value="Email">Email</option>
              </select>
            </div>
          </Section>
        </>
      ),
    },
    {
      key: "target-audience-goals",
      title: "Target Audience & Goals",
      description: "Audience profile and success criteria",
      content: (
        <Section title="Target Audience and Goals">
          <div>
            <label>
              Primary customer type <span className={styles.required}>*</span>
            </label>
            <input name="primary_customer_type" type="text" />
          </div>
          <FullWidth>
            <label>Typical customer profile</label>
            <textarea name="typical_customer_profile" rows={3} />
          </FullWidth>
          <FullWidth>
            <label>
              Website goals <span className={styles.required}>*</span>
            </label>
            <div className={styles.optionGrid}>
              {[
                "Get more phone calls or WhatsApp enquiries",
                "Sell products online",
                "Show portfolio or past work",
                "Build brand credibility or trust",
                "Generate leads via contact form",
                "Accept online bookings or appointments",
                "Share information and FAQs",
                "Reduce dependency on platforms",
                "Rank on Google (Local SEO)",
                "Attract wholesale or B2B clients",
              ].map((goal) => (
                <label key={goal} className={styles.optionLabel}>
                  <input
                    type="checkbox"
                    name="goals"
                    value={goal}
                    checked={selectedGoals.includes(goal)}
                    onChange={() => toggleGoal(goal)}
                  />
                  {goal}
                </label>
              ))}
            </div>
          </FullWidth>
          <FullWidth>
            <label>
              Main goal (single focus)
              <span className={styles.required}>*</span>
            </label>
            <input name="main_goal" type="text" />
          </FullWidth>
          <FullWidth>
            <label>Success metrics</label>
            <input name="success_metrics" type="text" />
          </FullWidth>
          <FullWidth>
            <label>Existing content available?</label>
            <select
              name="existing_content_available"
              value={existingContent}
              onChange={(e) => setExistingContent(e.target.value)}
            >
              <option value="">Select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </FullWidth>
          {existingContent === "Yes" && (
            <FullWidth>
              <label>
                Content drive link <span className={styles.required}>*</span>
              </label>
              <input
                name="content_links"
                type="text"
                placeholder="Google Drive, Dropbox, WhatsApp"
              />
            </FullWidth>
          )}
        </Section>
      ),
    },
    {
      key: "pages-content",
      title: "Pages & Content Required",
      description: "Page list and content assets",
      content: (
        <Section title="Pages and Content">
          <FullWidth>
            <label>
              Pages needed <span className={styles.required}>*</span>
            </label>
            <div className={styles.optionGrid}>
              {[
                "Home",
                "About Us",
                "Services",
                "Products or Catalogue",
                "Contact for wholesale rates",
                "Portfolio or Projects",
                "Testimonials or Reviews",
                "Team or Staff",
                "Gallery",
                "Blog or Articles",
                "FAQ",
                "Contact Us",
                "Booking or Appointment",
                "Tenders or Empanelments",
                "Admin Panel",
                "Client Login",
              ].map((page) => (
                <label key={page} className={styles.optionLabel}>
                  <input
                    type="checkbox"
                    name="pages_needed"
                    value={page}
                    checked={selectedPages.includes(page)}
                    onChange={() => togglePage(page)}
                  />
                  {page}
                </label>
              ))}
            </div>
          </FullWidth>
          <FullWidth>
            <label>Content you will provide</label>
            <div className={styles.optionGrid}>
              {[
                "Business logo",
                "Professional photos",
                "Product photos",
                "Team photos",
                "Completed project photos",
                "Client testimonials",
                "Video content",
                "Written content",
                "Price list or menu",
                "Brochure or catalogue",
              ].map((item) => (
                <label key={item} className={styles.optionLabel}>
                  <input type="checkbox" name="content_provided" value={item} />
                  {item}
                </label>
              ))}
            </div>
          </FullWidth>
          <FullWidth>
            <label>
              Services or products to list{" "}
              <span className={styles.required}>*</span>
            </label>
            <textarea name="services_products" rows={4} />
          </FullWidth>
        </Section>
      ),
    },
    {
      key: "design-preferences",
      title: "Design & Visual Preferences",
      description: "Look, feel, and inspiration",
      content: (
        <Section title="Design and Visual Preferences">
          <div>
            <label>
              Overall style preference{" "}
              <span className={styles.required}>*</span>
            </label>
            <input
              name="style_preference"
              type="text"
              placeholder="Modern, clean, traditional"
            />
          </div>
          <div>
            <label>
              Preferred color theme <span className={styles.required}>*</span>
            </label>
            <input
              name="color_theme"
              type="text"
              placeholder="Dark, light, bold, minimal"
            />
          </div>
          <div>
            <label>Brand colors</label>
            <input
              name="brand_colors"
              type="text"
              placeholder="Navy blue and gold"
            />
          </div>
          <div>
            <label>Fonts you like</label>
            <input name="preferred_fonts" type="text" />
          </div>
          <FullWidth>
            <label>Website inspiration 1</label>
            <input name="inspiration_1" type="url" />
            <textarea
              name="inspiration_1_notes"
              rows={2}
              placeholder="What do you like about it?"
            />
          </FullWidth>
          <FullWidth>
            <label>Website inspiration 2</label>
            <input name="inspiration_2" type="url" />
            <textarea
              name="inspiration_2_notes"
              rows={2}
              placeholder="What do you like about it?"
            />
          </FullWidth>
          <FullWidth>
            <label>Competitor website</label>
            <input name="competitor_website" type="url" />
            <textarea
              name="competitor_website_notes"
              rows={2}
              placeholder="What do they do well?"
            />
          </FullWidth>
        </Section>
      ),
    },
    {
      key: "technical-domain",
      title: "Technical & Domain Details",
      description: "Features, stack, and online presence",
      content: (
        <>
          <Section title="Features and Functionality">
            <FullWidth>
              <label>
                Select features <span className={styles.required}>*</span>
              </label>
              <div className={styles.optionGrid}>
                {[
                  "WhatsApp floating button",
                  "Google Maps embed",
                  "Contact or enquiry form",
                  "Photo or video gallery",
                  "Instagram feed embed",
                  "Online product catalogue with cart",
                  "Online payment gateway",
                  "Blog or news section",
                  "Booking or appointment system",
                  "Customer login",
                  "Admin panel",
                  "AI chatbot or live chat widget",
                  "Pop-up offer banner",
                  "PDF download",
                  "Multi-language",
                  "Dark and light mode toggle",
                  "Review or testimonial submission form",
                  "Social media links",
                  "SEO optimization",
                  "Google Analytics",
                ].map((feature) => (
                  <label key={feature} className={styles.optionLabel}>
                    <input
                      type="checkbox"
                      name="features"
                      value={feature}
                      checked={selectedFeatures.includes(feature)}
                      onChange={() => toggleFeature(feature)}
                    />
                    {feature}
                  </label>
                ))}
              </div>
            </FullWidth>
          </Section>

          <Section title="Domain, Hosting, and Online Presence">
            <div>
              <label>Do you have a domain?</label>
              <select
                name="domain_has"
                value={domainHas}
                onChange={(e) => setDomainHas(e.target.value)}
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            {domainHas === "Yes" && (
              <>
                <div>
                  <label>
                    Domain name <span className={styles.required}>*</span>
                  </label>
                  <input name="domain_name" type="text" />
                </div>
                <div>
                  <label>
                    Domain registrar <span className={styles.required}>*</span>
                  </label>
                  <input name="domain_registrar" type="text" />
                </div>
              </>
            )}
            <div>
              <label>Do you have hosting?</label>
              <select
                name="hosting_has"
                value={hostingHas}
                onChange={(e) => setHostingHas(e.target.value)}
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            {hostingHas === "Yes" && (
              <div>
                <label>
                  Hosting provider <span className={styles.required}>*</span>
                </label>
                <input name="hosting_provider" type="text" />
              </div>
            )}
            <div>
              <label>Do you have a current website?</label>
              <select
                name="has_current_website"
                value={hasCurrentWebsite}
                onChange={(e) => setHasCurrentWebsite(e.target.value)}
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            {hasCurrentWebsite === "Yes" && (
              <div>
                <label>
                  Current website URL <span className={styles.required}>*</span>
                </label>
                <input name="current_website" type="url" />
              </div>
            )}
            <div>
              <label>Instagram handle</label>
              <input name="instagram_handle" type="text" />
            </div>
            <div>
              <label>Facebook page URL</label>
              <input name="facebook_url" type="url" />
            </div>
            <div>
              <label>Google Business listing</label>
              <select
                name="google_business_listing"
                value={googleBizListing}
                onChange={(e) => setGoogleBizListing(e.target.value)}
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
                <option value="Not sure">Not sure</option>
              </select>
            </div>
            {googleBizListing === "Yes" && (
              <div>
                <label>
                  Google Business Profile Link{" "}
                  <span className={styles.required}>*</span>
                </label>
                <input name="google_business_link" type="url" />
              </div>
            )}
            <div>
              <label>Google Maps listing</label>
              <select name="google_maps_listing">
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
                <option value="Not sure">Not sure</option>
              </select>
            </div>
            <div>
              <label>JustDial or Sulekha listed</label>
              <select name="justdial_sulekha">
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </Section>

          {(isEcommerce || isWholesale || isBooking || isMultiLang) && (
            <Section title="Specialized Requirements">
              {isEcommerce && (
                <>
                  <div>
                    <label>
                      Number of products{" "}
                      <span className={styles.required}>*</span>
                    </label>
                    <input
                      name="ecommerce_product_count"
                      type="number"
                      min={0}
                    />
                  </div>
                  <div>
                    <label>
                      Product categories{" "}
                      <span className={styles.required}>*</span>
                    </label>
                    <input name="product_categories" type="text" />
                  </div>
                  <div>
                    <label>Price display</label>
                    <input
                      name="price_display"
                      type="text"
                      placeholder="Show prices, logged-in only, hide prices"
                    />
                  </div>
                  <div>
                    <label>
                      Payment methods <span className={styles.required}>*</span>
                    </label>
                    <input
                      name="payment_methods"
                      type="text"
                      placeholder="UPI, credit card, cash on delivery"
                    />
                  </div>
                  <div>
                    <label>
                      Delivery or shipping needed?{" "}
                      <span className={styles.required}>*</span>
                    </label>
                    <select name="shipping_needed">
                      <option value="">Select</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div>
                    <label>Shipping details</label>
                    <input name="shipping_details" type="text" />
                  </div>
                </>
              )}
              {isWholesale && (
                <div>
                  <label>
                    Wholesale pricing tier{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <select name="wholesale_pricing_tier">
                    <option value="">Select</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
              )}
              {isBooking && (
                <FullWidth>
                  <label>
                    Online Booking Requirements{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <textarea name="booking_requirements" rows={2} />
                </FullWidth>
              )}
              {isMultiLang && (
                <FullWidth>
                  <label>
                    Languages Required{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <input
                    name="languages_required"
                    type="text"
                    placeholder="e.g. English, Hindi, Marathi"
                  />
                </FullWidth>
              )}
            </Section>
          )}

          <Section title="Third-Party Integrations">
            <FullWidth>
              <div className={styles.optionGrid}>
                {[
                  "Razorpay",
                  "Calendly",
                  "Zoho CRM",
                  "Mailchimp",
                  "Supabase",
                  "Nodemailer",
                  "Google Analytics 4",
                  "Facebook Pixel",
                  "Tawk.to or live chat",
                  "Shiprocket",
                ].map((integration) => (
                  <label key={integration} className={styles.optionLabel}>
                    <input
                      type="checkbox"
                      name="integrations"
                      value={integration}
                    />
                    {integration}
                  </label>
                ))}
              </div>
            </FullWidth>
          </Section>
        </>
      ),
    },
    {
      key: "competitors-brand",
      title: "Competitors & Market Positioning",
      description: "Competitive landscape and voice",
      content: (
        <Section title="Competitors and Brand Voice">
          <FullWidth>
            <label>Competitors</label>
            <textarea
              name="competitors"
              rows={3}
              placeholder="Top competitor names and what they do well"
            />
          </FullWidth>
          <FullWidth>
            <label>What do you do better than competitors?</label>
            <textarea name="competitor_advantage" rows={2} />
          </FullWidth>
          <FullWidth>
            <label>Brand voice tone</label>
            <div className={styles.optionGrid}>
              {[
                "Professional and trustworthy",
                "Friendly and approachable",
                "Bold and confident",
                "Technical and expert",
                "Luxury and premium",
                "Affordable and value-focused",
                "Traditional and established",
                "Modern and innovative",
              ].map((tone) => (
                <label key={tone} className={styles.optionLabel}>
                  <input type="checkbox" name="brand_voice_tone" value={tone} />
                  {tone}
                </label>
              ))}
            </div>
          </FullWidth>
        </Section>
      ),
    },
    {
      key: "timeline-budget",
      title: "Timeline, Budget & Maintenance",
      description: "Delivery timing and care plans",
      content: (
        <Section title="Timeline, Budget, and Maintenance">
          <div>
            <label>
              When do you need it live?{" "}
              <span className={styles.required}>*</span>
            </label>
            <input
              name="timeline_need"
              type="text"
              placeholder="Within 7 days, within 1 month"
            />
          </div>
          <div>
            <label>Important deadline</label>
            <input name="important_deadline" type="text" />
          </div>
          <div>
            <label>
              Preferred tier <span className={styles.required}>*</span>
            </label>
            <select name="preferred_tier">
              <option value="">Select</option>
              <option value="Starter">Starter</option>
              <option value="Professional">Professional</option>
              <option value="Enterprise">Enterprise</option>
            </select>
          </div>
          <div>
            <label>Maintenance plan</label>
            <select name="maintenance_plan">
              <option value="">Select</option>
              <option value="Basic Care">Basic Care (800/month)</option>
              <option value="Growth Plan">Growth Plan (1500/month)</option>
              <option value="Enterprise Care">
                Enterprise Care (4000/month)
              </option>
              <option value="No maintenance">No maintenance</option>
              <option value="Decide later">Decide later</option>
            </select>
          </div>
          <FullWidth>
            <label>Future features</label>
            <textarea name="future_features" rows={3} />
          </FullWidth>
        </Section>
      ),
    },
    {
      key: "additional-info",
      title: "Additional Information",
      description: "Legal, SEO, and referrals",
      content: (
        <>
          <Section title="Legal, SEO, and Additional Information">
            <div>
              <label>Business registration type</label>
              <input name="business_registration" type="text" />
            </div>
            <div>
              <label>Certifications or awards</label>
              <input name="certifications" type="text" />
            </div>
            <div>
              <label>Privacy policy needed?</label>
              <select name="privacy_policy_needed">
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            <div>
              <label>Terms and conditions needed?</label>
              <select name="terms_needed">
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            <FullWidth>
              <label>Top keywords customers search</label>
              <input name="seo_keywords" type="text" />
            </FullWidth>
            <FullWidth>
              <label>Target cities or areas</label>
              <input name="target_cities" type="text" />
            </FullWidth>
            <div>
              <label>Hindi content needed?</label>
              <select name="hindi_content_needed">
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            <FullWidth>
              <label>Special requirements or concerns</label>
              <textarea name="special_requirements" rows={3} />
            </FullWidth>
          </Section>
        </>
      ),
    },
    {
      key: "declaration",
      title: "Declaration & Submission",
      description: "Final review and approval",
      content: (
        <Section title="Declaration">
          <FullWidth>
            <label className={styles.optionLabel}>
              <input type="checkbox" name="terms_agreement" value="Yes" />I
              agree to the Terms & Conditions{" "}
              <span className={styles.required}>*</span>
            </label>
          </FullWidth>
          <div>
            <label>
              Client signature (Type Name){" "}
              <span className={styles.required}>*</span>
            </label>
            <input name="client_signature" type="text" />
          </div>
          <div
            style={{
              color: "var(--color-text-muted)",
              fontSize: "0.85rem",
              paddingTop: "4px",
            }}
          >
            📅 Submission timestamp will be recorded automatically.
          </div>
        </Section>
      ),
    },
  ];

  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep]);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  const validateStep = (stepIndex: number, formData: FormData): boolean => {
    const step = steps[stepIndex];
    const form = formRef.current;
    let isValid = true;
    let firstErrorEl: HTMLElement | null = null;

    // Clear all previous error highlights
    if (form) {
      form
        .querySelectorAll<HTMLElement>("." + styles.inputError)
        .forEach((el) => {
          el.classList.remove(styles.inputError);
        });
    }

    const markError = (name: string) => {
      isValid = false;
      if (!form) return;
      const el = form.querySelector<HTMLElement>(`[name="${name}"]`);
      if (!el) return;
      // For checkboxes, highlight the wrapping optionGrid div
      const target =
        el.getAttribute("type") === "checkbox"
          ? ((el.closest("." + styles.optionGrid) as HTMLElement) ?? el)
          : el;
      target.classList.add(styles.inputError);
      if (!firstErrorEl) firstErrorEl = target;
    };

    if (step.key === "business-overview") {
      (
        [
          "client_name",
          "business_name",
          "project_tier",
          "business_overview",
          "contact_name",
          "contact_phone",
          "contact_email",
          "preferred_contact_method",
          "primary_sell_operate",
        ] as const
      ).forEach((f) => {
        if (!formData.get(f)) markError(f);
      });
    } else if (step.key === "target-audience-goals") {
      if (!formData.get("primary_customer_type"))
        markError("primary_customer_type");
      if (formData.getAll("goals").length === 0) markError("goals");
      if (!formData.get("main_goal")) markError("main_goal");
      if (formData.get("existing_content_available") === "Yes") {
        if (!formData.get("content_links")) markError("content_links");
      }
    } else if (step.key === "pages-content") {
      if (formData.getAll("pages_needed").length === 0)
        markError("pages_needed");
      if (!formData.get("services_products")) markError("services_products");
    } else if (step.key === "design-preferences") {
      if (!formData.get("style_preference")) markError("style_preference");
      if (!formData.get("color_theme")) markError("color_theme");
    } else if (step.key === "technical-domain") {
      if (formData.getAll("features").length === 0) markError("features");
      if (formData.get("domain_has") === "Yes") {
        if (!formData.get("domain_name")) markError("domain_name");
        if (!formData.get("domain_registrar")) markError("domain_registrar");
      }
      if (formData.get("hosting_has") === "Yes") {
        if (!formData.get("hosting_provider")) markError("hosting_provider");
      }
      if (formData.get("has_current_website") === "Yes") {
        if (!formData.get("current_website")) markError("current_website");
      }
      if (formData.get("google_business_listing") === "Yes") {
        if (!formData.get("google_business_link"))
          markError("google_business_link");
      }
      const goals = formData.getAll("goals");
      const pages = formData.getAll("pages_needed");
      const features = formData.getAll("features");

      const stepIsEcommerce =
        goals.includes("Sell products online") ||
        features.includes("Online product catalogue with cart") ||
        features.includes("Online payment gateway");

      const stepIsWholesale =
        goals.includes("Attract wholesale or B2B clients") ||
        pages.includes("Contact for wholesale rates");

      const stepIsBooking =
        goals.includes("Accept online bookings or appointments") ||
        features.includes("Booking or appointment system") ||
        pages.includes("Booking or Appointment");

      const stepIsMultiLang = features.includes("Multi-language");

      if (stepIsEcommerce) {
        if (!formData.get("ecommerce_product_count"))
          markError("ecommerce_product_count");
        if (!formData.get("product_categories"))
          markError("product_categories");
        if (!formData.get("payment_methods")) markError("payment_methods");
        if (!formData.get("shipping_needed")) markError("shipping_needed");
      }
      if (stepIsWholesale) {
        if (!formData.get("wholesale_pricing_tier"))
          markError("wholesale_pricing_tier");
      }
      if (stepIsBooking) {
        if (!formData.get("booking_requirements"))
          markError("booking_requirements");
      }
      if (stepIsMultiLang) {
        if (!formData.get("languages_required"))
          markError("languages_required");
      }
    } else if (step.key === "timeline-budget") {
      if (!formData.get("timeline_need")) markError("timeline_need");
      if (!formData.get("preferred_tier")) markError("preferred_tier");
    } else if (step.key === "declaration") {
      if (!formData.get("terms_agreement")) markError("terms_agreement");
      if (!formData.get("client_signature")) markError("client_signature");
    }

    if (!isValid) {
      toast.error("Please fill in all required fields marked with *");
      if (firstErrorEl) {
        (firstErrorEl as HTMLElement).scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        try {
          (firstErrorEl as HTMLElement).focus();
        } catch {}
      }
    }
    return isValid;
  };

  const handleNext = () => {
    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    if (validateStep(currentStep, formData)) {
      setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    if (!validateStep(currentStep, formData)) return;

    setIsSubmitting(true);
    try {
      const result = await action(formData);
      if (result && result.error) {
        toast.error(result.error);
      } else {
        if (!result.submissionId) {
          toast.error("Brief saved, but the PDF could not be generated.");
          return;
        }

        toast.info("Brief saved. Generating PDF...");

        const pdfResponse = await fetch("/api/pdf", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ submissionId: result.submissionId }),
        });
        const pdfResult = (await pdfResponse.json()) as PdfResponse;

        if (!pdfResponse.ok || !pdfResult.pdfUrl) {
          toast.error(
            pdfResult.error ||
              "Brief saved, but the PDF could not be generated.",
          );
          return;
        }

        const link = document.createElement("a");
        link.href = pdfResult.pdfUrl;
        link.download = pdfResult.fileName || "client-brief.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();

        toast.success("Brief submitted and PDF downloaded successfully!");
        formRef.current.reset();
        setCurrentStep(0);
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "An error occurred during submission.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link href="/" className={styles.backLink}>
          Back to Home
        </Link>

        <header className={styles.header}>
          <p className={styles.eyebrow}>Taksh Studio</p>
          <h1 className={styles.title}>Client Brief Wizard</h1>
          <p className={styles.subtitle}>
            A guided, step-by-step brief that captures everything we need to
            craft your premium web experience.
          </p>
        </header>

        <Stepper steps={steps} currentStep={currentStep} />

        <form onSubmit={handleSubmit} ref={formRef} className={styles.form}>
          {steps.map((step, index) => (
            <div
              key={step.key}
              className={`${styles.stepCard} ${
                index === currentStep ? styles.stepActive : styles.stepInactive
              }`}
              aria-hidden={index !== currentStep}
            >
              <div className={styles.stepHeader}>
                <span className={styles.stepEyebrow}>
                  Step {index + 1} of {steps.length}
                </span>
                <h2 className={styles.stepTitleText}>{step.title}</h2>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
              <div className={styles.stepBody}>{step.content}</div>
            </div>
          ))}

          <div className={styles.navigation}>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => setCurrentStep((step) => Math.max(step - 1, 0))}
              disabled={isFirstStep}
            >
              Previous
            </button>
            <div className={styles.navMeta}>
              Step {currentStep + 1} of {steps.length}
            </div>
            {isLastStep ? (
              <button
                type="submit"
                className={styles.primaryButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Brief"}
              </button>
            ) : (
              <button
                type="button"
                className={styles.primaryButton}
                onClick={handleNext}
              >
                Next Step
              </button>
            )}
          </div>
        </form>
      </div>
    </main>
  );
}
