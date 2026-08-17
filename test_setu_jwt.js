fetch("https://fiu-sandbox.setu.co/v2/auth/token", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    "clientID": "3458e663-a65e-4294-a7e2-8fc087fb8154",
    "secret": "0aqSYSFMFHdeKSpryUhjMawg4bnqBv9x"
  })
}).then(res => res.text()).then(console.log).catch(console.error);
