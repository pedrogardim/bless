import { listMessagesInput, sendMessageInput } from "@bless/types/message/schema";
import { t, procedure } from "../../trpc/trpc";
import { sendMessage, listMessagesByConversation } from "./service";

export const messageRouter = t.router({
  send: procedure.input(sendMessageInput).mutation(({ input }) => sendMessage(input)),
  list: procedure
    .input(listMessagesInput)
    .query(({ input }) =>
      listMessagesByConversation(input.conversationId, input.limit, input.skip),
    ),
});
