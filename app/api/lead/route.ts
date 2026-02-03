import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        const data = await request.json();

        // Log the lead
        console.log("New Lead Received:", data);

        // Send email notification to Brian
        if (process.env.RESEND_API_KEY) {
            try {
                await resend.emails.send({
                    from: "Sainz Construction Website <onboarding@resend.dev>", // Will use Resend's test domain
                    to: "sainzconstruction1@gmail.com",
                    subject: `🏗️ New Lead: ${data.service} - ${data.name}`,
                    html: `
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                            <h2 style="color: #1e40af; border-bottom: 3px solid #1e40af; padding-bottom: 10px;">
                                New Project Inquiry
                            </h2>
                            
                            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                                <h3 style="margin-top: 0; color: #334155;">Contact Information</h3>
                                <p><strong>Name:</strong> ${data.name}</p>
                                <p><strong>Phone:</strong> <a href="tel:${data.phone}">${data.phone}</a></p>
                                <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
                            </div>

                            <div style="background-color: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                                <h3 style="margin-top: 0; color: #334155;">Project Details</h3>
                                <p><strong>Service Needed:</strong> ${data.service}</p>
                                <p><strong>Property Type:</strong> ${data.projectType}</p>
                                <p><strong>Timeline:</strong> ${data.timeline}</p>
                                <p><strong>Zip Code:</strong> ${data.zip}</p>
                                ${data.notes ? `<p><strong>Additional Notes:</strong><br/>${data.notes}</p>` : ''}
                            </div>

                            <div style="background-color: #fef3c7; padding: 15px; border-radius: 8px; border-left: 4px solid #f59e0b;">
                                <p style="margin: 0;"><strong>⏰ Action Required:</strong> Follow up with this lead as soon as possible!</p>
                            </div>

                            <p style="color: #64748b; font-size: 12px; margin-top: 30px;">
                                This email was sent from your Sainz Construction website contact form.
                            </p>
                        </div>
                    `,
                });
                console.log("Email sent successfully to Brian");
            } catch (emailError) {
                console.error("Failed to send email:", emailError);
                // Don't fail the request if email fails - still log the lead
            }
        } else {
            console.warn("RESEND_API_KEY not configured - email not sent");
        }

        return NextResponse.json({ success: true, message: "Lead received" });
    } catch (error) {
        console.error("Error processing lead:", error);
        return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
    }
}
