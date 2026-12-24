/** Every enquiry, application and sign-up on the site is delivered to this inbox. */
export const INBOX = "mkishorekumarnaik@gmail.com";

export type Venture = {
  id: string;
  name: string;
  legal?: string;
  logo: string;
  industry: string;
  tagline: string;
  description: string;
  capabilities: string[];
  website: string;
  websiteLabel: string;
  instagram: string;
  linkedin?: string;
  accent: string;
  dark?: boolean;
  extra?: { title: string; items: string[] };
  legalNote?: string;
  corporate?: { label: string; value: string }[];
};

export const assets = {
  kgvLogo: "https://i.postimg.cc/T11RYgsS/file-0000000017009211a905fc541e013f22.webp",
  skrionixLogo: "https://i.postimg.cc/3xXHhtR5/Picsart-26-12-03-15-50-48-150.png",
  founderPhoto: "https://i.postimg.cc/CxqxqCxr/mude-kishore-kumar-naik.jpg",
  alphaLogo: "https://i.postimg.cc/7h7wKp0X/favicon.png",
  heroicLogo: "https://i.postimg.cc/R089M3pH/1000175796-removebg-preview.png",
};

export const socials = {
  kgv: {
    instagram: "https://www.instagram.com/krish_global_ventures?evlk=bXNuaDZ6d3NxMWN1",
    linkedin: "https://www.linkedin.com/company/krish-global-ventures/",
  },
  alpha: {
    instagram: "https://www.instagram.com/alpha_auron?dmpr=YjExb3pidGdydzNi",
    linkedin: "https://www.linkedin.com/company/alpha-auron-pvt-ltd/",
  },
  heroic: {
    instagram: "https://www.instagram.com/heroic_kart?fqnt=MTBmN2NoeTBsN3ozeA==",
    linkedin: "https://www.linkedin.com/company/heroic-kart-private-limited/",
  },
  skrionix: {
    instagram: "https://www.instagram.com/skrionix.ai?avpt=NGJlcjhuY3lxc3M2",
  },
  founder: {
    linkedin:
      "https://www.linkedin.com/in/m-kishore-kumar-naik-4b9741369?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/mkishorekumarnaik?hvrq=MXgyMXQ5MGZvNWoy",
    facebook: "https://www.facebook.com/share/1F1trMZvCg/",
    x: "https://x.com/Krish_2936",
    reddit: "https://www.reddit.com/u/mkishorekumarnaik/s/qUpskSjYeW",
    threads: "https://www.threads.com/@m.kishore_kumar_naik",
  },
};

