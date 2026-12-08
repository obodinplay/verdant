import pg from "pg";

async function checkDatabase() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("Set DATABASE_URL to the PostgreSQL connection string.");
  }

  const client = new pg.Client({ connectionString });
  try {
    await client.connect();
    const result = await client.query<{ result: number }>("SELECT 1 AS result");
    if (result.rows[0]?.result !== 1) {
      throw new Error("Unexpected database response.");
    }
    console.log("Connected to PostgreSQL. SELECT 1 returned 1.");
  } finally {
    await client.end();
  }
}

checkDatabase().catch((error: unknown) => {
  const code = error instanceof Error && "code" in error ? error.code : "unknown";
  console.error(`Database check failed (error code ${code}).`);
  process.exitCode = 1;
});
