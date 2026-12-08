const ACCOUNTS_KEY = "witcher-guide:accounts";
const SESSION_KEY = "witcher-guide:session";
const HASH_ITERATIONS = 150_000;

function readAccounts() {
  const saved = window.localStorage.getItem(ACCOUNTS_KEY);
  if (!saved) return [];

  try {
    const accounts = JSON.parse(saved);
    if (!Array.isArray(accounts)) throw new Error("invalid-data");
    return accounts;
  } catch {
    throw new Error("Не удалось прочитать данные аккаунтов в этом браузере.");
  }
}

function toHex(bytes) {
  return [...new Uint8Array(bytes)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function randomSalt() {
  if (!window.crypto?.getRandomValues || !window.crypto?.subtle) {
    throw new Error(
      "Для безопасного входа откройте сайт через localhost или HTTPS.",
    );
  }

  return toHex(window.crypto.getRandomValues(new Uint8Array(16)));
}

async function hashPassword(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error(
      "Для безопасного входа откройте сайт через localhost или HTTPS.",
    );
  }

  const key = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const result = await window.crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: new TextEncoder().encode(salt),
      iterations: HASH_ITERATIONS,
      hash: "SHA-256",
    },
    key,
    256,
  );
  return toHex(result);
}

export function getCurrentUser() {
  try {
    const email = window.localStorage.getItem(SESSION_KEY);
    if (!email) return null;
    return readAccounts().find((account) => account.email === email) ?? null;
  } catch {
    return null;
  }
}

export async function register(firstName, lastName, email, password) {
  const normalizedFirstName = firstName.trim();
  const normalizedLastName = lastName.trim();
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedFirstName || !normalizedLastName) {
    throw new Error("Укажите имя и фамилию.");
  }
  const accounts = readAccounts();
  if (accounts.some((account) => account.email === normalizedEmail)) {
    throw new Error("Аккаунт с такой почтой уже существует. Войдите в него.");
  }

  const salt = randomSalt();
  const account = {
    firstName: normalizedFirstName,
    lastName: normalizedLastName,
    email: normalizedEmail,
    salt,
    passwordHash: await hashPassword(password, salt),
  };
  window.localStorage.setItem(
    ACCOUNTS_KEY,
    JSON.stringify([...accounts, account]),
  );
  window.localStorage.setItem(SESSION_KEY, normalizedEmail);
  return account;
}

export async function login(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const account = readAccounts().find((item) => item.email === normalizedEmail);
  if (!account) throw new Error("Неверная почта или пароль.");

  const passwordHash = await hashPassword(password, account.salt);
  if (passwordHash !== account.passwordHash)
    throw new Error("Неверная почта или пароль.");

  window.localStorage.setItem(SESSION_KEY, normalizedEmail);
  return account;
}

export function updateAccountName(email, firstName, lastName) {
  const normalizedFirstName = firstName.trim();
  const normalizedLastName = lastName.trim();
  if (!normalizedFirstName || !normalizedLastName) {
    throw new Error("Укажите имя и фамилию.");
  }

  const accounts = readAccounts();
  const index = accounts.findIndex((account) => account.email === email);
  if (index === -1) throw new Error("Аккаунт не найден. Войдите снова.");

  const updatedAccount = {
    ...accounts[index],
    firstName: normalizedFirstName,
    lastName: normalizedLastName,
  };
  accounts[index] = updatedAccount;
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  return updatedAccount;
}

export function logout() {
  window.localStorage.removeItem(SESSION_KEY);
}

export function deleteAccount(email) {
  const accounts = readAccounts();
  const remainingAccounts = accounts.filter(
    (account) => account.email !== email,
  );
  if (remainingAccounts.length === accounts.length)
    throw new Error("Аккаунт не найден.");

  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(remainingAccounts));
  if (window.localStorage.getItem(SESSION_KEY) === email) {
    window.localStorage.removeItem(SESSION_KEY);
  }
}
