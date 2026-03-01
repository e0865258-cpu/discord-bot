const { Client, GatewayIntentBits } = require('discord.js');

// Discord token'ını environment variable'dan alıyoruz
const token = process.env.DISCORD_TOKEN;

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log('Bot hazır!');
});

client.on('messageCreate', message => {
    if (message.content === '!ping') {
        message.reply('Pong!');
    }
});

// Token artık env variable'dan geliyor
client.login(token);