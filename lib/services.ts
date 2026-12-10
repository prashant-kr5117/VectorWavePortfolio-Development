import type { StaticImageData } from "next/image";
import ZohoBundledSuiteImage from "@/src/services/zoho-bundled-suite.jpg";
import SalesImage from "@/src/services/sales.jpg";
import ItSupportImage from "@/src/services/it-support.jpg";
import ZohoFinanceImage from "@/src/services/zoho-finance.jpg";
import HumanResourcesImage from "@/src/services/human-resources.jpg";
import OdooBusinessSuiteImage from "@/src/services/odoo-business-suite.jpg";
import OdooSalesEcommerceImage from "@/src/services/odoo-sales-ecommerce.jpg";
import OdooInventoryOperationsImage from "@/src/services/odoo-inventory-operations.jpg";
import OdooAccountingImage from "@/src/services/odoo-accounting.jpg";
import OdooWorkforceHrImage from "@/src/services/odoo-workforce-hr.jpg";
import Microsoft365DynamicsSuiteImage from "@/src/services/microsoft-365-dynamics-suite.jpg";
import Dynamics365SalesImage from "@/src/services/dynamics-365-sales.jpg";
import MicrosoftSecurityDeviceManagementImage from "@/src/services/microsoft-security-device-management.jpg";
import BusinessCentralFinanceImage from "@/src/services/business-central-finance.jpg";
import Dynamics365HrImage from "@/src/services/dynamics-365-hr.jpg";
import MobileAppDevelopmentImage from "@/src/services/mobile-app-development.jpg";
import WebDevelopmentImage from "@/src/services/web-development.jpg";
import AiIntegrationImage from "@/src/services/ai-integration.jpg";
import WhatsappAutomationImage from "@/src/services/whatsapp-automation.jpg";

export type ServiceIcon =
  | "boxes"
  | "users"
  | "headset"
  | "calculator"
  | "user-cog"
  | "shopping-cart"
  | "package"
  | "shield-check"
  | "smartphone"
  | "globe"
  | "sparkles"
  | "message-circle"
  | "layers"
  | "puzzle"
  | "layout-grid"
  | "code";

export type ServiceTool = {
  name: string;
  desc: string;
};

export type PlatformSlug = "zoho" | "odoo" | "microsoft-365" | "custom-development";

export type Platform = {
  slug: PlatformSlug;
  name: string;
  short: string;
  icon: ServiceIcon;
};

export type ServiceCategory = {
  slug: string;
  platform: PlatformSlug;
  title: string;
  short: string;
  intro: string;
  /** The business problem this service exists to solve — shown before the solution. */
  problem: string;
  /** Short, concrete "who this is for" statements — not fabricated client claims. */
  useCases: string[];
  /** Systems this service commonly connects with — platform facts, not project claims. */
  integrations: string[];
  icon: ServiceIcon;
  tools: ServiceTool[];
  metaTitle: string;
  metaDescription: string;
  /** Generic, non-client-specific photography for the service's card/hero image. */
  image: StaticImageData;

  // ---- Optional per-service overrides ----
  // Every field below is optional and falls back to the shared/platform-level default in
  // app/services/[slug]/page.tsx and components/services/ServiceCTA.tsx, so a service that
  // doesn't set them renders exactly as before. Used where client-supplied page copy gives
  // a service its own version of a section.
  /** Page H1, when it should differ from `title` (which also drives nav and card labels). */
  heading?: string;
  /** Supporting paragraph shown under the `problem` heading. */
  problemDetail?: string;
  /** Label above the use-case list (default "Common use cases"). */
  useCasesLabel?: string;
  /** Heading above the tool cards (default "Capabilities"). */
  toolsHeading?: string;
  /** Intro line under the tool cards' heading. */
  toolsIntro?: string;
  /** Short note shown below the tool cards. */
  toolsNote?: { heading: string; text: string };
  /** Service-specific flow for "How it fits together" (default: the platform architecture). */
  flow?: string[];
  /** Description under "How it fits together" when `flow` is set. */
  flowDescription?: string;
  /** Label above the implementation steps (default "Implementation approach"). */
  implementationLabel?: string;
  /** Service-specific implementation steps (default: the platform profile's steps). */
  implementation?: { step: string; detail: string }[];
  /** Contextual CTA overrides (defaults: platform profile heading/label, generic text). */
  ctaHeading?: string;
  ctaText?: string;
  ctaLabel?: string;
};

export const platforms: Platform[] = [
  {
    slug: "zoho",
    name: "Zoho",
    short: "Sales, finance, HR and operations, unified in one connected suite.",
    icon: "layers",
  },
  {
    slug: "odoo",
    name: "Odoo",
    short: "A modular open-source ERP that scales with exactly what you need.",
    icon: "puzzle",
  },
  {
    slug: "microsoft-365",
    name: "Microsoft 365",
    short: "Office, collaboration and Dynamics 365 working as one platform.",
    icon: "layout-grid",
  },
  {
    slug: "custom-development",
    name: "Custom Development",
    short: "Websites, e-commerce, mobile apps and AI — built from scratch, integrated when needed.",
    icon: "code",
  },
];

/**
 * Platform-level architecture flow and implementation methodology — shared across every
 * service on that platform, rather than duplicated per service. This is intentional: the
 * underlying implementation approach genuinely doesn't differ between, say, Zoho Sales
 * and Zoho Finance, so representing it once per platform (not once per service) avoids
 * the near-duplicate-paragraph risk flagged in ai-optimization/reports/STAGE-2-BASELINE-REVIEW.md.
 * See ai-optimization/reports/WORKSTREAM-04-RESULT.md Section 2.
 */
export type PlatformProfile = {
  /** Stage labels for the platform architecture diagram (components/services/PlatformArchitectureFlow.tsx). */
  architecture: string[];
  implementation: { step: string; detail: string }[];
  /** Heading above the contextual CTA on this platform's service pages. */
  ctaHeading: string;
  /** Contextual CTA button label for this platform's service pages — see WORKSTREAM-04-RESULT.md Section 13. */
  ctaLabel: string;
};

export const platformProfiles: Record<PlatformSlug, PlatformProfile> = {
  zoho: {
    architecture: ["CRM", "Books", "Inventory", "Analytics", "Automation"],
    implementation: [
      { step: "Map", detail: "Document how sales, finance and operations actually run today." },
      { step: "Configure", detail: "Set up the right combination of Zoho apps around that process." },
      { step: "Connect", detail: "Link Zoho to your website, email and any tools you're keeping." },
      { step: "Go live & support", detail: "Migrate data, train the team, and stay available after launch." },
    ],
    ctaHeading: "See where your Zoho setup can improve",
    ctaLabel: "Book a free Zoho audit",
  },
  odoo: {
    architecture: ["CRM", "Sales", "Inventory", "Manufacturing", "Accounting", "Reporting"],
    implementation: [
      { step: "Scope modules", detail: "Choose only the Odoo apps the business actually needs." },
      { step: "Configure on one database", detail: "Set up workflows so every app shares the same data." },
      { step: "Customize with Studio", detail: "Adjust forms, views and reports without a full dev cycle." },
      { step: "Migrate & support", detail: "Move existing data across and stay available after go-live." },
    ],
    ctaHeading: "See where your Odoo setup can improve",
    ctaLabel: "Book a free Odoo audit",
  },
  "microsoft-365": {
    architecture: ["Sales", "Customer Service", "Finance", "Supply Chain", "Business Central", "Power Platform"],
    implementation: [
      { step: "Assess the estate", detail: "Review what's already licensed in Microsoft 365 and Dynamics 365." },
      { step: "Configure the platform", detail: "Set up Dynamics 365 or Business Central for finance, sales or operations." },
      { step: "Extend with Power Platform", detail: "Add Power Apps, Power Automate and Power BI where needed." },
      { step: "Secure & support", detail: "Apply identity/device policy and stay available after go-live." },
    ],
    ctaHeading: "See where your Microsoft 365 setup can improve",
    ctaLabel: "Book a free Microsoft 365 audit",
  },
  "custom-development": {
    architecture: ["Business requirement", "Architecture", "APIs", "Application", "Integrations", "Data", "Deployment"],
    implementation: [
      { step: "Define the requirement", detail: "Understand the workflow the platform doesn't already cover." },
      { step: "Design the architecture", detail: "Plan how the build connects to your existing systems." },
      { step: "Build & integrate", detail: "Develop the application and connect it via API to your CRM/ERP." },
      { step: "Deploy & support", detail: "Ship it, monitor it, and keep it running." },
    ],
    ctaHeading: "Scope your custom build",
    ctaLabel: "Book a free technical audit",
  },
};

