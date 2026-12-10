// Fixed option lists taken from the product brief (not user data).

export const applicationStatuses = [
  "Saved",
  "Applied",
  "Under Review",
  "Shortlisted",
  "Interview",
  "Rejected",
  "Offer Received",
  "Withdrawn",
] as const;

export const workModes = ["Remote", "Hybrid", "Onsite"] as const;
export const employmentTypes = ["Full-time", "Part-time", "Internship", "Contract"] as const;
export const experienceLevels = ["Student / fresher", "0–2 years", "2–5 years", "5–10 years", "10+ years"] as const;
export const interviewTypes = [
  { title: "Technical", body: "Role-specific technical questions and problem solving." },
  { title: "HR", body: "Background, motivation, expectations and fit." },
  { title: "Behavioral", body: "Situational questions answered with real examples." },
  { title: "Role-specific", body: "Questions built around a target job role." },
  { title: "Job description", body: "Paste a job description and practise for that posting." },
] as const;
