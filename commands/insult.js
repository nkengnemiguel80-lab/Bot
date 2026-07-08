const insults = [
    "Tu es comme un nuage. Quand tu disparais, c'est une belle journée !",
    "Tu rends tout le monde tellement heureux quand tu quittes la pièce !",
    "Je serais d'accord avec toi, mais alors on serait tous les deux dans l'erreur.",
    "Tu n'es pas stupide, tu as juste une malchance chronique pour réfléchir.",
    "Tes secrets sont toujours en sécurité avec moi. Je ne t'écoute même pas.",
    "Tu es la preuve que même l'évolution fait des pauses.",
    "Tu as quelque chose sous le menton... non, le troisième en partant du bas.",
    "Tu es comme une mise à jour logicielle. Quand je te vois, je me dis : 'Est-ce vraiment nécessaire là ?'",
    "Tu rends tout le monde heureux... tu sais, quand tu pars.",
    "Tu es comme une pièce de monnaie — double face et sans grande valeur.",
    "Tu as quelque chose en tête... ah non, laisse tomber.",
    "C'est à cause de toi qu'ils mettent des notices sur les bouteilles de shampoing.",
    "Tu es comme un nuage. Toujours à flotter sans but précis.",
    "Tes blagues sont comme du lait périmé — aigres et difficiles à avaler.",
    "Tu es comme une bougie dans le vent... inutile quand ça devient sérieux.",
    "Tu as un talent unique — celui d'énerver tout le monde sans distinction.",
    "Tu es comme un signal Wi-Fi — toujours faible quand on a besoin de toi.",
    "Tu es la preuve que tout le monde n'a pas besoin d'un filtre pour être insupportable.",
    "Ton énergie est comme un trou noir — elle aspire toute la vie de la pièce.",
    "Tu as le visage parfait pour la radio.",
    "Tu es comme un embouteillage — personne ne te veut, mais te voilà quand même.",
    "Tu es comme un crayon cassé — totalement inutile.",
    "Tes idées sont tellement originales... je suis sûr de les avoir déjà toutes entendues.",
    "Tu es la preuve vivante que même les erreurs peuvent être productives.",
    "Tu n'es pas paresseux, tu es juste très motivé à ne rien faire.",
    "Ton cerveau tourne sous Windows 95 — lent et complètement dépassé.",
    "Tu es comme un dos d'âne — personne ne t'aime, mais tout le monde doit faire avec.",
    "Tu es comme un nuage de moustiques — juste irritant.",
    "Tu rassembles les gens... pour parler de combien tu es agaçant."
];

async function insultCommand(sock, chatId, message) {
    try {
        if (!message || !chatId) {
            console.log('Invalid message or chatId:', { message, chatId });
            return;
        }

        let userToInsult;
        
        if (message.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length > 0) {
            userToInsult = message.message.extendedTextMessage.contextInfo.mentionedJid[0];
        } else if (message.message?.extendedTextMessage?.contextInfo?.participant) {
            userToInsult = message.message.extendedTextMessage.contextInfo.participant;
        }
        
        if (!userToInsult) {
            await sock.sendMessage(chatId, { 
                text: 'Mentionne quelqu\'un ou réponds à son message pour l\'insulter !'
            });
            return;
        }

        const insult = insults[Math.floor(Math.random() * insults.length)];
        await new Promise(resolve => setTimeout(resolve, 1000));
        await sock.sendMessage(chatId, { 
            text: `Hey @${userToInsult.split('@')[0]}, ${insult}`,
            mentions: [userToInsult]
        });
    } catch (error) {
        console.error('Error in insult command:', error);
        if (error.data === 429) {
            await new Promise(resolve => setTimeout(resolve, 2000));
            try {
                await sock.sendMessage(chatId, { 
                    text: 'Réessaie dans quelques secondes.'
                });
            } catch (retryError) {
                console.error('Error sending retry message:', retryError);
            }
        } else {
            try {
                await sock.sendMessage(chatId, { 
                    text: 'Une erreur est survenue lors de l\'envoi de l\'insulte.'
                });
            } catch (sendError) {
                console.error('Error sending error message:', sendError);
            }
        }
    }
}

module.exports = { insultCommand };