export const serviceCategories: ServiceCategory[] = [
  // ---- Zoho ----
  // Sales, IT & Support, Zoho Finance and Human Resources use the client-supplied page copy
  // (the "ZOHO SALES" content document), including the optional per-service overrides.
  // Zoho Bundled Suite has its own dedicated route and design.
  {
    slug: "zoho-bundled-suite",
    image: ZohoBundledSuiteImage,
    platform: "zoho",
    title: "Zoho Bundled Suite",
    short: "CRM, Finance, HR and Analytics set up as one connected suite.",
    intro:
      "Full-suite Zoho implementation covering everything from initial setup to customisation and go-live, all built around how your business actually works. We map your existing processes and configure the right combination of apps for better team efficiency and collaboration.",
    problem:
      "Sales, finance, HR and reporting often run in disconnected tools that don't share data, so numbers have to be reconciled by hand.",
    useCases: [
      "A business consolidating multiple point tools into one system",
      "A company standardizing process across departments for the first time",
      "A team that wants sales, finance and HR reporting from a single source of truth",
    ],
    integrations: ["Zoho CRM Plus", "Zoho Finance Plus", "Website & lead forms", "Email & calendar"],
    icon: "boxes",
    metaTitle: "Zoho Bundled Suite | Zoho Implementation & Setup Services",
    metaDescription:
      "Get every Zoho tool configured and live, built around your business. End-to-end implementation, one trusted partner, zero guesswork.",
    tools: [
      {
        name: "Zoho One",
        desc: "A complete business operating system integrating sales, marketing, finance, HR, and operations with real-time data access.",
      },
      {
        name: "Zoho CRM Plus",
        desc: "Consolidates sales, marketing, customer support, and analytics into a single platform for comprehensive customer visibility.",
      },
      {
        name: "Zoho Creator Plus",
        desc: "Enables custom app development and workflow automation without needing a full development team.",
      },
      {
        name: "Zoho Finance Plus",
        desc: "Unifies accounting, invoicing, inventory, expenses, and billing functions.",
      },
      {
        name: "Zoho People Plus",
        desc: "Covers the full employee journey from onboarding through performance tracking and learning.",
      },
      {
        name: "Zoho Projects Plus",
        desc: "Provides centralised project planning, task management, time tracking, and team collaboration.",
      },
      {
        name: "Zoho Workplace",
        desc: "Combines business email, document collaboration, video meetings, and team messaging.",
      },
    ],
  },
  {
    slug: "sales",
    image: SalesImage,
    platform: "zoho",
    title: "Sales",
    short: "Pipeline automation, lead capture and reporting built around your process.",
    intro:
      "We set up Zoho CRM, SalesIQ, Bigin and Bookings so your sales team spends less time on admin and more time talking to buyers. Enquiries from your website and chat go straight into the CRM, follow-ups go out on time, and every deal sits in one pipeline your managers can rely on.",
    problem: "Most sales teams don't lose deals because of price or product.",
    problemDetail:
      "They lose them between the first call and the close, when follow-ups depend on someone's inbox or memory. Sales operations automation fixes that gap by letting the system handle lead assignment, reminders, stage updates and reporting.",
    useCases: [
      "A team working from spreadsheets or personal inboxes, with no shared CRM",
      "A business that wants website forms and chat enquiries to create leads automatically",
      "Management that needs a live view of the pipeline without chasing reps for updates",
    ],
    integrations: ["Zoho Finance (quote to invoice)", "Website and landing pages", "WhatsApp and live chat", "Email"],
    icon: "users",
    metaTitle: "Zoho Sales Tools | Capture Leads & Close Deals Faster",
    metaDescription:
      "VectorWave sets up Zoho CRM, SalesIQ, Bigin, and Bookings to help your team capture more leads, automate follow-ups, and grow revenue faster.",
    toolsHeading: "The Zoho apps we set up",
    toolsIntro:
      "Zoho's sales management software is spread across a few apps. Here's what each one does and when we recommend it.",
    tools: [
      {
        name: "Zoho CRM",
        desc: "The centre of most setups. We build your Zoho CRM sales pipeline around the stages your team actually uses. Then we add Zoho CRM sales automation: assignment rules, lead scoring, email sequences and task reminders, so routine steps run on their own. Dashboards show where deals slow down and which reps need support.",
      },
      {
        name: "Zoho Bigin",
        desc: "A simpler CRM for small teams that need deal tracking and pipelines without the depth of Zoho CRM. It's a sensible first step if you're moving off spreadsheets, and you can upgrade to Zoho CRM later without starting over.",
      },
      {
        name: "Zoho SalesIQ",
        desc: "Live chat and visitor tracking for your website. Once we connect Zoho CRM and SalesIQ, every chat creates or updates a lead record. Reps can also see which pages a prospect visited before they pick up the phone.",
      },
      {
        name: "Zoho Bookings",
        desc: "Prospects book meetings online from your team's real availability. Calendars sync automatically, and confirmations and reminders go out without anyone sending them by hand.",
      },
      {
        name: "Canvas for Zoho CRM",
        desc: "Canvas lets us redesign CRM record pages so reps see the information they need first. It helps when the default layout is getting in the way of the team using the CRM at all.",
      },
    ],
    toolsNote: {
      heading: "Already on Zoho One?",
      text: "Zoho One sales apps, including CRM, Bigin, SalesIQ and Bookings, come with your licence. If you're paying for them but only using one or two, we can review your setup and switch on what makes sense for your team.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      { step: "Map", detail: "We walk through how a lead moves today, from first enquiry to signed deal, and note where things slip." },
      { step: "Configure", detail: "We set up pipelines, fields, automation rules and user permissions in the apps you need." },
      { step: "Connect", detail: "We link Zoho to your website forms, emails, WhatsApp and Zoho Finance, so quotes and invoices follow the deal." },
      { step: "Go live and support", detail: "We move your existing data, train the team and stay available even after the launch for changes." },
    ],
    ctaText:
      "Tell us how your sales team works today, and we'll show you where Zoho sales automation can save time.",
  },
  {
    slug: "it-support",
    image: ItSupportImage,
    platform: "zoho",
    title: "IT & Support",
    short: "Infrastructure, helpdesk and reliable uptime for your team.",
    heading: "Zoho Desk Implementation and IT Support",
    intro:
      "We set up Zoho Desk, Assist, Lens and FSM for teams that handle customer queries, internal IT requests or on-site service work. Every request is logged and assigned, response times are tracked, and many issues get fixed remotely instead of needing a visit.",
    problem:
      "When requests arrive by email, phone and chat with nothing linking them, tickets slip through and nobody can say how long customers are waiting.",
    problemDetail:
      "A Zoho support desk puts every request in one queue, shows who owns it, and makes repeat problems easy to spot.",
    useCases: [
      "A support team with no shared ticketing system",
      "A business that has response-time commitments (SLAs) and needs to report on them",
      "Field technicians who need job details, schedules and expert help on their phones",
    ],
    integrations: ["Zoho CRM (customer context)", "Email and phone", "Remote access tools", "Help centre and website"],
    icon: "headset",
    metaTitle: "Zoho IT & Support | Helpdesk & Remote Support Tools",
    metaDescription:
      "VectorWave implements Zoho Desk, Assist, Lens, and FSM to help your support team resolve issues faster and keep customers satisfied.",
    toolsHeading: "The Zoho apps we set up",
    tools: [
      {
        name: "Zoho Desk",
        desc: "Most projects start here. We set up Zoho Desk customer support around the channels your customers already use. Email, phone, chat, social and web forms all feed one ticket queue. Assignment rules, SLA timers, escalations and saved replies take care of routine work.",
      },
      {
        name: "Zoho Assist",
        desc: "Remote access to a customer's or employee's computer, whether or not they're at the desk. Technicians can fix software problems, install updates and move files without a site visit. Sessions can be started straight from a Desk ticket.",
      },
      {
        name: "Zoho Lens",
        desc: "For problems with physical equipment. The technician sees what the customer sees through their phone camera and adds arrows and notes on the live view to guide them through the fix.",
      },
      {
        name: "Zoho FSM",
        desc: "For teams that send technicians on site. FSM handles work orders, scheduling and dispatch. Technicians use the mobile app to check job details, record what they did and collect the customer's sign-off.",
      },
    ],
    toolsNote: {
      heading: "Already on Zoho One?",
      text: "Desk, Assist and Lens are part of the Zoho One licence, but many teams never get past the default setup. We can configure them properly and provide Zoho One support after launch, so changes don't sit in a general queue.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      { step: "Map", detail: "We look at how requests reach your team today, who handles them and where they stall." },
      { step: "Configure", detail: "We set up departments, ticket fields, SLA rules, escalations and agent roles in the apps you need." },
      { step: "Connect", detail: "We link Zoho to your email, phone system, website and Zoho CRM, so every ticket carries the customer's history." },
      {
        step: "Go live and support",
        detail: "We move your existing tickets and contacts, train your agents, and stay available after launch. If you run Zoho CRM too, our Zoho CRM support covers both apps, so a change on one side doesn't break the other.",
      },
    ],
    ctaText:
      "Tell us how your team handles support requests today, and we'll show you what a Zoho Desk implementation would change.",
  },
  {
    slug: "zoho-finance",
    image: ZohoFinanceImage,
    platform: "zoho",
    title: "Zoho Finance",
    short: "Invoicing, expenses, compliance and reporting, kept in sync.",
    intro:
      "Your accounts, invoices, stock and expense claims in one Zoho setup, configured around the way your business already sells, buys and gets paid. We handle the setup, the data migration and the training.",
    problem:
      "If month end means chasing payments, matching bank statements line by line and asking the warehouse what's actually in stock, this is for you.",
    useCasesLabel: "Signs it's time",
    useCases: [
      "Invoices are still made in Excel, Word or Tally and emailed one at a time",
      "GST filing means a week of pulling numbers together before the deadline",
      "Someone spends hours every month matching bank entries by hand",
      "Sales says an item is in stock and the warehouse says it isn't",
      "Expense claims arrive as WhatsApp photos of receipts",
    ],
    integrations: ["Zoho CRM", "Bank feeds", "Payment gateways", "Zoho Inventory", "Zoho Payroll"],
    icon: "calculator",
    metaTitle: "Zoho Finance Solutions | Accounting, Billing & Inventory",
    metaDescription:
      "Zoho Books, Invoice, Inventory, and more all connected in one system. VectorWave sets it up so you always know exactly where your business stands financially.",
    toolsHeading: "What we set up",
    tools: [
      {
        name: "Zoho Books",
        desc: "The core of your accounting. GST compliant invoices, e-invoicing and e-way bills, bank feeds that suggest matches for you, and a separate login for your CA so you stop emailing files back and forth.",
      },
      {
        name: "Zoho Billing",
        desc: "For anything you charge on repeat: retainers, AMCs, rentals, software plans. Recurring invoices, upgrades, renewals and failed payment retries run on their own. You also get hosted payment pages for one-time or recurring collections.",
      },
      {
        name: "Zoho Inventory",
        desc: "Stock across warehouses, purchase orders, batch and serial number tracking, and reorder levels. Sales orders check live stock, so you don't sell what you don't have.",
      },
      {
        name: "Zoho Expense",
        desc: "Employees photograph the receipt, the app reads it, and the claim goes to the right approver. Policy limits are checked before anything reaches finance.",
      },
      {
        name: "Zoho Invoice",
        desc: "If all you need is to bill clients and get paid, Zoho Invoice is free and does the job well. We'll tell you if that's the case.",
      },
    ],
    flow: [
      "Quote in Zoho CRM",
      "Sales order",
      "Invoice in Books",
      "Customer pays online",
      "Bank feed reconciles it",
      "Stock updates in Inventory",
    ],
    flowDescription:
      "A closed deal becomes an invoice without anyone retyping it, and the payment lands in your books the day it clears.",
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Understand",
        detail: "We sit with your accounts team and walk through how invoicing, purchasing, collections and month end close work today, workarounds included.",
      },
      { step: "Set up", detail: "Chart of accounts, tax rules, invoice templates, approval rules and user roles, configured for your business." },
      { step: "Connect", detail: "Bank feeds, payment gateways, Zoho CRM and any tools you're keeping." },
      {
        step: "Migrate and go live",
        detail: "Opening balances, customers, vendors, items and open invoices moved over from Tally, Excel or your current system. Your team trains on their own data, and we stay on after launch.",
      },
    ],
    ctaHeading: "Not sure where to start?",
    ctaText:
      "Tell us how you invoice, collect and reconcile today. We'll show you what to keep, what to move into Zoho, and what it would take.",
    ctaLabel: "Book a free Call",
  },
  {
    slug: "human-resources",
    image: HumanResourcesImage,
    platform: "zoho",
    title: "Human Resources",
    short: "Recruitment, onboarding, attendance and payroll workflows.",
    intro:
      "Hiring, onboarding, attendance, leave and payroll in one Zoho system, set up around your policies instead of Zoho's defaults. Your HR team stops reconciling spreadsheets, and employees stop messaging HR to ask how much leave they have left.",
    problem:
      "Payroll shouldn't depend on someone copying attendance from one sheet into another every month.",
    useCasesLabel: "Signs it's time",
    useCases: [
      "Attendance comes from a biometric machine, but someone still exports it to Excel to run payroll",
      "Leave balances live in a sheet only HR can open",
      "Candidates sit in an inbox and nobody's sure who interviewed whom",
      "PF, ESI, TDS and professional tax are worked out by hand or by an agency you have to chase",
      "New joiners fill in the same details on three different forms",
    ],
    integrations: ["Zoho Books", "Biometric and attendance devices", "Email", "Job boards"],
    icon: "user-cog",
    metaTitle: "Zoho HR Solutions | People, Recruit & Payroll",
    metaDescription:
      "Manage your team from hire to retire. VectorWave implements Zoho People, Recruit, and Payroll to simplify HR - accurately, automatically, and compliantly.",
    toolsHeading: "What we set up",
    tools: [
      {
        name: "Zoho People",
        desc: "Employee records, onboarding checklists, attendance, shifts, leave and appraisals. Employees apply for leave, check balances and download letters themselves from the web portal or the app.",
      },
      {
        name: "Zoho Recruit",
        desc: "Post jobs to your career page and job boards, track every candidate in one pipeline, schedule interviews and send offers. Works for in house hiring and for staffing agencies. Once an offer is accepted, the candidate moves into Zoho People without anyone re-entering their details.",
      },
      {
        name: "Zoho Payroll",
        desc: "Salary runs that pull attendance and leave straight from Zoho People. PF, ESI, professional tax, LWF and TDS are calculated for you, payslips are generated automatically and salary entries post directly to Zoho Books.",
      },
    ],
    flow: [
      "Job posted in Recruit",
      "Offer accepted",
      "Onboarding in People",
      "Attendance and leave tracked",
      "Payroll processed",
      "Payslips sent and entries posted to Books",
    ],
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Understand",
        detail: "We go through your leave policy, shift patterns, salary structures and approval chains, including the exceptions nobody wrote down.",
      },
      { step: "Set up", detail: "Policies, salary components, workflows and access roles built in Zoho to match how you actually work." },
      { step: "Connect", detail: "Biometric devices, email, job boards and Zoho Books." },
      {
        step: "Migrate and go live",
        detail: "Employee records, leave balances and year to date payroll moved in. We run your first payroll cycle alongside your old method so you can check every number before switching over.",
      },
    ],
    ctaHeading: "Not sure where to start?",
    ctaText:
      "Tell us how you hire, track attendance and run payroll today. We'll show you where Zoho fits and what the setup would involve.",
    ctaLabel: "Book a free Call",
  },

  // ---- Odoo ----
  // All five Odoo pages use the client-supplied page copy (the "Odoo" content document),
  // including the optional per-service overrides. None of them sets `flow`, so they keep
  // the shared Odoo architecture diagram.
  {
    slug: "odoo-business-suite",
    image: OdooBusinessSuiteImage,
    platform: "odoo",
    title: "Odoo Business Suite",
    short: "CRM, inventory, accounting and HR running on one connected database.",
    heading: "Odoo Business Suite Implementation and Migration",
    intro:
      "We plan, configure, and roll out end-to-end Odoo systems for businesses that have outgrown fragmented tools. Instead of running accounting in one app, sales in another, and spreadsheets in between, your team works out of a single database where numbers always match.",
    problem:
      "When teams spend hours reconciling numbers across different software, decisions get delayed and mistakes slip through.",
    problemDetail:
      "An integrated Odoo setup connects your finances, pipeline, procurement, and daily operations so data moves automatically as work gets done.",
    useCases: [
      "A growing company replacing disjointed software like QuickBooks, spreadsheets, and separate CRM tools",
      "A business moving from legacy on-premise ERP systems to Odoo Community or Odoo Enterprise",
      "Companies that need real-time financial reporting across departments without manual data entry",
    ],
    integrations: ["Banks and payment gateways", "Third-party logistics", "External CRMs", "Email platforms"],
    icon: "boxes",
    metaTitle: "Odoo Business Suite | Odoo ERP Implementation Services",
    metaDescription:
      "VectorWave implements Odoo's CRM, Inventory, Accounting, and HR apps on one database, so every part of your business shares the same data.",
    toolsHeading: "The core apps we configure",
    tools: [
      {
        name: "Odoo Accounting & Invoicing",
        desc: "Automated bank feeds, customized invoice templates, multi-currency accounting, and fiscal localization. Invoices trigger automatically from sales orders or delivery slips.",
      },
      {
        name: "Odoo CRM & Sales",
        desc: "Lead capture, deal pipelines, quotes with online signatures, and automated handoffs directly to delivery or billing teams.",
      },
      {
        name: "Odoo Purchase & Vendor Management",
        desc: "Purchase orders linked to stock levels, vendor price lists, 3-way matching for vendor bills, and automated approval rules.",
      },
      {
        name: "Odoo HR & Timesheets",
        desc: "Employee profiles, expense approvals, leave management, and project timesheets that tie back into payroll and project invoicing.",
      },
      {
        name: "Odoo Studio",
        desc: "Tailored fields, custom approval stages, and unique print layouts built directly inside Odoo without breaking future upgrades.",
      },
    ],
    toolsNote: {
      heading: "Upgrading or already on Odoo?",
      text: "If you already use Odoo but struggle with slow performance, broken automations, or an incomplete rollout, we audit your database, clean up faulty workflows, and handle safe version migrations.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Audit and workflow mapping",
        detail: "We map your existing operations, uncover bottlenecks, and define clear requirements before touching any software.",
      },
      {
        step: "Setup and customization",
        detail: "We configure modules, charts of accounts, approval hierarchies, and user access levels around your actual business rules.",
      },
      {
        step: "Data migration and integration",
        detail: "We clean and import your master data (customers, products, open balances) and connect external tools like payment gateways and email systems.",
      },
      {
        step: "Testing, training, and go-live",
        detail: "We train your team on their daily tasks, run trial cutovers, and provide hands-on post-launch support to resolve issues immediately.",
      },
    ],
    ctaHeading: "See how Odoo fits your business",
    ctaText:
      "Tell us what tools your company uses today, and we will show you what a unified Odoo implementation looks like for your workflow.",
    ctaLabel: "Book a free Odoo discovery call",
  },
  {
    slug: "odoo-sales-ecommerce",
    image: OdooSalesEcommerceImage,
    platform: "odoo",
    title: "Sales & eCommerce",
    short: "Quotes, storefronts and subscriptions connected to the same data.",
    heading: "Odoo Sales and eCommerce Setup",
    intro:
      "We build and connect Odoo eCommerce stores, Point of Sale systems, and sales pipelines so every order instantly reserves stock, creates an invoice, and updates your customer records.",
    problem:
      "Selling across a website, a physical store, and a direct sales team often leads to double data entry and oversold inventory.",
    problemDetail:
      "Setting up Odoo Sales and eCommerce links your digital storefront and retail registers directly to back-office order fulfillment.",
    useCases: [
      "Businesses tired of syncing WooCommerce, Shopify, or Magento orders into separate inventory tools",
      "Retail locations needing a fast Point of Sale that works online and offline without losing transaction logs",
      "B2B teams managing customer-specific pricing, custom quotations, and online payment links",
    ],
    integrations: ["Payment processors (Stripe, PayPal)", "Major shipping carriers", "Retail POS hardware", "External marketplaces"],
    icon: "shopping-cart",
    metaTitle: "Odoo Sales & eCommerce | CRM, Storefront & Subscriptions",
    metaDescription:
      "VectorWave sets up Odoo CRM, Sales, Website & eCommerce, and Subscriptions so you can sell in-store, online, or through a rep from one system.",
    toolsHeading: "The sales apps we set up",
    tools: [
      {
        name: "Odoo eCommerce",
        desc: "Product catalogs with multiple variants, real-time inventory visibility on product pages, customer portals, and seamless checkout flows.",
      },
      {
        name: "Odoo Point of Sale (POS)",
        desc: "Fast barcode scanning, receipt printing, cash drawer handling, and offline reliability for physical stores, pop-ups, or restaurant counters.",
      },
      {
        name: "Odoo Sales & Subscriptions",
        desc: "Professional quote templates with e-signatures, customer price tiers, recurring billing, and automated renewal reminders.",
      },
      {
        name: "Odoo Marketing Automation",
        desc: "Automated follow-up emails for abandoned carts, order status updates, and targeted promotions based on past purchase history.",
      },
      {
        name: "Payment & Shipping Integrations",
        desc: "Built-in gateways like Stripe, PayPal, and Authorize.Net, paired with direct shipping carrier rate calculators like FedEx, UPS, or DHL.",
      },
    ],
    toolsNote: {
      heading: "Already using Shopify or WooCommerce?",
      text: "You do not have to rebuild your storefront if it already works well. We can keep your current frontend and use Odoo as the central back-end brain for order management, stock reservation, and accounting.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Catalog and channel audit",
        detail: "We review your product lines, variant structures, payment processors, and sales channels.",
      },
      {
        step: "Store and POS configuration",
        detail: "We set up payment gateways, shipping rules, tax settings, discounts, and register hardware.",
      },
      {
        step: "Backend workflow automation",
        detail: "We connect sales channels so an order generates an invoice and delivery slip immediately without staff re-typing details.",
      },
      {
        step: "Team training and launch",
        detail: "We walk your store managers, sales reps, and warehouse packers through order processing, then monitor operations live during launch.",
      },
    ],
    ctaHeading: "Make your sales operations run smoothly",
    ctaText:
      "Let us know where your sales process currently stalls, and we will show you how Odoo connects your storefront to your warehouse.",
    ctaLabel: "Schedule a sales workflow consultation",
  },
  {
    slug: "odoo-inventory-operations",
    image: OdooInventoryOperationsImage,
    platform: "odoo",
    title: "Inventory & Operations",
    short: "Stock, purchasing and manufacturing kept accurate and in sync.",
    heading: "Odoo Inventory and Operations Implementation",
    intro:
      "We configure Odoo Inventory, Manufacturing, and Barcode for businesses that need precise stock counts, faster warehouse picking, and clear production tracking across every location.",
    problem:
      "When stock counts in your software do not match what sits on warehouse shelves, shipping mistakes happen and cash gets tied up in excess stock.",
    problemDetail:
      "Odoo Inventory uses double-entry stock tracking to account for every item from supplier receiving to customer delivery.",
    useCases: [
      "Warehouses experiencing shipping errors, lost inventory, or slow picking cycles",
      "Manufacturers that need multi-level Bills of Materials (BOM), work center routing, and scrap tracking",
      "Distributors running multiple warehouses or drop-shipping directly from suppliers",
    ],
    integrations: ["Barcode scanners and mobile terminals", "Shipping carriers", "Manufacturing equipment", "Supplier ordering portals"],
    icon: "package",
    metaTitle: "Odoo Inventory & Operations | Stock, Manufacturing & Purchase",
    metaDescription:
      "VectorWave configures Odoo Inventory, Manufacturing, Purchase, Quality, and Maintenance for accurate stock levels and reliable production runs.",
    toolsHeading: "The operations apps we configure",
    tools: [
      {
        name: "Odoo Inventory",
        desc: "Real-time stock levels, multi-warehouse routing, automated reordering rules, serial number and batch/lot tracking with expiration management.",
      },
      {
        name: "Odoo Barcode",
        desc: "Mobile scanning for receiving, internal transfers, batch picking, packing, and physical cycle counts using standard handheld barcode scanners.",
      },
      {
        name: "Odoo Manufacturing (MRP)",
        desc: "Multi-level Bills of Materials, production order tracking, work order scheduling, equipment capacity management, and scrap recording.",
      },
      {
        name: "Odoo Purchase & Landed Costs",
        desc: "Automated replenishment triggers based on minimum stock rules, supplier lead times, and landed-cost calculations to know exact unit profitability.",
      },
      {
        name: "Odoo Maintenance & Quality",
        desc: "Scheduled preventative equipment maintenance and automated quality checks at goods receipt, manufacturing steps, or pre-dispatch.",
      },
    ],
    toolsNote: {
      heading: "Moving off manual count sheets?",
      text: "We design your physical locations and bin hierarchies directly inside Odoo so your warehouse team can walk the shortest pick paths and scan every barcode on the go.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Warehouse and routing review",
        detail: "We examine your physical layout, supplier lead times, picking methods, and manufacturing operations.",
      },
      {
        step: "System and rule setup",
        detail: "We define locations, putaway strategies, pick-pack-ship routes, and reordering rules.",
      },
      {
        step: "Hardware and barcode setup",
        detail: "We test your barcode scanners, configure product labels, and set up mobile interfaces for warehouse staff.",
      },
      {
        step: "Data loading and go-live",
        detail: "We load starting stock counts, run mock order cycles with your team, and stand by on the floor during launch to keep goods moving.",
      },
    ],
    ctaHeading: "Fix your inventory inaccuracies",
    ctaText:
      "Tell us about your warehouse setup and pain points, and we will walk you through an Odoo Inventory configuration built for your operation.",
    ctaLabel: "Request an inventory workflow review",
  },
  {
    slug: "odoo-accounting",
    image: OdooAccountingImage,
    platform: "odoo",
    title: "Odoo Accounting",
    short: "Invoicing, reconciliation and reporting that update the moment you sell.",
    heading: "Odoo Accounting Implementation and Support",
    intro:
      "We set up Odoo Accounting, Invoicing, and Expenses so your books update the moment a sale, bill, or payment happens. Your finance team stops waiting on exports and month-end clean-ups, and management reads numbers that are already reconciled.",
    problem:
      "When invoices are raised in one tool, payments tracked in another, and reports stitched together by hand each month, the figures leadership sees are always a few days old.",
    problemDetail:
      "Odoo links accounting to sales, purchase, and inventory, so every transaction posts to the ledger as the work gets done.",
    useCases: [
      "A business that closes its books manually or depends on delayed exports",
      "A company billing in multiple currencies that needs exchange gains and losses handled correctly",
      "A finance team that wants live dashboards instead of static monthly reports",
      "A business moving from Tally, QuickBooks, or spreadsheet-based books to Odoo",
    ],
    integrations: ["Odoo Sales, Purchase and Inventory", "Bank feeds", "Odoo Spreadsheet (BI)", "E-signature for approvals"],
    icon: "calculator",
    metaTitle: "Odoo Accounting | Invoicing, Reconciliation & Reporting",
    metaDescription:
      "VectorWave implements Odoo Accounting, Invoicing, Expenses, and BI so your financial reporting reflects real-time business activity.",
    toolsHeading: "What we configure",
    tools: [
      {
        name: "Odoo Accounting",
        desc: "Chart of accounts, bank feeds, reconciliation rules, taxes, multi-currency, and fiscal localization for your country, including GST setup for Indian entities.",
      },
      {
        name: "Odoo Invoicing",
        desc: "Invoices generated from sales orders, delivery slips, or recurring contracts, with your payment terms, automated reminders, and branded templates.",
      },
      {
        name: "Odoo Expenses",
        desc: "Employees submit claims with receipt photos, managers approve them, and approved amounts post straight to the books.",
      },
      {
        name: "Odoo Spreadsheet (BI)",
        desc: "Live dashboards for receivables, payables, cash position, and profit and loss, built on current data instead of exported files.",
      },
      {
        name: "Odoo Documents & Sign",
        desc: "Vendor bills, contracts, and approval records stored in one place, with e-signatures collected inside Odoo.",
      },
    ],
    toolsNote: {
      heading: "Already on Odoo?",
      text: "If your reconciliation is slow, your reports do not match your bank, or your accounting setup was only half finished, we review your configuration, fix broken journal and tax rules, and clean up the data before it affects your next close.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Scope and requirements",
        detail: "We review how your team invoices, pays vendors, and closes the month today, then pick only the Odoo apps you will actually use.",
      },
      {
        step: "Configuration on one database",
        detail: "We set up your chart of accounts, taxes, journals, and approval rules so accounting, sales, and purchase all work from the same data.",
      },
      {
        step: "Data migration and bank connection",
        detail: "We import opening balances, customers, vendors, and open invoices, and connect your bank feeds so reconciliation starts from a clean position.",
      },
      {
        step: "Testing, training, and go-live",
        detail: "Your finance team practices on real scenarios before cutover, and we stay available after launch to fix issues during your first closes.",
      },
    ],
    ctaHeading: "See how Odoo fits your finance process",
    ctaText:
      "Tell us how your team invoices, reconciles, and reports today, and we will show you what that looks like inside Odoo.",
    ctaLabel: "Book a free Odoo discovery call",
  },
  {
    slug: "odoo-workforce-hr",
    image: OdooWorkforceHrImage,
    platform: "odoo",
    title: "Workforce & HR",
    short: "Recruitment, attendance and reviews without the spreadsheets.",
    heading: "Odoo HR Implementation for Hiring, Leave, and Performance",
    intro:
      "We set up Odoo's HR apps so your team manages the full employee journey in one place, from the first job post to the final appraisal. Instead of tracking candidates in email, leave in a shared sheet, and reviews in documents, everything lives in one system that HR and managers both use.",
    problem:
      "When hiring, attendance, and reviews are spread across spreadsheets and inboxes, simple questions take too long to answer.",
    problemDetail:
      "Who is still in the interview stage? How many leave days are left? Which reviews are overdue? Odoo keeps these records connected, so each update shows up wherever it is needed.",
    useCases: [
      "A business that has no structured hiring pipeline and tracks candidates by email",
      "A company that wants employees to request leave themselves and managers to approve it in a click",
      "A team that wants performance reviews on a regular cycle instead of once a year, if at all",
      "A growing company that needs onboarding and exit steps to happen the same way for every employee",
    ],
    integrations: ["Odoo Payroll (where implemented)", "Company website for job posts", "Email", "Attendance and biometric devices"],
    icon: "user-cog",
    metaTitle: "Odoo Workforce & HR | Employees, Recruitment & Time Off",
    metaDescription:
      "VectorWave sets up Odoo Employees, Recruitment, Time Off, Appraisals, and Referrals to run the full employee lifecycle without spreadsheets.",
    toolsHeading: "What we configure",
    tools: [
      {
        name: "Odoo Employees",
        desc: "Employee profiles, contracts, documents, and org structure, with onboarding and offboarding plans that assign tasks to the right people automatically.",
      },
      {
        name: "Odoo Recruitment",
        desc: "Hiring pipelines by role, resume tracking, interview scheduling, and job posts published directly to your website.",
      },
      {
        name: "Odoo Time Off",
        desc: "Leave types and balances, with requests that feed into attendance and timesheets. Approvals can run through one manager or two levels.",
      },
      {
        name: "Odoo Appraisals",
        desc: "Scheduled review cycles with 360° feedback and goals that stay linked to each person's appraisal.",
      },
      {
        name: "Odoo Referrals",
        desc: "Employee referral tracking with a points and rewards system, so your own team becomes a hiring channel.",
      },
    ],
    toolsNote: {
      heading: "Already on Odoo?",
      text: "If your HR modules were installed but never fully adopted, we find out why. Often it is missing approval rules, unclear leave policies, or incomplete employee data. We fix the setup so your team actually uses it.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "HR process review",
        detail: "We go through how you hire, track leave, and run reviews today, and note where records get lost or approvals stall.",
      },
      {
        step: "Setup around your policies",
        detail: "We configure leave types, approval chains, hiring stages, and review templates to match your company's real rules.",
      },
      {
        step: "Employee data migration",
        detail: "We clean and import employee records, contracts, and leave balances, and connect your website, email, and attendance devices.",
      },
      {
        step: "Training and go-live",
        detail: "We train HR and line managers on the tasks they will handle every day, and support your team through the first hiring and leave cycles.",
      },
    ],
    ctaHeading: "See how Odoo fits your HR process",
    ctaText:
      "Tell us how your team handles hiring, leave, and reviews today, and we will show you what that looks like in Odoo.",
    ctaLabel: "Book a free Odoo discovery call",
  },

  // ---- Microsoft 365 ----
  // All five Microsoft pages use the client-supplied page copy (the "Microsoft 365" content
  // document), including the optional per-service overrides. None of them sets `flow`, so
  // they keep the shared Microsoft 365 architecture diagram.
  {
    slug: "microsoft-365-dynamics-suite",
    image: Microsoft365DynamicsSuiteImage,
    platform: "microsoft-365",
    title: "Microsoft 365 & Dynamics Suite",
    short: "Office apps and Dynamics 365 set up to work as one platform.",
    heading: "Microsoft 365 and Dynamics 365 Implementation",
    intro:
      "Most businesses already pay for Microsoft 365, but Teams, Outlook, SharePoint, and Dynamics 365 often run as separate tools. We configure them to work as one system, so your team collaborates, sells, and closes the books without moving data between apps by hand.",
    problem:
      "When Dynamics 365 is installed beside Microsoft 365 without being connected to it, people still copy customer details from Outlook into the CRM, attach files from three different places, and export reports to Excel to see the full picture.",
    problemDetail:
      "Properly connected, an email, a quote, an invoice, and a shared file all point to the same record.",
    useCases: [
      "A business already licensed for Microsoft 365 that wants Dynamics 365 connected to it instead of running alongside it",
      "A company that wants finance, sales, and day-to-day collaboration on one platform",
      "A team that needs internal tools like approval forms or request trackers but has no developers",
      "An organisation with licences it is not using and wants to know what it already owns",
    ],
    integrations: [
      "SharePoint and OneDrive",
      "Outlook and Teams",
      "Power BI",
      "Existing line-of-business systems through Power Automate",
    ],
    icon: "boxes",
    metaTitle: "Microsoft 365 & Dynamics Suite | Connected Business Platform",
    metaDescription:
      "VectorWave connects Microsoft 365, Dynamics 365 Business Central and Sales, SharePoint, and Power Platform into one working system.",
    toolsHeading: "What we set up",
    tools: [
      {
        name: "Microsoft 365 core apps",
        desc: "Word, Excel, PowerPoint, Outlook, and Teams, licensed and configured per role, with shared mailboxes, Teams structure, and sensible defaults.",
      },
      {
        name: "Dynamics 365 Business Central",
        desc: "Finance, purchasing, inventory, sales, and projects in one ERP, with Copilot assistance for tasks like bank reconciliation and inventory forecasting.",
      },
      {
        name: "Dynamics 365 Sales",
        desc: "Leads, opportunities, and forecasts that live next to your inbox and calendar.",
      },
      {
        name: "SharePoint and OneDrive",
        desc: "Team sites and a clear folder structure with the right permissions, so files stop living in email attachments.",
      },
      {
        name: "Power Platform",
        desc: "Power Apps for internal tools, Power Automate for approvals and repeat tasks, and Power BI for reporting on the data underneath.",
      },
    ],
    toolsNote: {
      heading: "Already on Microsoft 365?",
      text: "If you have the licences but only use email and Teams, we review what you already pay for, find the gaps, and connect the pieces before you buy anything new.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Licence and usage review",
        detail: "We list what you own across Microsoft 365 and Dynamics 365, check what is actually being used, and mark what is missing or overlapping.",
      },
      {
        step: "Platform setup",
        detail: "We configure Business Central or Dynamics 365 Sales around your processes, and organise SharePoint and Teams to match how your departments work.",
      },
      {
        step: "Connections and automation",
        detail: "We link Dynamics with Outlook and Teams, build Power Automate flows for approvals and handoffs, and set up Power BI reports on your live data.",
      },
      {
        step: "Access, training, and support",
        detail: "We apply role-based access and basic security policies, train each team on their own tools, and stay on after go-live to fix what comes up.",
      },
    ],
    ctaHeading: "See how your Microsoft setup can work together",
    ctaText:
      "Tell us which Microsoft tools you use today, and we will show you what a connected setup looks like for your team.",
    ctaLabel: "Book a free Microsoft 365 discovery call",
  },
  {
    slug: "dynamics-365-sales",
    image: Dynamics365SalesImage,
    platform: "microsoft-365",
    title: "Dynamics 365 Sales",
    short: "Pipeline and customer data managed right inside Outlook and Teams.",
    heading: "Dynamics 365 Sales Implementation for Outlook and Teams",
    intro:
      "We configure Dynamics 365 Sales so your team manages leads and deals from the tools they already open every day. Pipeline updates happen from Outlook and Teams, so there is no extra login to forget and no second sheet to keep in sync.",
    problem:
      "Sales teams that run on Outlook and spreadsheets lose track of deals the moment someone changes hands.",
    problemDetail:
      "Notes sit in personal inboxes, follow-ups depend on memory, and the weekly forecast is rebuilt from scratch every Monday. Dynamics 365 Sales keeps the customer history, the next step, and the forecast in one record that anyone on the team can open.",
    useCases: [
      "A business on Microsoft 365 that wants its CRM in the same place as email and calendar",
      "A sales team that wants deal suggestions drawn from emails and meetings instead of manual updates",
      "A company that needs live pipeline reporting in Power BI without exporting files",
      "A team replacing spreadsheets or an older CRM that nobody updates",
    ],
    integrations: ["Outlook and Teams", "Microsoft Dataverse", "Power BI", "Dynamics 365 Customer Insights"],
    icon: "users",
    metaTitle: "Dynamics 365 Sales | CRM Inside Outlook & Teams",
    metaDescription:
      "VectorWave configures Dynamics 365 Sales, Customer Insights, Bookings, and Power BI so your pipeline stays current inside Microsoft 365.",
    toolsHeading: "What we configure",
    tools: [
      {
        name: "Dynamics 365 Sales",
        desc: "Lead and opportunity stages built around your sales process, forecasts by owner and region, and Copilot summaries and next-step suggestions based on CRM data and Microsoft 365 activity.",
      },
      {
        name: "Dynamics 365 Customer Insights",
        desc: "Customer segments and journeys built from combined data, with Copilot helping create segments from plain-language requests.",
      },
      {
        name: "Microsoft Bookings",
        desc: "Online appointment booking for customers, synced with your team's Outlook calendars.",
      },
      {
        name: "Microsoft Teams integration",
        desc: "CRM records, call notes, and follow-up tasks available inside Teams chats and meetings.",
      },
      {
        name: "Power BI",
        desc: "Pipeline, win rate, and forecast dashboards that read from the same data as your CRM.",
      },
    ],
    toolsNote: {
      heading: "Already on Dynamics 365?",
      text: "If your team has the CRM but keeps working in spreadsheets, we find out why. Usually the forms are too long, the stages do not match how deals really move, or the Outlook connection was never finished. We fix those so the system gets used.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Sales process mapping",
        detail: "We walk through how leads arrive, who owns them, and how a deal moves from first contact to closed, then turn that into stages and rules.",
      },
      {
        step: "Configuration and connection",
        detail: "We set up Dynamics 365 Sales, link it to Outlook and Teams, and keep forms short so reps fill in only what matters.",
      },
      {
        step: "Data migration and reporting",
        detail: "We import accounts, contacts, and open deals from your current tools, and build Power BI dashboards on top.",
      },
      {
        step: "Training and go-live",
        detail: "We train reps and managers on daily use, run the first few forecast cycles with you, and adjust the setup based on what the team actually does.",
      },
    ],
    ctaHeading: "See how Dynamics 365 Sales fits your team",
    ctaText:
      "Tell us how your team tracks leads and deals today, and we will show you what that looks like inside Outlook and Teams.",
    ctaLabel: "Book a free Dynamics 365 discovery call",
  },
  {
    slug: "microsoft-security-device-management",
    image: MicrosoftSecurityDeviceManagementImage,
    platform: "microsoft-365",
    title: "Security & Device Management",
    short: "Enterprise-grade identity, device and threat protection from day one.",
    heading: "Microsoft Security and Device Management Setup",
    intro:
      "We set up Intune, Entra ID, Defender, and Purview so your laptops, phones, logins, and data are protected under one set of policies. The aim is a business that is secured from the first day, instead of adding tools one at a time after something goes wrong.",
    problem:
      "When laptops are set up by hand, passwords are the only protection, and nobody can say which phones hold company email, a single lost device or phishing email becomes a real incident.",
    problemDetail:
      "Microsoft's security tools work together and share signals, so a risky sign-in or an unmanaged device can be blocked automatically.",
    useCases: [
      "A business with no central way to manage laptops and phones",
      "A company that needs multi-factor authentication applied to every user, not just some",
      "A team that must meet client or audit requirements for data protection",
      "An organisation with staff on personal devices that needs control over company data without taking over the phone",
    ],
    integrations: [
      "Microsoft Entra ID",
      "Microsoft 365 apps",
      "Laptops, phones, and other existing endpoints",
      "Conditional access policies",
    ],
    icon: "shield-check",
    metaTitle: "Microsoft Security & Device Management | Intune, Entra, Defender",
    metaDescription:
      "VectorWave sets up Microsoft Intune, Entra ID, Defender, and Purview for enterprise-grade device management and threat protection.",
    toolsHeading: "What we configure",
    tools: [
      {
        name: "Microsoft Intune",
        desc: "Enrol laptops and phones, push apps and settings, enforce encryption and updates, and protect company data in apps even on devices that are not fully enrolled.",
      },
      {
        name: "Microsoft Entra ID",
        desc: "Multi-factor authentication, conditional access rules (for example, block sign-ins from unmanaged devices or unusual locations), and role-based access to apps.",
      },
      {
        name: "Microsoft Defender",
        desc: "Protection against phishing, malware, and unsafe links across email and endpoints, with alerts that route to the right person.",
      },
      {
        name: "Microsoft Purview",
        desc: "Sensitivity labels, data loss prevention rules, and retention policies so confidential files and emails are handled correctly.",
      },
    ],
    toolsNote: {
      heading: "Already using Microsoft 365?",
      text: "Many tenants have these tools included in their licence but switched off. We review your current licences and settings, show you what is already covered, and switch on what you are paying for but not using.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Security and licence review",
        detail: "We check your licences, current sign-in settings, device list, and where sensitive data lives, then rank the gaps by risk.",
      },
      {
        step: "Identity first",
        detail: "We roll out multi-factor authentication and conditional access in stages, so users are protected without being locked out on day one.",
      },
      {
        step: "Devices, threats, and data",
        detail: "We enrol devices into Intune, configure Defender protection, and apply Purview labels and data loss prevention to the files that matter most.",
      },
      {
        step: "Testing, training, and support",
        detail: "We test policies on a pilot group, brief your staff on what changes for them, and stay available while the rules settle in.",
      },
    ],
    ctaHeading: "See how secure your Microsoft setup really is",
    ctaText:
      "Tell us what devices and accounts your team uses today, and we will show you which protections you have and which you are missing.",
    ctaLabel: "Book a free Microsoft security discovery call",
  },
  {
    slug: "business-central-finance",
    image: BusinessCentralFinanceImage,
    platform: "microsoft-365",
    title: "Business Central Finance",
    short: "Accounting, purchasing and reporting on live business data.",
    heading: "Dynamics 365 Business Central Finance Implementation",
    intro:
      "We set up Business Central so your accounts, purchasing, and stock all post to the same ledger as they happen. Month-end becomes a check, not a rebuild, and the numbers your managers see in the morning are the numbers from yesterday, and not from last quarter's spreadsheet.",
    problem:
      "Most growing businesses reach a point where the accounting software can't keep up. Invoices are typed in twice, stock counts don't match the books, and every report starts with someone exporting the data to Excel and fixing it by hand.",
    problemDetail:
      "Business Central replaces that with one system where a purchase order, a goods receipt, and a vendor bill all link to the same record, so the finance team can trust what it sees without chasing other teams for updates.",
    useCases: [
      "A business that has outgrown Tally, QuickBooks, or a similar entry-level package",
      "A group with more than one company that needs intercompany entries and consolidated reporting",
      "A trading or manufacturing business where stock value and the ledger never seem to agree",
      "A finance team spending the first week of every month on reconciliations",
    ],
    integrations: ["Dynamics 365 Sales", "Power BI", "Bank feeds", "Excel and Outlook", "Dynamics 365 HR"],
    icon: "calculator",
    metaTitle: "Business Central Finance | Dynamics 365 Accounting & Reporting",
    metaDescription:
      "VectorWave implements Dynamics 365 Business Central's finance, purchasing, and inventory apps with live Power BI reporting built in.",
    toolsHeading: "What we configure",
    tools: [
      {
        name: "Core finance",
        desc: "Chart of accounts, dimensions for departments, projects, or branches, fixed assets, budgets, and multi-company setup with consolidation. For Indian entities, we configure GST, TDS, and TCS through Business Central's India localisation.",
      },
      {
        name: "Sales and purchasing",
        desc: "Quotes, orders, invoices, and vendor bills that post straight to the ledger, with credit limits and payment terms applied automatically.",
      },
      {
        name: "Inventory and costing",
        desc: "Item records, warehouse locations, and costing methods, so stock value updates every time goods come in or go out.",
      },
      {
        name: "Bank and cash",
        desc: "Bank feeds, Copilot-assisted reconciliation, and cash flow forecasting, so matching statements takes minutes instead of days.",
      },
      {
        name: "Approvals",
        desc: "Approval chains for purchase orders, vendor payments, and expenses, routed by amount or department and approved from Outlook or Teams.",
      },
      {
        name: "Power BI reporting",
        desc: "Dashboards for cash position, receivables, budget versus actual, and margins, built on live Business Central data.",
      },
    ],
    toolsNote: {
      heading: "Moving from another accounting system?",
      text: "We bring across your opening balances, open invoices, customers, vendors, and item lists, and run the old and new systems side by side for a period so you can compare the figures before switching over fully.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Process and data review",
        detail: "We map how money and stock move through your business today, look at your current chart of accounts, and agree what the new structure should report on.",
      },
      {
        step: "Build and migrate",
        detail: "We configure finance, purchasing, and inventory to match your processes, then migrate and check your master data and opening balances.",
      },
      {
        step: "Reports and approvals",
        detail: "We set up approval workflows and build the Power BI dashboards your management team actually asked for.",
      },
      {
        step: "Parallel run, training, and support",
        detail: "Your team works in Business Central alongside the old system, we train each role on its own tasks, and we stay with you through the first month-end close.",
      },
    ],
    ctaHeading: "Find out what Business Central would change for your finance team",
    ctaText:
      "Tell us what you use today and where the month-end delays come from, and we'll show you what moving to Business Central would involve.",
    ctaLabel: "Book a free Business Central discovery call",
  },
  {
    slug: "dynamics-365-hr",
    image: Dynamics365HrImage,
    platform: "microsoft-365",
    title: "Dynamics 365 HR",
    short: "Recruitment, leave and performance in one connected system.",
    heading: "Dynamics 365 Human Resources Implementation",
    intro:
      "We set up Dynamics 365 Human Resources so every employee record, leave request, and review lives in one place, and staff can handle routine requests themselves. Your HR team spends less time answering “how much leave do I have left?” and more time on the work that needs to be done.",
    problem:
      "In many companies, HR runs on a master spreadsheet, an email inbox, and a shared folder of scanned documents.",
    problemDetail:
      "Leave balances are worked out by hand, managers approve requests over WhatsApp, and a simple headcount report takes a day to put together. Dynamics 365 Human Resources gives each employee a single profile, applies your leave and benefit rules automatically, and keeps a proper history of every change.",
    useCases: [
      "A company with 50 or more employees still managing HR in spreadsheets",
      "A business with staff across several offices or countries, each with its own leave rules",
      "An HR team that needs a reliable audit trail for contracts, compliance, and certifications",
      "Leadership that wants accurate headcount and attrition figures without waiting for a manual report",
    ],
    integrations: ["Microsoft Teams and Outlook", "Power BI", "Your payroll provider", "Business Central"],
    icon: "user-cog",
    metaTitle: "Dynamics 365 HR | Recruitment, Leave & Performance",
    metaDescription:
      "VectorWave configures Dynamics 365 Human Resources so employee records, leave, and performance reviews sit in one connected system.",
    toolsHeading: "What we configure",
    tools: [
      {
        name: "Employee records and org structure",
        desc: "Personal details, contracts, positions, reporting lines, and documents in one profile, with history kept for every change.",
      },
      {
        name: "Leave and absence",
        desc: "Leave types, accrual rules, holiday calendars by location, and approvals that go straight to the right manager.",
      },
      {
        name: "Employee and manager self-service",
        desc: "Staff apply for leave, update their details, and view their documents themselves. Managers approve requests and see their team's information without asking HR.",
      },
      {
        name: "Benefits and compensation",
        desc: "Salary structures, pay grades, and benefit plans with eligibility rules, so changes are applied consistently.",
      },
      {
        name: "Performance and development",
        desc: "Goals, review cycles, skills, and training records tied to each employee and position.",
      },
      {
        name: "Workforce reporting",
        desc: "Power BI dashboards for headcount, joiners and leavers, absence trends, and cost by department.",
      },
    ],
    toolsNote: {
      heading: "Already running payroll elsewhere?",
      text: "Dynamics 365 Human Resources doesn't need to replace your payroll provider. We connect it so employee changes, leave, and compensation data flow to payroll automatically instead of being re-entered each month.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "HR process review",
        detail: "We go through your current policies, leave rules, approval routes, and where employee data is kept today, and agree what needs to move and what can be cleaned up.",
      },
      {
        step: "Configuration",
        detail: "We set up your organisation structure, positions, leave plans, and compensation rules to match your actual policies, location by location.",
      },
      {
        step: "Data migration and integrations",
        detail: "We bring across employee records and leave balances, check them with your HR team, and connect payroll, Outlook, and Teams.",
      },
      {
        step: "Rollout, training, and support",
        detail: "We test with HR and a group of managers first, then roll out self-service to all staff with short role-based training, and stay available while people settle in.",
      },
    ],
    ctaHeading: "See how much of your HR admin could run on its own",
    ctaText:
      "Tell us how you manage employee records and leave today, and we'll show you what a Dynamics 365 setup would look like for your team.",
    ctaLabel: "Book a free Dynamics 365 HR discovery call",
  },

  // ---- Custom Development ----
  // All four Custom Development pages use the client-supplied page copy (the "Mobile App
  // Development" content document), including the optional per-service overrides. None of
  // them sets `flow`, so they keep the shared Custom Development architecture diagram.
  {
    slug: "mobile-app-development",
    image: MobileAppDevelopmentImage,
    platform: "custom-development",
    title: "Mobile App Development",
    short: "Native and cross-platform apps built around how your team works.",
    intro:
      "We design, build, and launch mobile apps that your customers and field teams actually use. Instead of treating a mobile app like a shrunken website, we focus on fast load times, offline reliability, and clean screens that get users from open to action in a few taps.",
    problem:
      "Many businesses hit a ceiling when customers or staff have to pinch-zoom a mobile browser or rely on phone calls and WhatsApp messages to place orders, log field updates, or check account status.",
    problemDetail:
      "A dedicated mobile app puts your service directly on their home screen and connects straight to your backend systems.",
    useCases: [
      "Customer-facing ordering and booking apps: Retail brands, clinics, and service businesses that want repeat bookings, push notifications, and saved payment details without relying on third-party marketplaces.",
      "Field service and delivery apps: Teams on the road who need to log job status, capture signatures, scan barcodes, or upload photos even when mobile signal drops.",
      "B2B portals and dealer apps: Distributors and wholesalers giving buyers a faster way to check live stock, view custom pricing, and reorder on the go.",
      "MVP launches for funded startups: Founders who need a stable, App Store-ready product built cleanly so it can scale without a full rewrite six months later.",
    ],
    integrations: ["Zoho", "Odoo", "Shopify", "Stripe & Razorpay", "Firebase", "REST & GraphQL APIs"],
    icon: "smartphone",
    metaTitle: "Mobile App Development | iOS & Android Apps",
    metaDescription:
      "VectorWave builds native and cross-platform mobile apps connected to your CRM or ERP, built for field teams, sales, and customer self-service.",
    toolsHeading: "What we build",
    tools: [
      {
        name: "Cross-platform and native apps",
        desc: "Built in Flutter, React Native, Swift, or Kotlin depending on your performance needs, hardware integrations, and budget.",
      },
      {
        name: "Offline-first data sync",
        desc: "Local storage and background syncing so field staff can keep working in basements, warehouses, or low-signal areas without losing entries.",
      },
      {
        name: "Payments, maps, and hardware access",
        desc: "Clean integrations with Razorpay, Stripe, UPI, GPS tracking, camera/QR scanners, and biometric login.",
      },
      {
        name: "Backend APIs and admin dashboards",
        desc: "A web-based control panel for your internal team to manage users, push notifications, orders, and app content without touching code.",
      },
      {
        name: "App Store and Google Play publishing",
        desc: "Full handling of developer accounts, store assets, privacy compliance, and review submissions until your app is live.",
      },
    ],
    toolsNote: {
      heading: "Already running an ERP or CRM?",
      text: "Your mobile app shouldn't create a separate island of data. We connect your app directly to Zoho, Odoo, Shopify, or your existing database so orders, stock levels, and customer updates sync in real time.",
    },
    implementationLabel: "How we build it",
    implementation: [
      {
        step: "Scope and user flows",
        detail: "We map out every screen, user role, and edge case before writing code, so you know exact timelines and costs upfront.",
      },
      {
        step: "Interactive prototype",
        detail: "You test clickable screens on your phone early, allowing us to adjust layouts and navigation before development locks in.",
      },
      {
        step: "App and backend development",
        detail: "We build in two-week sprints with working test builds shared via TestFlight and Firebase App Distribution so you see steady progress.",
      },
      {
        step: "Testing, store launch, and support",
        detail: "We test across real Android and iOS devices, handle store approvals, and stay on for OS updates, bug fixes, and feature additions.",
      },
    ],
    ctaHeading: "Ready to put your business on your customers' home screen?",
    ctaText:
      "Tell us what your users need to do on mobile, and we'll map out the right architecture, timeline, and build plan.",
    ctaLabel: "Book a free mobile app consultation",
  },
  {
    slug: "web-development",
    image: WebDevelopmentImage,
    platform: "custom-development",
    title: "Web Development",
    short: "Websites, e-commerce and web apps — designed, built and maintained end to end.",
    heading: "Custom Websites, E-Commerce, and Web Applications",
    intro:
      "We build fast, reliable websites and web applications engineered to bring in enquiries, process orders, and handle day-to-day operations. Every site is built with clean code, clear page structure, and fast load speeds on both desktop and mobile.",
    problem:
      "Outgrowing a slow template site or running core business workflows across disconnected tools holds growth back.",
    problemDetail:
      "Whether you need a high-converting company website, an online store that handles complex catalogues, or a custom web portal for clients and staff, we build around how your business actually operates.",
    useCases: [
      "B2B and service company websites: Businesses whose current site looks dated, loads slowly on mobile, or fails to turn visitors into qualified leads.",
      "Custom e-commerce stores: Brands that need multi-currency pricing, bulk order rules, custom product builders, or tight inventory sync with their warehouse.",
      "Client and vendor portals: Companies tired of emailing invoices, order updates, and documents back and forth who want a secure login area for customers or suppliers.",
      "Internal web tools and dashboards: Operations teams replacing fragile spreadsheets with custom browser-based workflows, approval screens, and live reporting.",
    ],
    integrations: [
      "Zoho CRM",
      "Odoo",
      "Shopify",
      "WordPress",
      "Next.js",
      "Stripe & Razorpay",
      "Google Analytics & Search Console",
    ],
    icon: "globe",
    metaTitle: "Web Development | Websites, E-Commerce & Web Apps",
    metaDescription:
      "VectorWave designs and builds business websites, online stores, customer portals and web apps — fast, SEO-ready, and integrated with your CRM or ERP when you need it.",
    toolsHeading: "What we build",
    tools: [
      {
        name: "Marketing and corporate websites",
        desc: "Custom-designed sites built on Next.js, React, or WordPress with fast Core Web Vitals, clean SEO structure, and an easy CMS for your team.",
      },
      {
        name: "E-commerce platforms",
        desc: "Shopify, WooCommerce, and headless storefronts built for quick checkout, accurate tax and shipping rules, and automated order routing.",
      },
      {
        name: "Custom web applications",
        desc: "Role-based portals, SaaS products, and booking platforms built with secure authentication, clean databases, and scalable cloud hosting.",
      },
      {
        name: "API and third-party integrations",
        desc: "Direct connections to your CRM, accounting software, payment gateways, and shipping aggregators so data moves without manual entry.",
      },
      {
        name: "Speed, security, and SEO foundations",
        desc: "SSL, automated backups, clean schema markup, image optimization, and technical SEO baked in from day one.",
      },
    ],
    toolsNote: {
      heading: "Already have a site that feels sluggish or hard to update?",
      text: "We don't always need to start from zero. We can audit your current site, fix performance bottlenecks, rebuild key landing pages, or migrate you off a rigid platform without losing your search rankings.",
    },
    implementationLabel: "How we build it",
    implementation: [
      {
        step: "Discovery and sitemap",
        detail: "We review your goals, audience, and current traffic, then lock down the page structure, features, and content plan.",
      },
      {
        step: "Design and copy layout",
        detail: "We design clean, responsive page layouts tailored to your brand, focusing on readability and clear calls to action.",
      },
      {
        step: "Development and integration",
        detail: "We build the frontend and backend, connect your forms, payments, and CRM, and test across major browsers and screen sizes.",
      },
      {
        step: "Launch, handover, and care",
        detail: "We handle DNS, hosting setup, and analytics tracking, train your team to edit content, and remain available for ongoing updates.",
      },
    ],
    ctaHeading: "See what a faster, sharper web presence can do for your pipeline",
    ctaText:
      "Share your current website or project brief, and we'll walk you through a practical plan to build or upgrade it.",
    ctaLabel: "Book a free web project discovery call",
  },
  {
    slug: "ai-integration",
    image: AiIntegrationImage,
    platform: "custom-development",
    title: "AI Integration",
    short: "Practical AI embedded into the apps and workflows you already use.",
    heading: "Practical AI Integration for Daily Business Operations",
    intro:
      "We build and connect AI tools into the software your team already uses so repetitive research, document handling, and customer queries get done in seconds. No hype or standalone novelty bots, just targeted automation tied to your real business data.",
    problem:
      "Most teams know AI could save them hours each week, yet staff still copy-paste between browser tabs, manually sort incoming emails, or dig through PDFs and SOPs to answer routine questions.",
    problemDetail:
      "When AI is wired directly into your CRM, helpdesk, and internal documents, it handles the first pass reliably while keeping your team in control.",
    useCases: [
      "Customer support teams: Businesses answering the same product, policy, or order-status questions all day who want instant, accurate draft replies or automated resolution.",
      "Sales and operations teams: Staff spending hours qualifying inbound leads, summarizing call notes, or extracting data from purchase orders, invoices, and PDFs.",
      "Companies with large internal knowledge bases: Growing teams where new hires constantly interrupt senior staff to find pricing rules, technical specs, or company policies.",
      "Service businesses handling high enquiry volume: Teams that need inbound emails and form submissions categorized, enriched, and routed to the right owner automatically.",
    ],
    integrations: [
      "OpenAI",
      "Anthropic Claude",
      "Zoho CRM & Desk",
      "Odoo",
      "Google Workspace",
      "Microsoft 365",
      "Slack & Webhooks",
    ],
    icon: "sparkles",
    metaTitle: "AI Integration | Practical AI for Business Systems",
    metaDescription:
      "VectorWave embeds AI into your CRM, ERP, and internal tools to automate data entry, surface insights, and remove real bottlenecks.",
    toolsHeading: "What we implement",
    tools: [
      {
        name: "Private knowledge base assistants",
        desc: "RAG-powered search and chat trained strictly on your SOPs, product manuals, and past tickets, with source citations and zero guesswork.",
      },
      {
        name: "Document and email processing",
        desc: "Automated extraction of line items, dates, and customer details from PDFs, invoices, and forms straight into your ERP or CRM.",
      },
      {
        name: "AI-assisted support and inbox triage",
        desc: "Smart routing, sentiment detection, and context-aware reply drafts inside your helpdesk or shared inbox.",
      },
      {
        name: "Lead qualification and CRM enrichment",
        desc: "Automatic scoring, company lookup, and summary notes added to every new lead before a salesperson makes the first call.",
      },
      {
        name: "Guardrails and human-in-the-loop approvals",
        desc: "Strict permission controls, data privacy rules, and approval steps so AI never sends unverified pricing or promises.",
      },
    ],
    toolsNote: {
      heading: "Worried about data privacy or inaccurate answers?",
      text: "Your business data stays isolated and is never used to train public models. We restrict AI responses to your verified documents and set clear fallback rules so uncertain queries go straight to a human.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Workflow audit",
        detail: "We shadow how your team handles tickets, documents, or leads today and pick the one or two bottlenecks with the clearest time savings.",
      },
      {
        step: "Data prep and prototype",
        detail: "We clean and index your source documents or connect a sandbox of your CRM, then test accuracy on real historical examples.",
      },
      {
        step: "Integration and guardrails",
        detail: "We embed the workflow into your existing tools, set up confidence thresholds, and configure human review where needed.",
      },
      {
        step: "Team rollout and tuning",
        detail: "We train your staff on how to review and use the system, monitor accuracy over the first few weeks, and refine prompts as edge cases appear.",
      },
    ],
    ctaHeading: "Find out where AI can save your team hours each week",
    ctaText:
      "Tell us which repetitive task slows your team down most, and we'll show you how a focused AI workflow would handle it.",
    ctaLabel: "Book a free AI workflow assessment",
  },
  {
    slug: "whatsapp-automation",
    image: WhatsappAutomationImage,
    platform: "custom-development",
    title: "WhatsApp Automation",
    short: "Automated messaging and chat flows built into WhatsApp Business.",
    heading: "WhatsApp Business API and Workflow Automation",
    intro:
      "We set up official WhatsApp Business API workflows that answer customer enquiries, send order updates, book appointments, and sync every conversation with your CRM. Your customers get instant replies on the app they already check all day, without your team glued to a shared phone.",
    problem:
      "Running business communication on a personal WhatsApp number or the basic mobile app breaks down fast once message volume grows.",
    problemDetail:
      "Leads slip through the cracks, chat history lives on one employee's phone, and staff spend hours typing the same replies and payment reminders. Official WhatsApp automation gives your whole team a shared inbox and automated journeys tied to your backend systems.",
    useCases: [
      "High-intent lead follow-up: Businesses running Meta or Google ads who lose prospects when replies take hours instead of seconds.",
      "E-commerce and retail brands: Stores that want automated order confirmations, shipping updates, COD verification, and abandoned cart recovery on WhatsApp.",
      "Clinics, salons, and service providers: Teams booking appointments, sending automated reminders, and collecting feedback without manual phone calls.",
      "B2B distributors and finance teams: Companies sending automated payment reminders, invoices, and dispatch alerts straight from their ERP.",
    ],
    integrations: [
      "Meta WhatsApp Business API",
      "Zoho CRM",
      "Odoo",
      "Shopify",
      "WooCommerce",
      "Razorpay & Stripe",
      "Make & Zapier",
    ],
    icon: "message-circle",
    metaTitle: "WhatsApp Automation | Business API & Chat Flows",
    metaDescription:
      "VectorWave sets up WhatsApp Business API automation for order updates, support flows, and CRM-connected customer conversations.",
    toolsHeading: "What we set up",
    tools: [
      {
        name: "Official WhatsApp Business API onboarding",
        desc: "Green-tick verification guidance, business profile setup, and compliant message template approvals.",
      },
      {
        name: "Automated lead capture and qualification",
        desc: "Instant replies to ad clicks and website enquiries that ask qualifying questions, share brochures, and assign hot leads to sales reps.",
      },
      {
        name: "Transactional alerts and reminders",
        desc: "Automated order updates, delivery tracking, appointment reminders, and invoice notifications triggered directly by your CRM or ERP.",
      },
      {
        name: "Interactive catalogues and payment links",
        desc: "Guided product selection, quote requests, and instant Razorpay or Stripe payment collection inside the WhatsApp chat.",
      },
      {
        name: "Shared multi-agent team inbox",
        desc: "One central dashboard where multiple staff members can view chat history, add internal notes, and take over from automation seamlessly.",
      },
    ],
    toolsNote: {
      heading: "Already using Zoho, Odoo, or Shopify?",
      text: "We connect WhatsApp directly to your existing stack so new leads create CRM records automatically, order statuses trigger messages without manual clicks, and full chat logs stay attached to each customer profile.",
    },
    implementationLabel: "How we implement it",
    implementation: [
      {
        step: "Use-case and flow mapping",
        detail: "We map out your customer journeys, qualification questions, and notification triggers, and draft your Meta message templates.",
      },
      {
        step: "API setup and verification",
        detail: "We configure your WhatsApp Business API account, connect your phone number, and submit templates for approval.",
      },
      {
        step: "Bot logic and CRM integration",
        detail: "We build the automated conversation flows, connect your CRM, e-commerce store, or ERP, and configure agent routing rules.",
      },
      {
        step: "Testing, launch, and handover",
        detail: "We test every trigger end to end, train your sales and support team on the shared inbox, and monitor delivery rates after launch.",
      },
    ],
    ctaHeading: "Turn WhatsApp into a reliable sales and support channel",
    ctaText:
      "Tell us how your team handles WhatsApp enquiries today, and we'll show you what an automated setup would look like for your business.",
    ctaLabel: "Book a free WhatsApp automation demo",
  },
];

