import { FieldErrors, FieldValues } from "react-hook-form";

type ErrorMessageContainerProps<T extends FieldValues> = {
  errors: FieldErrors<T>;
};

export default function ErrorMessageContainer<T extends FieldValues>({
  errors,
}: ErrorMessageContainerProps<T>) {
  const errorEntries = Object.entries(errors);

  return (
    <section>
      {errorEntries.map(([field, error]) => {
        if (!error || !("message" in error)) return null;

        return <p key={field}>{String(error.message)}</p>;
      })}
    </section>
  );
}
