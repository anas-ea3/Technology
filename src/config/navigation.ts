/**
 * Navigation configuration for RadixHR marketing website.
 * V1: Simple navbar with Features, Pricing, Login, Book Demo
 */

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface FeatureItem {
  label: string;
  href: string;
  description: string;
  icon: "Users" | "Calendar" | "CheckCircle" | "Wallet" | "Clock" | "BarChart3" | "Sparkles";
}

export interface FeatureSection {
  title: string;
  items: FeatureItem[];
}

export interface FeatureDropdownConfig {
  sections: FeatureSection[];
  footerLink: NavItem;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export interface MegaMenu {
  label: string;
  sections: NavSection[];
  footerLink?: NavItem;
}

export interface NavigationConfig {
  /** Main navigation items (V1: simple links) */
  main: NavItem[];
  /** Primary CTA button */
  primaryCta: NavItem;
  /** Secondary CTA (login) */
  secondaryCta: NavItem;
  /** Footer navigation sections */
  footer: {
    product: NavItem[];
    company: NavItem[];
    legal: NavItem[];
  };
  /** Social links */
  social: {
    twitter?: string;
    linkedin?: string;
    youtube?: string;
  };
}

/**
 * V1 Navigation Configuration
 * Simple navbar: Features, Pricing, Login, Book Demo
 */
export const navigation: NavigationConfig = {
  main: [
    {
      label: "Features",
      href: "/features",
    },
    
    {
      label: "Blog",
      href: "/blog",
    },

    {
      label: "Contact Us",
      href: "/contact",
    },
  ],

  primaryCta: {
    label: "Book Demo",
    href: "/book-demo",
  },

  secondaryCta: {
    label: "Login",
    href: "https://app.radixhr.com/login",
    external: true,
  },

  footer: {
    product: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
    ],
    company: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },

  social: {
    twitter: "https://twitter.com/radixhrhr",
    linkedin: "https://linkedin.com/company/radixhr",
  },
};

/**
 * Site metadata
 */
export const siteConfig = {
  name: "RadixHR",
  tagline: "Automated HR & Payroll for growing teams",
  url: "https://radixhr.com",
  appUrl: "https://app.radixhr.com",
};

/**
 * Features dropdown mega menu configuration
 */
export const featureDropdown: FeatureDropdownConfig = {
  sections: [
    {
      title: "Core HR",
      items: [
        {
          label: "Employee Management",
          href: "/features/employees",
          description: "Complete employee lifecycle management",
          icon: "Users",
        },
        {
          label: "Leave Management",
          href: "/features/leave",
          description: "Streamlined requests and approvals",
          icon: "Calendar",
        },
        {
          label: "Compliance",
          href: "/features/compliance",
          description: "Automatic statutory compliance",
          icon: "CheckCircle",
        },
      ],
    },
    {
      title: "Payroll & Time",
      items: [
        {
          label: "Payroll",
          href: "/features/payroll",
          description: "Automated processing with PF, ESI, TDS",
          icon: "Wallet",
        },
        {
          label: "Attendance",
          href: "/features/attendance",
          description: "Geo-fencing & biometric tracking",
          icon: "Clock",
        },
      ],
    },
    {
      title: "Analytics & AI",
      items: [
        {
          label: "Reports & Analytics",
          href: "/features/reports",
          description: "Customizable dashboards & insights",
          icon: "BarChart3",
        },
        {
          label: "RadixHR AI",
          href: "/features/ai",
          description: "24/7 intelligent HR assistant",
          icon: "Sparkles",
        },
      ],
    },
  ],
  footerLink: {
    label: "Explore all features",
    href: "/features",
  },
};

export const IndustryDropdown: FeatureDropdownConfig = {
  sections: [
    {
      title: "Industries",
      items: [
        {
          label: "Technology",
          href: "/industry/technology",
          description: "Core HR, payroll, and employee data",
          icon: "BarChart3",
        },
        {
          label: "AI & Automation",
          href: "/industry/ai-automation",
          description: "Smart workflows and AI insights",
          icon: "Sparkles",
        },
        {
            label: "Security",
          href: "/industry/security",
          description: "Enterprise-grade data protection",
          icon: "CheckCircle",
        },
      ],
    },
  ],
  footerLink: {
    label: "Explore all industries",
    href: "/industries",
  },
};

