import { NextResponse } from "next/server";
import { addCandidateFromDocument, readDatabase } from "@/lib/database";

export async function GET() {
  const data = await readDatabase();
  return NextResponse.json({ students: data.students });
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("document");
  const candidateName = String(formData.get("candidateName") || "");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Upload a candidate document." }, { status: 400 });
  }

  const documentText = await file.text();
  const result = await addCandidateFromDocument(file.name, documentText, candidateName);

  return NextResponse.json(result, { status: 201 });
}
