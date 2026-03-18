import { fetch } from "undici";
import { describe, expect, it } from "vitest";

describe("CI smoke tests", () => {
  it("sees environment variables inside Node.js", () => {
    expect(Object.keys(process.env).length).toBeGreaterThan(0);
    expect(process.env.PATH).toBeTruthy();
  });

  it("can reach the npm registry over HTTPS", async () => {
    const response = await fetch("https://registry.npmjs.org/undici/latest", {
      signal: AbortSignal.timeout(10_000)
    });

    expect(response.status).toBe(200);

    const metadata = await response.json();
    expect(metadata.name).toBe("undici");
    expect(metadata.version).toBeTypeOf("string");
  });
});
