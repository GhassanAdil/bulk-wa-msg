// Direct media messaging test - bypassing frontend issues
import { baileysWhatsAppService } from './server/services/baileys-whatsapp.js';
import fs from 'fs';

console.log('🚀 DIRECT MEDIA MESSAGING TEST');

async function testMediaMessaging() {
    try {
        console.log('\n📱 Checking WhatsApp connection...');
        const status = await baileysWhatsAppService.getStatus();
        console.log('Status:', status);

        if (!status.isConnected || !status.isReady) {
            console.log('❌ WhatsApp not connected. Initializing...');
            await baileysWhatsAppService.initialize();
            
            // Wait for connection
            console.log('⏳ Waiting for WhatsApp connection...');
            await new Promise(resolve => setTimeout(resolve, 5000));
            
            const newStatus = await baileysWhatsAppService.getStatus();
            console.log('New status:', newStatus);
            
            if (!newStatus.isConnected) {
                console.log('❌ Please scan QR code first');
                const qr = await baileysWhatsAppService.getQRCode();
                if (qr) {
                    console.log('📱 QR Code available for scanning');
                }
                return;
            }
        }

        console.log('✅ WhatsApp is connected and ready');

        // Test 1: Text only message
        console.log('\n📝 TEST 1: Text Only Message');
        try {
            await baileysWhatsAppService.sendMessage('971507901022', 'TEST 1: Text only message - direct test');
            console.log('✅ Text message sent successfully');
        } catch (error) {
            console.log('❌ Text message failed:', error.message);
        }

        // Test 2: Media file verification
        console.log('\n📁 TEST 2: Media File Verification');
        const mediaPath = '/home/runner/workspace/uploads/files-1753461375044-179208928.pdf';
        
        try {
            const stats = fs.statSync(mediaPath);
            console.log(`✅ Media file exists: ${stats.size} bytes`);
            
            // Test 3: Media only (no caption)
            console.log('\n📎 TEST 3: Media Only (No Caption)');
            await baileysWhatsAppService.sendMediaMessage('971507901022', mediaPath, '', 'document');
            console.log('✅ Media-only message sent successfully');

            // Wait before next test
            await new Promise(resolve => setTimeout(resolve, 3000));

            // Test 4: Media with caption
            console.log('\n📎📝 TEST 4: Media + Caption');
            await baileysWhatsAppService.sendMediaMessage('971507901022', mediaPath, 'TEST 4: This PDF has a caption message', 'document');
            console.log('✅ Media with caption sent successfully');

        } catch (error) {
            console.log('❌ Media file error:', error.message);
        }

        console.log('\n🎉 ALL TESTS COMPLETED');
        console.log('Check your WhatsApp to verify message delivery');

    } catch (error) {
        console.error('❌ Test failed:', error);
    }
}

// Run the test
testMediaMessaging();