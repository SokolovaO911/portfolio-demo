export const MESSAGE_MAX = 1000;

export type ContactErrors = { name?: string; email?: string; message?: string };

export function validateContact(input: {
  name: string;
  email: string;
  message: string;
}): ContactErrors {
  const errors: ContactErrors = {};
  if (!input.name) errors.name = "Enter your name.";
  if (!input.email) errors.email = "Enter your e-mail address.";
  else if (!/^\S+@\S+\.\S+$/.test(input.email))
    errors.email = "Enter an e-mail address in the correct format, like name@example.com.";
  if (!input.message) errors.message = "Enter your message.";
  else if (input.message.length > MESSAGE_MAX)
    errors.message = `Your message must be no longer than ${MESSAGE_MAX} characters.`;
  return errors;
}
