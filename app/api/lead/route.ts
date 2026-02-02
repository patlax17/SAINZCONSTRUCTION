import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const data = await request.json();

        // Log the lead
        console.log("New Lead Received:", data);

        // TODO: Integrate with Email Provider (SendGrid, Resend, or Nodemailer)
        // await sendEmail({ to: "brian@sainzconstruction.com", ... })

        return NextResponse.json({ success: true, message: "Lead received" });
    } catch (error) {
        console.error("Error processing lead:", error);
        return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
    }
}
