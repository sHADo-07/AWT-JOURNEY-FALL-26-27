// All validation rules for the Transport Pass form (no JSX here).

export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export const ROUTES = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
export const SLOTS = ["7:00 AM", "8:30 AM", "10:00 AM"];
export const FEE_PER_MONTH = 1500;

export const emptyValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

// Regular expressions for each rule
const NAME_REGEX = /^[A-Za-z ]+$/; // letters and spaces only
const ID_REGEX = /^\d{2}-\d{5}-\d$/; // e.g. 23-51234-1
const EMAIL_REGEX = /^[^\s@]+@student\.aiub\.edu$/; // must end with @student.aiub.edu
const MOBILE_REGEX = /^01[3-9]\d{8}$/; // 11 digits, starts with 013-019

// Returns an object of error messages. A field with no error is not in the object.
export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const name = values.fullName.trim();
  if (name.length < 3 || !NAME_REGEX.test(name)) {
    errors.fullName = "Enter your full name (letters only)";
  }

  if (!ID_REGEX.test(values.studentId.trim())) {
    errors.studentId = "ID must look like 23-51234-1";
  }

  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Use your AIUB student email";
  }

  if (!MOBILE_REGEX.test(values.mobile.trim())) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  if (!ROUTES.includes(values.route)) {
    errors.route = "Select a route";
  }

  if (!SLOTS.includes(values.slot)) {
    errors.slot = "Choose a pickup slot";
  }

  const months = Number(values.months);
  if (values.months.trim() === "" || !Number.isInteger(months) || months < 1 || months > 6) {
    errors.months = "Months must be 1 to 6";
  }

  const pw = values.password;
  if (pw.length < 8 || !/[A-Z]/.test(pw) || !/\d/.test(pw)) {
    errors.password = "Weak password";
  }

  if (values.confirmPassword === "" || values.confirmPassword !== pw) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}

// Password strength score 0-3: one point each for length 8+, an uppercase letter, a digit.
export function passwordScore(pw: string): number {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  return score;
}
