@echo off
cd /d "c:\Users\HP\Documents\Example2.worktrees\agents-new-folder-push-to-git"
git mv "New folder" chat-app
git commit -m "Add chat-app project folder"
git push
