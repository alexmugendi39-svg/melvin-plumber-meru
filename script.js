// Melvin Bot - simple WhatsApp-style bot
// 1 = Repair, 2 = Price, 3 = Delivery, 4 = Talk to Melvin

const bot = document.getElementById('bot');
const toggle = document.getElementById('bot-toggle');
const closeBtn = document.getElementById('bot-close');
const input = document.getElementById('bot-input');
const sendBtn = document.getElementById('bot-send');
const body = document.getElementById('bot-body');

toggle.addEventListener('click', () => {
  bot.style.display = bot.style.display === 'block' ? 'none' : 'block';
});
closeBtn.addEventListener('click', () => { bot.style.display = 'none'; });

function sendBot() {
  const v = input.value.trim();
  if (!v) return;
  body.innerHTML += '<div class="msg user">' + v + '</div>';
  let reply = "";
  if (v === "1") reply = "For repairs: Send a photo of the leak / broken tap on WhatsApp 0743 884 680. We do same-day repairs in Meru Town.";
  else if (v === "2") reply = "For a free quote: Tell us what you need — e.g. 'tank installation' — and we will give you a price. Call 0743 884 680.";
  else if (v === "3") reply = "We deliver in Meru Town, Nkubu, Timau, Maua. Order on WhatsApp and we deliver same day. What do you want to order?";
  else if (v === "4") reply = "Connecting you to Melvin... Call 0743 884 680 or tap WhatsApp. He responds fast.";
  else reply = "Thanks! Type 1 for Repair, 2 for Price, 3 for Delivery, 4 to talk to Melvin. Or call 0743 884 680.";
  body.innerHTML += '<div class="msg bot">' + reply + '</div>';
  input.value = "";
  body.scrollTop = body.scrollHeight;
}
sendBtn.addEventListener('click', sendBot);
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendBot(); });

// Quote form
const form = document.getElementById('quote-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Asante! Melvin will call you back on 0743 884 680. Or WhatsApp us now for faster reply.');
    form.reset();
  });
}
