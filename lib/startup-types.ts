export interface AuthorProfile {
  _id: string;
  name?: string | null;
  username?: string | null;
  image?: string | null;
  bio?: string | null;
}

export interface StartupSummary {
  _id: string;
  _createdAt: string;
  title?: string | null;
  description?: string | null;
  category?: string | null;
  image?: string | null;
  views?: number | null;
  author?: AuthorProfile | null;
  demo?: boolean;
}

export interface StartupDetails extends StartupSummary {
  pitch?: string | null;
}

export interface PitchActionState {
  status: "INITIAL" | "SUCCESS" | "ERROR";
  error: string;
  _id?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}
