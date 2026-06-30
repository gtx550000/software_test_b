module.exports = {
  "testName": "img → details: measure performance",
  "steps": [
    {
      "step": "Login TTFB < 1500ms",
      "passed": true,
      "value": 44
    },
    {
      "step": "Inventory Load < 2500ms",
      "passed": true,
      "value": 454
    },
    {
      "step": "Detail Load < 3000ms",
      "passed": true,
      "value": 454
    }
  ],
  "overallPassed": true,
  "urlAtEnd": "https://www.saucedemo.com/inventory-item.html?id=4",
  "timestamp": "2025-09-27T09:03:12.564Z"
};