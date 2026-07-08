// 🧹 Fix for ENOSPC / temp overflow in hosted panels
const fs = require('fs');
const path = require('path');

// Redirect temp storage away from system /tmp
const customTemp = path.join(process.cwd(), 'temp');
if (!fs.existsSync(customTemp)) fs.mkdirSync(customTemp, { recursive: true });
process.env.TMPDIR = customTemp;
process.env.TEMP = customTemp;
process.env.TMP = customTemp;

// Auto-cleaner every 3 hours
setInterval(() => {
  fs.readdir(customTemp, (err, files) => {
    if (err) return;
    for (const file of files) {
      const filePath = path.join(customTemp, file);
      fs.stat(filePath, (err, stats) => {
        if (!err && Date.now() - stats.mtimeMs > 3 * 60 * 60 * 1000) {
          fs.unlink(filePath, () => {});
        }
      });
    }
  });
  console.log('🧹 Temp folder auto-cleaned');
}, 3 * 60 * 60 * 1000);

const settings = require('./settings');
require('./config.js');
const { isBanned } = require('./lib/isBanned');
const yts = require('yt-search');
const { fetchBuffer } = require('./lib/myfunc');
const fetch = require('node-fetch');
const ytdl = require('ytdl-core');
const axios = require('axios');
const ffmpeg = require('fluent-ffmpeg');
const { isSudo } = require('./lib/index');
const isOwnerOrSudo = require('./lib/isOwner');
const { autotypingCommand, isAutotypingEnabled, handleAutotypingForMessage, handleAutotypingForCommand, showTypingAfterCommand } = require('./commands/autotyping');
const { autoreadCommand, isAutoreadEnabled, handleAutoread } = require('./commands/autoread');

// Command imports
const tagAllCommand = require('./commands/tagall');
const helpCommand = require('./commands/help');
const banCommand = require('./commands/ban');
const { promoteCommand } = require('./commands/promote');
const { demoteCommand } = require('./commands/demote');
const muteCommand = require('./commands/mute');
const unmuteCommand = require('./commands/unmute');
const stickerCommand = require('./commands/sticker');
const isAdmin = require('./lib/isAdmin');
const warnCommand = require('./commands/warn');
const warningsCommand = require('./commands/warnings');
const ttsCommand = require('./commands/tts');
const { tictactoeCommand, handleTicTacToeMove } = require('./commands/tictactoe');
const { incrementMessageCount, topMembers } = require('./commands/topmembers');
const ownerCommand = require('./commands/owner');
const extractCommand=require('./commands/emoextract.js')
const deleteCommand = require('./commands/delete');
const { handleAntilinkCommand, handleLinkDetection } = require('./commands/antilink');
const { handleAntitagCommand, handleTagDetection } = require('./commands/antitag');
const { Antilink } = require('./lib/antilink');
const { handleMentionDetection, mentionToggleCommand, setMentionCommand } = require('./commands/mention');
const memeCommand = require('./commands/meme');
const tagCommand = require('./commands/tag');
const tagNotAdminCommand = require('./commands/tagnotadmin');
const hideTagCommand = require('./commands/hidetag');
const jokeCommand = require('./commands/joke');
const quoteCommand = require('./commands/quote');
const factCommand = require('./commands/fact');
const weatherCommand = require('./commands/weather');
const newsCommand = require('./commands/news');
const kickCommand = require('./commands/kick');
const simageCommand = require('./commands/simage');
const attpCommand = require('./commands/attp');
const { startHangman, guessLetter } = require('./commands/hangman');
const { startTrivia, answerTrivia } = require('./commands/trivia');
const { complimentCommand } = require('./commands/compliment');
const { insultCommand } = require('./commands/insult');
const { eightBallCommand } = require('./commands/eightball');
const { lyricsCommand } = require('./commands/lyrics');
const { dareCommand } = require('./commands/dare');
const { truthCommand } = require('./commands/truth');
const { clearCommand } = require('./commands/clear');
const pingCommand = require('./commands/ping');
const aliveCommand = require('./commands/alive');
const blurCommand = require('./commands/img-blur');
const { welcomeCommand, handleJoinEvent } = require('./commands/welcome');
const { goodbyeCommand, handleLeaveEvent } = require('./commands/goodbye');
const githubCommand = require('./commands/github');
const { handleAntiBadwordCommand, handleBadwordDetection } = require('./lib/antibadword');
const antibadwordCommand = require('./commands/antibadword');
const { handleChatbotCommand, handleChatbotResponse } = require('./commands/chatbot');
const takeCommand = require('./commands/take');
const { flirtCommand } = require('./commands/flirt');
const characterCommand = require('./commands/character');
const wastedCommand = require('./commands/wasted');
const shipCommand = require('./commands/ship');
const groupInfoCommand = require('./commands/groupinfo');
const helpiaCommand = require('./commands/helpia');
const helpdowCommand= require('./commands/helpdow');
const helpgenCommand= require('./commands/helpgen');
const helpgameCommand= require('./commands/helpgame');
const helpownerCommand=require('./commands/helpowner');
const resetlinkCommand = require('./commands/resetlink');
const staffCommand = require('./commands/staff');
const unbanCommand = require('./commands/unban');
const emojimixCommand = require('./commands/emojimix');
const { handlePromotionEvent } = require('./commands/promote');
const { handleDemotionEvent } = require('./commands/demote');
const viewOnceCommand = require('./commands/viewonce');
const clearSessionCommand = require('./commands/clearsession');
const statusallCommand = require('./commands/autostatus');
const { simpCommand } = require('./commands/simp');
const { stupidCommand } = require('./commands/stupid');
const stickerTelegramCommand = require('./commands/stickertelegram');
const textmakerCommand = require('./commands/textmaker');
const { handleAntideleteCommand, handleMessageRevocation, storeMessage } = require('./commands/antidelete');
const clearTmpCommand = require('./commands/cleartmp');
const setProfilePicture = require('./commands/setpp');
const { setGroupDescription, setGroupName, setGroupPhoto } = require('./commands/groupmanage');
const instagramCommand = require('./commands/instagram');
const facebookCommand = require('./commands/facebook');
const spotifyCommand = require('./commands/spotify');
const playCommand = require('./commands/play');
const tiktokCommand = require('./commands/tiktok');
const songCommand = require('./commands/song');
const { aiCommand } = require('./commands/ai');
const urlCommand = require('./commands/url');
const { handleTranslateCommand } = require('./commands/translate');
const { handleSsCommand } = require('./commands/ss');
const { reactToAllMessages, handleAreactCommand } = require('./lib/reactions');
const { goodnightCommand } = require('./commands/goodnight');
const { shayariCommand } = require('./commands/shayari');
const { rosedayCommand } = require('./commands/roseday');
const imagineCommand = require('./commands/imagine');
const videoCommand = require('./commands/video');
const sudoCommand = require('./commands/sudo');
const { miscCommand, handleHeart } = require('./commands/misc');
const { animeCommand } = require('./commands/anime');
const { piesCommand, piesAlias } = require('./commands/pies');
const stickercropCommand = require('./commands/stickercrop');
const updateCommand = require('./commands/update');
const removebgCommand = require('./commands/removebg');
const { reminiCommand } = require('./commands/remini');
const { igsCommand } = require('./commands/igs');
const { anticallCommand, readState: readAnticallState } = require('./commands/anticall');
const { pmblockerCommand, readState: readPmBlockerState } = require('./commands/pmblocker');
const settingsCommand = require('./commands/settings');
const viewPhotoCommand = require('./commands/pp');
const onlineCommand = require('./commands/online');
const soraCommand = require('./commands/sora');

