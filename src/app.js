import { getRepos, getLatestCommit } from './github.js';
import { sendDiscordEmbed } from './discord.js';
import { syncRepo } from './git.js';
import { loadState, saveState } from './state.js';
import chalk from 'chalk';

const { GITHUB_USERNAME, CHECK_INTERVAL } = process.env;
let monitoringInterval;
let isMonitoring = false;

export async function checkRepos() {
    console.log(chalk.blue('Checking for new or updated repositories...'));
    try {
        const state = loadState();
        const repos = await getRepos();

        for (const repo of repos) {
            const commitData = await getLatestCommit(repo.name);

            if (!state.seenRepos.includes(repo.id)) {
                console.log(chalk.green(`New repository found: ${repo.name}`));
                state.seenRepos.push(repo.id);
                if (commitData) {
                    state.lastCommitSHA[repo.name] = commitData.sha;
                }
                const action = await syncRepo(repo.clone_url, repo.name);
                if (action) {
                    await sendDiscordEmbed(repo, action, commitData);
                }
            } else if (commitData && commitData.sha !== state.lastCommitSHA[repo.name]) {
                console.log(chalk.yellow(`Repository updated: ${repo.name}`));
                state.lastCommitSHA[repo.name] = commitData.sha;
                await syncRepo(repo.clone_url, repo.name);
                await sendDiscordEmbed(repo, 'update', commitData);
            }
        }
        saveState(state);
        console.log(chalk.blue('Finished checking repositories.'));
    } catch (error) {
        console.error(chalk.red('Error during repository check:'), error.message);
    }
}

export function startMonitoring() {
    if (isMonitoring) {
        console.log(chalk.yellow('Monitoring is already active.'));
        return;
    }
    console.log(chalk.cyan(`Starting GitHub profile monitoring for ${GITHUB_USERNAME}`));
    isMonitoring = true;
    checkRepos();
    monitoringInterval = setInterval(checkRepos, Number(CHECK_INTERVAL));
}

export function stopMonitoring() {
    if (!isMonitoring) {
        console.log(chalk.yellow('Monitoring is not active.'));
        return;
    }
    console.log(chalk.cyan('Stopping GitHub profile monitoring.'));
    clearInterval(monitoringInterval);
    isMonitoring = false;
}

export function getStatus() {
    return { isMonitoring };
}