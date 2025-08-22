import { Context } from "https://deno.land/x/grammy@v1.38.1/mod.ts";
import { createTags } from "./gemini.ts";

function hasPlaceholder(text: string | undefined): boolean {
  return !!text && text.includes("#tagthis");
}

export function injectTags(text: string, tags: string[]): string {
  const hashtags = tags
    .filter((tag) => tag.trim() !== "")
    .map((tag) => `#${tag.trim().replace(/\s+/g, "_").toLowerCase()}`)
    .join(" ");

  return text.replace("#tagthis", hashtags);
}

export async function processMessage(
  type: "text" | "caption",
  ctx: Context,
  content: string
) {
  if (!hasPlaceholder(content)) {
    return;
  }
  try {
    if (!ctx.chat || !ctx.channelPost) {
      return;
    }
    const tagsJson = await createTags(content);
    if (!tagsJson) return;

    const tags = JSON.parse(tagsJson);

    const taggedContent = injectTags(content, tags);

    if (type === "text") {
      await ctx.api.editMessageText(
        ctx.chat.id,
        ctx.channelPost.message_id,
        taggedContent,
        {
          entities: ctx.channelPost.entities,
        }
      );
    } else {
      await ctx.api.editMessageCaption(
        ctx.chat.id,
        ctx.channelPost.message_id,
        {
          caption: taggedContent,
          caption_entities: ctx.channelPost.caption_entities,
        }
      );
    }
  } catch (err) {
    console.error(`Failed to process ${type}:`, err);
  }
}
