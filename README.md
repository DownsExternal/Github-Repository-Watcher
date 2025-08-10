# GitHub Repository Watcher

A Node.js tool that monitors a GitHub profile for new or updated repositories.  
Whenever the target user creates or updates a repository, the watcher will:

- Clone or pull the repo into a local folder (`GitHub Repos` inside this program)
- Send a detailed Discord embed with repository information and latest commit details
---

## Setup

1. **Edit the `.env` file**  
   Fill in the required values:
   ```env
   GITHUB_USERNAME=targetusername
   GITHUB_TOKEN=yourtoken
   DISCORD_WEBHOOK_URL=yourwebhookurl
   CHECK_INTERVAL=60000
   DOWNLOAD_FOLDER=./GitHub Repos

2. Create a .env and paste the stuff above starting at GitHub username to download_folder

3. Create a folder inside of the main directory called Github Repos

4. The download folder portion is asking for the directory that you want the repositories to be downloaded to for example.

C:\Users\Example\Example\Github Repos

5. once done open a command prompt from the main directory and run npm install and then double click the start.bat and the program will launch.