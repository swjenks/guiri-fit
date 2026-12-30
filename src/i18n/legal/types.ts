export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalPageContent = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lastUpdated: string;
  lawyerBanner: string;
  intro?: string[];
  sections: LegalSection[];
};

export type ClientFormsIndexContent = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string[];
  lawyerBanner: string;
  intakePdf: {
    href: string;
    title: string;
    description: string;
    openLabel: string;
  };
};

export type PrintFormField =
  | { kind: "text"; label: string; wide?: boolean }
  | {
      kind: "textRow2";
      left: { label: string };
      right: { label: string };
    }
  | { kind: "spacer" }
  | { kind: "pageBreak" }
  | { kind: "checkbox"; label: string }
  | { kind: "multiline"; label: string; fillRemainder?: boolean }
  | { kind: "paragraph"; text: string }
  | { kind: "heading"; text: string };

export type PrintFormContent = {
  metaTitle: string;
  title: string;
  subtitle?: string;
  lawyerBanner: string;
  instructions: string;
  fields: PrintFormField[];
  signatureBlock: {
    clientLabel: string;
    dateLabel: string;
    trainerLabel: string;
  };
};