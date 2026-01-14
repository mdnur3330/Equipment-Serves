import { prisma } from "../../lib/prisma";

const createUsageLogs = async (
  userId: string,
  equipmentId: string,
  purpose: string,
  notes: string
) => {
  const result = await prisma.usagelog.create({
    data: {
      userId,
      equipmentId,
      purpose,
      notes,
    },
  });
  return result;
};

export const usagelogServes = {
  createUsageLogs,
};
