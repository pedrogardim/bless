import { z } from "zod";
import { t, procedure } from "../../trpc/trpc";

import { createSignedUrl, deleteObject } from "./service";

export const storageRouter = t.router({
  createSignedUrl: procedure.input(z.string()).query(({ input }) => createSignedUrl(input)),
  deleteObject: procedure.input(z.string()).mutation(({ input }) => deleteObject(input)),
});
