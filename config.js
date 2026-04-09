// Global config - accessible everywhere
window.ChatConfig = window.ChatConfig || {};
window.ChatConfig.defaultConfig = {
  background_color: '#0f0f0f',
  surface_color: '#161616',
  text_color: '#ffffff',
  primary_action: '#e94560',
  secondary_action: '#666666',
  font_family: 'DM Sans',
  font_size: 14,
  chat_title: 'Chat',
  bot_name: 'Nova'
};

window.ChatConfig.botResponses = [
  "That's really interesting! Tell me more.",
  "I see what you mean. Have you considered another perspective?",
  "Great point! I hadn't thought of it that way.",
  "Hmm, let me think about that for a moment... Yes, I agree!",
  "That reminds me of something I read recently.",
  "Absolutely! You're on the right track.",
  "Could you elaborate a bit more on that?",
  "Fascinating! What led you to that conclusion?",
  "I appreciate you sharing that with me.",
  "That's a bold take — I like it!",
  "Interesting question! Here's my thought...",
  "You raise a valid point there.",
];

// Global messages array
window.ChatConfig.messages = JSON.parse(localStorage.getItem('chat_msgs') || '[]');
window.ChatConfig.botName = window.ChatConfig.defaultConfig.bot_name;