import { SlashCommandBuilder } from 'discord.js';
import { createEmbed } from '../../utils/embeds.js';
import { getEconomyData, setEconomyData } from '../../utils/economy.js';
import { withErrorHandling, createError, ErrorTypes } from '../../utils/errorHandler.js';
import { logger } from '../../utils/logger.js';
import { InteractionHelper } from '../../utils/interactionHelper.js';

const SL_T_COOLDOWN = 45 * 60 * 1000;

const SLUT_ACTIVITIES = [
    { name: "Cam Stream", min: 120, max: 450, risk: 0.2 },
    { name: "Private Dance Session", min: 220, max: 700, risk: 0.25 },
    { name: "After-Hours Club Host", min: 320, max: 900, risk: 0.3 },
    { name: "VIP Companion Booking", min: 550, max: 1400, risk: 0.35 },
    { name: "Exclusive Livestream", min: 850, max: 2200, risk: 0.4 },
];

# CODE DESTORYED BECAUSE OF IT BEING 18+´.
            const summaryLines = [
                `${outcome.message}`,
                `💸 **BANNED COMMAND:** ${amountLabel}`,
                `💳 **BANNED COMMAND:** $${userData.wallet.toLocaleString()}`,
                `📊 **BANNED COMMAND:** ${userData.totalSl_ts}`,
                `💵 **BANNED COMMAND:** $${(userData.totalSl_tEarnings || 0).toLocaleString()}`,
                `🧾 **BANNED COMMAND:** $${(userData.totalSl_tLosses || 0).toLocaleString()}`
            ];

            const embed = createEmbed({
                title: outcome.title,
                description: summaryLines.join('\n'),
                color: outcome.delta >= 0 ? 'success' : 'error',
                timestamp: true
            });

            await InteractionHelper.safeEditReply(interaction, { embeds: [embed] });
    }, { command: 'sl_t' })
};
