import type { SQLiteDatabase } from "expo-sqlite";

export const DATABASE_NAME = "saldo.db";
const DATABASE_VERSION = 1;

const DATE_KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Parses a YYYY-MM-DD key to a local Date, or null if it is not a real date. */
export const parseDateKey = (value: unknown) => {
  if (typeof value !== "string") return null;
  const match = DATE_KEY_PATTERN.exec(value);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  // Rejects overflow such as 2026-02-31, which Date would roll into March.
  // The year check rejects 0000-0099, which Date maps to 1900-1999.
  return date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
    ? date
    : null;
};

export const toDateKey = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  const result = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version",
  );
  let currentDbVersion = result?.user_version ?? 0;
  if (currentDbVersion >= DATABASE_VERSION) {
    return;
  }
  if (currentDbVersion === 0) {
    // `amount` is whole kroner: positive = saved, negative = withdrawn.
    // `date` is a local calendar day formatted as YYYY-MM-DD.
    await db.execAsync(`
PRAGMA journal_mode = 'wal';
CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY NOT NULL,
  amount INTEGER NOT NULL,
  date TEXT NOT NULL,
  note TEXT
);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions (date);
`);
    if (__DEV__) {
      await seedCurrentMonth(db);
    }
    currentDbVersion = 1;
  }
  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}

// Dev-only sample data so the heatmap has something to show before
// there is UI for adding transactions.
async function seedCurrentMonth(db: SQLiteDatabase) {
  const today = new Date();
  await db.withTransactionAsync(async () => {
    for (let day = 1; day <= today.getDate(); day++) {
      if (Math.random() < 0.25) continue;
      const amount = Math.round((Math.random() * 1600 - 500) / 10) * 10;
      const date = toDateKey(
        new Date(today.getFullYear(), today.getMonth(), day),
      );
      await db.runAsync(
        "INSERT INTO transactions (amount, date) VALUES (?, ?)",
        amount,
        date,
      );
    }
  });
}

export async function addTransaction(
  db: SQLiteDatabase,
  amount: number,
  date: Date = new Date(),
  note?: string,
) {
  await db.runAsync(
    "INSERT INTO transactions (amount, date, note) VALUES (?, ?, ?)",
    amount,
    toDateKey(date),
    note ?? null,
  );
}

export interface Transaction {
  id: number;
  amount: number;
  date: string;
  note: string | null;
}

export async function getTransactionsForDay(db: SQLiteDatabase, date: string) {
  return db.getAllAsync<Transaction>(
    "SELECT id, amount, date, note FROM transactions WHERE date = ? ORDER BY id",
    date,
  );
}

/** The most recent transactions, newest day first and newest entry first within a day. */
export const RECENT_TRANSACTIONS_LIMIT = 200;

export async function getRecentTransactions(
  db: SQLiteDatabase,
  limit = RECENT_TRANSACTIONS_LIMIT,
) {
  return db.getAllAsync<Transaction>(
    "SELECT id, amount, date, note FROM transactions ORDER BY date DESC, id DESC LIMIT ?",
    limit,
  );
}

export interface DaySavings {
  /** Net amount saved that day. */
  total: number;
  /** Number of transactions that day. */
  count: number;
}

/** Savings per day of the given month, keyed by day of month (1-31). */
export async function getDailySavings(
  db: SQLiteDatabase,
  year: number,
  month: number,
) {
  const start = toDateKey(new Date(year, month, 1));
  const end = toDateKey(new Date(year, month + 1, 1));
  const rows = await db.getAllAsync<{
    day: number;
    total: number;
    count: number;
  }>(
    `SELECT CAST(strftime('%d', date) AS INTEGER) AS day,
            SUM(amount) AS total,
            COUNT(*) AS count
     FROM transactions
     WHERE date >= ? AND date < ?
     GROUP BY date`,
    start,
    end,
  );
  return new Map<number, DaySavings>(
    rows.map(({ day, total, count }) => [day, { total, count }]),
  );
}
