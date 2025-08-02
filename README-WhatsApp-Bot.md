# WhatsApp Bot for Replit

A WhatsApp bot built with Node.js and whatsapp-web.js, designed to run smoothly on Replit with web-based QR code display.

## Features

- **Web-based QR Code Display**: No terminal QR codes - scan from `/qr` page
- **Persistent Sessions**: Uses LocalAuth to maintain WhatsApp connection across restarts
- **Message Handling**: Responds to simple commands like "hello", "help", "status", "time"
- **Web Dashboard**: Real-time status monitoring at `/` endpoint
- **Replit Optimized**: Configured specifically for Replit's environment

## Quick Start

### 1. Installation

```bash
# Copy the package.json
cp whatsapp-bot-package.json package.json

# Install dependencies
npm install
```

### 2. Run the Bot

```bash
# Start the bot
npm start

# Or for development with auto-restart
npm run dev
```

### 3. Connect WhatsApp

1. Open your Replit project URL
2. Navigate to `/qr` endpoint (e.g., `https://your-project.your-username.repl.co/qr`)
3. Scan the QR code with your WhatsApp mobile app:
   - Open WhatsApp → Settings → Linked Devices → Link a Device
4. Your bot will be connected and ready!

## Available Endpoints

- `/` - Bot status dashboard with real-time updates
- `/qr` - QR code display page for WhatsApp connection
- `/api/status` - JSON status endpoint for programmatic access
- `/health` - Health check endpoint

## Bot Commands

Send these messages to your bot to test functionality:

- **"hello"** - Get a greeting response
- **"help"** - Show available commands  
- **"status"** - Get bot status information
- **"time"** - Get current server time

## Replit Configuration

### Environment Setup

The bot is pre-configured for Replit with:

- Puppeteer headless mode with optimized Chrome flags
- LocalAuth session storage in `./whatsapp_sessions` directory
- Express server on port 3000 (or PORT environment variable)
- Auto-refresh web pages for status updates

### Keeping the Bot Running

1. **Always On**: Enable "Always On" in your Replit project to keep the bot running 24/7
2. **Monitor**: Check the status dashboard regularly at your project URL
3. **Reconnect**: If disconnected, visit `/qr` to reconnect

### File Structure

```
├── whatsapp-bot.js           # Main bot application
├── whatsapp-bot-package.json # Dependencies and scripts
├── whatsapp_sessions/        # LocalAuth session data (auto-created)
└── README-WhatsApp-Bot.md    # This documentation
```

## Troubleshooting

### Common Issues

1. **QR Code Not Appearing**
   - Wait 30-60 seconds for initialization
   - Refresh the `/qr` page
   - Check console logs for errors

2. **Bot Disconnects Frequently**
   - This is normal for WhatsApp Web
   - The bot will auto-reconnect when needed
   - Enable "Always On" in Replit settings

3. **Messages Not Responding**
   - Ensure the bot shows "Ready" status on dashboard
   - Check that WhatsApp is connected (green status)
   - Try sending "help" command first

### Session Management

- Sessions are stored in `./whatsapp_sessions/` directory
- Sessions persist across bot restarts
- To reset: delete the sessions folder and reconnect

## Development Tips

### Adding New Commands

Add message handlers in the `client.on('message')` event:

```javascript
else if (message.body.toLowerCase().includes('mycommand')) {
    await message.reply('My custom response!');
    console.log('Handled custom command');
}
```

### Customizing Responses

Modify the response text in the message handlers to personalize your bot's behavior.

### Adding Features

The bot structure supports:
- Media message handling
- Group message management
- Contact management
- Scheduled messages
- Database integration

## Security Notes

- Never share your session files
- Don't expose sensitive information in bot responses
- Monitor bot usage to prevent spam
- Consider rate limiting for production use

## Support

For issues specific to this bot implementation:
1. Check the Replit console logs
2. Verify WhatsApp connection status
3. Ensure all dependencies are installed
4. Try restarting the bot

The bot is designed to be stable and self-recovering, making it ideal for running on Replit's platform.