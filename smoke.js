const base = process.argv[2] || "http://localhost:3000";
const checks = [
  { route: "/health", ok: (b) => b.status === "UP" },
  { route: "/", ok: (b) => typeof b.message === "string" },
];

(async () => {
  let failed = 0;
  for (const c of checks) {
    try {
      const res = await fetch(base + c.route);
      const body = await res.json();
      const pass = res.status === 200 && c.ok(body);
      console.log(
        `${pass ? "PASSED" : "FAILED"} ${c.route} (HTTP ${res.status}, node ${body.node || "n/a"})`,
      );
      if (!pass) failed++;
    } catch (e) {
      console.log(`FAILED ${c.route} (${e.message})`);
      failed++;
    }
  }
  console.log(
    failed
      ? `SMOKE RESULT: FAILED (${failed} case(s))`
      : "SMOKE RESULT: PASSED",
  );
  process.exit(failed ? 1 : 0);
})();
