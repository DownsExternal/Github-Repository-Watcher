import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const { DISCORD_WEBHOOK_URL, GITHUB_USERNAME } = process.env;

export async function sendDiscordEmbed(repo, actionType, commitData) {
    const isNew = actionType === 'new';
    const description = [
        isNew ? '🆕 **New repository created!**' : '♻️ **Repository updated!**',
        repo.description || '_No description provided_',
        !isNew && commitData ? `**Latest Commit:** [${commitData.message}](${commitData.url}) by **${commitData.author}**` : ""
    ].filter(Boolean).join('\n\n');

    const embed = {
        author: {
            name: `${GITHUB_USERNAME} on GitHub`,
            url: `https://github.com/${GITHUB_USERNAME}`,
            icon_url: repo.owner?.avatar_url || 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
        },
        title: repo.name,
        url: repo.html_url,
        description,
        color: isNew ? 0x2ecc71 : 0x3498db,
        fields: [
            { name: 'Language', value: `\`${repo.language || 'Unknown'}\``, inline: true },
            { name: '⭐ Stars', value: `${repo.stargazers_count}`, inline: true },
            { name: '🍴 Forks', value: `${repo.forks_count}`, inline: true },
            { name: '👀 Watchers', value: `${repo.watchers_count}`, inline: true },
            { name: '📅 Created', value: `<t:${Math.floor(new Date(repo.created_at).getTime() / 1000)}:R>`, inline: true },
            { name: '🔄 Updated', value: `<t:${Math.floor(new Date(repo.updated_at).getTime() / 1000)}:R>`, inline: true }
        ],
        footer: { text: isNew ? '📥 Cloned locally' : '📥 Updated via git pull' },
        timestamp: new Date().toISOString()
    };

    try {
        await axios.post(DISCORD_WEBHOOK_URL, { embeds: [embed] });
    } catch (error) {
        console.error(`Discord webhook error: ${error.response?.status} ${JSON.stringify(error.response?.data)}`);
    }
}