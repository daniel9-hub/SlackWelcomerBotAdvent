import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

app.message(async ({ message, say }) => {
    if(!("text" in message) || !message.text) return;

    const text = message.text.toLowerCase()

    if (text.includes("hi"||"Hi")||text.includes("hello")||text.includes("hai")) {
        await say("Haiii:wavey:")
    } 
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        console.log("JOIN EVENT RECEIVED:", event);
        if (event.channel === process.env.CHANNEL_ID){
            await say(`<@${event.user}> Welcome!`)
        }
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info("Your Slack bot is running!")
})();