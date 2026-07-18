import { describe, it, beforeAll, afterAll, afterEach, expect } from "vitest";
import mongoose from "mongoose";
import { getTestDbUri } from "../../test/mongodb";

import Report from "./model";
import { reportUser } from "./service";
import User from "../user/model";

describe("Report Service", () => {
  beforeAll(async () => {
    await mongoose.connect(getTestDbUri());
  });

  afterEach(async () => {
    await Report.deleteMany({});
    await User.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  describe("reportUser", () => {
    it("should create a report for the target user", async () => {
      const user = await User.create({});
      const targetUser = await User.create({});

      const report = await reportUser(targetUser._id.toString(), user._id.toString(), "test");
      expect(report).toBeDefined();
      expect(report.targetId.toString()).toBe(targetUser._id.toString());
      expect(report.reporterId.toString()).toBe(user._id.toString());
      expect(report.message).toBe("test");
    });
    it("should delete the associated match when matchId is provided", async () => {});
  });
});
