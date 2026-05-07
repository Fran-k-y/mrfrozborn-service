document.getElementById('pubBtn').addEventListener('click', async () => {
    const key = document.getElementById('apiKey').value;
    const amount = document.getElementById('count').value;
    const log = document.getElementById('log');

    if (!key) {
        log.innerHTML += "<br><span style='color:#ff4d4d'>> [ERROR]: Key Required!</span>";
        return;
    }

    log.innerHTML += `<br>> [DEPLOY] Starting ${amount} iterations...`;

    // 2026 Bypass Proxy
    const proxy = "https://cors-anywhere.herokuapp.com/";
    const api = "https://apis.roblox.com/universes/v1/universes";

    for (let i = 0; i < amount; i++) {
        try {
            const res = await fetch(proxy + api, {
                method: 'POST',
                headers: {
                    'x-api-key': key,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({})
            });

            if (res.ok) {
                const data = await res.json();
                log.innerHTML += `<br>> [OK] ID: ${data.universeId}`;
            } else {
                log.innerHTML += `<br><span style='color:orange'>> [FAIL] Code: ${res.status}</span>`;
            }
        } catch (e) {
            log.innerHTML += `<br><span style='color:#ff4d4d'>> [CORS] Redirecting to Access Page...</span>`;
            window.open("https://cors-anywhere.herokuapp.com/corsdemo", "_blank");
            break;
        }
    }
});
