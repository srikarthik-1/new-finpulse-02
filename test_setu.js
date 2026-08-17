fetch("https://fiu-sandbox.setu.co/consents", {
  method: "POST",
  headers: {
    "x-client-id": "3458e663-a65e-4294-a7e2-8fc087fb8154",
    "x-client-secret": "0aqSYSFMFHdeKSpryUhjMawg4bnqBv9x",
    "x-setu-product-instance-id": "334cf7af-f993-4e11-872e-ec4c65f1b2ad",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    "Detail": {
      "consentStart": "2023-11-23T05:44:53.822Z",
      "consentExpiry": "2029-11-23T05:44:53.822Z",
      "Customer": {
        "id": "9999999999@onemoney"
      },
      "FIDataRange": {
        "from": "2023-01-23T05:44:53.822Z",
        "to": "2029-11-23T05:44:53.822Z"
      },
      "consentMode": "STORE",
      "consentTypes": [
        "PROFILE",
        "SUMMARY",
        "TRANSACTIONS"
      ],
      "fetchType": "ONETIME",
      "Frequency": {
        "value": 1,
        "unit": "MONTH"
      },
      "DataFilter": [
        {
          "type": "TRANSACTIONAMOUNT",
          "value": "1000",
          "operator": ">="
        }
      ],
      "DataLife": {
        "value": 1,
        "unit": "MONTH"
      },
      "DataConsumer": {
        "id": "setu-fiu-id"
      },
      "Purpose": {
        "code": "101",
        "refUri": "https://api.rebit.org.in/aa/purpose/101.xml",
        "text": "Wealth management service",
        "Category": {
          "type": "string"
        }
      },
      "fiTypes": [
        "DEPOSIT"
      ]
    },
    "context": [
      {
        "key": "accounttype",
        "value": "SAVINGS"
      }
    ],
    "redirectUrl": "https://setu.co"
  })
}).then(async res => console.log(res.status, await res.text())).catch(console.error);
