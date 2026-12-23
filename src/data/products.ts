export type Category = "CTP" | "PROCESSOR" | "SPARE PARTS" | "CONSUMABLES" | "SOFTWARE";
export type Condition = "Brand New" | "Refurbished" | "Pre-owned";
export interface Spec { label: string; value: string }
export interface Product {
  /** Shown on the page. Also sets the web address, so changing it changes the link. */
  title: string;
  cat: Category;
  condition?: Condition;
  /** Photo ids from src/data/images.json. The first is the main photo. */
  images: string[];
  /** Add only specifications the owner has confirmed. */
  specs?: Spec[];
  /** The photos show separate parts that nobody has named yet. */
  unidentified?: boolean;
}

/* Order here is the order on the Products page. The build fails if a listing has
   no photo, a photo is missing, or two listings share a main photo. */
export const products: Product[] = [
  {
    title: "CRON CTP H Series",
    cat: "CTP",
    condition: "Brand New",
    images: ["cron-ctp-h-series"],
  },
  {
    title: "CRON CTP",
    cat: "CTP",
    condition: "Brand New",
    images: ["cron-ctp"],
  },
  {
    title: "Agfa Advantage N DL",
    cat: "CTP",
    condition: "Pre-owned",
    images: ["agfa-advantage-n-dl"],
  },
  {
    title: "Agfa Advantage N",
    cat: "CTP",
    condition: "Pre-owned",
    images: ["agfa-advantage-n"],
  },
  {
    title: "ECRM CTP",
    cat: "CTP",
    condition: "Pre-owned",
    images: ["ecrm-ctp"],
  },
  {
    title: "FUJIFILM CTP",
    cat: "CTP",
    condition: "Pre-owned",
    images: ["fujifilm-ctp"],
  },
  {
    title: "SCREEN CTP",
    cat: "CTP",
    condition: "Pre-owned",
    images: ["screen-ctp"],
  },
  {
    title: "Glunz & Jensen Offset Processor",
    cat: "PROCESSOR",
    images: ["glunz-jensen-offset-processor"],
  },
  {
    title: "Plate Processor",
    cat: "PROCESSOR",
    images: ["plate-processor"],
  },
  {
    title: "150 Micron Filter",
    cat: "SPARE PARTS",
    images: ["150-micron-filter"],
  },
  {
    title: "Pump 5520084085",
    cat: "SPARE PARTS",
    images: ["pump-5520084085"],
  },
  {
    title: "CAN LD Components",
    cat: "SPARE PARTS",
    images: ["can-ld-components-1", "can-ld-components-2"],
  },
  {
    title: "Ceramic Heater Tile",
    cat: "SPARE PARTS",
    images: ["ceramic-heater-tile"],
  },
  {
    title: "CTP Plate Processor Brush",
    cat: "SPARE PARTS",
    images: ["ctp-plate-processor-brush"],
  },
  {
    title: "Heater",
    cat: "SPARE PARTS",
    images: ["heater"],
  },
  {
    title: "IWAKI KBR-3XAU3M Bellows Pump",
    cat: "SPARE PARTS",
    images: ["iwaki-kbr-3xau3m-bellows-pump"],
  },
  {
    title: "Processor Drive Components",
    cat: "SPARE PARTS",
    images: ["processor-drive-components-1", "processor-drive-components-2"],
  },
  {
    title: "Snap Clips",
    cat: "SPARE PARTS",
    images: ["snap-clips"],
  },
  {
    title: "Spinner",
    cat: "SPARE PARTS",
    images: ["spinner"],
  },
  {
    title: "Vacuum Pump",
    cat: "SPARE PARTS",
    images: ["vacuum-pump"],
  },
  {
    title: "Additional Processor Spares",
    cat: "SPARE PARTS",
    images: ["processor-spare-13", "processor-spare-01", "processor-spare-02", "processor-spare-03", "processor-spare-04", "processor-spare-05", "processor-spare-06", "processor-spare-07", "processor-spare-08", "processor-spare-09", "processor-spare-10", "processor-spare-11", "processor-spare-12"],
    unidentified: true,
  },
  {
    title: "Offset Blanket",
    cat: "CONSUMABLES",
    images: ["offset-blanket"],
  },
  {
    title: "RIP Station",
    cat: "SOFTWARE",
    images: ["rip-station"],
  },
];

export const categoryLabels: Record<Category, string> = {
  CTP: "CTP machine",
  PROCESSOR: "Plate processor",
  "SPARE PARTS": "Spare part",
  CONSUMABLES: "Consumable",
  SOFTWARE: "Software",
};
