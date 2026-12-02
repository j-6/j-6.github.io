const commands = [
    // Bot Commands
    { name: "help", syntax: "/help", cat: "bot", desc: "Displays all bot command modules and usage information.", permission: "Everyone" },
    { name: "invite", syntax: "/invite", cat: "bot", desc: "Generates the official bot OAuth2 invite link.", permission: "Everyone" },
    { name: "say", syntax: "/say <message>", cat: "bot", desc: "Makes the bot echo a specified message in the current channel.", permission: "Manage Messages" },

    // Dev Commands
    { name: "automod", syntax: "/automod", cat: "dev", desc: "Developer controls for system auto-moderation settings.", permission: "Developer" },
    { name: "botstats", syntax: "/botstats", cat: "dev", desc: "Displays memory usage, uptime, latency, and system performance.", permission: "Developer" },
    { name: "leaveserver", syntax: "/leaveserver <guildId>", cat: "dev", desc: "Forces the bot to leave a specified guild by ID.", permission: "Developer" },
    { name: "map", syntax: "/map", cat: "dev", desc: "Outputs internal bot infrastructure and module routing map.", permission: "Developer" },
    { name: "modules", syntax: "/modules", cat: "dev", desc: "Lists all loaded system modules and their status.", permission: "Developer" },
    { name: "ping", syntax: "/ping", cat: "dev", desc: "Checks API response latency and WebSocket ping.", permission: "Everyone" },
    { name: "serverinvite", syntax: "/serverinvite <guildId>", cat: "dev", desc: "Generates an invite link for a specific guild.", permission: "Developer" },
    { name: "servers", syntax: "/servers", cat: "dev", desc: "Lists all Discord servers currently hosting the bot.", permission: "Developer" },
    { name: "tree", syntax: "/tree", cat: "dev", desc: "Prints file directory and system structure execution tree.", permission: "Developer" },
    { name: "uptime", syntax: "/uptime", cat: "dev", desc: "Displays total continuous uptime of the bot process.", permission: "Everyone" },

    // Lookups Commands
    { name: "discordlookup", syntax: "/discordlookup <userId>", cat: "lookups", desc: "Fetches detailed account info and creation dates for a Discord user ID.", permission: "Everyone" },
    { name: "psnlookup", syntax: "/psnlookup <psnId>", cat: "lookups", desc: "Queries PlayStation Network profiles and account information.", permission: "Everyone" },

    // Server: DCUO Commands
    { name: "character", syntax: "/character <name>", cat: "dcuo", desc: "Fetches live character statistics, combat rating, and specs from the DCUO Census API.", permission: "Everyone" },
    { name: "characterstats", syntax: "/characterstats <name>", cat: "dcuo", desc: "Detailed breakdown of character stats, skill points, and equipment.", permission: "Everyone" },
    { name: "league", syntax: "/league <leagueName>", cat: "dcuo", desc: "Displays DCUO league details, roster size, and member standings.", permission: "Everyone" },
    { name: "name", syntax: "/name <name>", cat: "dcuo", desc: "Checks DCUO character name availability on USPS/USPC servers.", permission: "Everyone" },
    { name: "serverstats", syntax: "/serverstats", cat: "dcuo", desc: "Shows DCUO game server online statuses and population metrics.", permission: "Everyone" },
    { name: "styles", syntax: "/styles <name>", cat: "dcuo", desc: "Fetches equipped character gear styles and cosmetics.", permission: "Everyone" },
    { name: "top", syntax: "/top [category]", cat: "dcuo", desc: "Displays leaderboard rankings for top DCUO players and leagues.", permission: "Everyone" },
    { name: "trade", syntax: "/trade <search>", cat: "dcuo", desc: "Queries live trade database listings and market items.", permission: "Everyone" },

    // Server Commands
    { name: "addemoji", syntax: "/addemoji <url|file> <name>", cat: "server", desc: "Adds a custom emoji to the server from an image or URL.", permission: "Manage Emojis" },
    { name: "channel", syntax: "/channel <action>", cat: "server", desc: "Manages server channel configurations and permissions.", permission: "Manage Channels" },
    { name: "clear", syntax: "/clear <amount>", cat: "server", desc: "Bulk deletes specified number of messages in the channel.", permission: "Manage Messages" },
    { name: "emojilist", syntax: "/emojilist", cat: "server", desc: "Displays a list of all custom emojis available in the server.", permission: "Everyone" },
    { name: "nickname", syntax: "/nickname <user> <newNick>", cat: "server", desc: "Changes the nickname of a specified server member.", permission: "Manage Nicknames" },
    { name: "pin", syntax: "/pin <messageId>", cat: "server", desc: "Pins a specific message in the current channel.", permission: "Manage Messages" },
    { name: "report", syntax: "/report <user> <reason>", cat: "server", desc: "Submits a member report to server moderators.", permission: "Everyone" },
    { name: "role", syntax: "/role <user> <role>", cat: "server", desc: "Assigns or removes a specified role from a user.", permission: "Manage Roles" },
    { name: "serverinfo", syntax: "/serverinfo", cat: "server", desc: "Displays detailed server metadata, member counts, and creation date.", permission: "Everyone" },
    { name: "userinfo", syntax: "/userinfo [user]", cat: "server", desc: "Displays detailed profile information and join date for a member.", permission: "Everyone" },

    // Setups Commands
    { name: "bottrap", syntax: "/bottrap setup", cat: "setups", desc: "Configures anti-bot honeypots to automatically catch and ban spam accounts.", permission: "Administrator" },
    { name: "reportsetup", syntax: "/reportsetup <channel>", cat: "setups", desc: "Designates moderation log channel for submitted user reports.", permission: "Administrator" },
    { name: "sticky", syntax: "/sticky <message>", cat: "setups", desc: "Configures dynamic sticky messages at the bottom of a channel.", permission: "Manage Messages" },
    { name: "trade", syntax: "/trade setup", cat: "setups", desc: "Initializes trade auditing and trade channel monitoring systems.", permission: "Administrator" },
    { name: "verification", syntax: "/verification setup", cat: "setups", desc: "Deploys button-based CAPTCHA verification panel for server entry.", permission: "Administrator" },
    { name: "voicehub", syntax: "/voicehub setup", cat: "setups", desc: "Sets up 'Join to Create' temporary voice channel hubs.", permission: "Manage Channels" },
    { name: "welcome", syntax: "/welcome setup", cat: "setups", desc: "Configures greeting cards, leave notices, and welcome alerts.", permission: "Administrator" },

    // Tools Commands
    { name: "avatar", syntax: "/avatar [user]", cat: "tools", desc: "Fetches full high-resolution profile avatar image of a user.", permission: "Everyone" },
    { name: "embed", syntax: "/embed create", cat: "tools", desc: "Launches interactive custom embed builder.", permission: "Manage Messages" },
    { name: "qr", syntax: "/qr <textOrUrl>", cat: "tools", desc: "Generates a downloadable QR code image from input text or links.", permission: "Everyone" }
];

