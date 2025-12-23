import { projectModel } from "@/app/models/projectModel";
import { DBConnection } from "@/utils/DB";
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {
  try {
    await DBConnection();
    const body = await req.json();

    if (!process.env.PASSWORD || body?.password !== process.env.PASSWORD) {
      return NextResponse.json(
        { message: "You are not authorized for this action!", success: false },
        { status: 401 },
      );
    }

    const updatedProject = await projectModel.findByIdAndUpdate(
      params.id,
      { rank: body.rank },
      { new: true },
    );
    return NextResponse.json(
      { message: "The Project rank is updated!", success: true, updatedProject },
      { status: 200 },
    );
  } catch (e) {
    console.error("Project PUT error:", e);
    return NextResponse.json(
      { message: "Server Error!", success: false },
      { status: 500 },
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    await DBConnection();
    const body = await req.json();

    if (!process.env.PASSWORD || body?.password !== process.env.PASSWORD) {
      return NextResponse.json(
        { message: "You are not authorized for this action!", success: false },
        { status: 401 },
      );
    }

    await projectModel.findByIdAndDelete(params.id);
    return NextResponse.json(
      { message: "The Project is Deleted!", success: true },
      { status: 200 },
    );
  } catch (e) {
    console.error("Project DELETE error:", e);
    return NextResponse.json(
      { message: "Server Error!", success: false },
      { status: 500 },
    );
  }
}