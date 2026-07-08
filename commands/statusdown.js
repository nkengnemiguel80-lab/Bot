// commands/statusdown.js
const fs = require("fs");
const path = require("path");
const { downloadContentFromMessage } = require("@whiskeysockets/baileys");
const settings = require("../settings");

// Construit le JID WhatsApp du propriétaire à partir de settings.ownerNumber
function getOwnerJid() {
    let number = (settings.ownerNumber || '').replace(/\D/g, '');
    if (!number.startsWith('237')) {
        number = '237' + number; // ⚠️ Ajuste l'indicatif si ton numéro n'est pas camerounais
    }
    return `${number}@s.whatsapp.net`;
}

module.exports = {
    name: "statusdown",
    description: "Télécharge le statut d'un contact (répondre au statut avec la commande) et l'envoie au propriétaire en privé, sans confirmation dans le chat.",
    run: async ({ sock, msg, replyWithTag }) => {
        try {
            const remoteJid = msg.key.remoteJid;
            const ownerJid = getOwnerJid();

            // Vérifie si on répond à un message
            const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
            if (!quoted) {
                return; // Silencieux : pas de message d'erreur dans le chat
            }

            // Extraire le vrai message (peut être dans viewOnceMessage, ephemeralMessage, ou direct)
            let realMsg = quoted.viewOnceMessage?.message ||
                quoted.viewOnceMessageV2?.message ||
                quoted.viewOnceMessageV2Extension?.message ||
                quoted.ephemeralMessage?.message ||
                quoted;

            // Détecter le type de média
            const imageMsg = realMsg.imageMessage;
            const videoMsg = realMsg.videoMessage;
            const audioMsg = realMsg.audioMessage;

            if (!imageMsg && !videoMsg && !audioMsg) {
                return; // Silencieux
            }

            const mediaType = imageMsg ? "image" : videoMsg ? "video" : "audio";
            const mediaMsg = imageMsg || videoMsg || audioMsg;

            const stream = await downloadContentFromMessage(mediaMsg, mediaType);
            const chunks = [];
            for await (const chunk of stream) chunks.push(chunk);

            const ext = mediaType === "video" ? "mp4" : mediaType === "audio" ? "ogg" : "jpg";
            const downloadDir = path.join(__dirname, '../downloads');
            if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir, { recursive: true });

            const fileName = `status_${Date.now()}.${ext}`;
            const filePath = path.join(downloadDir, fileName);
            fs.writeFileSync(filePath, Buffer.concat(chunks));

            // Envoi du fichier
            const messageOptions = {};
            if (mediaType === "image") {
                messageOptions.image = { url: filePath };
            } else if (mediaType === "video") {
                messageOptions.video = { url: filePath };
            } else {
                messageOptions.audio = { url: filePath };
                messageOptions.mimetype = 'audio/mp4';
            }
            messageOptions.caption = "✅ *Statut téléchargé avec succès !*";

            // Envoi systématique en message privé au propriétaire du bot — aucune confirmation ailleurs
            await sock.sendMessage(ownerJid, messageOptions);

            // Nettoyage immédiat
            try {
                if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
            } catch (e) {
                console.error('[Cleanup Error]:', e.message);
            }

        } catch (err) {
            console.error('[StatusDown Error]:', err);
            // Silencieux : pas de message d'erreur dans le chat
        }
    }
};
