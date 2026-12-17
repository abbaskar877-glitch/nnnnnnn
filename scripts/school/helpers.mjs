export const mcq = (question, options, answer, explanation) => ({
  type: "mcq",
  question,
  options,
  answer,
  explanation,
});

export const tf = (question, answer, explanation) => ({
  type: "truefalse",
  question,
  answer,
  explanation,
});

export const v = (en, ar, pron) => ({ en, ar, pron });

export const ex = (en, ar, note = "") => (note ? { en, ar, note } : { en, ar });
