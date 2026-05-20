import { FieldErrors, FieldValues } from "react-hook-form";
import H1 from "./H1";

type ErrorMessageContainerProps<T extends FieldValues> = {
  errors: FieldErrors<T>;
};

export default function ErrorMessageContainer<T extends FieldValues>({
  errors,
}: ErrorMessageContainerProps<T>) {
  const errorEntries = Object.entries(errors);

  if (errorEntries.length === 0) return null;

  return (
    <section className="border-2 border-red-400 bg-red-100 text-red-700 w-full p-3 rounded-md">
      <H1>Errors:</H1>

      {errorEntries.map(([field, error]) => {
        if (!error || !("message" in error)) return null;

        return <p key={field}>• {String(error.message)}</p>;
      })}
    </section>
  );
}
