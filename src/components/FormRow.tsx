import type { ReactNode } from "react";

type FormRowProps = {
  label: string;
  htmlFor?: string;
  error?: string;
  children: ReactNode;
};

export function FormRow({ label, htmlFor, error, children }: FormRowProps) {
  return (
    <div className="mb-4 flex flex-col gap-1">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  );
}
