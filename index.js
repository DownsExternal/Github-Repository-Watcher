import { showMainMenu } from './src/ui.js';
import dotenv from 'dotenv';
import chalk from 'chalk';

// Load environment variables
dotenv.config();

function checkEnvVariables() {
    const requiredVars = ['GITHUB_USERNAME', 'DISCORD_WEBHOOK_URL', 'GITHUB_TOKEN', 'DOWNLOAD_FOLDER'];
    const missingVars = requiredVars.filter(v => !process.env[v]);

    if (missingVars.length > 0) {
        console.error(chalk.red.bold('ERROR: Missing required environment variables in your .env file:'));
        missingVars.forEach(v => console.error(chalk.yellow(`- ${v}`)));
        console.log(chalk.cyan('\nPlease ensure your .env file is correctly set up before starting.'));
        return false;
    }
    return true;
}


function main() {
    if (checkEnvVariables()) {
        console.log(chalk.green('Environment variables loaded successfully.'));
        showMainMenu();
    } else {
        process.exit(1); // Exit with an error code
    }
}

main();