import { test } from "node:test";
import assert from "node:assert/strict";
import { validateAuthResponse } from "oauth4webapi";
import { githubProvider } from "../lib/github";

const issuer = githubProvider.options?.issuer;
const server = { issuer: issuer! };
const client = { client_id: "test-client" };
const callback = (iss?: string) => new URLSearchParams({ code: "test-code", state: "test-state", ...(iss ? { iss } : {}) });

test("GitHub callback accepts its issuer and legacy callbacks without iss", () => {
  assert.equal(validateAuthResponse(server, client, callback("https://github.com/login/oauth"), "test-state").get("code"), "test-code");
  assert.equal(validateAuthResponse(server, client, callback(), "test-state").get("code"), "test-code");
});

test("GitHub callbacks reject incorrect issuers and state", () => {
  assert.throws(() => validateAuthResponse(server, client, callback("https://wrong-issuer.example"), "test-state"));
  assert.throws(() => validateAuthResponse(server, client, callback(issuer), "incorrect-state"));
});
