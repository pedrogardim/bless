import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import mongoose from "mongoose";
import User from "../user/model";
import { checkAndUpdateEnergy } from "./service";
import type { User as IUser } from "@bless/types/user/type";
import { energyActions } from "@bless/settings/energy";
import { EnergyActionKey } from "@bless/types/energy/type";

describe("Energy Service Integration Tests", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  beforeEach(async () => {
    await User.deleteMany({});
  });

  describe("checkAndUpdateEnergy()", () => {
    it.each(Object.keys(energyActions))(
      "should successfully update and return new energy level for %s operation",
      async (action) => {
        const initialEnergy = 50;
        const { operation, value } = energyActions[action as EnergyActionKey];

        const mockUser = await User.create({
          name: "Test Dev",
          email: "redacted@example.com",
          energyLevel: initialEnergy,
          plan: "standard",
          createdAt: new Date(),
        });

        const result = await checkAndUpdateEnergy(
          mockUser as unknown as IUser,
          action as EnergyActionKey,
        );

        expect(result).toHaveProperty("energyLeft");
        expect(result.blocked).toBeUndefined();

        const updatedUser = await User.findById(mockUser._id);
        expect(updatedUser?.energyLevel).toBe(result.energyLeft);

        if (operation === "add") {
          const expectedEnergy = initialEnergy + value;
          expect(updatedUser?.energyLevel).toBe(expectedEnergy > 100 ? 100 : expectedEnergy);
        } else if (operation === "set") {
          expect(updatedUser?.energyLevel).toBe(value);
        }
      },
    );

    it("should block the action if a standard user running out of energy hits below 0", async () => {
      const mockUser = await User.create({
        name: "Exhausted Dev",
        email: "redacted@example.com",
        energyLevel: 0,
        plan: "standard",
        createdAt: new Date(),
      });

      const result = await checkAndUpdateEnergy(mockUser as unknown as IUser, "like");

      expect(result.blocked).toBe(true);
    });
  });
});
