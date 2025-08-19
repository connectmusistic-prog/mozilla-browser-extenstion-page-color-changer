document.getElementById('btn').addEventListener('click', async () => {
  const color = document.getElementById('color').value;
  const [tab] = await browser.tabs.query({active: true, currentWindow: true});
  await browser.scripting.executeScript({
    target: { tabId: tab.id },
    func: (c) => { document.body.style.background = c; },
    args: [color]
  });
});
