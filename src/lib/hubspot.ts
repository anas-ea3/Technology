/**
 * HubSpot Forms API integration service.
 * Handles form submissions to HubSpot CRM without requiring API authentication.
 */

/**
 * HubSpot portal ID from environment variables.
 * Found in HubSpot Settings > Account Setup > Account Defaults.
 */
const HUBSPOT_PORTAL_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;

/**
 * Form GUID for demo booking form.
 * Created in HubSpot Marketing > Forms, then get the GUID from the embed code.
 */
const HUBSPOT_FORM_DEMO_GUID = process.env.NEXT_PUBLIC_HUBSPOT_FORM_DEMO_GUID;

/**
 * Form GUID for newsletter subscription form.
 */
const HUBSPOT_FORM_NEWSLETTER_GUID = process.env.NEXT_PUBLIC_HUBSPOT_FORM_NEWSLETTER_GUID;

/**
 * HubSpot form field structure.
 * Maps form field names to their values.
 */
interface HubSpotField {
  name: string;
  value: string;
}

/**
 * Demo booking form data structure.
 * Captures lead information for demo requests.
 */
export interface DemoFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  employees: string;
  message?: string;
}

/**
 * Newsletter subscription data structure.
 * Simple email-only subscription.
 */
export interface NewsletterFormData {
  email: string;
}

/**
 * Result of a HubSpot form submission.
 * Indicates success or failure with optional error message.
 */
export interface SubmissionResult {
  success: boolean;
  error?: string;
}

/**
 * Submits demo booking request to HubSpot.
 * Creates a contact and associates with demo request pipeline.
 */
export async function submitDemoForm(
  data: DemoFormData,
  pageUri: string
): Promise<SubmissionResult> {
  if (!HUBSPOT_PORTAL_ID || !HUBSPOT_FORM_DEMO_GUID) {
    console.error("HubSpot configuration missing:", {
      portalId: !!HUBSPOT_PORTAL_ID,
      formGuid: !!HUBSPOT_FORM_DEMO_GUID,
    });
    return {
      success: false,
      error: "Form configuration error. Please try again later.",
    };
  }

  const fields: HubSpotField[] = [
    { name: "firstname", value: data.firstName },
    { name: "lastname", value: data.lastName },
    { name: "email", value: data.email },
    { name: "phone", value: data.phone },
    { name: "country", value: data.country },
    { name: "company_size", value: data.employees },
  ];

  // Add message field if provided (for contact form)
  if (data.message) {
    fields.push({ name: "message", value: data.message });
  }

  const payload = {
    fields,
    context: {
      pageUri,
      pageName: "Book Demo Page",
    },
  };

  try {
    // EU region uses api-eu1.hsforms.com endpoint
    const url = `https://api-eu1.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_DEMO_GUID}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("HubSpot submission failed:", JSON.stringify(errorData, null, 2));
      return {
        success: false,
        error: errorData.message || "Failed to submit form. Please try again.",
      };
    }

    return { success: true };
  } catch (error) {
    console.error("HubSpot submission error:", error);
    return {
      success: false,
      error: "Network error. Please check your connection and try again.",
    };
  }
}

/**
 * Submits newsletter subscription to HubSpot.
 * Creates a contact with email only.
 */
export async function submitNewsletterForm(
  data: NewsletterFormData,
  pageUri: string
): Promise<SubmissionResult> {
  if (!HUBSPOT_PORTAL_ID || !HUBSPOT_FORM_NEWSLETTER_GUID) {
    console.error("HubSpot configuration missing:", {
      portalId: !!HUBSPOT_PORTAL_ID,
      formGuid: !!HUBSPOT_FORM_NEWSLETTER_GUID,
    });
    return {
      success: false,
      error: "Form configuration error. Please try again later.",
    };
  }

  const fields: HubSpotField[] = [
    { name: "email", value: data.email },
  ];

  const payload = {
    fields,
    context: {
      pageUri,
      pageName: "Newsletter Subscription",
    },
  };

  try {
    // EU region uses api-eu1.hsforms.com endpoint
    const url = `https://api-eu1.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_NEWSLETTER_GUID}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("HubSpot submission failed:", JSON.stringify(errorData, null, 2));
      return {
        success: false,
        error: errorData.message || "Failed to subscribe. Please try again.",
      };
    }

    return { success: true };
  } catch (error) {
    console.error("HubSpot submission error:", error);
    return {
      success: false,
      error: "Network error. Please check your connection and try again.",
    };
  }
}
