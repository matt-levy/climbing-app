import type { ReactNode } from "react";

export const formControlClassName =
  "w-full rounded-xl border border-stone-200 bg-white px-3.5 py-3 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

type FormFieldProps = {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
};

export default function FormField({ id, label, hint, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-stone-800">
        {label}
      </label>
      {children}
      {hint && <p id={`${id}-hint`} className="mt-2 text-xs leading-5 text-stone-500">{hint}</p>}
    </div>
  );
}
