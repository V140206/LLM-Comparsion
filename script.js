document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('compareBtn').addEventListener('click', compare);
});

async function compare() {
  const prompt = document.getElementById('prompt').value.trim();
  if (!prompt) {
    alert('Please enter a prompt.');
    return;
  }

  const outputs = { openai: 'Loading...', claude: 'Loading...', gemini: 'Loading...' };
  for (const id of Object.keys(outputs)) {
    document.getElementById(id).textContent = outputs[id];
  }

  try {
    const res = await fetch('/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });

    if (!res.ok) throw new Error('Server error');

    const data = await res.json();
    document.getElementById('openai').textContent = data.openai ?? '';
    document.getElementById('claude').textContent = data.claude ?? '';
    document.getElementById('gemini').textContent = data.gemini ?? '';
  } catch (err) {
    const msg = 'Error: ' + err.message;
    document.getElementById('openai').textContent = msg;
    document.getElementById('claude').textContent = msg;
    document.getElementById('gemini').textContent = msg;
  }
}