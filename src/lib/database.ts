import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { AppData, StudentCandidate } from "@/types";
import {
  INDUSTRY_DATA,
  MOCK_ALUMNI,
  MOCK_ALUMNI_GROWTH,
  MOCK_ENGAGEMENT,
  MOCK_EVENTS,
  MOCK_FUNDRAISERS,
  MOCK_JOBS,
  MOCK_KPI,
  MOCK_MESSAGES,
  MOCK_NOTIFICATIONS,
  MOCK_SESSIONS,
} from "@/lib/mockData";

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "alumni-nexus-db.json");

const FIRST_NAMES = [
  "Aarav", "Diya", "Kabir", "Ananya", "Rohan", "Meera", "Vivaan", "Isha", "Arjun", "Naina",
  "Dev", "Tara", "Kunal", "Riya", "Aditya", "Sana", "Neel", "Kavya", "Yash", "Priya",
  "Aditi", "Rahul", "Simran", "Om", "Pooja", "Harsh", "Lavanya", "Manav", "Tanvi", "Siddharth",
  "Aisha", "Varun", "Mira", "Nikhil", "Shreya", "Aryan", "Jiya", "Kritika", "Dhruv", "Saanvi",
  "Parth", "Myra", "Rudra", "Avni", "Shaurya", "Anika", "Ved", "Rhea", "Viraj", "Kiara",
];
const LAST_NAMES = [
  "Sharma", "Patel", "Singh", "Iyer", "Gupta", "Nair", "Mehta", "Rao", "Das", "Khan",
  "Bose", "Reddy", "Kapoor", "Menon", "Chopra", "Jain", "Kulkarni", "Verma", "Mishra", "Roy",
];
const BRANCHES = ["Computer Science", "Information Technology", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Data Science"];
const SKILL_POOL = [
  "React", "TypeScript", "Python", "Java", "SQL", "Machine Learning", "Data Analysis", "Figma",
  "AWS", "Node.js", "C++", "Product Management", "Cybersecurity", "Docker", "Public Speaking",
  "Financial Modeling", "Research", "CAD", "Robotics", "Cloud Computing",
];
const LOCATIONS = ["Mumbai", "Bangalore", "Pune", "Hyderabad", "Delhi", "Chennai", "Kolkata", "Ahmedabad"];

function scoreStudent(student: Omit<StudentCandidate, "score" | "rank" | "status" | "updatedAt">, documentText = "") {
  const text = documentText.toLowerCase();
  const skillHits = student.skills.filter((skill) => text.includes(skill.toLowerCase())).length;
  const keywordHits = ["internship", "project", "leadership", "research", "award", "hackathon", "certified", "machine learning", "cloud"].filter((word) =>
    text.includes(word)
  ).length;
  const raw =
    student.gpa * 4 +
    student.projects * 3 +
    student.internships * 5 +
    student.certifications * 2 +
    student.publications * 3 +
    student.hackathons * 1.5 +
    student.leadershipRoles * 2.5 +
    student.attendance * 0.08 +
    skillHits * 2.5 +
    keywordHits * 1.5;

  return Math.max(1, Math.min(100, Math.round(raw)));
}

function withRanks(students: StudentCandidate[]) {
  return [...students]
    .sort((a, b) => b.score - a.score || b.gpa - a.gpa || a.name.localeCompare(b.name))
    .map((student, index) => ({
      ...student,
      rank: index + 1,
      status: student.score >= 86 ? "SHORTLISTED" : student.score >= 70 ? "READY" : "REVIEW",
    } satisfies StudentCandidate));
}

function generateStudents(): StudentCandidate[] {
  const now = new Date().toISOString();
  const base = FIRST_NAMES.map((firstName, index) => {
    const lastName = LAST_NAMES[index % LAST_NAMES.length];
    const branch = BRANCHES[index % BRANCHES.length];
    const skillStart = index % (SKILL_POOL.length - 5);
    const student = {
      id: `st-${String(index + 1).padStart(3, "0")}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index + 1}@iitb.ac.in`,
      rollNumber: `23${branch.split(" ").map((w) => w[0]).join("")}${String(index + 1).padStart(3, "0")}`,
      degree: index % 5 === 0 ? "M.Tech" : "B.Tech",
      branch,
      year: (index % 4) + 1,
      graduationYear: 2026 + (index % 4),
      gpa: Number((6.8 + ((index * 17) % 31) / 10).toFixed(1)),
      skills: SKILL_POOL.slice(skillStart, skillStart + 5),
      interests: ["Mentoring", "Jobs", index % 2 ? "Startups" : "Research"],
      projects: 1 + (index % 5),
      internships: index % 4,
      certifications: index % 5,
      publications: index % 3,
      hackathons: index % 6,
      leadershipRoles: index % 4,
      attendance: 78 + (index % 21),
      location: LOCATIONS[index % LOCATIONS.length],
      documentName: index < 12 ? `seed-profile-${index + 1}.txt` : undefined,
      documentSummary: index < 12 ? "Seeded academic profile with projects, internships, skills, and achievements." : undefined,
      createdAt: now,
    };

    return {
      ...student,
      score: scoreStudent(student, student.skills.join(" ") + " internship project leadership hackathon"),
      rank: 0,
      status: "READY" as const,
      updatedAt: now,
    };
  });

  return withRanks(base);
}

function seedData(): AppData {
  const students = generateStudents();
  const verifiedAlumni = MOCK_ALUMNI.filter((a) => a.verificationStatus === "VERIFIED").length;

  return {
    alumni: MOCK_ALUMNI,
    events: MOCK_EVENTS,
    jobs: MOCK_JOBS,
    sessions: MOCK_SESSIONS,
    messages: MOCK_MESSAGES,
    notifications: MOCK_NOTIFICATIONS,
    fundraisers: MOCK_FUNDRAISERS,
    kpi: {
      ...MOCK_KPI,
      totalAlumni: MOCK_ALUMNI.length,
      verifiedAlumni,
      activeJobs: MOCK_JOBS.length,
      totalEvents: MOCK_EVENTS.length,
      mentoringSessions: MOCK_SESSIONS.length,
      newRegistrations: students.length,
    },
    engagement: MOCK_ENGAGEMENT,
    alumniGrowth: MOCK_ALUMNI_GROWTH,
    industryData: INDUSTRY_DATA,
    students,
  };
}

export async function readDatabase(): Promise<AppData> {
  await mkdir(DB_DIR, { recursive: true });
  try {
    const raw = await readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as AppData;
    if (!parsed.students?.length || parsed.students.length < 50) {
      parsed.students = withRanks([...generateStudents(), ...(parsed.students || [])].slice(0, 50));
      await writeDatabase(parsed);
    }
    return parsed;
  } catch {
    const data = seedData();
    await writeDatabase(data);
    return data;
  }
}

export async function writeDatabase(data: AppData) {
  await mkdir(DB_DIR, { recursive: true });
  await writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

export async function addCandidateFromDocument(fileName: string, documentText: string, candidateName?: string) {
  const data = await readDatabase();
  const now = new Date().toISOString();
  const index = data.students.length + 1;
  const name = candidateName?.trim() || `Uploaded Candidate ${index}`;
  const branch = BRANCHES[index % BRANCHES.length];
  const inferredSkills = SKILL_POOL.filter((skill) => documentText.toLowerCase().includes(skill.toLowerCase())).slice(0, 6);
  const skills = inferredSkills.length ? inferredSkills : SKILL_POOL.slice(index % 10, index % 10 + 5);
  const base = {
    id: `st-upload-${Date.now()}`,
    name,
    email: `${name.toLowerCase().replace(/[^a-z0-9]+/g, ".")}@iitb.ac.in`,
    rollNumber: `UP${Date.now().toString().slice(-6)}`,
    degree: documentText.toLowerCase().includes("m.tech") ? "M.Tech" : "B.Tech",
    branch,
    year: 4,
    graduationYear: 2026,
    gpa: Number((7.4 + Math.min(2.5, (documentText.match(/\b(9\.\d|8\.\d|10\.0)\b/) ? 1.4 : documentText.length / 4000))).toFixed(1)),
    skills,
    interests: ["Jobs", "Mentoring", "Career Readiness"],
    projects: Math.max(1, (documentText.match(/project/gi) || []).length),
    internships: (documentText.match(/intern/gi) || []).length,
    certifications: (documentText.match(/certif/gi) || []).length,
    publications: (documentText.match(/publication|paper|research/gi) || []).length,
    hackathons: (documentText.match(/hackathon/gi) || []).length,
    leadershipRoles: (documentText.match(/lead|captain|coordinator|president/gi) || []).length,
    attendance: 90,
    location: "Mumbai",
    documentName: fileName,
    documentSummary: documentText.slice(0, 220) || "Uploaded document was stored and scored.",
    createdAt: now,
  };
  const candidate: StudentCandidate = {
    ...base,
    score: scoreStudent(base, documentText),
    rank: 0,
    status: "READY",
    updatedAt: now,
  };

  data.students = withRanks([candidate, ...data.students]);
  data.kpi.newRegistrations = data.students.length;
  await writeDatabase(data);
  return { candidate: data.students.find((s) => s.id === candidate.id), students: data.students };
}
