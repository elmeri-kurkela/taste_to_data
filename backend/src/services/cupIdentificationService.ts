import { prisma } from "../lib/prisma.js";

type CupIdentificationInput = {
  glass: string;
  productId: number;
  sessionCode: string;
};

export async function assignBeerToSessions(input: CupIdentificationInput) {
  // Validate session code in ddmmyyyy format
  if (!/^\d{8}$/.test(input.sessionCode)) {
    return { status: "invalid-session-code" } as const;
  }

  const day = Number(input.sessionCode.slice(0, 2));
  const month = Number(input.sessionCode.slice(2, 4));
  const year = Number(input.sessionCode.slice(4, 8));

  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  if (
    parsedDate.getUTCDate() !== day ||
    parsedDate.getUTCMonth() + 1 !== month ||
    parsedDate.getUTCFullYear() !== year
  ) {
    return { status: "invalid-session-code" } as const;
  }

  // Find existing product by ID
  const beer = await prisma.bEER.findUnique({
    where: {
      beer_id: input.productId,
    },
  });

  if (!beer) {
    return { status: "beer-not-found" } as const;
  }

  // Find tasting sessions by session code and glass
  const sessions = await prisma.tASTING_SESSION.findMany({
    where: {
      session_code: input.sessionCode,
      glass: input.glass,
    },
    select: {
      session_id: true,
      beer_id: true,
    },
  });

  if (sessions.length === 0) {
    return { status: "sessions-not-found" } as const;
  }

  // Prevent overwriting another product assignment
  if (
    sessions.some(
      (session) =>
        session.beer_id !== null && session.beer_id !== input.productId,
    )
  ) {
    return { status: "conflict" } as const;
  }

  // Update existing tasting sessions
  const updated = await prisma.tASTING_SESSION.updateMany({
    where: {
      session_code: input.sessionCode,
      glass: input.glass,
      beer_id: null,
    },
    data: {
      beer_id: input.productId,
    },
  });

  return {
    status: "success",
    sessionCode: input.sessionCode,
    beerId: input.productId,
    matchedSessions: sessions.length,
    updatedSessions: updated.count,
  } as const;
}
