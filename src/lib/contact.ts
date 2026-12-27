export type ContactFields = {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  honey: string;
};

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "message", string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function readContactFields(formData: FormData): ContactFields {
  return {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    company: String(formData.get("company") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
    honey: String(formData.get("company_website") ?? "").trim(),
  };
}

export function validateContactFields(
  fields: ContactFields,
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  if (fields.name.length < 2 || fields.name.length > 80) {
    errors.name = "Enter your name.";
  }

  if (!EMAIL_PATTERN.test(fields.email) || fields.email.length > 120) {
    errors.email = "Enter a valid email address.";
  }

  if (fields.message.length < 10 || fields.message.length > 2000) {
    errors.message = "Write a short message with at least 10 characters.";
  }

  return errors;
}
