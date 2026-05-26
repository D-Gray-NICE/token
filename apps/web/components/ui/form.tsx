// components
import ErrorMessageContainer from "./error-message-container";

// functions
import { cn } from "@/lib/utils/cn";
import { FieldValues, SubmitHandler, UseFormReturn } from "react-hook-form";

type FormProps<T extends FieldValues> = {
  form: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
  children: React.ReactNode;
  className?: string;
};

export default function Form<T extends FieldValues>({
  form,
  onSubmit,
  children,
  className,
}: FormProps<T>) {
  return (
    <>
      <ErrorMessageContainer errors={form.formState.errors} />

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn("", className)}
      >
        {children}
      </form>
    </>
  );
}
