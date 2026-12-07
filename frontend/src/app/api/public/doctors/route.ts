import { NextResponse } from "next/server";
import {
  fetchHomepageDoctorProfiles,
  fetchPublishedDoctorProfiles,
} from "@/lib/public-doctors/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const homepage = searchParams.get("homepage") === "true";
  const limit = Number(searchParams.get("limit") ?? "0") || undefined;

  try {
    const doctors = homepage
      ? await fetchHomepageDoctorProfiles(limit ?? 4)
      : await fetchPublishedDoctorProfiles();
    return NextResponse.json({ success: true, data: doctors });
  } catch (error) {
    console.error("[api/public/doctors]", error);
    return NextResponse.json(
      { success: false, message: "Unable to load doctors." },
      { status: 500 },
    );
  }
}