export const ventures: Venture[] = [
  {
    id: "alpha-auron",
    name: "ALPHA AURON",
    legal: "Alpha Auron Private Limited",
    logo: assets.alphaLogo,
    industry: "Financial Technology · AI · Digital Innovation",
    tagline: "INTELLIGENCE IN EVERY INNOVATION.",
    description:
      "Alpha Auron Private Limited is a financial technology and artificial intelligence company combining software engineering, AI, digital infrastructure, financial service connectivity and professional ecosystems to transform how finance works. The company develops intelligent software, digital financial platforms, automation systems and connected financial ecosystems for modern financial and business environments.",
    capabilities: [
      "Financial Software & Engineering",
      "AI & Financial Intelligence",
      "Risk, Fraud & Security",
      "Digital Finance & Automation",
      "Financial Concierge",
      "Talent Forge",
      "Products & Platforms",
      "Alpha Auron Labs",
      "Academy & Internships",
      "Partnerships & Business Development",
    ],
    website: "https://alphaauron.com",
    websiteLabel: "VISIT ALPHA AURON",
    instagram: socials.alpha.instagram,
    linkedin: socials.alpha.linkedin,
    accent: "#171512",
    dark: true,
    extra: {
      title: "Featured Product — Auron Pocket",
      items: [
        "Personal Finance Manager · Status: In Development / Coming Soon",
        "Designed to help individuals organise money, understand spending and maintain better visibility over personal finances.",
        "Industries served: Banking · NBFCs & Lending · Payments · Insurance Technology · Wealth Technology · FinTech Startups · MSMEs · Corporate Finance · Professional Services · Financial Infrastructure",
        "Business model: Technology Services · Proprietary Products · Connected Ecosystem",
      ],
    },
    legalNote:
      "Alpha Auron is a technology company. It is not a bank, NBFC, insurer, broker or investment adviser, and does not claim regulated financial-institution status unless separately authorised under applicable law.",
    corporate: [
      {
        label: "CIN",
        value: "U62099AP2026PTC124821",
      },
      {
        label: "GSTIN",
        value: "37ABFCA2197M1Z7",
      },
      {
        label: "Registered Office",
        value:
          "28-39/6, First Floor, Punganur, 28th Block, Kothaindlu, Madanapalli Road, Chittoor, Andhra Pradesh, India",
      },
      {
        label: "General",
        value: "contact@alphaauron.com",
      },
      {
        label: "Executive Office",
        value: "CEO@alphaauron.com",
      },
      {
        label: "Phone",
        value: "+91 6303059843",
      },
    ],
  },
  {
    id: "skrionix",
    name: "SKRIONIX.AI",
    logo: assets.skrionixLogo,
    industry: "Artificial Intelligence · AI Agents · Automation",
    tagline: "INTELLIGENT SYSTEMS FOR MODERN BUSINESS.",
    description:
      "SKRIONIX.AI represents the group's artificial intelligence and automation venture, focused on developing intelligent agents, AI-driven workflows and technology solutions designed to transform business operations and digital experiences.",
    capabilities: [
      "AI Agents",
      "Business Process Automation",
      "Intelligent Workflows",
      "AI Agency Solutions",
      "AI-Powered Applications",
      "Conversational AI",
      "Business Automation Systems",
      "Digital Intelligence",
    ],
    website: "https://skrionix.in",
    websiteLabel: "EXPLORE SKRIONIX.AI",
    instagram: socials.skrionix.instagram,
    accent: "#302a23",
    dark: true,
    extra: {
      title: "A Note on Availability",
      items: [
        "The skrionix.in domain is currently being prepared for deployment. The destination will be activated once the live website is published.",
        "Skrionix is presented as a distinct venture identity within the KGV ecosystem. Its corporate relationship details remain configurable until independently confirmed.",
      ],
    },
  },
  {
    id: "heroic-kart",
    name: "HEROIC KART",
    logo: assets.heroicLogo,
    industry: "E-commerce · Digital Commerce · Online Retail",
    tagline: "DISCOVER. SHOP. REWARD.",
    description:
      "Heroic Kart is a digital commerce venture focused on online retail, product discovery and customer shopping experiences across multiple consumer categories. The platform brings together product discovery, retail offers, customer rewards and shopping experiences through a digital commerce environment.",
    capabilities: [
      "Online Shopping & Product Discovery",
      "Customer Accounts · Wishlist · Cart",
      "Deals, Offers & HK Coins",
      "Rewards · Daily Spin · Scratch Cards",
      "Missions · Treasure Hunt · VIP Benefits",
      "Eligible Rapid-Delivery Services",
      "Customer Support",
    ],
    website: "https://heroickart.com",
    websiteLabel: "VISIT HEROIC KART",
    instagram: socials.heroic.instagram,
    linkedin: socials.heroic.linkedin,
    accent: "#b69a72",
    extra: {
      title: "Storefront Highlights",
      items: [
        "Categories: Electronics · Fashion · Beauty & Personal Care · Home & Living · Sports & Fitness · Toys & Games · Books · Accessories · Food & Health",
        "Welcome offer as currently displayed: HEROIC10 — 10% off first qualifying purchase above ₹1,000.",
        "Rapid delivery is currently displayed for Bengaluru, Visakhapatnam and another eligible location — please confirm live eligibility before ordering.",
        "Trust features displayed: product authenticity · free shipping on qualifying orders · secure payments · support for damaged-product returns.",
      ],
    },
  },
];

export const navLinks = [
  {
    label: "HOME",
    href: "#home",
  },
  {
    label: "ABOUT",
    href: "#about",
  },
  {
    label: "BUSINESSES",
    href: "#businesses",
  },
  {
    label: "LEADERSHIP",
    href: "#leadership",
  },
  {
    label: "OUR PHILOSOPHY",
    href: "#philosophy",
  },
  {
    label: "CAREERS",
    href: "#careers",
  },
  {
    label: "NEWSROOM",
    href: "#newsroom",
  },
  {
    label: "CONTACT",
    href: "#contact",
  },
];
