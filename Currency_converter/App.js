// Two hosts for the same free daily-rate API: the second is used if the first fails
const API_URLS = [
  (code) => `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${code}.json`,
  (code) => `https://latest.currency-api.pages.dev/v1/currencies/${code}.json`,
];

const form = document.querySelector("form");
const amountInput = document.querySelector("#amount");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const swapBtn = document.querySelector(".swap");
const convertBtn = document.querySelector(".convert");
const msg = document.querySelector(".msg");

// Only the newest request is allowed to update the screen
let latestRequest = 0;

const fillDropdown = (select, defaultCode) => {
  for (const code in countryList) {
    select.add(new Option(code, code));
  }
  select.value = defaultCode;
};

const updateFlag = (select) => {
  const img = select.parentElement.querySelector("img");
  img.src = `https://flagcdn.com/w80/${countryList[select.value].toLowerCase()}.png`;
};

const fetchRates = async (code) => {
  for (const buildUrl of API_URLS) {
    try {
      const response = await fetch(buildUrl(code));
      if (response.ok) return await response.json();
    } catch (error) {
      console.warn("Request failed:", error);
    }
  }
  throw new Error("Could not load rates. Check your internet connection.");
};

const formatNumber = (value) =>
  value.toLocaleString("en-US", { maximumSignificantDigits: value >= 1 ? 12 : 4 });

const updateExchangeRate = async () => {
  const requestId = ++latestRequest;
  const amount = Number(amountInput.value);
  const from = fromCurr.value;
  const to = toCurr.value;

  if (amountInput.value === "" || !(amount > 0)) {
    msg.textContent = "Enter an amount greater than 0.";
    convertBtn.disabled = false;
    return;
  }

  msg.textContent = "Loading...";
  convertBtn.disabled = true;

  try {
    const data = await fetchRates(from.toLowerCase());
    if (requestId !== latestRequest) return;

    const rate = data[from.toLowerCase()]?.[to.toLowerCase()];
    if (!rate) throw new Error(`No rate available for ${from} to ${to}.`);

    const result = Math.round(amount * rate * 10000) / 10000;
    msg.textContent = `${formatNumber(amount)} ${from} = ${formatNumber(result || amount * rate)} ${to}`;

    const note = document.createElement("small");
    note.textContent = `Rate date: ${data.date}`;
    msg.append(note);
  } catch (error) {
    if (requestId === latestRequest) msg.textContent = error.message;
  } finally {
    if (requestId === latestRequest) convertBtn.disabled = false;
  }
};

fillDropdown(fromCurr, "USD");
fillDropdown(toCurr, "NPR");

for (const select of [fromCurr, toCurr]) {
  updateFlag(select);
  select.addEventListener("change", () => {
    updateFlag(select);
    updateExchangeRate();
  });
}

swapBtn.addEventListener("click", () => {
  [fromCurr.value, toCurr.value] = [toCurr.value, fromCurr.value];
  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  updateExchangeRate();
});

updateExchangeRate();
