# Quick Start Guide

Get the Dynamic Form Builder running in 5 minutes!

## Prerequisites Check

Before starting, make sure you have:
- [ ] Node.js installed (check with `node --version`)
- [ ] MongoDB installed and running (check with `mongod --version`)
- [ ] A terminal/command prompt open

## Step 1: Clone/Download Project

You already have the project files in the `dynamic-form-builder` directory.

## Step 2: Setup Backend (2 minutes)

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create environment file
copy .env.example .env

# Start the server
npm run dev
```

The server should now be running on http://localhost:5000

## Step 3: Setup Frontend (2 minutes)

Open a NEW terminal window:

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application should now open automatically at http://localhost:5173

## Step 4: Use the Application (1 minute)

1. Click "Create Form" button
2. Add fields by clicking on field types (Text, Number, etc.)
3. Configure field properties on the right panel
4. Click "Save" then "Publish"
5. Click "Copy Link" to get the shareable form URL
6. Open the URL in a new tab to test form submission
7. Go back to dashboard and click "Responses" to see submitted data
8. Click "Export CSV" to download responses

## Troubleshooting

### MongoDB Not Running
```bash
# Windows: Start MongoDB service
net start MongoDB

# Mac/Linux: Start MongoDB
sudo systemctl start mongod
```

### Port Already in Use
If port 5000 or 5173 is busy, edit the `.env` files:

**Server (.env)**:
```
PORT=5001
```

**Client (.env)**:
```
VITE_API_URL=http://localhost:5001/api
```

### Dependencies Installation Failed
Try clearing npm cache:
```bash
npm cache clean --force
npm install
```

## Next Steps

- Read the full README.md for detailed documentation
- Explore different field types
- Try the drag-and-drop reordering
- Export responses to CSV
- Share forms with others

## Support

If you encounter issues:
1. Check that MongoDB is running
2. Verify both servers are running (backend and frontend)
3. Check browser console for errors
4. Ensure all dependencies are installed

Happy form building! 🚀
