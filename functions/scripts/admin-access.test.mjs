import test from "node:test";
import assert from "node:assert/strict";
import { parseAdminAccessArgs, updateAdminAccess } from "./admin-access.mjs";

test("admin provisioning requires an explicit project, UID and one action", () => {
  const target = ["--project", "eduvision-test", "--uid", "admin-user"];
  for (const args of [
    [],
    target,
    [...target, "--grant", "--revoke"],
    ["--uid", "user", "--grant"],
    ["--project", "eduvision-test", "--grant"],
  ])
    assert.throws(() => parseAdminAccessArgs(args));
  assert.deepEqual(parseAdminAccessArgs([...target, "--grant"]), {
    project: "eduvision-test",
    uid: "admin-user",
    grant: true,
  });
});

function fixture(overrides = {}) {
  const user = {
    email: "admin@example.com",
    disabled: false,
    providerData: [{ providerId: "password" }],
    customClaims: { editor: true, admin: false },
    ...overrides,
  };
  const calls = [];
  return {
    user,
    calls,
    auth: {
      getUser: async (uid) => {
        assert.equal(uid, "admin-user");
        return user;
      },
      setCustomUserClaims: async (uid, claims) =>
        calls.push(["claims", uid, claims]),
      revokeRefreshTokens: async (uid) => calls.push(["revoke", uid]),
    },
  };
}

test("granting administrator access preserves unrelated account claims", async () => {
  const { auth, calls, user } = fixture();
  await updateAdminAccess(auth, { uid: "admin-user", grant: true });
  assert.deepEqual(calls, [
    ["claims", "admin-user", { editor: true, admin: true }],
  ]);
  assert.deepEqual(user.customClaims, { editor: true, admin: false });
});

test("anonymous and disabled accounts cannot be granted admin access", async () => {
  for (const value of [
    { disabled: true },
    { email: undefined, providerData: [] },
    { providerData: [] },
  ]) {
    const { auth, calls } = fixture(value);
    await assert.rejects(
      updateAdminAccess(auth, { uid: "admin-user", grant: true }),
      /administrator account/,
    );
    assert.deepEqual(calls, []);
  }
});

test("revoking access preserves other claims and invalidates refresh tokens", async () => {
  const { auth, calls } = fixture({
    disabled: true,
    customClaims: { admin: true, editor: true },
  });
  await updateAdminAccess(auth, { uid: "admin-user", grant: false });
  assert.deepEqual(calls, [
    ["claims", "admin-user", { editor: true }],
    ["revoke", "admin-user"],
  ]);
});
