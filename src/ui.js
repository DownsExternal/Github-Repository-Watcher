import inquirer from 'inquirer';
import { checkRepos, startMonitoring, stopMonitoring, getStatus } from './app.js';
import { loadState } from './state.js';
import chalk from 'chalk';

export function showMainMenu() {
    const { isMonitoring } = getStatus();

    inquirer.prompt([
        {
            type: 'list',
            name: 'action',
            message: 'What would you like to do?',
            choices: [
                isMonitoring ? 'Stop Monitoring' : 'Start Monitoring',
                'Manual Repository Check',
                'View Repository Status',
                'Exit'
            ]
        }
    ]).then(answers => {
        switch (answers.action) {
            case 'Start Monitoring':
                startMonitoring();
                showMainMenu();
                break;
            case 'Stop Monitoring':
                stopMonitoring();
                showMainMenu();
                break;
            case 'Manual Repository Check':
                checkRepos().then(showMainMenu);
                break;
            case 'View Repository Status':
                viewStatus();
                break;
            case 'Exit':
                console.log(chalk.magenta('Exiting application.'));
                process.exit(0);
        }
    });
}

function viewStatus() {
    const state = loadState();
    console.log(chalk.bold.underline('\nRepository Status:\n'));
    console.log(`- Watched Repositories: ${state.seenRepos.length}`);
    console.log(chalk.bold('\nLast Commit SHAs:'));
    for (const [repo, sha] of Object.entries(state.lastCommitSHA)) {
        console.log(`  - ${repo}: ${sha}`);
    }
    console.log('\n');
    showMainMenu();
}