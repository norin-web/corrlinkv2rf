export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalDocument {
  title: string;
  summary: string;
  sections: LegalSection[];
  contactNote: string;
}

export const privacyDoc: LegalDocument = {
  title: "Privacy Policy",
  summary:
    "The full Privacy Policy for CorrLink is being finalized and will be published on this page prior to App Store release.",
  sections: [
    {
      heading: "Document availability",
      body: [
        "The complete Privacy Policy will appear here in full once finalized by the operator.",
      ],
    },
  ],
  contactNote: "For privacy questions before publication, email",
};

export const termsDoc: LegalDocument = {
  title: "Terms of Use",
  summary:
    "The full Terms of Use for CorrLink is being finalized and will be published on this page prior to App Store release.",
  sections: [
    {
      heading: "Document availability",
      body: [
        "The complete Terms of Use will appear here in full once finalized by the operator.",
      ],
    },
  ],
  contactNote: "For questions regarding terms before publication, email",
};
