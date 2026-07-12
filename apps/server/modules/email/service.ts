import { Resend } from "resend";
import { t } from "../../assets/translations";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendOtpEmail = async (to: string, otp: string, locale?: string) => {
  const { subject, text } = t(locale).email.otp;

  const { error } = await resend.emails.send({
    from: "redacted@example.com",
    to: to.toLowerCase(),
    subject,
    text: text.replace("{{otp}}", otp),
  });

  if (error) {
    throw new Error(error.message);
  }
};
