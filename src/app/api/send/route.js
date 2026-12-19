// import { EmailTemplate } from "../../../components/EmailTemplate";
import { Resend } from "resend";

const fromEmail = process.env.FROM_EMAIL;
export async function POST(req, res) {
  const { email, subject, message } = await req.json();
  try {
    // Created per request so a build without RESEND_API_KEY (a preview) still succeeds.
    const resend = new Resend(process.env.RESEND_API_KEY);
    const data = await resend.emails.send({
      from: fromEmail,
      to: ["ryaashakya@gmail.com", email],
      subject: subject,
      react: (
        <>
          <h1>{subject}</h1>
          <p>Thank you for contacting me</p>
          <p>New message submitted</p>
          <p>{message}</p>
        </>
      ),
    });

    return Response.json(data);
  } catch (error) {
    return Response.json({ error });
  }
}
