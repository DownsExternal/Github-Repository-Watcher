import simpleGit from 'simple-git';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const { DOWNLOAD_FOLDER } = process.env;
const git = simpleGit();

export async function syncRepo(url, name) {
    const repoPath = path.join(DOWNLOAD_FOLDER, name);
    try {
        // Check if the download folder exists, and create it if it doesn't
        if (!fs.existsSync(DOWNLOAD_FOLDER)) {
            fs.mkdirSync(DOWNLOAD_FOLDER, { recursive: true });
        }

        // If the repository already exists locally, pull the latest changes
        if (fs.existsSync(repoPath)) {
            console.log(`Updating repository: ${name}`);
            await simpleGit(repoPath).pull();
            return 'update';
        } 
        // Otherwise, clone the repository
        else {
            console.log(`Cloning new repository: ${name}`);
            await git.clone(url, repoPath);
            return 'new';
        }
    } catch (err) {
        console.error(`Git sync error for repository ${name}:`, err.message);
        return null;
    }
}