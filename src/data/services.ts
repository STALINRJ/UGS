import type { Figure } from "../halftone/figures";

export interface Service {
  title: string;
  desc: string;
  category: string;
  figure: Figure;
}

export const services: Service[] = [
  {
    title: "Installation and commissioning",
    desc: "Setting up new and pre-owned CTP and prepress equipment, connecting it to your workflow and checking output before handover.",
    category: "Machine Installation",
    figure: "platesetter",
  },
  {
    title: "Maintenance and annual contracts",
    desc: "Scheduled servicing that catches wear before it stops production, as one-off visits or an annual maintenance contract.",
    category: "Machine Service",
    figure: "roller",
  },
  {
    title: "Troubleshooting and repair",
    desc: "Diagnosing imaging, mechanical and software faults on site, and repairing or replacing the parts that caused them.",
    category: "Machine Service",
    figure: "signal",
  },
  {
    title: "Upgrades and modernisation",
    desc: "Updating software, components and workflow so an existing system keeps up with your current work.",
    category: "Technical Support",
    figure: "screen",
  },
  {
    title: "Spares and consumables supply",
    desc: "Finding the right part or consumable for the equipment you run, and checking compatibility before you order.",
    category: "Spare Parts",
    figure: "gear",
  },
];
