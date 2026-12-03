/**
 * Delivered projects, as provided by BridgeOne. Only verified facts are listed
 * (project name and live domain) — no descriptions or results are implied.
 */
export interface WebProject {
  domain: string;
  url: string;
}

export interface AppProject {
  name: string;
  /** Internal product page, when one exists. */
  href?: string;
}

export const WEB_PROJECTS: WebProject[] = [
  { domain: "pantoabd.com", url: "https://pantoabd.com" },
  { domain: "mohsgroupbd.com", url: "https://mohsgroupbd.com" },
  { domain: "marinozzgroup.com", url: "https://marinozzgroup.com" },
  { domain: "marinersgroup.com.bd", url: "https://marinersgroup.com.bd" },
  { domain: "sukherhat.com", url: "https://sukherhat.com" },
  { domain: "shomoybhela.com", url: "https://shomoybhela.com" },
  { domain: "mobc.club", url: "https://mobc.club" },
];

export const APP_PROJECTS: AppProject[] = [
  { name: "Biniyog Club", href: "/products/biniyog-club" },
  { name: "OnDeen" },
];
