import { groupPath } from "./catalogue";

/** The four steps of a plate line, with what UGS lists for each. Links go to real listings only. */
export const line = [
  {
    title: "RIP and workflow",
    text: "Software turns the print job into the fine dots a plate can hold.",
    links: [{ label: "RIP Station", href: "/products/rip-station" }],
  },
  {
    title: "CTP platesetter",
    text: "A laser writes those dots straight onto an aluminium plate.",
    photo: "cron-ctp-h-series",
    links: [
      { label: "CTP machines", href: groupPath("ctp") },
      { label: "Laser parts", href: "/products/can-ld-components" },
    ],
  },
  {
    title: "Plate processor",
    text: "The plate is developed, washed and finished, ready for the press.",
    photo: "glunz-jensen-offset-processor",
    links: [
      { label: "Processors", href: groupPath("processors") },
      { label: "Brushes", href: "/products/ctp-plate-processor-brush" },
      { label: "Pumps", href: "/products/iwaki-kbr-3xau3m-bellows-pump" },
      { label: "Heaters", href: "/products/heater" },
    ],
  },
  {
    title: "On the press",
    text: "The plate passes ink to a rubber blanket, and the blanket prints the sheet.",
    photo: "offset-blanket",
    links: [{ label: "Offset blankets", href: "/products/offset-blanket" }],
  },
];
