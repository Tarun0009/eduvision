import { parseArgs } from "node:util";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const usage =
  "npm --prefix functions run admin:access -- --project PROJECT_ID --uid AUTH_UID (--grant | --revoke)";

export function parseAdminAccessArgs(args) {
  const { values } = parseArgs({
    args,
    options: {
      project: { type: "string" },
      uid: { type: "string" },
      grant: { type: "boolean" },
      revoke: { type: "boolean" },
      help: { type: "boolean" },
    },
  });
  if (values.help) return { help: true };
  if (!values.project || !/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(values.project))
    throw new Error("Specify the exact Firebase project ID with --project.");
  if (
    !values.uid ||
    values.uid.trim() !== values.uid ||
    values.uid.length > 128
  )
    throw new Error(
      "Specify the administrator's Authentication UID with --uid.",
    );
  if (Boolean(values.grant) === Boolean(values.revoke))
    throw new Error("Choose exactly one action: --grant or --revoke.");
  return {
    project: values.project,
    uid: values.uid,
    grant: Boolean(values.grant),
  };
}

export async function updateAdminAccess(auth, { uid, grant }) {
  const user = await auth.getUser(uid);
  if (
    grant &&
    (user.disabled ||
      !user.email ||
      !user.providerData?.some(
        (provider) => provider.providerId === "password",
      ))
  )
    throw new Error(
      "Create an enabled Email/Password administrator account first. Anonymous applicants cannot be promoted with this command.",
    );
  const claims = { ...user.customClaims };
  if (grant) claims.admin = true;
  else delete claims.admin;
  await auth.setCustomUserClaims(uid, claims);
  if (!grant) await auth.revokeRefreshTokens(uid);
}

async function main() {
  const options = parseAdminAccessArgs(process.argv.slice(2));
  if (options.help) {
    console.log(usage);
    return;
  }
  const { initializeApp, applicationDefault, deleteApp } =
    await import("firebase-admin/app");
  const { getAuth } = await import("firebase-admin/auth");
  const app = initializeApp({
    credential: applicationDefault(),
    projectId: options.project,
  });
  try {
    console.log(
      `Project: ${options.project}; account UID: ${options.uid}; action: ${options.grant ? "grant" : "revoke"} admin access.`,
    );
    await updateAdminAccess(getAuth(app), options);
    console.log(
      options.grant
        ? "Admin access granted. Sign out and sign in again to refresh the account claim."
        : "Admin claim removed and refresh tokens revoked. Existing ID tokens can remain valid until they expire (up to one hour).",
    );
  } finally {
    await deleteApp(app);
  }
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
