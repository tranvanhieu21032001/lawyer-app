
export function validateRequired(value: string, fieldName?: string): string | null {
  if (!value || value.trim() === "") {
    return fieldName ? `${fieldName} is required.` : "This field is required.";
  }
  return null;
}

export function validateEmail(email: string, required = true): string | null {
  const trimmed = email.trim();
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  if (required && !trimmed) {
    return "Email is required.";
  }
  if (trimmed && !emailRegex.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  return null;
}


export function validatePassword(
  password: string,
  required = true,
  type: string = "Password"
): string | null {
  const trimmed = password.trim();

  if (required && !trimmed) {
    return `${type} is required.`;
  }

  if (trimmed && trimmed.length < 6) {
    return `${type} must be at least 6 characters.`;
  }

  return null;
}

export function validateConfirmPassword(confirm: string, newPassword: string): string | null {
  const trimmedConfirm = confirm.trim();
  const trimmedNew = newPassword.trim();

  if (!trimmedConfirm) {
    return "Please confirm your new password.";
  }

  if (trimmedConfirm !== trimmedNew) {
    return "Passwords do not match.";
  }

  return null;
}

export function validatePhone(phone: string): string | null {
  const trimmed = phone.trim();
  const phoneRegex = /^[0-9]+$/;

  if (trimmed && !phoneRegex.test(trimmed)) {
    return "Phone number must contain only digits.";
  }

  if (trimmed && (trimmed.length < 10 || trimmed.length > 15)) {
    return "Phone number must be between 10 and 15 digits.";
  }

  return null;
}
