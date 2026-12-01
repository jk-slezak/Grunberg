import { afterEach, describe, expect, it, vi } from "vitest";
import { handle } from "./http";

describe("handle", () => {
  afterEach(() => vi.restoreAllMocks());

  it("does not disguise unexpected errors as client errors: they surface as logged 500s", async () => {
    const logError = vi.spyOn(console, "error").mockImplementation(() => {});
    const error = new Error("boom");

    const response = await handle(async () => {
      throw error;
    });

    expect(response.status).toBe(500);
    expect(logError).toHaveBeenCalledWith(error);
  });

  it("does not leak internals of unexpected errors to the client", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await handle(async () => {
      throw new Error("DATABASE_URL is required in production");
    });

    expect(await response.json()).toEqual({ error: "Internal server error" });
  });
});
