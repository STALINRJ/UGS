import { createContext, useContext, useState, type ReactNode } from "react";
import { navigate } from "./router";

export interface EnquiryForm {
  category: string;
  /** Set by an Enquire button. Kept apart from `reference`, so it never replaces typed text. */
  linkedProduct: string;
  /** Typed by the visitor. */
  reference: string;
  name: string;
  /** A phone number or an email address. */
  contact: string;
  company: string;
  message: string;
}

const empty: EnquiryForm = {
  category: "", linkedProduct: "", reference: "", name: "", contact: "", company: "", message: "",
};

const PART_HELP = "Machine make and model:\nNumber printed on the part:\nWhere it sits on the machine:";

interface EnquiryContextValue {
  form: EnquiryForm;
  reset: () => void;
  update: (changes: Partial<EnquiryForm>) => void;
  start: (category: string, linkedProduct?: string) => void;
  startPartHelp: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [form, setForm] = useState(empty);
  const update = (changes: Partial<EnquiryForm>) => setForm((current) => ({ ...current, ...changes }));

  const reset = () => setForm(empty);

  /** Replaces the topic and linked product. Everything the visitor typed is kept.
      An untouched part-help template is not typed text, so it is swapped freely. */
  const open = (category: string, linkedProduct: string, template: string) => {
    setForm((current) => ({
      ...current,
      category,
      linkedProduct,
      message: !current.message.trim() || current.message === PART_HELP ? template : current.message,
    }));
    navigate("/contact", { toTop: true });
  };
  const start = (category: string, linkedProduct = "") => open(category, linkedProduct, "");
  const startPartHelp = () => open("Spare Parts", "", PART_HELP);

  return <EnquiryContext.Provider value={{ form, reset, update, start, startPartHelp }}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return value;
}
