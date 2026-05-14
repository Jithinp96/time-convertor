# @jithinp96/time-converter

A lightweight TypeScript utility package to convert UTC dates into any timezone using the native JavaScript `Intl.DateTimeFormat` API.

No external date libraries required.

---

## Features

- Convert UTC dates into any timezone
- Supports custom locale formatting
- Supports all `Intl.DateTimeFormat` options
- Zero external dependencies
- Works in Node.js and browsers
- TypeScript support included

---

## Installation

```bash
npm install @jithinp96/time-converter
```

---

## Usage

```ts
import { convertUtcToTimezone } from "@jithinp96/time-converter";

const result = convertUtcToTimezone({
  utcDate: new Date(),
  timezone: "Asia/Kolkata",
  options: {
    dateStyle: "full",
    timeStyle: "long",
  },
});

console.log(result);
```

---

## Example Output

```txt
Thursday, May 14, 2026 at 3:30:00 PM IST
```

---

## License

MIT