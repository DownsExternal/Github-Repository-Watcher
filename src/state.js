import fs from 'fs';
import path from 'path';

const stateFilePath = path.join(process.cwd(), 'state.json');

const initialState = {
    seenRepos: [],
    lastCommitSHA: {}
};

export function loadState() {
    if (fs.existsSync(stateFilePath)) {
        const rawData = fs.readFileSync(stateFilePath);
        return JSON.parse(rawData);
    }
    return initialState;
}

export function saveState(state) {
    fs.writeFileSync(stateFilePath, JSON.stringify(state, null, 2));
}