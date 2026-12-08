const BASES = ["E", "N", "T", "P"];

const DICHOTOMIES = [
  { code: "E", label: "E", names: ["Extroversion", "Introversion"] },
  { code: "N", label: "N", names: ["Intuitive", "Sensing"] },
  { code: "T", label: "T", names: ["Logical", "Ethical"] },
  { code: "P", label: "p / j", names: ["Irrational", "Rational"] },

  { code: "EN", label: "EN", names: ["Carefree", "Farsighted"] },
  { code: "ET", label: "ET", names: ["Yielding", "Obstinate"] },
  { code: "EP", label: "Ep", names: ["Static", "Dynamic"] },
  { code: "NT", label: "NT", names: ["Democratic", "Aristocratic"] },
  { code: "NP", label: "Np", names: ["Tactical", "Strategic"] },
  { code: "TP", label: "Tp", names: ["Constructivist", "Emotivist"] },

  { code: "ENT", label: "ENT", names: ["Positivist", "Negativist"] },
  { code: "ENP", label: "ENp", names: ["Judicious", "Decisive"] },
  { code: "ETP", label: "ETp", names: ["Subjectivist", "Objectivist"] },
  { code: "NTP", label: "NTp", names: ["Process", "Result"] },
  { code: "ENTP", label: "ENTp", names: ["Asking", "Declaring"] }
];

// Bit order: E, N, T, P
// 0 = first pole
// 1 = second pole

const TYPES = [
  { name: "ILE", bits: [0,0,0,0] },
  { name: "SEI", bits: [1,1,1,0] },
  { name: "LII", bits: [1,0,0,1] },
  { name: "ESE", bits: [0,1,1,1] },

  { name: "EIE", bits: [0,0,1,1] },
  { name: "LSI", bits: [1,1,0,1] },
  { name: "IEI", bits: [1,0,1,0] },
  { name: "SLE", bits: [0,1,0,0] },

  { name: "SEE", bits: [0,1,1,0] },
  { name: "ILI", bits: [1,0,0,0] },
  { name: "ESI", bits: [1,1,1,1] },
  { name: "LIE", bits: [0,0,0,1] },

  { name: "LSE", bits: [0,1,0,1] },
  { name: "EII", bits: [1,0,1,1] },
  { name: "SLI", bits: [1,1,0,0] },
  { name: "IEE", bits: [0,0,1,0] }
];