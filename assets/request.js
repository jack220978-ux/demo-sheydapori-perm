const requestForm = document.querySelector('#request');
const draft = document.querySelector('#draft');
const messageBox = document.querySelector('#draft-text');
const copied = document.querySelector('#copy-status');
const openChat = document.querySelector('#open-chat');

requestForm.addEventListener('submit', event => {
  event.preventDefault();
  const {company, type, contact, kind, purpose: customPurpose} = requestForm.dataset;
  const items = Array.from(new FormData(requestForm), ([label, value]) => {
    const text = value.trim();
    return text ? `${label}: ${text}` : '';
  }).filter(Boolean);
  const purpose = customPurpose || (type === 'flowers' ? 'Хочу подобрать букет.' : 'Хочу уточнить время записи и стоимость.');
  const message = [`Здравствуйте, ${company}! ${purpose}`, ...items].join('\n');
  const url = new URL(contact);
  if (kind === 'telegram' || kind === 'whatsapp') url.searchParams.set('text', message);
  openChat.href = url.href;
  messageBox.value = message;
  copied.textContent = kind === 'vk' ? 'Скопируйте текст и вставьте его в сообщении ВКонтакте.' : 'Проверьте текст перед отправкой.';
  draft.hidden = false;
  messageBox.focus();
});

document.querySelector('#copy-text').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(messageBox.value);
    copied.textContent = 'Сообщение скопировано.';
  } catch {
    messageBox.select();
    copied.textContent = 'Текст выделен. Скопируйте его с клавиатуры или через меню.';
  }
});
