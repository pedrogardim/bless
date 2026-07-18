import { HydratedDocument, Schema, model } from "mongoose";
import { Otp } from "@bless/types/auth/type";

export type OtpDocument = HydratedDocument<Otp>;

const otpSchema = new Schema<Otp>({
  email: { type: String, required: true, index: true },
  code: { type: String, required: true },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 300,
  },
});

export default model<Otp>("Otp", otpSchema);
