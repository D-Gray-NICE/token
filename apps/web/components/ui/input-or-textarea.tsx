import { cn } from "@/lib/utils/cn";
import { forwardRef, Ref, useId } from "react";

type CommonProps = {
  element?: "input" | "textarea";
  label?: string;
  rows?: number;
  error?: boolean;
  className?: string;
};

type InputProps = CommonProps & React.InputHTMLAttributes<HTMLInputElement>;

type TextareaProps = CommonProps &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const baseStyles =
  "border border-slate-200 bg-white rounded-sm p-2 focus:outline-none focus:ring-2 focus:ring-blue-400";

const InputOrTextarea = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  InputProps | TextareaProps
>(({ element = "input", label, rows, error, className, id, ...props }, ref) => {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorRing = error ? "ring-2 ring-red-400" : "";

  return (
    <div className="flex w-full flex-col space-y-1 my-1">
      {label && <label htmlFor={fieldId}>{label}:</label>}

      {element === "textarea" ? (
        <textarea
          id={fieldId}
          ref={ref as Ref<HTMLTextAreaElement>}
          rows={rows}
          className={cn(baseStyles, errorRing, className)}
          spellCheck={false}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={fieldId}
          ref={ref as Ref<HTMLInputElement>}
          className={cn(baseStyles, errorRing, className)}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
    </div>
  );
});

InputOrTextarea.displayName = "InputOrTextarea";

export default InputOrTextarea;
