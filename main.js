document.addEventListener('DOMContentLoaded', function() {
  console.log('Chat app initialized'); // Debug log
  
  // Initial render
  if (typeof renderAll === 'function') {
    renderAll();
  }
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  
  // === FORM HANDLING - FULLY FIXED ===
  const form = document.getElementById('chat-form');
  const input = document.getElementById('msg-input');
  const sendBtn = document.getElementById('send-btn');
  
  if (!form || !input || !sendBtn) {
    console.error('Required elements not found');
    return;
  }
  
  // Focus input on load
  input.focus();
  
  // Form submit
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    console.log('Form submitted'); // Debug
    sendUserMessage();
  });
  
  // Enter key (prevents Shift+Enter line breaks)
  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendUserMessage();
    }
  });
  
  // Send button click
  sendBtn.addEventListener('click', function(e) {
    e.preventDefault();
    sendUserMessage();
  });
  
  function sendUserMessage() {
    const text = input.value.trim();
    console.log('Sending message:', text); // Debug
    if (!text) {
      input.focus();
      return;
    }
    
    input.value = '';
    input.focus();
    
    if (typeof addMessage === 'function' && typeof botReply === 'function') {
      addMessage(text, 'user');
      botReply();
    } else {
      console.error('addMessage or botReply not available');
    }
  }

  // Clear button
  const clearBtn = document.getElementById('clear-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      window.ChatConfig.messages = [];
      saveMessages();
      renderAll();
    });
    
    // Hover effects
    clearBtn.addEventListener('mouseenter', function() {
      this.style.color = window.ChatConfig.defaultConfig.primary_action;
    });
    clearBtn.addEventListener('mouseleave', function() {
      this.style.color = window.ChatConfig.defaultConfig.secondary_action;
    });
  }
});

// Element SDK
function initElementSDK() {
  if (window.elementSdk) {
    window.elementSdk.init({
      defaultConfig: window.ChatConfig.defaultConfig,
      onConfigChange: async (config) => applyConfig(config),
      mapToCapabilities: (config) => ({
        recolorables: [
          { get: () => config.background_color || window.ChatConfig.defaultConfig.background_color, set: (v) => { config.background_color = v; window.elementSdk.setConfig({ background_color: v }); } },
          { get: () => config.surface_color || window.ChatConfig.defaultConfig.surface_color, set: (v) => { config.surface_color = v; window.elementSdk.setConfig({ surface_color: v }); } },
          { get: () => config.text_color || window.ChatConfig.defaultConfig.text_color, set: (v) => { config.text_color = v; window.elementSdk.setConfig({ text_color: v }); } },
          { get: () => config.primary_action || window.ChatConfig.defaultConfig.primary_action, set: (v) => { config.primary_action = v; window.elementSdk.setConfig({ primary_action: v }); } },
          { get: () => config.secondary_action || window.ChatConfig.defaultConfig.secondary_action, set: (v) => { config.secondary_action = v; window.elementSdk.setConfig({ secondary_action: v }); } },
        ],
        borderables: [],
        fontEditable: { get: () => config.font_family || window.ChatConfig.defaultConfig.font_family, set: (v) => { config.font_family = v; window.elementSdk.setConfig({ font_family: v }); } },
        fontSizeable: { get: () => config.font_size || window.ChatConfig.defaultConfig.font_size, set: (v) => { config.font_size = v; window.elementSdk.setConfig({ font_size: v }); } },
      }),
      mapToEditPanelValues: (config) => new Map([
        ['chat_title', config.chat_title || window.ChatConfig.defaultConfig.chat_title],
        ['bot_name', config.bot_name || window.ChatConfig.defaultConfig.bot_name],
      ])
    });
  }
}

function applyConfig(config) {
  const bg = config.background_color || window.ChatConfig.defaultConfig.background_color;
  const surface = config.surface_color || window.ChatConfig.defaultConfig.surface_color;
  const textCol = config.text_color || window.ChatConfig.defaultConfig.text_color;
  const primary = config.primary_action || window.ChatConfig.defaultConfig.primary_action;
  const secondary = config.secondary_action || window.ChatConfig.defaultConfig.secondary_action;
  const font = config.font_family || window.ChatConfig.defaultConfig.font_family;
  const fontSize = config.font_size || window.ChatConfig.defaultConfig.font_size;
  
  window.ChatConfig.botName = config.bot_name || window.ChatConfig.defaultConfig.bot_name;

  document.getElementById('app').style.background = bg;
  const header = document.querySelector('header');
  header.style.background = surface;
  header.style.borderBottomColor = bg === '#0f0f0f' ? '#2a2a2a' : 'rgba(0,0,0,0.1)';

  document.getElementById('chat-title').textContent = config.chat_title || window.ChatConfig.defaultConfig.chat_title;
  document.getElementById('chat-title').style.color = textCol;
  document.getElementById('bot-name-status').textContent = window.ChatConfig.botName;

  const form = document.getElementById('chat-form');
  form.style.background = surface;

  document.getElementById('send-btn').style.background = primary;
  document.getElementById('bot-avatar').style.background = primary;
  document.getElementById('status-dot').style.borderColor = surface;
  document.getElementById('clear-btn').style.color = secondary;

  const baseStack = 'sans-serif';
  document.body.style.fontFamily = `${font}, ${baseStack}`;
  document.getElementById('msg-input').style.fontFamily = `${font}, ${baseStack}`;
  document.getElementById('msg-input').style.fontSize = `${fontSize}px`;

  renderAll();
}

// Initialize SDK
setTimeout(initElementSDK, 100);