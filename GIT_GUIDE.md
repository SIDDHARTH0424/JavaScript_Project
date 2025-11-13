# Git Setup & Usage Guide

This project is now git-ready! Follow these steps to manage your code with Git.

## 🚀 Initial Setup

### 1. Configure Git (if not already done)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 2. Check Repository Status
```bash
git status
```
This shows which files are tracked, untracked, or modified.

## 📝 Basic Git Workflow

### First Commit
```bash
# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: Thrive Circle Integrated Wellness Hub

- Multi-page web application covering all 11 practicals
- Home, Programs, Planner, Resources, and Community pages
- Interactive features: games, timers, forms, storage
- Modern responsive design with theme toggle
- Complete code documentation with practical references"
```

### View Commit History
```bash
git log
```

### Check Changes
```bash
# See what files changed
git status

# See detailed changes
git diff
```

## 🌿 Branching (Optional)

### Create a New Branch
```bash
git checkout -b feature/new-feature
```

### Switch Between Branches
```bash
# Switch to main branch
git checkout main

# Switch to feature branch
git checkout feature/new-feature
```

### Merge Branches
```bash
git checkout main
git merge feature/new-feature
```

## 📤 Remote Repository (GitHub/GitLab)

### Connect to Remote
```bash
# Add remote repository (replace URL with your repo)
git remote add origin https://github.com/yourusername/thrive-circle.git

# Verify remote
git remote -v
```

### Push to Remote
```bash
# First push (sets upstream)
git push -u origin main

# Subsequent pushes
git push
```

### Pull from Remote
```bash
git pull origin main
```

## 🔄 Daily Workflow

### Making Changes
```bash
# 1. Make your code changes
# 2. Check what changed
git status
git diff

# 3. Stage changes
git add <file>          # Add specific file
git add .               # Add all changes

# 4. Commit with descriptive message
git commit -m "Description of changes"

# 5. Push to remote (if using)
git push
```

### Commit Message Best Practices
```
Short summary (50 chars or less)

More detailed explanation if needed. Can wrap to multiple lines.
- Bullet points for multiple changes
- Reference practical numbers if applicable
- Describe what changed and why
```

Examples:
```
Add session bundle calculator to programs page

Implements Practical 5 concepts:
- Array methods for cart calculations
- Conditional discounts based on quantity
- Form submission handling
- Real-time cost estimation
```

## 🗂️ Ignored Files

The `.gitignore` file ensures these don't get committed:
- OS files (`.DS_Store`, `Thumbs.db`)
- IDE files (`.vscode/`, `.idea/`)
- Logs and temporary files
- Node modules (if added later)
- Python cache files

## 📋 Quick Reference

| Command | Description |
|---------|-------------|
| `git status` | Check repository status |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Commit changes |
| `git log` | View commit history |
| `git diff` | See changes |
| `git push` | Upload to remote |
| `git pull` | Download from remote |
| `git clone <url>` | Clone repository |

## 🆘 Common Issues

### Undo Last Commit (Keep Changes)
```bash
git reset --soft HEAD~1
```

### Undo Changes to a File
```bash
git checkout -- <filename>
```

### See Remote URL
```bash
git remote get-url origin
```

### Change Remote URL
```bash
git remote set-url origin <new-url>
```

## 📦 Project-Specific Notes

- **Binary Files**: Images, PDFs, DOCX files are handled as binary
- **Line Endings**: `.gitattributes` ensures consistent line endings (LF)
- **Python Files**: `scripts/generate_doc.py` is tracked
- **Generated Files**: `Integrated_Web_App.zip` should be in `.gitignore`

## 🎯 Next Steps

1. ✅ Repository initialized
2. ✅ `.gitignore` configured
3. ✅ `.gitattributes` set up
4. ⬜ Make initial commit
5. ⬜ (Optional) Push to GitHub/GitLab
6. ⬜ Share repository URL with instructors

---

**Note**: This project is ready for version control. Use Git to track changes, collaborate, and maintain a history of your work!

