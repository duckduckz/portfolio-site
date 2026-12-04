export interface ContactMessage {
    readonly name: string;

    readonly email: string;

    readonly message: string;
}

export type ContactField = keyof ContactMessage;

export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactSubmissionResult =
    | {
          readonly ok: true;
      }
    | {
          readonly ok: false;
          readonly message: string;
      };

export type ContactSubmissionState =
    | {
          readonly status: 'idle' | 'sending';
      }
    | {
          readonly status: 'success' | 'error';
          readonly message: string;
      };