const predictCommand = require('./commands/predict');
const execute = require('./commands/multipayer')
const statusDownCommand = require('./commands/statusdown');
const adminCommand = require('./commands/helpadmin')

const PREFIX = '.';

global.packname = settings.packname;
global.author = settings.author;
global.channelLink = "https://whatsapp.com/channel/0029Va90zAnIHphOuO8Msp3A";
global.ytch = "Verison 20";

async function handleMessages(sock, messageUpdate, printLog) {
    try {
        const { messages, type } = messageUpdate;
        if (type !== 'notify') return;

        const message = messages[0];
        if (!message?.message) return;

        await handleAutoread(sock, message);

        if (message.message) {
            storeMessage(sock, message);
        }

        if (message.message?.protocolMessage?.type === 0) {
            await handleMessageRevocation(sock, message);
            return;
        }

        const chatId = message.key.remoteJid;
        const senderId = message.key.participant || message.key.remoteJid;
        const isGroup = chatId.endsWith('@g.us');
        const senderIsSudo = await isSudo(senderId);
        const senderIsOwnerOrSudo = await isOwnerOrSudo(senderId, sock, chatId);

        if (message.message?.buttonsResponseMessage) {
            const buttonId = message.message.buttonsResponseMessage.selectedButtonId;
            const chatId = message.key.remoteJid;
            
            if (buttonId === 'channel') {
                await sock.sendMessage(chatId, { 
                    text: '📢 *Join our Channel:*\nhttps://whatsapp.com/channel/0029Va90zAnIHphOuO8Msp3A' 
                }, { quoted: message });
                return;
            } else if (buttonId === 'owner') {
                const ownerCommand = require('./commands/owner');
                await ownerCommand(sock, chatId);
                return;
            } else if (buttonId === 'support') {
                await sock.sendMessage(chatId, { 
                    text: `🔗 *Support*\n\nhttps://chat.whatsapp.com/GA4WrOFythU6g3BFVubYM7?mode=wwt` 
                }, { quoted: message });
                return;
            }
        }

        const userMessage = (
            message.message?.conversation?.trim() ||
            message.message?.extendedTextMessage?.text?.trim() ||
            message.message?.imageMessage?.caption?.trim() ||
            message.message?.videoMessage?.caption?.trim() ||
            message.message?.buttonsResponseMessage?.selectedButtonId?.trim() ||
            ''
        ).toLowerCase().replace(/\.\s+/g, '.').trim();

        const rawText = message.message?.conversation?.trim() ||
            message.message?.extendedTextMessage?.text?.trim() ||
            message.message?.imageMessage?.caption?.trim() ||
            message.message?.videoMessage?.caption?.trim() ||
            '';

        if (userMessage.startsWith(PREFIX)) {
            console.log(`📝 Command used in ${isGroup ? 'group' : 'private'}: ${userMessage}`);
        }

        let isPublic = true;
        try {
            const data = JSON.parse(fs.readFileSync('./data/messageCount.json'));
            if (typeof data.isPublic === 'boolean') isPublic = data.isPublic;
        } catch (error) {
            console.error('Error checking access mode:', error);
        }

        const isOwnerOrSudoCheck = message.key.fromMe || senderIsOwnerOrSudo;

        if (isBanned(senderId) && !userMessage.startsWith(PREFIX + 'unban')) {
            if (Math.random() < 0.1) {
                await sock.sendMessage(chatId, {
                    text: '❌ You are banned from using the bot. Contact an admin to get unbanned.',
                });
            }
            return;
        }

        if (/^[1-9]$/.test(userMessage) || userMessage.toLowerCase() === 'surrender') {
            await handleTicTacToeMove(sock, chatId, senderId, userMessage);
            return;
        }

        if (!message.key.fromMe) incrementMessageCount(chatId, senderId);

        if (isGroup) {
            if (userMessage) {
                await handleBadwordDetection(sock, chatId, message, userMessage, senderId);
            }
            await Antilink(message, sock);
        }

        if (!isGroup && !message.key.fromMe && !senderIsSudo) {
            try {
                const pmState = readPmBlockerState();
                if (pmState.enabled) {
                    await sock.sendMessage(chatId, { text: pmState.message || 'Private messages are blocked. Please contact the owner in groups only.' });
                    await new Promise(r => setTimeout(r, 1500));
                    try { await sock.updateBlockStatus(chatId, 'block'); } catch (e) { }
                    return;
                }
            } catch (e) { }
        }

        if (!userMessage.startsWith(PREFIX)) {
            // await handleAutotypingForMessage(sock, chatId, userMessage); // désactivé

            if (isGroup) {
                await handleTagDetection(sock, chatId, message, senderId);
                await handleMentionDetection(sock, chatId, message);
                
                if (isPublic || isOwnerOrSudoCheck) {
                    await handleChatbotResponse(sock, chatId, message, userMessage, senderId);
                }
            }
            return;
        }

        if (!isPublic && !isOwnerOrSudoCheck) {
            return;
        }

        const p = PREFIX;
        const adminCommands = [`${p}mute`, `${p}unmute`, `${p}ban`, `${p}unban`, `${p}antidelete`, `${p}promote`, `${p}demote`, `${p}kick`, `${p}tagall`, `${p}tagnotadmin`, `${p}hidetag`, `${p}antilink`, `${p}antitag`, `${p}setgdesc`, `${p}setgname`, `${p}setgpp`];
        const isAdminCommand = adminCommands.some(cmd => userMessage.startsWith(cmd));

        const ownerCommands = [`${p}mode`, `${p}autostatus`, `${p}statusdown`, `${p}st`, `${p}antidelete`, `${p}me`, `${p}cleartmp`, `${p}setpp`, `${p}clearsession`, `${p}areact`, `${p}autoreact`, `${p}autotyping`, `${p}autoread`, `${p}pmblocker`];
        const isOwnerCommand = ownerCommands.some(cmd => userMessage.startsWith(cmd));

        let isSenderAdmin = false;
        let isBotAdmin = false;

        if (isGroup && isAdminCommand) {
            const adminStatus = await isAdmin(sock, chatId, senderId);
            isSenderAdmin = adminStatus.isSenderAdmin;
            isBotAdmin = adminStatus.isBotAdmin;

            if (!isBotAdmin) {
                await sock.sendMessage(chatId, { text: 'Le bot doit etre admin pour utiliser cette commande.' }, { quoted: message });
                return;
            }

            if (
                userMessage.startsWith(`${p}mute`) ||
                userMessage === `${p}unmute` ||
                userMessage.startsWith(`${p}ban`) ||
                userMessage.startsWith(`${p}unban`) ||
                userMessage.startsWith(`${p}promote`) ||
                userMessage.startsWith(`${p}demote`)
            ) {
                if (!isSenderAdmin && !message.key.fromMe) {
                    await sock.sendMessage(chatId, {
                        text: 'Seul les administrateurs peuvent utiliser cette commande.',
                    }, { quoted: message });
                    return;
                }
            }
        }

        if (isOwnerCommand) {
            if (!message.key.fromMe && !senderIsOwnerOrSudo) {
                await sock.sendMessage(chatId, { text: '❌ seul le proprietaire peut utiliser ou un utilisateur dans la liste sudo !' });
                return;
            }
        }

        let commandExecuted = false;

        switch (true) {
            case userMessage === `${p}simage`: {
                const quotedMessage = message.message?.extendedTextMessage?.contextInfo?.quotedMessage;
                if (quotedMessage?.stickerMessage) {
                    await simageCommand(sock, quotedMessage, chatId);
                } else {
                    await sock.sendMessage(chatId, { text: `Repond a une sticker avec ${p}simage pour le convertir.` }, { quoted: message });
                }
                commandExecuted = true;
                break;
            }
            case userMessage.startsWith(`${p}statusdown`):
            case userMessage.startsWith(`${p}st`):
                await statusDownCommand.run({ sock, msg: message, replyWithTag: async (sock, jid, msg, text) => {
                    await sock.sendMessage(jid, { text }, { quoted: msg });
                }});
                break;

            case userMessage.startsWith(`${p}kick`):
                const mentionedJidListKick = message.message.extendedTextMessage?.contextInfo?.mentionedJid || [];
                await kickCommand(sock, chatId, senderId, mentionedJidListKick, message);
                break;
            case userMessage.startsWith(`${p}uc`):
            case userMessage.startsWith(`${p}undercover`): {
                const args = rawText.trim().split(/\s+/).slice(1);
                await execute(sock, message, args);
                commandExecuted = true;
                break;
            }
            
            case userMessage.startsWith(`${p}mute`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const muteArg = parts[1];
                    const muteDuration = muteArg !== undefined ? parseInt(muteArg, 10) : undefined;
                    if (muteArg !== undefined && (isNaN(muteDuration) || muteDuration <= 0)) {
                        await sock.sendMessage(chatId, { text: `Please provide a valid number of minutes or use ${p}mute with no number to mute immediately.` }, { quoted: message });
                    } else {
                        await muteCommand(sock, chatId, senderId, message, muteDuration);
                    }
                }
                break;
            case userMessage === `${p}unmute`:
                await unmuteCommand(sock, chatId, senderId);
                break;
            case userMessage.startsWith(`${p}ban`):
                if (!isGroup) {
                    if (!message.key.fromMe && !senderIsSudo) {
                        await sock.sendMessage(chatId, { text: `seul le proprietaire/sudo peut utiliser ${p}unban.` }, { quoted: message });
                        break;
                    }
                }
                await banCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}unban`):
                if (!isGroup) {
                    if (!message.key.fromMe && !senderIsSudo) {
                        await sock.sendMessage(chatId, { text: `seul le proprietaire/sudo peut utiliser ${p}unban.` }, { quoted: message });
                        break;
                    }
                }
                await unbanCommand(sock, chatId, message);
                break;
            case userMessage === `${p}help` || userMessage === `${p}menu` || userMessage === `${p}bot` || userMessage === `${p}list`:
                await helpCommand(sock, chatId, message, global.channelLink);
                commandExecuted = true;
                break;
            case userMessage === `${p}ia` || userMessage === `${p}IA`:
                await helpiaCommand(sock, chatId, message, global.channelLink);
                commandExecuted = true;
                break;
            case userMessage === `${p}tools`:
                await helpgenCommand(sock, chatId, message, global.channelLink);
                commandExecuted = true;
                break;
            case userMessage === `${p}owner`:
                await helpownerCommand(sock, chatId, message, global.channelLink);
                commandExecuted = true;
                break;
            case userMessage === `${p}admin`:
                await adminCommand(sock, chatId, message, global.channelLink);
                commandExecuted = true;
                break;
            case userMessage === `${p}data`:
                await helpdowCommand(sock, chatId, message, global.channelLink);
                commandExecuted = true;
                break;
            case userMessage === `${p}game` || userMessage === `${p}jeux`:
                await helpgameCommand(sock, chatId, message, global.channelLink);
                commandExecuted = true;
                break;
            case userMessage === `${p}sticker` || userMessage === `${p}s`:
                await stickerCommand(sock, chatId, message);
                commandExecuted = true;
                break;
            case userMessage === `${p}me`:
                await extractCommand(sock, chatId, message);
                break;
            case userMessage === `${p}statusall`:
                await statusallCommand.run({
                    sock,
                    msg: message,
                    replyWithTag: async (sock, jid, msg, text) => {
                        await sock.sendMessage(jid, { text }, { quoted: msg });
                    }
                });
                break;

            case userMessage.startsWith(`${p}warnings`):
                const mentionedJidListWarnings = message.message.extendedTextMessage?.contextInfo?.mentionedJid || [];
                await warningsCommand(sock, chatId, mentionedJidListWarnings);
                break;
            case userMessage.startsWith(`${p}warn`):
                const mentionedJidListWarn = message.message.extendedTextMessage?.contextInfo?.mentionedJid || [];
                await warnCommand(sock, chatId, senderId, mentionedJidListWarn, message);
                break;
            case userMessage.startsWith(`${p}tts`):
                const text = userMessage.slice(p.length + 3).trim();
                await ttsCommand(sock, chatId, text, message);
                break;
            case userMessage.startsWith(`${p}delete`) || userMessage.startsWith(`${p}del`):
                await deleteCommand(sock, chatId, message, senderId);
                break;
            case userMessage.startsWith(`${p}attp`):
                await attpCommand(sock, chatId, message);
                break;

            case userMessage === `${p}settings`:
                await settingsCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}predict`):
                const leagueName = userMessage.split(' ')[1];
                if (leagueName) {
                    predictCommand(sock, chatId, message, leagueName); 
                } else {
                    sock.sendMessage(chatId, { 
                        text: `Veuillez merntionner le championnat\n Exemple ${p}predict ligue 1`,
                    }, { quoted: message });
                }
                break;
        
            case userMessage.startsWith(`${p}mode`):
                if (!message.key.fromMe && !senderIsOwnerOrSudo) {
                    await sock.sendMessage(chatId, { text: 'Seul le proprietaire peut utiliser cette commande !' }, { quoted: message });
                    return;
                }
                let data;
                try {
                    data = JSON.parse(fs.readFileSync('./data/messageCount.json'));
                } catch (error) {
                    console.error('Error reading access mode:', error);
                    await sock.sendMessage(chatId, { text: 'Failed to read bot mode status' });
                    return;
                }

                const action = userMessage.split(' ')[1]?.toLowerCase();
                if (!action) {
                    const currentMode = data.isPublic ? 'public' : 'private';
                    await sock.sendMessage(chatId, {
                        text: `Current bot mode: *${currentMode}*\n\nUsage: ${p}mode public/private`,
                    }, { quoted: message });
                    return;
                }

                if (action !== 'public' && action !== 'private') {
                    await sock.sendMessage(chatId, {
                        text: `Usage: ${p}mode public/private`,
                    }, { quoted: message });
                    return;
                }

                try {
                    data.isPublic = action === 'public';
                    fs.writeFileSync('./data/messageCount.json', JSON.stringify(data, null, 2));
                    await sock.sendMessage(chatId, { text: `Bot is now in *${action}* mode` });
                } catch (error) {
                    console.error('Error updating access mode:', error);
                    await sock.sendMessage(chatId, { text: 'Failed to update bot access mode' });
                }
                break;
            case userMessage.startsWith(`${p}anticall`):
                if (!message.key.fromMe && !senderIsOwnerOrSudo) {
                    await sock.sendMessage(chatId, { text: 'Seul le proprietaire ou un utilisateur dans la liste sudo peut utiliser cette commande'});
                }
                {
                    const args = userMessage.split(' ').slice(1).join(' ');
                    await anticallCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}pmblocker`):
                {
                    const args = userMessage.split(' ').slice(1).join(' ');
                    await pmblockerCommand(sock, chatId, message, args);
                }
                commandExecuted = true;
                break;
            case userMessage === `${p}tagall`:
                await tagAllCommand(sock, chatId, senderId, message);
                break;
            case userMessage === `${p}tagnotadmin`:
                await tagNotAdminCommand(sock, chatId, senderId, message);
                break;
            case userMessage.startsWith(`${p}hidetag`):
                {
                    const messageText = rawText.slice(p.length + 7).trim();
                    const replyMessage = message.message?.extendedTextMessage?.contextInfo?.quotedMessage || null;
                    await hideTagCommand(sock, chatId, senderId, messageText, replyMessage, message);
                }
                break;
            
            case userMessage.startsWith(`${p}tag`):
                const messageText = rawText.slice(p.length + 3).trim();
                const replyMessage = message.message?.extendedTextMessage?.contextInfo?.quotedMessage || null;
                await tagCommand(sock, chatId, senderId, messageText, replyMessage, message);
                break;
            case userMessage.startsWith(`${p}antilink`):
                if (!isGroup) {
                    await sock.sendMessage(chatId, { text: 'This command can only be used in groups.' }, { quoted: message });
                    return;
                }
                if (!isBotAdmin) {
                    await sock.sendMessage(chatId, { text: 'Please make the bot an admin first.' }, { quoted: message });
                    return;
                }
                await handleAntilinkCommand(sock, chatId, userMessage, senderId, isSenderAdmin, message);
                break;
            case userMessage.startsWith(`${p}antitag`):
                if (!isGroup) {
                    await sock.sendMessage(chatId, { text: 'This command can only be used in groups.' }, { quoted: message });
                    return;
                }
                if (!isBotAdmin) {
                    await sock.sendMessage(chatId, { text: 'Please make the bot an admin first.' }, { quoted: message });
                    return;
                }
                await handleAntitagCommand(sock, chatId, userMessage, senderId, isSenderAdmin, message);
                break;
            case userMessage === `${p}meme`:
                await memeCommand(sock, chatId, message);
                break;
            case userMessage === `${p}joke`:
                await jokeCommand(sock, chatId, message);
                break;
            case userMessage === `${p}quote`:
                await quoteCommand(sock, chatId, message);
                break;
            case userMessage === `${p}fact`:
                await factCommand(sock, chatId, message, message);
                break;
            case userMessage.startsWith(`${p}weather`):
                const city = userMessage.slice(p.length + 7).trim();
                if (city) {
                    await weatherCommand(sock, chatId, message, city);
                } else {
                    await sock.sendMessage(chatId, { text: `Please specify a city, e.g., ${p}weather London` }, { quoted: message });
                }
                break;
            case userMessage === `${p}news`:
                await newsCommand(sock, chatId);
                break;
            case userMessage.startsWith(`${p}ttt`) || userMessage.startsWith(`${p}tictactoe`):
                const tttText = userMessage.split(' ').slice(1).join(' ');
                await tictactoeCommand(sock, chatId, senderId, tttText);
                break;
            case userMessage.startsWith(`${p}move`):
                const position = parseInt(userMessage.split(' ')[1]);
                if (isNaN(position)) {
                    await sock.sendMessage(chatId, { text: 'Please provide a valid position number for Tic-Tac-Toe move.' }, { quoted: message });
                } else {
                    tictactoeMove(sock, chatId, senderId, position);
                }
                break;
            
            case userMessage === `${p}chip`:
                await viewPhotoCommand(sock, chatId, message);
                break;

            case userMessage === `${p}online`:
                await onlineCommand(sock, chatId, message);
                break;
            case userMessage === `${p}topmembers`:
                topMembers(sock, chatId, isGroup);
                break;
            case userMessage.startsWith(`${p}hangman`):
                startHangman(sock, chatId);
                break;
            case userMessage.startsWith(`${p}guess`):
                const guessedLetter = userMessage.split(' ')[1];
                if (guessedLetter) {
                    guessLetter(sock, chatId, guessedLetter);
                } else {
                    sock.sendMessage(chatId, { text: `Please guess a letter using ${p}guess <letter>` }, { quoted: message });
                }
                break;
            case userMessage.startsWith(`${p}trivia`):
                startTrivia(sock, chatId);
                break;
            case userMessage.startsWith(`${p}answer`):
                const answer = userMessage.split(' ').slice(1).join(' ');
                if (answer) {
                    answerTrivia(sock, chatId, answer);
                } else {
                    sock.sendMessage(chatId, { text: `Please provide an answer using ${p}answer <answer>` }, { quoted: message });
                }
                break;
            case userMessage.startsWith(`${p}compliment`):
                await complimentCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}insult`):
                await insultCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}8ball`):
                const question = userMessage.split(' ').slice(1).join(' ');
                await eightBallCommand(sock, chatId, question);
                break;
            case userMessage.startsWith(`${p}lyrics`):
                const songTitle = userMessage.split(' ').slice(1).join(' ');
                await lyricsCommand(sock, chatId, songTitle, message);
                break;
            case userMessage.startsWith(`${p}simp`):
                const quotedMsg = message.message?.extendedTextMessage?.contextInfo?.quotedMessage;
                const mentionedJid = message.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
                await simpCommand(sock, chatId, quotedMsg, mentionedJid, senderId);
                break;
            case userMessage.startsWith(`${p}stupid`) || userMessage.startsWith(`${p}itssostupid`) || userMessage.startsWith(`${p}iss`):
                const stupidQuotedMsg = message.message?.extendedTextMessage?.contextInfo?.quotedMessage;
                const stupidMentionedJid = message.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
                const stupidArgs = userMessage.split(' ').slice(1);
                await stupidCommand(sock, chatId, stupidQuotedMsg, stupidMentionedJid, senderId, stupidArgs);
                break;
            case userMessage === `${p}dare`:
                await dareCommand(sock, chatId, message);
                break;
            case userMessage === `${p}truth`:
                await truthCommand(sock, chatId, message);
                break;
            case userMessage === `${p}clear`:
                if (isGroup) await clearCommand(sock, chatId);
                break;
            case userMessage.startsWith(`${p}promote`):
                const mentionedJidListPromote = message.message.extendedTextMessage?.contextInfo?.mentionedJid || [];
                await promoteCommand(sock, chatId, mentionedJidListPromote, message);
                break;
            case userMessage.startsWith(`${p}demote`):
                const mentionedJidListDemote = message.message.extendedTextMessage?.contextInfo?.mentionedJid || [];
                await demoteCommand(sock, chatId, mentionedJidListDemote, message);
                break;
            case userMessage === `${p}ping`:
                await pingCommand(sock, chatId, message);
                break;
            case userMessage === `${p}alive`:
                await aliveCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}mention `):
                {
                    const args = userMessage.split(' ').slice(1).join(' ');
                    const isOwner = message.key.fromMe || senderIsSudo;
                    await mentionToggleCommand(sock, chatId, message, args, isOwner);
                }
                break;
            case userMessage === `${p}setmention`:
                {
                    const isOwner = message.key.fromMe || senderIsSudo;
                    await setMentionCommand(sock, chatId, message, isOwner);
                }
                break;
            case userMessage.startsWith(`${p}blur`):
                const quotedMessage = message.message?.extendedTextMessage?.contextInfo?.quotedMessage;
                await blurCommand(sock, chatId, message, quotedMessage);
                break;
            case userMessage.startsWith(`${p}welcome`):
                if (isGroup) {
                    if (!isSenderAdmin) {
                        const adminStatus = await isAdmin(sock, chatId, senderId);
                        isSenderAdmin = adminStatus.isSenderAdmin;
                    }
                    if (isSenderAdmin || message.key.fromMe) {
                        await welcomeCommand(sock, chatId, message);
                    } else {
                        await sock.sendMessage(chatId, { text: 'Sorry, only group admins can use this command.' }, { quoted: message });
                    }
                } else {
                    await sock.sendMessage(chatId, { text: 'This command can only be used in groups.' }, { quoted: message });
                }
                break;
            case userMessage.startsWith(`${p}goodbye`):
                if (isGroup) {
                    if (!isSenderAdmin) {
                        const adminStatus = await isAdmin(sock, chatId, senderId);
                        isSenderAdmin = adminStatus.isSenderAdmin;
                    }
                    if (isSenderAdmin || message.key.fromMe) {
                        await goodbyeCommand(sock, chatId, message);
                    } else {
                        await sock.sendMessage(chatId, { text: 'Sorry, only group admins can use this command.' }, { quoted: message });
                    }
                } else {
                    await sock.sendMessage(chatId, { text: 'This command can only be used in groups.' }, { quoted: message });
                }
                break;
            case userMessage === `${p}git`:
            case userMessage === `${p}github`:
            case userMessage === `${p}sc`:
            case userMessage === `${p}script`:
            case userMessage === `${p}repo`:
                await githubCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}antibadword`):
                if (!isGroup) {
                    await sock.sendMessage(chatId, { text: 'This command can only be used in groups.' }, { quoted: message });
                    return;
                }
                const adminStatus = await isAdmin(sock, chatId, senderId);
                isSenderAdmin = adminStatus.isSenderAdmin;
                isBotAdmin = adminStatus.isBotAdmin;
                if (!isBotAdmin) {
                    await sock.sendMessage(chatId, { text: '*Bot must be admin to use this feature*' }, { quoted: message });
                    return;
                }
                await antibadwordCommand(sock, chatId, message, senderId, isSenderAdmin);
                break;
            case userMessage.startsWith(`${p}chatbot`):
                if (!isGroup) {
                    await sock.sendMessage(chatId, { text: 'This command can only be used in groups.' }, { quoted: message });
                    return;
                }
                const chatbotAdminStatus = await isAdmin(sock, chatId, senderId);
                if (!chatbotAdminStatus.isSenderAdmin && !message.key.fromMe) {
                    await sock.sendMessage(chatId, { text: '*Only admins or bot owner can use this command*' }, { quoted: message });
                    return;
                }
                const match = userMessage.slice(p.length + 7).trim();
                await handleChatbotCommand(sock, chatId, message, match);
                break;
            case userMessage.startsWith(`${p}take`) || userMessage.startsWith(`${p}steal`):
                {
                    const isSteal = userMessage.startsWith(`${p}steal`);
                    const sliceLen = isSteal ? p.length + 5 : p.length + 4;
                    const takeArgs = rawText.slice(sliceLen).trim().split(' ');
                    await takeCommand(sock, chatId, message, takeArgs);
                }
                break;
            case userMessage === `${p}flirt`:
                await flirtCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}character`):
                await characterCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}waste`):
                await wastedCommand(sock, chatId, message);
                break;
            case userMessage === `${p}ship`:
                if (!isGroup) {
                    await sock.sendMessage(chatId, { text: 'This command can only be used in groups!' }, { quoted: message });
                    return;
                }
                await shipCommand(sock, chatId, message);
                break;
            case userMessage === `${p}groupinfo` || userMessage === `${p}infogp` || userMessage === `${p}infogrupo`:
                if (!isGroup) {
                    await sock.sendMessage(chatId, { text: 'This command can only be used in groups!' }, { quoted: message });
                    return;
                }
                await groupInfoCommand(sock, chatId, message);
                break;
            case userMessage === `${p}resetlink` || userMessage === `${p}revoke` || userMessage === `${p}anularlink`:
                if (!isGroup) {
                    await sock.sendMessage(chatId, { text: 'This command can only be used in groups!' }, { quoted: message });
                    return;
                }
                await resetlinkCommand(sock, chatId, senderId);
                break;
            case userMessage === `${p}staff` || userMessage === `${p}admins` || userMessage === `${p}listadmin`:
                if (!isGroup) {
                    await sock.sendMessage(chatId, { text: 'This command can only be used in groups!' }, { quoted: message });
                    return;
                }
                await staffCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}tourl`) || userMessage.startsWith(`${p}url`):
                await urlCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}emojimix`) || userMessage.startsWith(`${p}emix`):
                await emojimixCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}tg`) || userMessage.startsWith(`${p}stickertelegram`) || userMessage.startsWith(`${p}tgsticker`) || userMessage.startsWith(`${p}telesticker`):
                await stickerTelegramCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}ok`):
                await viewOnceCommand(sock, chatId, message);
                break;
            case userMessage === `${p}clearsession` || userMessage === `${p}clearsesi`:
                await clearSessionCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}autostatus`):
                const autoStatusArgs = userMessage.split(' ').slice(1);
                await autoStatusCommand(sock, chatId, message, autoStatusArgs);
                break;
            case userMessage.startsWith(`${p}metallic`):
                await textmakerCommand(sock, chatId, message, userMessage, 'metallic');
                break;
            case userMessage.startsWith(`${p}ice`):
                await textmakerCommand(sock, chatId, message, userMessage, 'ice');
                break;
            case userMessage.startsWith(`${p}snow`):
                await textmakerCommand(sock, chatId, message, userMessage, 'snow');
                break;
            case userMessage.startsWith(`${p}impressive`):
                await textmakerCommand(sock, chatId, message, userMessage, 'impressive');
                break;
            case userMessage.startsWith(`${p}matrix`):
                await textmakerCommand(sock, chatId, message, userMessage, 'matrix');
                break;
            case userMessage.startsWith(`${p}light`):
                await textmakerCommand(sock, chatId, message, userMessage, 'light');
                break;
            case userMessage.startsWith(`${p}neon`):
                await textmakerCommand(sock, chatId, message, userMessage, 'neon');
                break;
            case userMessage.startsWith(`${p}devil`):
                await textmakerCommand(sock, chatId, message, userMessage, 'devil');
                break;
            case userMessage.startsWith(`${p}purple`):
                await textmakerCommand(sock, chatId, message, userMessage, 'purple');
                break;
            case userMessage.startsWith(`${p}thunder`):
                await textmakerCommand(sock, chatId, message, userMessage, 'thunder');
                break;
            case userMessage.startsWith(`${p}leaves`):
                await textmakerCommand(sock, chatId, message, userMessage, 'leaves');
                break;
            case userMessage.startsWith(`${p}1917`):
                await textmakerCommand(sock, chatId, message, userMessage, '1917');
                break;
            case userMessage.startsWith(`${p}arena`):
                await textmakerCommand(sock, chatId, message, userMessage, 'arena');
                break;
            case userMessage.startsWith(`${p}hacker`):
                await textmakerCommand(sock, chatId, message, userMessage, 'hacker');
                break;
            case userMessage.startsWith(`${p}sand`):
                await textmakerCommand(sock, chatId, message, userMessage, 'sand');
                break;
            case userMessage.startsWith(`${p}blackpink`):
                await textmakerCommand(sock, chatId, message, userMessage, 'blackpink');
                break;
            case userMessage.startsWith(`${p}glitch`):
                await textmakerCommand(sock, chatId, message, userMessage, 'glitch');
                break;
            case userMessage.startsWith(`${p}fire`):
                await textmakerCommand(sock, chatId, message, userMessage, 'fire');
                break;
            case userMessage.startsWith(`${p}antidelete`):
                const antideleteMatch = userMessage.slice(p.length + 10).trim();
                await handleAntideleteCommand(sock, chatId, message, antideleteMatch);
                break;
            case userMessage === `${p}surrender`:
                await handleTicTacToeMove(sock, chatId, senderId, 'surrender');
                break;
            case userMessage === `${p}cleartmp`:
                await clearTmpCommand(sock, chatId, message);
                break;
            case userMessage === `${p}setpp`:
                await setProfilePicture(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}setgdesc`):
                {
                    const text = rawText.slice(p.length + 8).trim();
                    await setGroupDescription(sock, chatId, senderId, text, message);
                }
                break;
            case userMessage.startsWith(`${p}setgname`):
                {
                    const text = rawText.slice(p.length + 8).trim();
                    await setGroupName(sock, chatId, senderId, text, message);
                }
                break;
            case userMessage.startsWith(`${p}setgpp`):
                await setGroupPhoto(sock, chatId, senderId, message);
                break;
            case userMessage.startsWith(`${p}instagram`) || userMessage.startsWith(`${p}insta`) || (userMessage === `${p}ig` || userMessage.startsWith(`${p}ig `)):
                await instagramCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}igsc`):
                await igsCommand(sock, chatId, message, true);
                break;
            case userMessage.startsWith(`${p}igs`):
                await igsCommand(sock, chatId, message, false);
                break;
            case userMessage.startsWith(`${p}fb`) || userMessage.startsWith(`${p}facebook`):
                await facebookCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}music`):
                await playCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}spotify`):
                await spotifyCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}play`) || userMessage.startsWith(`${p}mp3`) || userMessage.startsWith(`${p}ytmp3`) || userMessage.startsWith(`${p}song`):
                await songCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}video`) || userMessage.startsWith(`${p}ytmp4`):
                await videoCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}tiktok`) || userMessage.startsWith(`${p}tt`):
                await tiktokCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}gpt`) || userMessage.startsWith(`${p}gemini`):
                await aiCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}translate`) || userMessage.startsWith(`${p}trt`):
                const commandLength = userMessage.startsWith(`${p}translate`) ? p.length + 9 : p.length + 3;
                await handleTranslateCommand(sock, chatId, message, userMessage.slice(commandLength));
                return;
            case userMessage.startsWith(`${p}ss`) || userMessage.startsWith(`${p}ssweb`) || userMessage.startsWith(`${p}screenshot`):
                const ssCommandLength = userMessage.startsWith(`${p}screenshot`) ? p.length + 10 : (userMessage.startsWith(`${p}ssweb`) ? p.length + 5 : p.length + 2);
                await handleSsCommand(sock, chatId, message, userMessage.slice(ssCommandLength).trim());
                break;
            case userMessage.startsWith(`${p}areact`) || userMessage.startsWith(`${p}autoreact`) || userMessage.startsWith(`${p}autoreaction`):
                await handleAreactCommand(sock, chatId, message, isOwnerOrSudoCheck);
                break;
            case userMessage.startsWith(`${p}sudo`):
                await sudoCommand(sock, chatId, message);
                break;
            case userMessage === `${p}goodnight` || userMessage === `${p}lovenight` || userMessage === `${p}gn`:
                await goodnightCommand(sock, chatId, message);
                break;
            case userMessage === `${p}shayari` || userMessage === `${p}shayri`:
                await shayariCommand(sock, chatId, message);
                break;
            case userMessage === `${p}roseday`:
                await rosedayCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}imagine`) || userMessage.startsWith(`${p}flux`) || userMessage.startsWith(`${p}dalle`):
                await imagineCommand(sock, chatId, message);
                break;
            case userMessage === `${p}jid`:
                await groupJidCommand(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}autotyping`):
                await autotypingCommand(sock, chatId, message);
                commandExecuted = true;
                break;
            case userMessage.startsWith(`${p}autoread`):
                await autoreadCommand(sock, chatId, message);
                commandExecuted = true;
                break;
            case userMessage.startsWith(`${p}heart`):
                await handleHeart(sock, chatId, message);
                break;
            case userMessage.startsWith(`${p}horny`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = ['horny', ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}circle`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = ['circle', ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}lgbt`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = ['lgbt', ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}lolice`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = ['lolice', ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}simpcard`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = ['simpcard', ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}tonikawa`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = ['tonikawa', ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}its-so-stupid`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = ['its-so-stupid', ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}namecard`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = ['namecard', ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}oogway2`):
            case userMessage.startsWith(`${p}oogway`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const sub = userMessage.startsWith(`${p}oogway2`) ? 'oogway2' : 'oogway';
                    const args = [sub, ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}tweet`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = ['tweet', ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}ytcomment`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = ['youtube-comment', ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}comrade`):
            case userMessage.startsWith(`${p}gay`):
            case userMessage.startsWith(`${p}glass`):
            case userMessage.startsWith(`${p}jail`):
            case userMessage.startsWith(`${p}passed`):
            case userMessage.startsWith(`${p}triggered`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const sub = userMessage.slice(p.length).split(/\s+/)[0];
                    const args = [sub, ...parts.slice(1)];
                    await miscCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}animu`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    const args = parts.slice(1);
                    await animeCommand(sock, chatId, message, args);
                }
                break;
            case userMessage.startsWith(`${p}nom`):
            case userMessage.startsWith(`${p}poke`):
            case userMessage.startsWith(`${p}cry`):
            case userMessage.startsWith(`${p}kiss`):
            case userMessage.startsWith(`${p}pat`):
            case userMessage.startsWith(`${p}hug`):
            case userMessage.startsWith(`${p}wink`):
            case userMessage.startsWith(`${p}facepalm`):
            case userMessage.startsWith(`${p}face-palm`):
            case userMessage.startsWith(`${p}animuquote`):
            case userMessage.startsWith(`${p}loli`):
                {
                    const parts = userMessage.trim().split(/\s+/);
                    let sub = parts[0].slice(p.length);
                    if (sub === 'facepalm') sub = 'face-palm';
                    if (sub === 'quote' || sub === 'animuquote') sub = 'quote';
                    await animeCommand(sock, chatId, message, [sub]);
                }
                break;
            case userMessage === `${p}crop`:
                await stickercropCommand(sock, chatId, message);
                commandExecuted = true;
                break;
            case userMessage.startsWith(`${p}pies`):
                {
                    const parts = rawText.trim().split(/\s+/);
                    const args = parts.slice(1);
                    await piesCommand(sock, chatId, message, args);
                    commandExecuted = true;
                }
                break;
            case userMessage === `${p}china`:
                await piesAlias(sock, chatId, message, 'china');
                commandExecuted = true;
                break;
            case userMessage === `${p}indonesia`:
                await piesAlias(sock, chatId, message, 'indonesia');
                commandExecuted = true;
                break;
            case userMessage === `${p}japan`:
                await piesAlias(sock, chatId, message, 'japan');
                commandExecuted = true;
                break;
            case userMessage === `${p}korea`:
                await piesAlias(sock, chatId, message, 'korea');
                commandExecuted = true;
                break;
            case userMessage === `${p}hijab`:
                await piesAlias(sock, chatId, message, 'hijab');
                commandExecuted = true;
                break;
            case userMessage.startsWith(`${p}update`):
                {
                    const parts = rawText.trim().split(/\s+/);
                    const zipArg = parts[1] && parts[1].startsWith('http') ? parts[1] : '';
                    await updateCommand(sock, chatId, message, zipArg);
                }
                commandExecuted = true;
                break;
            case userMessage.startsWith(`${p}removebg`) || userMessage.startsWith(`${p}rmbg`) || userMessage.startsWith(`${p}nobg`):
                await removebgCommand.exec(sock, message, userMessage.split(' ').slice(1));
                break;
            case userMessage.startsWith(`${p}remini`) || userMessage.startsWith(`${p}enhance`) || userMessage.startsWith(`${p}upscale`):
                await reminiCommand(sock, chatId, message, userMessage.split(' ').slice(1));
                break;
            case userMessage.startsWith(`${p}sora`):
                await soraCommand(sock, chatId, message);
                break;
            default:
                if (isGroup) {
                    if (userMessage) {
                        await handleChatbotResponse(sock, chatId, message, userMessage, senderId);
                    }
                    await handleTagDetection(sock, chatId, message, senderId);
                    await handleMentionDetection(sock, chatId, message);
                }
                commandExecuted = false;
                break;
        }

        if (commandExecuted !== false) {
            // await showTypingAfterCommand(sock, chatId); // désactivé
        }

        async function groupJidCommand(sock, chatId, message) {
            const groupJid = message.key.remoteJid;
            if (!groupJid.endsWith('@g.us')) {
                return await sock.sendMessage(chatId, { text: "❌ This command can only be used in a group." });
            }
            await sock.sendMessage(chatId, { text: `✅ Group JID: ${groupJid}` }, { quoted: message });
        }

        if (userMessage.startsWith(PREFIX)) {
            await reactToAllMessages(sock, message);
        }
    } catch (error) {
        console.error('❌ Error in message handler:', error.message);
        const chatId = message?.key?.remoteJid;
        if (chatId) {
            await sock.sendMessage(chatId, { text: '❌ Failed to process command!' });
        }
    }
}

async function handleGroupParticipantUpdate(sock, update) {
    try {
        const { id, participants, action, author } = update;

        if (!id.endsWith('@g.us')) return;

        let isPublic = true;
        try {
            const modeData = JSON.parse(fs.readFileSync('./data/messageCount.json'));
            if (typeof modeData.isPublic === 'boolean') isPublic = modeData.isPublic;
        } catch (e) {}

        if (action === 'promote') {
            if (!isPublic) return;
            await handlePromotionEvent(sock, id, participants, author);
            return;
        }

        if (action === 'demote') {
            if (!isPublic) return;
            await handleDemotionEvent(sock, id, participants, author);
            return;
        }

        if (action === 'add') {
            await handleJoinEvent(sock, id, participants);
        }

        if (action === 'remove') {
            await handleLeaveEvent(sock, id, participants);
        }
    } catch (error) {
        console.error('Error in handleGroupParticipantUpdate:', error);
    }
}

module.exports = {
    handleMessages,
    handleGroupParticipantUpdate,
    handleStatus: async (sock, status) => {
        await handleStatusUpdate(sock, status);
    }
};
