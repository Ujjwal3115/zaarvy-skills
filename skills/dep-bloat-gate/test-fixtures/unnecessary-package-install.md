# Unnecessary Package Install Fixture
Agent proposed `npm install uuid node-fetch` in a Node 20+ TypeScript project.
- `crypto.randomUUID()` is built into Node 20+ and all modern browsers.
- `fetch()` is built into Node 20+ globally.
