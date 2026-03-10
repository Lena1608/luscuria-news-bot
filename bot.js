const { Client, GatewayIntentBits } = require('discord.js');
const axios = require('axios');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const CHANNEL_ID = "1305929596746862662";
const TOKEN = process.env.BOT_TOKEN;
const SAVE_NEWS_URL = "http://ssoluscuriadressageteam.de/save-news.php";
const SECRET = "LUSCURIA_SECRET_2026";

client.once('clientReady', () => {
  console.log(`Bot gestartet als ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (message.channel.id !== CHANNEL_ID) return;

  console.log("Neue Announcement Nachricht erkannt:");
  console.log("Autor:", message.author.username);
  console.log("Inhalt:", message.content);
  console.log("Message ID:", message.id);
  console.log("Channel ID:", message.channel.id);
  console.log("Guild ID:", message.guild?.id);
  console.log("Erstellt am:", message.createdAt);
  console.log("-----------------------------");

  try {
    const response = await axios.post(
      SAVE_NEWS_URL,
      {
        secret: SECRET,
        discord_message_id: message.id,
        discord_channel_id: message.channel.id,
        discord_guild_id: message.guild.id,
        author_name: message.author.username,
        content: message.content,
        created_at: message.createdAt.toISOString().slice(0, 19).replace("T", " ")
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Auf Website gespeichert:", response.data);
  } catch (error) {
    console.error("Fehler beim Senden an save-news.php:");

    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Antwort:", error.response.data);
    } else {
      console.error(error.message);
    }
  }
});

client.login(BOT_TOKEN).catch((err) => {
  console.error("Fehler beim Bot-Login:");
  console.error(err);
});