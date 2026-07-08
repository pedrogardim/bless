import { HydratedDocument, model, Schema } from "mongoose";
import { ObjectId } from "@fastify/mongodb";
import { Report } from "@bless/types/report/type";

export type ReportDocument = HydratedDocument<Report>;

var reportSchema = new Schema<Report>({
  targetId: ObjectId,
  reporterId: ObjectId,
  matchId: ObjectId,
  message: { type: String, required: true },
  createdAt: { type: Date, required: true },
});

export default model<Report>("Report", reportSchema);
