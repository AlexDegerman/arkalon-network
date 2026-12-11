export const friendsInfo = `
SYSTEM DEFINITIONS: ARKALON FRIENDS (SHARED SOCIAL LAYER)
Arkalon Friends is one ecosystem-wide friend list owned by Arkalon Network and shared by every Arkalon app. The shared interface renders it as a slide-in drawer: the FRIENDS button in the Network directory navigation, and the header Friends button in RPS League, Arkalon Daily, and Arkalon Labs. A block, unfriend, or report made in any app applies everywhere.
--- ADDING & MANAGING FRIENDS ---
- Add players by exact nickname (case-insensitive) or their 10-character Short ID; ambiguous nicknames require the Short ID.
- Friend cap is 100 per player, enforced when sending, accepting, and auto-accepting.
- Requests can be sent, accepted, declined, and canceled; two mutual pending requests auto-accept.
- Unfriending ends the friendship and deletes the chat history in every app.
--- PRESENCE & MUTUAL APPS ---
- Each friend shows online, away, or offline plus the Arkalon app they are currently in: online means interaction within 5 minutes, away means seen within 2 minutes without recent interaction.
- Mutual app badges list the apps you and a friend both use; the Network hub itself is excluded.
- The navigation badge combines pending requests and unread messages, capped at 9+.
--- PRIVATE CHAT ---
- Chat is friends-only: 500 characters per message, 20 messages per minute, history paged 50 at a time with older pages on demand.
- Unread counts appear per friend; polling adapts to active conversations and pauses while the tab is hidden.
- History is deleted when either player unfriends or blocks, and after 12 months in any case.
--- NOTES, BLOCKS & REPORTS ---
- Private notes: up to 200 characters per friend, visible only to you.
- Blocking is silent: it ends the friendship and chat, and can be undone from the blocked list; re-adding requires a new request.
- Reports take a reason (harassment, spam, inappropriate name, cheating, other) plus optional details up to 500 characters, are tagged with the source app, limited to 5 per hour, and reviewed manually.
--- PRIVACY & GAMEPLAY ---
- No real names, emails, or passwords are involved; everything runs on the procedural Arkalon identity.
- Friends never affect game balance: no gifting, trading, or shared currencies exist in any app.
- In Arkalon Labs, game hotkeys are suspended while the friends drawer is open so chat typing never triggers shortcuts.
`
