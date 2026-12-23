export const GROUPS = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];
// For the Learn section only. The server does the real matching.
export const GIVE = {
  "O-": GROUPS, "O+": ["O+", "A+", "B+", "AB+"], "A-": ["A-", "A+", "AB-", "AB+"], "A+": ["A+", "AB+"],
  "B-": ["B-", "B+", "AB-", "AB+"], "B+": ["B+", "AB+"], "AB-": ["AB-", "AB+"], "AB+": ["AB+"],
};
export const MYTHS = [
  ["Giving blood makes you weak.", "Your body replaces the fluid in about a day and the red cells in a few weeks."],
  ["It takes hours.", "The donation itself takes about 10 minutes. Registration and rest take the rest."],
  ["You can’t donate if you’re vegetarian.", "Diet doesn’t matter. A quick haemoglobin check decides if you can give that day."],
  ["One donation helps one person.", "Each donation is split into parts and can help up to three patients."],
];
