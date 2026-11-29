import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { verifyAdmin } from "@/lib/auth-utils";
import { DOC_PATH, getSiteContent } from "@/lib/site-content";

export async function GET() {
    const content = await getSiteContent();
    return NextResponse.json({ content });
}

export async function PUT(req: Request) {
    const authCheck = await verifyAdmin(req);
    if (authCheck) return authCheck;

    try {
        const updates = await req.json();
        await getAdminDb().doc(DOC_PATH).set(updates, { merge: true });
        return NextResponse.json({ success: true });
    } catch (e) {
        console.error("PUT /api/content error:", e);
        return NextResponse.json({ error: "Failed to update content." }, { status: 500 });
    }
}
