import { Bot } from "https://deno.land/x/grammy@v1.38.1/mod.ts";
import { processMessage } from "./utils.ts";
import { CAPTION, HELP, TEXT } from "./constants.ts";
const BOT_TOKEN = Deno.env.get("BOT_TOKEN");

const bot = new Bot(BOT_TOKEN || "");

bot.command("start", (ctx) => ctx.reply("Welcome! Send help to see."));
bot.command("help", (ctx) => ctx.reply(HELP));

bot.on("channel_post", async (ctx) => {
  const unTaggedPostText = ctx.channelPost.text;
  const unTaggedPostCaption = ctx.channelPost.caption;

  if (unTaggedPostCaption) {
    await processMessage(CAPTION, ctx, unTaggedPostCaption);
  }
  if (unTaggedPostText) {
    await processMessage(TEXT, ctx, unTaggedPostText);
  }
});

export default bot;
