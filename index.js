import { Client, GatewayIntentBits } from "discord.js";
import { google } from "googleapis";
import dotenv from "dotenv";
import { authorize } from "./auth.js";

dotenv.config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

let youtube;

client.once("ready", async () => {
  console.log("Bot起動");

  const auth = await authorize();
  youtube = google.youtube({
    version: "v3",
    auth
  });
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "startlive") {
    await interaction.deferReply();

    try {
      const res = await youtube.liveBroadcasts.insert({
        part: "snippet,status,contentDetails",
        requestBody: {
          snippet: {
            title: "Discord自動ライブ",
            scheduledStartTime: new Date().toISOString()
          },
          status: {
            privacyStatus: "private"
          }
        }
      });

      const liveId = res.data.id;
      const url = `https://www.youtube.com/watch?v=${liveId}`;

      await interaction.editReply(`🎥 非公開ライブ作成完了\n${url}`);
    } catch (e) {
      console.error(e);
      await interaction.editReply("作成失敗（API制限か権限不足）");
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
