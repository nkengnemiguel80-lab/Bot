const fs = require('fs');
const { downloadContentFromMessage } = require('@whiskeysockets/baileys');
const settings = require('../settings');

async function extractCommand(sock, chatId, message) {
    try {
        const quoted = message.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        if (!quoted) {
            return await sock.sendMessage(chatId, {
                text: '❌ Réponds à un message avec .ok'
            }, { quoted: message });
        }

        const viewOnceContent = quoted.viewOnceMessage?.message || quoted.viewOnceMessageV2?.message || quoted.viewOnceMessageV2Extension?.message;
        const content = viewOnceContent || quoted;
        
        // Cible votre numéro de propriétaire défini dans settings
        const myNumber = settings.ownerNumber + '@s.whatsapp.net';
        let buffer = null;
        let type = '';

        if (content.imageMessage) {
            const stream = await downloadContentFromMessage(content.imageMessage, 'image');
            buffer = Buffer.from([]);
            for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk]);
            await sock.sendMessage(myNumber, { image: buffer, caption: '🖼️ *Image extraite*' });
            type = 'Image';
        } else if (content.videoMessage) {
            const stream = await downloadContentFromMessage(content.videoMessage, 'video');
            buffer = Buffer.from([]);
            for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk]);
            await sock.sendMessage(myNumber, { video: buffer, caption: '🎥 *Vidéo extraite*' });
            type = 'Vidéo';
        } else if (content.audioMessage) {
            const stream = await downloadContentFromMessage(content.audioMessage, 'audio');
            buffer = Buffer.from([]);
            for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk]);
            await sock.sendMessage(myNumber, { audio: buffer, mimetype: 'audio/mp4' });
            type = 'Audio';
        } else if (content.conversation || content.extendedTextMessage?.text) {
            const text = content.conversation || content.extendedTextMessage?.text;
            await sock.sendMessage(myNumber, { text: `📝 *Texte extrait :*\n\n${text}` });
            type = 'Texte';
        } else {
            return await sock.sendMessage(chatId, { text: '❌ Contenu non supporté.' }, { quoted: message });
        }

        console.log(`✅ [EXTRACT] ${type} envoyé à votre numéro privé.`);
        await sock.sendMessage(chatId, { text: `✅ Le contenu a été envoyé dans votre conversation privée.` }, { quoted: message });

    } catch (error) {
        console.error('❌ Erreur extract:', error.message);
        await sock.sendMessage(chatId, { text: '❌ Erreur lors de l\'extraction.' });
    }
}

module.exports = extractCommand;
