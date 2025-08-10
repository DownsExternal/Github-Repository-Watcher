import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const { GITHUB_USERNAME, GITHUB_TOKEN } = process.env;

const githubApi = axios.create({
    baseURL: 'https://api.github.com',
    headers: {
        'User-Agent': 'repo-watcher-pro',
        'Authorization': `token ${GITHUB_TOKEN}`
    }
});

export async function getRepos() {
    try {
        const response = await githubApi.get(`/users/${GITHUB_USERNAME}/repos?sort=created&direction=desc`);
        return response.data;
    } catch (error) {
        // Enhanced error logging
        if (error.response) {
            console.error('GitHub API Error Response:', error.response.data);
            console.error('Rate Limit Info:');
            console.error(`  - Limit: ${error.response.headers['x-ratelimit-limit']}`);
            console.error(`  - Remaining: ${error.response.headers['x-ratelimit-remaining']}`);
            const resetTime = new Date(error.response.headers['x-ratelimit-reset'] * 1000);
            console.error(`  - Resets at: ${resetTime.toLocaleTimeString()}`);
        }
        throw new Error(`Failed to fetch repositories: ${error.response?.data?.message || error.message}`);
    }
}

export async function getLatestCommit(repoName) {
    try {
        const response = await githubApi.get(`/repos/${GITHUB_USERNAME}/${repoName}/commits?per_page=1`);
        if (!response.data.length) return null;
        const { sha, commit, html_url } = response.data[0];
        return {
            sha,
            message: commit.message,
            author: commit.author.name,
            url: html_url
        };
    } catch (error) {
        // We don't need to log rate limits for every single commit check
        throw new Error(`Failed to fetch latest commit for ${repoName}: ${error.response?.data?.message || error.message}`);
    }
}