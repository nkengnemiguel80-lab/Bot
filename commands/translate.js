const fetch = require('node-fetch');
const { downloadContentFromMessage } = require('@whiskeysockets/baileys');
const fs = require('fs');
const path = require('path');

const TEMP_DIR = path.join(__dirname, '../tmp');
if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

const LANGUAGES = {
    'fr': 'Français',
    'en': 'Anglais',
    'es': 'Espagnol',
    'de': 'Allemand',
    'it': 'Italien',
    'pt': 'Portugais',
    'ru': 'Russe',
    'ja': 'Japonais',
    'ko': 'Coréen',
    'zh': 'Chinois',
    'ar': 'Arabe',
    'hi': 'Hindi',
    'tr': 'Turc',
    'nl': 'Néerlandais',
    'pl': 'Polonais',
    'sv': 'Suédois',
    'da': 'Danois',
    'fi': 'Finnois',
    'no': 'Norvégien',
    'cs': 'Tchèque',
    'ro': 'Roumain',
    'hu': 'Hongrois',
    'el': 'Grec',
    'he': 'Hébreu',
    'th': 'Thaï',
    'vi': 'Vietnamien',
    'id': 'Indonésien',
    'ms': 'Malais',
    'fa': 'Persan',
    'uk': 'Ukrainien',
};

// Map French name to language code
const LANGUAGE_NAMES = {
    'français': 'fr',
    'francais': 'fr',
    'anglais': 'en',
    'espagnol': 'es',
    'allemand': 'de',
    'italien': 'it',
    'portugais': 'pt',
    'russe': 'ru',
    'japonais': 'ja',
    'coréen': 'ko',
    'coreen': 'ko',
    'chinois': 'zh',
    'arabe': 'ar',
    'hindi': 'hi',
    'turc': 'tr',
    'néerlandais': 'nl',
    'neerlandais': 'nl',
    'polonais': 'pl',
    'suédois': 'sv',
    'suedois': 'sv',
    'danois': 'da',
    'finnois': 'fi',
    'norvégien': 'no',
    'norvegien': 'no',
    'tchèque': 'cs',
    'tcheque': 'cs',
    'roumain': 'ro',
    'hongrois': 'hu',
    'grec': 'el',
    'hébreu': 'he',
    'hebreu': 'he',
    'thaï': 'th',
    'thai': 'th',
    'vietnamien': 'vi',
    'indonésien': 'id',
    'indonesien': 'id',
    'malais': 'ms',
    'persan': 'fa',
    'ukrainien': 'uk',
};

// Transcribe audio using Gemini
async function transcribeAudio(audioBuffer, filename) {
    const audioPath = path.join(TEMP_DIR, filename);
    fs.writeFileSync(audioPath, audioBuffer);

    try {
        const apiKey = process.env.GEMINI_API;
        if (!apiKey) throw new Error('GEMINI_API manquante');

        const base64Audio = audioBuffer.toString('base64');
        const mimeType = filename.endsWith('.mp3') ? 'audio/mpeg' :
                         filename.endsWith('.wav') ? 'audio/wav' :
                         filename.endsWith('.m4a') ? 'audio/mp4' : 'audio/ogg';

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [
                            { text: 'Transcris exactement ce que dit cet audio, sans ajouter de commentaires.' },
                            { inline_data: { mime_type: mimeType, data: base64Audio } }
                        ]
                    }]
                })
            }
        );

        if (response.ok) {
            const data = await response.json();
            const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) return text;
        }

        return null;
    } catch (err) {
        console.error('Gemini transcription error:', err.message);
        return null;
    } finally {
        try { fs.unlinkSync(audioPath); } catch {}
    }
}

