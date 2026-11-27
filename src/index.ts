import * as cheerio from "cheerio";

const url = "https://www.tgju.org/";

try {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(10000),

    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
      "Accept-Language": "en-GB,en;q=0.9,fa-IR;q=0.8,fa;q=0.7",
    },
  });

  if (!response.ok) {
    process.exit(1);
  }

  const html = await response.text();

  const $ = cheerio.load(html);

  console.log(`status: ${response.status}`);

  const data = {
    gold18Carret: findValueByNS("geram18"),
    emamiCoin: findValueByNS("sekee"),
    dollar: findValueByNS("price_dollar_rl"),
    euro: findValueByNS("price_eur"),
    indianRupee: findValueByNS("price_inr"),
    afghani: findValueByNS("price_afn"),
    bitcoin: findValueByP("crypto-bitcoin-irr"),
    ethereum: findValueByP("crypto-ethereum-irr"),
    tether: findValueByP("crypto-tether-irr"),
  };
  console.log(data);
  function findValueByNS(attr: string) {
    return toNumber(
      $(`[data-market-nameslug='${attr}']`).find("td").first().text().trim(),
    );
  }

  function findValueByP(attr: string) {
    return toNumber($(`[data-market-p='${attr}']`).first().text().trim());
  }
} catch (err) {
  if (err instanceof Error) {
    if (err.name === "TimeoutError") {
      console.error("timeout: It took more than 10 seconds to get the result!");
    } else if (err.name === "AbortError") {
      console.error(
        "Fetch aborted by user action (browser stop button, closing tab, etc.",
      );
    } else if (err.name === "TypeError") {
      console.error("AbortSignal.timeout() method is not supported");
    } else {
      console.error(`Error: type: ${err.name}, message: ${err.message}`);
    }
  } else {
    console.error("Unknown error:", err);
  }
}

function toNumber(str: string): number {
  return Number(str.replaceAll(",", ""));
}

// function rialToToman(rial: string): string {
//   if (Number.isNaN(num) || num === 0) return "نامشخص";
//   return Math.floor(num / 10).toLocaleString("en-US");
// }
