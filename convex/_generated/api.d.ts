// Stub — will be overwritten by `npx convex dev`
import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";
import type * as conversations from "../conversations.js";
import type * as messages from "../messages.js";

declare const fullApi: ApiFromModules<{
  conversations: typeof conversations;
  messages: typeof messages;
}>;

export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;
