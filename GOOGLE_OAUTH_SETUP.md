# Google OAuth Setup Instructions

## Current Error
```
[GSI_LOGGER]: The given origin is not allowed for the given client ID.
Failed to load resource: the server responded with a status of 403
```

This means `http://localhost:3001` is not authorized in your Google Cloud Console.

## Fix Steps

### 1. Go to Google Cloud Console
1. Visit: https://console.cloud.google.com/
2. Select your project (or create one)
3. Navigate to: **APIs & Services** → **Credentials**

### 2. Find Your OAuth 2.0 Client ID
- Look for the client ID: `327965765702-tdm3n5tpjoq5mri996g66qbs7nql1hli.apps.googleusercontent.com`
- Click on it to edit

### 3. Add Authorized JavaScript Origins
In the **Authorized JavaScript origins** section, add:
```
http://localhost:3001
http://localhost:3000
http://127.0.0.1:3001
http://127.0.0.1:3000
```

### 4. Add Authorized Redirect URIs
In the **Authorized redirect URIs** section, add:
```
http://localhost:3001
http://localhost:3000
http://localhost:3001/auth/google/callback
http://localhost:3000/auth/google/callback
```

### 5. Save Changes
- Click **Save**
- Wait a few minutes for changes to propagate

### 6. Restart Your Frontend
After making changes, restart your React app:
```powershell
# Stop the current server (Ctrl+C)
npm start
```

## Verify Configuration

Your Google OAuth Client ID should have:
- **Application type**: Web application
- **Authorized JavaScript origins**: 
  - `http://localhost:3001`
  - `http://localhost:3000`
- **Authorized redirect URIs**:
  - `http://localhost:3001`
  - `http://localhost:3000`

## Notes
- Changes may take 5-10 minutes to propagate
- Make sure you're using the correct OAuth 2.0 Client ID (not the service account key)
- The client ID in your `.env` file should match the one in Google Cloud Console

