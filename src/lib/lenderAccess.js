// How a patient gets each lender's financing, which decides what its button says.
// direct: the patient can apply online themselves.
// find_provider: only offered by enrolled providers; the link is the lender's provider search.
// ask_provider: only offered by enrolled providers, and the lender has no public provider search.
// hospital: offered through a hospital's billing office.
export const LENDER_ACCESS = {
  carecredit: "direct",
  prosper: "direct",
  lendingclub: "direct",
  cherry: "find_provider",
  sunbit: "find_provider",
  patientfi: "find_provider",
  alphaeon: "find_provider",
  scratchpay: "find_provider",
  greensky: "ask_provider",
  accessone: "hospital",
  payzen: "hospital",
  carepayment: "hospital",
};

export const CTA_LABEL = {
  direct: "Check your rate",
  find_provider: "Find a provider",
  ask_provider: "Ask your provider",
  hospital: "How to enroll",
};

export const accessFor = (id) => LENDER_ACCESS[id] || "direct";
export const ctaLabelFor = (id) => CTA_LABEL[accessFor(id)];
