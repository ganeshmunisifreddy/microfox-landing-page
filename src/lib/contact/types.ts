export type EnquiryField = 'name' | 'email' | 'company' | 'service' | 'message';

/** Raw values as the visitor typed them, used to re-fill the form after an error. */
export type EnquiryValues = Record<EnquiryField, string>;

export type Enquiry = {
  name: string;
  email: string;
  company?: string;
  service?: string;
  message: string;
};

export type FieldErrors = Partial<Record<EnquiryField, string>>;

export type ContactState =
  | { status: 'idle' }
  | { status: 'success'; name: string; email: string }
  | { status: 'invalid'; errors: FieldErrors; values: EnquiryValues }
  | { status: 'error'; values: EnquiryValues };
