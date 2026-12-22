import { createContext, useContext, useState, type ReactNode } from "react";
import { navigate } from "./router";

export interface EnquiryForm {
  category: string;
  /** Set by an "Enquire about this product" button. */
  linkedProduct: string;
  /** Typed by the visitor. */
  reference: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

const empty: EnquiryForm = {
  category: "", linkedProduct: "", reference: "", name: "", email: "", phone: "", company: "", message: "",
};

interface EnquiryContextValue {
  form: EnquiryForm;
  update: (changes: Partial<EnquiryForm>) => void;
  start: (category: string, linkedProduct?: string) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [form, setForm] = useState(empty);
  const update = (changes: Partial<EnquiryForm>) => setForm((current) => ({ ...current, ...changes }));

  /** Replaces the topic and linked product. A general or service enquiry clears an old product.
      Everything the visitor typed is kept. */
  const start = (category: string, linkedProduct = "") => {
    update({ category, linkedProduct });
    navigate("/contact", { toTop: true });
  };

  return <EnquiryContext.Provider value={{ form, update, start }}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return value;
}
