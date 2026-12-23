export interface Service {
  id: string;
  title: string;
  desc: string;
  /** Short text for the cards on Home. */
  short?: string;
  /** Shown on the Services page when there is something to look at. */
  link?: { label: string; href: string };
}

export const services: Service[] = [
  {
    id: "annual",
    title: "Annual service contracts",
    desc: "Scheduled servicing that catches wear before it stops production. We agree the machines and the visits with you, then look after them through the year. One-off servicing is fine too.",
    short: "Scheduled visits through the year that catch wear before it stops production.",
  },
  {
    id: "repair",
    title: "Troubleshooting and repair",
    desc: "Diagnosing imaging, mechanical and software faults on site, and repairing or replacing the parts that caused them.",
    short: "Imaging, mechanical and software faults found on site and put right.",
  },
  {
    id: "installation",
    title: "Installation and commissioning",
    desc: "Setting up new and pre-owned CTP and prepress equipment, connecting it to your workflow and checking output before handover.",
    short: "New and pre-owned machines set up, connected and checked before handover.",
  },
  {
    id: "upgrades",
    title: "Upgrades and modernisation",
    desc: "Updating software, components and workflow so an existing system keeps up with your current work.",
    short: "Software, parts and workflow updated so your system stays useful for longer.",
  },
  {
    id: "spares",
    title: "Spares and consumables",
    desc: "Finding the right part or consumable for the equipment you run, and checking compatibility before you order. If you don’t know the part’s name, a photo is enough to start.",
    link: { label: "See spare parts", href: "/products?category=spare-parts" },
  },
  {
    id: "machines",
    title: "Buying and selling machines",
    desc: "New CRON platesetters and pre-owned machines from other makers. Tell us what you want to buy, or what you have to sell.",
    link: { label: "See machines", href: "/products?category=machines" },
  },
];
export const homeServices = services.filter((service) => service.short);
