import dotenv from "dotenv";
import { REST, Routes, SlashCommandBuilder } from "discord.js";

dotenv.config();   // ← ★これ超重要！！

const commands = [
  new SlashCommandBuilder()
    .setName("startlive")
    .setDescription("YouTube非公開ライブを作成")
].map(cmd => cmd.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

await rest.put(
  Routes.applicationCommands(process.env.CLIENT_ID),
  { body: commands }
);

console.log("登録完了");
