// UI Functions - using global config
function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function saveMessages() {
  localStorage.setItem('chat_msgs', JSON.stringify(window.ChatConfig.messages));
}

function renderMessage(msg, animate) {
  const container = document.getElementById('messages');
  const isUser = msg.sender === 'user';
  const config = window.ChatConfig.defaultConfig;

  const wrapper = document.createElement('div');
  wrapper.className = `flex ${isUser ? 'justify-end' : 'justify-start'} mb-2 ${animate ? 'msg-enter' : ''}`;
  wrapper.dataset.msgId = msg.id;

  const bubble = document.createElement('div');
  bubble.className = 'max-w-[75%] rounded-2xl px-4 py-2.5';
  bubble.style.cssText = isUser
    ? `background: ${window.elementSdk?.config?.primary_action || config.primary_action}; color: white; border-bottom-right-radius: 6px;`
    : `background: #222; color: ${window.elementSdk?.config?.text_color || config.text_color}; border-bottom-left-radius: 6px;`;

  const text = document.createElement('p');
  text.className = 'text-sm leading-relaxed';
  text.textContent = msg.text;

  const time = document.createElement('p');
  time.className = 'text-[10px] mt-1 opacity-50';
  time.textContent = formatTime(msg.timestamp);

  bubble.appendChild(text);
  bubble.appendChild(time);
  wrapper.appendChild(bubble);
  container.appendChild(wrapper);
}

function renderAll() {
  document.getElementById('messages').innerHTML = '';
  window.ChatConfig.messages.forEach(m => renderMessage(m, false));
  scrollToBottom();
}

function scrollToBottom() {
  const s = document.getElementById('chat-scroll');
  requestAnimationFrame(() => { s.scrollTop = s.scrollHeight; });
}

function showTyping() {
  const container = document.getElementById('messages');
  const wrapper = document.createElement('div');
  wrapper.id = 'typing-indicator';
  wrapper.className = 'flex justify-start mb-2 msg-enter';
  wrapper.innerHTML = `<div class="rounded-2xl px-4 py-3 flex gap-1.5 items-center" style="background:#222;">
    <div class="w-2 h-2 rounded-full typing-dot" style="background:#888;"></div>
    <div class="w-2 h-2 rounded-full typing-dot" style="background:#888;"></div>
    <div class="w-2 h-2 rounded-full typing-dot" style="background:#888;"></div>
  </div>`;
  container.appendChild(wrapper);
  scrollToBottom();
}

function removeTyping() {
  document.getElementById('typing-indicator')?.remove();
}

function addMessage(text, sender) {
  const msg = { id: Date.now().toString(), text, sender, timestamp: Date.now() };
  window.ChatConfig.messages.push(msg);
  saveMessages();
  renderMessage(msg, true);
  scrollToBottom();
  return msg;
}

function botReply() {
  showTyping();
  const delay = 800 + Math.random() * 1200;
  setTimeout(() => {
    removeTyping();
    const reply = window.ChatConfig.botResponses[Math.floor(Math.random() * window.ChatConfig.botResponses.length)];
    addMessage(reply, 'bot');
  }, delay);
}