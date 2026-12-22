import { ReactNode } from "react";

type Props = {
  label: string;
  htmlFor?: string;
  error?: string; // message to show (only passed when the field is touched)
  children: ReactNode; // the input / select / radio group
  full?: boolean; // span both grid columns
};

// Label + input + error text
export default function FormField({ label, htmlFor, error, children, full }: Props) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
