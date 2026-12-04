import {token} from "../token.mjs";

async function getUpdates() {
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
    const { result } = await response.json();

    for (const { message } of result ?? []) {
      if (message) {
        console.log(JSON.stringify(message, null, 2));
      }
    }
  } catch (error) {
    console.error(error);
  }
}

await getUpdates();
setInterval(getUpdates, 10_000);
