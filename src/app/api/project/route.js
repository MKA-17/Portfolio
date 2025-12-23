import { projectModel } from "@/app/models/projectModel";
import { DBConnection } from "@/utils/DB";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await DBConnection();
    const body = await req.json();

    if (!process.env.PASSWORD || body?.password !== process.env.PASSWORD) {
      return NextResponse.json(
        { message: "You are not authorized for this action!", success: false },
        { status: 401 },
      );
    }

    const isProject = await projectModel.findOne({ title: body.title });
    if (isProject) {
      return NextResponse.json(
        { message: "The Project with this title already exists!", success: false },
        { status: 409 },
      );
    }

    // Don't persist the password field.
    const { password, ...projectData } = body || {};
    const newProject = await projectModel.create({ ...projectData });
    return NextResponse.json(
      { message: "Created the new project!", success: true, project: newProject },
      { status: 201 },
    );
  } catch (e) {
    console.error("Project POST error:", e);
    return NextResponse.json(
      { message: "Server Error!", success: false },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    await DBConnection();

    const projects = await projectModel.find().sort({ rank: 1 });

    return NextResponse.json(
      { message: "Fetching projects!", success: true, projects },
      { status: 200 },
    );
  } catch (e) {
    console.error("Project GET error:", e);
    return NextResponse.json(
      { message: "Server Error!", success: false },
      { status: 500 },
    );
  }
}