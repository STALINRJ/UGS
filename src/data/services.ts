export interface Service {
  title: string;
  desc: string;
  category: string;
}

export const services: Service[] = [
  {
    title: "Installation and commissioning",
    desc: "Setting up new and pre-owned CTP and prepress equipment, connecting it to your workflow and checking output before handover.",
    category: "Machine Installation",
  },
  {
    title: "Maintenance and annual contracts",
    desc: "Scheduled servicing that catches wear before it stops production, as one-off visits or an annual maintenance contract.",
    category: "Machine Service",
  },
  {
    title: "Troubleshooting and repair",
    desc: "Diagnosing imaging, mechanical and software faults on site, and repairing or replacing the parts that caused them.",
    category: "Machine Service",
  },
  {
    title: "Upgrades and modernisation",
    desc: "Updating software, components and workflow so an existing system keeps up with your current work.",
    category: "Technical Support",
  },
  {
    title: "Spares and consumables supply",
    desc: "Finding the right part or consumable for the equipment you run, and checking compatibility before you order.",
    category: "Spare Parts",
  },
];

/** Home: the four cards of the Stitch design. Each text stays within the length of the Stitch text.
    The Services page lists all five services in full. */
export const homeServices: Service[] = [
  {
    title: "Installation & Commissioning",
    desc: "Machine set-up, workflow and RIP integration, and output checks at handover.",
    category: "Machine Installation",
  },
  {
    title: "Maintenance & Repairs",
    desc: "Scheduled servicing, fault diagnosis, and part replacement, with annual contracts.",
    category: "Machine Service",
  },
  {
    title: "Spares Supply",
    desc: "Compatible pumps, brushes, filters, and heaters, matched to your machine before you order.",
    category: "Spare Parts",
  },
  {
    title: "System Modernisation",
    desc: "Practical upgrades for workflows, RIP stations, and existing plate lines to extend equipment life.",
    category: "Technical Support",
  },
];