let activeCat = 'all';

function updateCategoryCounts() {
    document.getElementById('count-all').innerText = commands.length;
    const categories = ['bot', 'dev', 'lookups', 'dcuo', 'server', 'setups', 'tools'];
    categories.forEach(cat => {
        const count = commands.filter(c => c.cat === cat).length;
        const el = document.getElementById(`count-${cat}`);
        if (el) el.innerText = count;
    });
}

function renderCommands() {
    const searchTerm = document.getElementById('cmdSearch').value.toLowerCase();
    const listEl = document.getElementById('commandList');
    
    const filtered = commands.filter(cmd => {
        const matchesCat = activeCat === 'all' || cmd.cat === activeCat;
        const matchesSearch = cmd.name.toLowerCase().includes(searchTerm) || 
                             cmd.syntax.toLowerCase().includes(searchTerm) || 
                             cmd.desc.toLowerCase().includes(searchTerm);
        return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
        listEl.innerHTML = `
            <div class="p-8 text-center text-xs text-zinc-600">
                No commands matching filter criteria.
            </div>
        `;
        return;
    }

    listEl.innerHTML = filtered.map(cmd => `
        <div class="p-4 hover:bg-zinc-900/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div class="space-y-1.5 max-w-xl">
                <div class="flex items-center gap-2">
                    <span class="font-bold text-zinc-200 font-mono">/${cmd.name}</span>
                    <span class="text-[9px] uppercase tracking-wider bg-zinc-900 text-zinc-500 border border-zinc-800 px-1.5 py-0.5 rounded">${cmd.permission}</span>
                </div>
                <p class="text-zinc-500 leading-relaxed text-[11px]">${cmd.desc}</p>
            </div>
            <div class="self-start sm:self-center">
                <code onclick="copySyntax('${cmd.syntax}', this)" class="cursor-pointer bg-zinc-900 hover:bg-zinc-800 text-emerald-400 hover:text-emerald-300 font-mono text-[11px] px-2.5 py-1 rounded border border-zinc-800/80 inline-block transition-all" title="Click to copy syntax">
                    ${cmd.syntax}
                </code>
            </div>
        </div>
    `).join('');
}

function filterCategory(cat) {
    activeCat = cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        if (btn.getAttribute('data-cat') === cat) {
            btn.className = "cat-btn bg-zinc-100 text-zinc-900 px-2.5 py-1 rounded font-medium transition-colors";
        } else {
            btn.className = "cat-btn bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800 px-2.5 py-1 rounded transition-colors";
        }
    });
    renderCommands();
}

function copySyntax(text, el) {
    navigator.clipboard.writeText(text);
    const originalText = el.innerText;
    el.innerText = 'Copied!';
    el.classList.add('text-zinc-100');
    setTimeout(() => {
        el.innerText = originalText;
        el.classList.remove('text-zinc-100');
    }, 1200);
}

document.getElementById('cmdSearch').addEventListener('input', renderCommands);

// Initial setup
updateCategoryCounts();
renderCommands();