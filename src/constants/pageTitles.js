import { SERVICE_CATALOG_BY_SLUG } from "@/constants/servicePlansBySlug";

export const APP_TITLE_SUFFIX = "Tizzy Partners";

/** Static route titles — edit here to manage browser tab titles. */
export const PAGE_TITLES = {
  "/": "Home",
  "/dashboard": "Dashboard",
  "/customers": "Customers",
  "/customers/create-customer": "Add New Customer",
  "/customers/edit-customer": "Edit Customer",
  "/customers/customer-details": "Customer Details",
  "/support": "Support",
  "/support/create-new-ticket": "Create New Ticket",
  "/support/ticket-details": "Ticket Details",
  "/subscriptions": "Subscriptions",
  "/subscriptions/all-subscription": "All Subscriptions",
  "/subscriptions/domain-history": "Domain History",
  "/subscriptions/subscriptions-details": "Subscription Details",
  "/invoice": "Invoices",
  "/renewals": "Renewals",
  "/credit-notes": "Credit Notes",
  "/reports": "Reports",
  "/reports/[slug]": "Report Details",
  "/transactions": "Transactions",
  "/transactions/[transactionDetails]": "Transaction Details",
  "/order-details": "Order Details",
  "/plan-details": "Plan Details",
  "/my-account": "My Account",
  "/help-center": "Help Center",
  "/bank-detail": "Bank Details",
  "/user-detail": "User Detail",
  "/billing-credit": "Billing & Credits",
  "/verify-aadhar": "Verify Aadhar",
  "/user-management": "User Management",
  "/draft-po": "Draft PO",
  "/notifications-settings": "Notification Settings",
  "/my-cart": "My Cart",
  "/order-summary": "Order Summary",
  "/order-complete": "Order Complete",
  "/partner-approval-request": "Partner Approval Request",
  "/auth/login": "Login",
  "/auth/signup": "Sign Up",
  "/auth/otp-verification": "OTP Verification",
  "/verify-otp": "Verify OTP",
  "/services/[slug]": "Services",
};

const formatSlugTitle = (slug) =>
  String(slug)
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

/**
 * Resolve page title from Next.js router pathname + query.
 * @param {string} pathname
 * @param {Record<string, string | string[] | undefined>} [query]
 * @returns {string}
 */
export const getPageTitle = (pathname, query = {}) => {
  const slug = typeof query?.slug === "string" ? query.slug : "";

  if (pathname === "/services/[slug]" && slug) {
    return SERVICE_CATALOG_BY_SLUG[slug]?.pageTitle || formatSlugTitle(slug);
  }

  if (pathname === "/reports/[slug]" && slug) {
    return formatSlugTitle(slug);
  }

  return PAGE_TITLES[pathname] || APP_TITLE_SUFFIX;
};

/**
 * Full document title shown in the browser tab.
 * @param {string} pathname
 * @param {Record<string, string | string[] | undefined>} [query]
 * @returns {string}
 */
export const getPageDocumentTitle = (pathname, query = {}) => {
  const pageTitle = getPageTitle(pathname, query);
  if (pageTitle === APP_TITLE_SUFFIX) return APP_TITLE_SUFFIX;
  return `${pageTitle} | ${APP_TITLE_SUFFIX}`;
};
