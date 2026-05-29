const socket = io();
const messagesList = document.getElementById('messages');
const messageForm = document.getElementById('messageForm');
const messageInput = document.getElementById('messageInput');
const usernameInput = document.getElementById('username');
const joinButton = document.getElementById('joinButton');

let username = 'Anonymous';

joinButton.addEventListener('click', () => {
  const value = usernameInput.value.trim();
  if (value) {
    username = value;
    socket.emit('join', username);
    usernameInput.disabled = true;
    joinButton.disabled = true;
  }
});

messageForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text) return;

  socket.emit('chat message', { text });
  messageInput.value = '';
});

socket.on('chat message', (message) => {
  const item = document.createElement('li');
  item.className = 'message-item';
  item.innerHTML = `<strong>${escapeHtml(message.username)}<span class="message-time">${message.time}</span></strong><span>${escapeHtml(message.text)}</span>`;
  messagesList.appendChild(item);
  messagesList.scrollTop = messagesList.scrollHeight;
});

function escapeHtml(text) {
  return text.replace(/[&<>"'`]/g, (char) => {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
      '`': '&#96;'
    };
    return map[char];
  });
}