// Translate text
async function translateText(text, targetLang) {
    // API 1: Google Translate
    try {
        const response = await fetch(
            `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`
        );
        if (response.ok) {
            const data = await response.json();
            if (data?.[0]?.[0]?.[0]) return data[0][0][0];
        }
    } catch {}

    // API 2: MyMemory
    try {
        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=auto|${targetLang}`
        );
        if (response.ok) {
            const data = await response.json();
            if (data?.responseData?.translatedText) return data.responseData.translatedText;
        }
    } catch {}

    // API 3: Dreaded
    try {
        const response = await fetch(
            `https://api.dreaded.site/api/translate?text=${encodeURIComponent(text)}&lang=${targetLang}`
        );
        if (response.ok) {
            const data = await response.json();
            if (data?.translated) return data.translated;
        }
    } catch {}

    return null;
}

async function handleTranslateCommand(sock, chatId, message, match) {
    try {
        await sock.sendPresenceUpdate('composing', chatId);

        // Determine target language (default: French)
        const rawLang = match?.trim().toLowerCase() || 'fr';
        const targetLang = LANGUAGE_NAMES[rawLang] || rawLang;
        const langName = LANGUAGES[targetLang] || targetLang.toUpperCase();

        if (targetLang === 'help') {
            const langList = Object.entries(LANGUAGES).map(([code, name]) => `${code} - ${name}`).join('\n');
            return sock.sendMessage(chatId, {
                text: `*🌍 TRADUCTEUR*\n\nUsage:\n/translate → traduit en Français\n/translate en → traduit en Anglais\n/translate es → traduit en Espagnol\n\n*Langues disponibles:*\n${langList}`,
            }, { quoted: message });
        }

        const quoted = message.message?.extendedTextMessage?.contextInfo?.quotedMessage;

        if (!quoted) {
            return sock.sendMessage(chatId, {
                text: '❌ Réponds à un message texte ou audio avec /translate'
            }, { quoted: message });
        }

        // Handle audio message
        const audioMsg = quoted.audioMessage || quoted.pttMessage;
        if (audioMsg) {
            await sock.sendMessage(chatId, { text: '🎙️ Transcription de l\'audio en cours...' }, { quoted: message });

            const stream = await downloadContentFromMessage(audioMsg, 'audio');
            let buffer = Buffer.from([]);
            for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk]);

            const filename = `audio_${Date.now()}.ogg`;
            const transcribed = await transcribeAudio(buffer, filename);

            if (!transcribed) {
                return sock.sendMessage(chatId, {
                    text: '❌ Impossible de transcrire cet audio. Réessaie plus tard.'
                }, { quoted: message });
            }

            await sock.sendMessage(chatId, { text: `📝 *Transcription:*\n${transcribed}` }, { quoted: message });

            const translated = await translateText(transcribed, targetLang);
            if (!translated) {
                return sock.sendMessage(chatId, { text: '❌ Traduction échouée.' }, { quoted: message });
            }

            return sock.sendMessage(chatId, {
                text: `🌍 *Traduction en ${langName}:*\n${translated}`
            }, { quoted: message });
        }

        // Handle text message
        const textToTranslate =
            quoted.conversation ||
            quoted.extendedTextMessage?.text ||
            quoted.imageMessage?.caption ||
            quoted.videoMessage?.caption || '';

        if (!textToTranslate) {
            return sock.sendMessage(chatId, {
                text: '❌ Aucun texte trouvé dans ce message.'
            }, { quoted: message });
        }

        const translated = await translateText(textToTranslate, targetLang);
        if (!translated) {
            return sock.sendMessage(chatId, { text: '❌ Traduction échouée. Réessaie plus tard.' }, { quoted: message });
        }

        return sock.sendMessage(chatId, {
            text: `🌍 *Traduction en ${langName}:*\n${translated}`
        }, { quoted: message });

    } catch (error) {
        console.error('❌ Erreur traduction:', error);
        await sock.sendMessage(chatId, {
            text: '❌ Une erreur est survenue. Réessaie plus tard.'
        }, { quoted: message });
    }
}

module.exports = { handleTranslateCommand };