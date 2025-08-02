const { Client, LocalAuth } = require('whatsapp-web.js');
const express = require('express');
const QRCode = require('qrcode');

const app = express();
const PORT = 3000;

let qrCodeData = null;
let isReady = false;
let isConnected = false;

// Initialize WhatsApp client with LocalAuth for persistent sessions
const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: './whatsapp_sessions'
    }),
    puppeteer: {
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--single-process',
            '--disable-gpu'
        ]
    }
});

// Event: QR Code generation
client.on('qr', async (qr) => {
    console.log('📱 QR Code received, generating image...');
    try {
        // Generate QR code as base64 image
        qrCodeData = await QRCode.toDataURL(qr, {
            width: 300,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            }
        });
        console.log('✅ QR Code generated successfully - visit /qr to scan');
    } catch (error) {
        console.error('Error generating QR code:', error);
    }
});

// Event: Client authentication
client.on('authenticated', () => {
    console.log('✅ WhatsApp client authenticated successfully');
    qrCodeData = null; // Clear QR code once authenticated
});

// Event: Client ready
client.on('ready', () => {
    console.log('🎉 WhatsApp bot is ready and connected!');
    isReady = true;
    isConnected = true;
    qrCodeData = null;
    
    console.log(`Connected as: ${client.info.pushname} (${client.info.wid.user})`);
});

// Event: Authentication failure
client.on('auth_failure', (message) => {
    console.log('❌ Authentication failed:', message);
    qrCodeData = null;
    isConnected = false;
});

// Event: Client disconnection  
client.on('disconnected', (reason) => {
    console.log('🔌 Client disconnected:', reason);
    isConnected = false;
    isReady = false;
    qrCodeData = null;
});

// Routes
app.get('/', (req, res) => {
    res.send(`
        <h1>WhatsApp QR Code</h1>
        <p>Status: ${isConnected ? 'Connected' : 'Not Connected'}</p>
        <a href="/qr">View QR Code</a>
    `);
});

app.get('/qr', (req, res) => {
    if (qrCodeData) {
        res.send(`
            <h2>Scan this QR code with WhatsApp</h2>
            <img src="${qrCodeData}" alt="WhatsApp QR Code" />
            <p>Open WhatsApp → Settings → Linked Devices → Link Device → Scan QR</p>
            <script>setTimeout(() => location.reload(), 5000);</script>
        `);
    } else if (isConnected) {
        res.send('<h2>WhatsApp is already connected!</h2>');
    } else {
        res.send('<h2>QR Code not ready yet... Refresh in a few seconds</h2><script>setTimeout(() => location.reload(), 3000);</script>');
    }
});

app.get('/api/qr', (req, res) => {
    res.json({
        success: true,
        qrCode: qrCodeData,
        isConnected: isConnected,
        isReady: isReady
    });
});

app.get('/status', (req, res) => {
    res.json({
        isConnected: isConnected,
        isReady: isReady,
        hasQR: !!qrCodeData
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 WhatsApp QR Server running on http://localhost:${PORT}`);
    console.log('📱 Visit /qr to see the QR code when ready');
});

// Initialize WhatsApp client
console.log('🔄 Initializing WhatsApp client...');
client.initialize();

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('🛑 Shutting down...');
    await client.destroy();
    process.exit(0);
});