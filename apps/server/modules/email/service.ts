import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async (to: string, subject: string, text: string) => {
  const { data, error } = await resend.emails.send({
    from: "redacted@example.com",
    to: to.toLowerCase(),
    subject,
    text,
  });
};
