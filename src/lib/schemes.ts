export type EligibilityField = {
  key: string;
  label: string;
  type: "number" | "text" | "select";
  options?: string[];
  placeholder?: string;
};

export type Scheme = {
  id: string;
  name: string;
  category: "education" | "health" | "industrial";
  description: string;
  link: string;
  fields: EligibilityField[];
  check: (v: Record<string, string>) => { eligible: boolean; reasons: string[] };
};

const num = (v: string) => Number(v || 0);

export const schemes: Scheme[] = [
  // ---------------- EDUCATION ----------------
  {
    id: "cm-honhar-undergrad",
    name: "CM Honhar Undergraduate Scholarship Program",
    category: "education",
    description: "Full undergraduate scholarship for talented students of Punjab from low-income families.",
    link: "https://pesrp.edu.pk/cm-punjab-honhar-scholarship-program",
    fields: [
      { key: "domicile", label: "Domicile of Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "income", label: "Monthly Family Income (PKR)", type: "number" },
      { key: "marks", label: "HSSC / Equivalent Marks (%)", type: "number" },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Must hold Punjab domicile");
      if (num(v.income) > 80000) r.push("Family income must be ≤ PKR 80,000/month");
      if (num(v.marks) < 70) r.push("Required minimum 70% in HSSC");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "honhar-phase-2",
    name: "Honhar Scholarship Phase II",
    category: "education",
    description: "Continuation scholarship for meritorious students enrolled in public sector universities.",
    link: "https://hed.punjab.gov.pk/honhar_scholarship",
    fields: [
      { key: "domicile", label: "Domicile of Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "income", label: "Monthly Family Income (PKR)", type: "number" },
      { key: "cgpa", label: "Current CGPA (out of 4)", type: "number" },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Must hold Punjab domicile");
      if (num(v.income) > 75000) r.push("Family income must be ≤ PKR 75,000/month");
      if (Number(v.cgpa) < 3.0) r.push("Minimum CGPA 3.0 required");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "merit-scholarship",
    name: "Merit Based Scholarship Program",
    category: "education",
    description: "Awarded to top position holders in intermediate and graduate exams across Punjab.",
    link: "https://pesrp.edu.pk/",
    fields: [
      { key: "domicile", label: "Domicile of Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "marks", label: "Marks Obtained (%)", type: "number" },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Must hold Punjab domicile");
      if (num(v.marks) < 80) r.push("Minimum 80% marks required for merit");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "insaf-female-card",
    name: "Insaf Female Education Card",
    category: "education",
    description: "Monthly stipend for female students from underdeveloped districts of Punjab.",
    link: "https://www.pndpunjab.gov.pk/insaf_education_card",
    fields: [
      { key: "gender", label: "Gender", type: "select", options: ["Female", "Male"] },
      { key: "domicile", label: "Domicile of Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "income", label: "Monthly Family Income (PKR)", type: "number" },
      { key: "enrolled", label: "Currently Enrolled in Govt. Institution?", type: "select", options: ["Yes", "No"] },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.gender !== "Female") r.push("Only female students eligible");
      if (v.domicile !== "Yes") r.push("Must hold Punjab domicile");
      if (num(v.income) > 50000) r.push("Family income must be ≤ PKR 50,000/month");
      if (v.enrolled !== "Yes") r.push("Must be enrolled in a government institution");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "cm-laptop-scheme",
    name: "CM Punjab Laptop Scheme",
    category: "education",
    description: "Free laptops for high-achieving students in public sector universities and colleges.",
    link: "https://pmyp.gov.pk/laptop-scheme/",
    fields: [
      { key: "domicile", label: "Domicile of Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "cgpa", label: "Current CGPA (out of 4)", type: "number" },
      { key: "institution", label: "Institution Type", type: "select", options: ["Public", "Private"] },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Must hold Punjab domicile");
      if (Number(v.cgpa) < 3.0) r.push("Minimum CGPA 3.0 required");
      if (v.institution !== "Public") r.push("Must be enrolled in a public institution");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "cm-free-wifi",
    name: "CM Punjab Free Wi-Fi Program",
    category: "education",
    description: "Free public Wi-Fi access at universities, hospitals, parks and public spaces of Punjab.",
    link: "https://pitb.gov.pk/free_wifi",
    fields: [
      { key: "domicile", label: "Resident of Punjab?", type: "select", options: ["Yes", "No"] },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Service available only to Punjab residents");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "cm-ebike",
    name: "CM Punjab Free E-Bike Scheme",
    category: "education",
    description: "Free / subsidised electric bikes for students of higher education institutions in Punjab.",
    link: "https://bok.punjab.gov.pk/ebike",
    fields: [
      { key: "domicile", label: "Domicile of Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "student", label: "Currently a student?", type: "select", options: ["Yes", "No"] },
      { key: "age", label: "Age", type: "number" },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Must hold Punjab domicile");
      if (v.student !== "Yes") r.push("Must be a registered student");
      const a = num(v.age);
      if (a < 18 || a > 35) r.push("Age must be between 18 and 35");
      return { eligible: r.length === 0, reasons: r };
    },
  },

  // ---------------- HEALTH ----------------
  {
    id: "sehat-card",
    name: "Sehat Sahulat Card",
    category: "health",
    description: "Free in-patient health treatment up to PKR 1 million per family per year.",
    link: "https://www.sehatcard.com/",
    fields: [
      { key: "domicile", label: "Resident of Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "cnic", label: "Valid CNIC?", type: "select", options: ["Yes", "No"] },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Must be a resident of Punjab");
      if (v.cnic !== "Yes") r.push("A valid CNIC is required");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "universal-health-insurance",
    name: "Universal Health Insurance",
    category: "health",
    description: "Government-funded health insurance covering all citizens of Punjab.",
    link: "https://pshealthpunjab.gov.pk/",
    fields: [
      { key: "domicile", label: "Domicile of Punjab?", type: "select", options: ["Yes", "No"] },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Must hold Punjab domicile");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "aaghosh-program",
    name: "Aaghosh Program",
    category: "health",
    description: "Conditional cash transfer for pregnant & lactating mothers and children under two.",
    link: "https://pshealthpunjab.gov.pk/aaghosh",
    fields: [
      { key: "gender", label: "Gender", type: "select", options: ["Female", "Male"] },
      { key: "status", label: "Status", type: "select", options: ["Pregnant", "Lactating Mother", "None"] },
      { key: "income", label: "Monthly Family Income (PKR)", type: "number" },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.gender !== "Female") r.push("Program available for women only");
      if (v.status === "None") r.push("Must be pregnant or a lactating mother");
      if (num(v.income) > 50000) r.push("Family income must be ≤ PKR 50,000/month");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "deceased-transport",
    name: "Deceased Transportation Service",
    category: "health",
    description: "Free transportation of deceased persons across Punjab via Rescue 1122 / health dept.",
    link: "https://rescue.gov.pk/",
    fields: [
      { key: "domicile", label: "Resident of Punjab?", type: "select", options: ["Yes", "No"] },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Service available within Punjab");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "suthra-punjab",
    name: "Suthra Punjab Program",
    category: "health",
    description: "Province-wide cleanliness & sanitation initiative providing door-to-door waste collection.",
    link: "https://lgcd.punjab.gov.pk/suthra_punjab",
    fields: [
      { key: "domicile", label: "Resident of Punjab?", type: "select", options: ["Yes", "No"] },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Available only in Punjab");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "cm-cancer-treatment",
    name: "CM Punjab Cancer Treatment Initiative",
    category: "health",
    description: "Free cancer screening, diagnosis and treatment at empanelled hospitals across Punjab.",
    link: "https://pshealthpunjab.gov.pk/cancer-initiative",
    fields: [
      { key: "domicile", label: "Domicile of Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "diagnosed", label: "Diagnosed / Suspected Cancer?", type: "select", options: ["Yes", "No"] },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Must hold Punjab domicile");
      if (v.diagnosed !== "Yes") r.push("Must have a confirmed or suspected diagnosis");
      return { eligible: r.length === 0, reasons: r };
    },
  },

  // ---------------- INDUSTRIAL ----------------
  {
    id: "sme-developer",
    name: "SME Developer Program",
    category: "industrial",
    description: "Capacity building, financing and market access for small & medium enterprises in Punjab.",
    link: "https://smeda.org/",
    fields: [
      { key: "domicile", label: "Business registered in Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "employees", label: "Number of Employees", type: "number" },
      { key: "turnover", label: "Annual Turnover (PKR Million)", type: "number" },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Business must be registered in Punjab");
      if (num(v.employees) > 250) r.push("SME limit: ≤ 250 employees");
      if (num(v.turnover) > 800) r.push("Annual turnover must be ≤ PKR 800 million");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "youth-entrepreneurship",
    name: "Youth Entrepreneurship Scheme",
    category: "industrial",
    description: "Concessional loans to youth for setting up new businesses (PMYP / CM initiative).",
    link: "https://pmyp.gov.pk/loan/",
    fields: [
      { key: "age", label: "Age", type: "number" },
      { key: "domicile", label: "Domicile of Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "loan", label: "Loan Amount Required (PKR)", type: "number" },
    ],
    check: (v) => {
      const r: string[] = [];
      const a = num(v.age);
      if (a < 21 || a > 45) r.push("Age must be between 21 and 45");
      if (v.domicile !== "Yes") r.push("Must hold Punjab domicile");
      if (num(v.loan) > 7500000) r.push("Maximum loan limit is PKR 7.5 million");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "labour-digital-services",
    name: "Labour Department Digital Services",
    category: "industrial",
    description: "Online registration, social security, marriage grants and death grants for workers.",
    link: "https://labour.punjab.gov.pk/",
    fields: [
      { key: "registered", label: "Registered with Labour Dept.?", type: "select", options: ["Yes", "No"] },
      { key: "domicile", label: "Working in Punjab?", type: "select", options: ["Yes", "No"] },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.registered !== "Yes") r.push("Must be registered with Punjab Labour Dept.");
      if (v.domicile !== "Yes") r.push("Must be employed within Punjab");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "pwwf",
    name: "Punjab Workers Welfare Fund Program",
    category: "industrial",
    description: "Education, housing, marriage grants and scholarships for registered industrial workers.",
    link: "https://pwwb.punjab.gov.pk/",
    fields: [
      { key: "registered", label: "Registered Industrial Worker?", type: "select", options: ["Yes", "No"] },
      { key: "wage", label: "Monthly Wage (PKR)", type: "number" },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.registered !== "Yes") r.push("Must be a registered industrial worker");
      if (num(v.wage) > 50000) r.push("Wage cap PKR 50,000/month for benefits");
      return { eligible: r.length === 0, reasons: r };
    },
  },
  {
    id: "hi-tech-mechanization",
    name: "Hi-Tech Farm Mechanization Program",
    category: "industrial",
    description: "Subsidised tractors, harvesters and modern agri-machinery for Punjab farmers.",
    link: "https://agripunjab.gov.pk/mechanization",
    fields: [
      { key: "domicile", label: "Farmer in Punjab?", type: "select", options: ["Yes", "No"] },
      { key: "land", label: "Land Holding (Acres)", type: "number" },
    ],
    check: (v) => {
      const r: string[] = [];
      if (v.domicile !== "Yes") r.push("Must be a farmer in Punjab");
      const l = num(v.land);
      if (l < 5 || l > 50) r.push("Eligible land holding 5–50 acres");
      return { eligible: r.length === 0, reasons: r };
    },
  },
];

export const schemesByCategory = (cat: Scheme["category"]) =>
  schemes.filter((s) => s.category === cat);

export const getScheme = (id: string) => schemes.find((s) => s.id === id);

export const categoryMeta = {
  education: { title: "Education Schemes", desc: "Scholarships, laptops, stipends and digital access for students." },
  health: { title: "Health Schemes", desc: "Universal healthcare, insurance and welfare for every citizen." },
  industrial: { title: "Industrial Schemes", desc: "Support for SMEs, workers, youth entrepreneurs and farmers." },
} as const;