export function getServiceBySlug(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((s) => s.slug === slug);
}

export function getServicesByPlatform(platform: PlatformSlug): ServiceCategory[] {
  return serviceCategories.filter((s) => s.platform === platform);
}

export function getPlatform(slug: PlatformSlug): Platform | undefined {
  return platforms.find((p) => p.slug === slug);
}

export function getPlatformProfile(slug: PlatformSlug): PlatformProfile {
  return platformProfiles[slug];
}

/**
 * Related services for a given service: same-platform siblings first, plus a small,
 * business-sensible cross-platform recommendation set (every platform implementation
 * benefits from automation/integration/a connected front-end — see
 * ai-optimization/reports/WORKSTREAM-04-RESULT.md Section 8 for the reasoning). Custom
 * Development services only link to their own siblings, since they already are the
 * "integration" layer other services point to.
 */
export function getRelatedServices(service: ServiceCategory): ServiceCategory[] {
  const siblings = getServicesByPlatform(service.platform).filter((s) => s.slug !== service.slug);

  if (service.platform === "custom-development") {
    return siblings;
  }

  const crossPlatformSlugs = ["ai-integration", "web-development"];
  const crossPlatform = crossPlatformSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is ServiceCategory => Boolean(s));

  return [...siblings, ...crossPlatform];
}
