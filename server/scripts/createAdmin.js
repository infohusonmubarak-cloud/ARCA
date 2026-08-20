// Interactively creates a new admin user, or resets an existing one's
// password. Never takes the password as a command-line argument (that
// would land in shell history and be visible to `ps` on shared machines) —
// it's always typed at a masked prompt instead.
//
// Usage:
//   npm run create-admin
import "dotenv/config";
import readline from "node:readline";
import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/prisma.js";

const isInteractive = Boolean(process.stdin.isTTY);

// Real terminal: one shared readline Interface, reused for every prompt
// (created lazily, closed once at the end).
//
// Piped/non-interactive stdin (e.g. input redirected from a file or
// heredoc): the whole stream is read up front into a line queue instead
// of using readline's incremental question/answer cycle. A finite pipe
// hits EOF as soon as its writer closes, and readline auto-closes its
// Interface the moment the underlying stream ends — so a second
// `.question()` call throws `ERR_USE_AFTER_CLOSE` even though more lines
// were already buffered. Reading everything up front sidesteps that
// entirely and is the correct model for piped input anyway (it's already
// all there, there's nothing to wait on).
let rl = null;
let pipedLines = null;

async function readAllStdinLines() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8").split(/\r?\n/);
}

async function ask(question) {
  if (isInteractive) {
    rl ??= readline.createInterface({ input: process.stdin, output: process.stdout });
    return new Promise((resolve) => rl.question(question, (answer) => resolve(answer.trim())));
  }

  process.stdout.write(question);
  pipedLines ??= await readAllStdinLines();
  const line = (pipedLines.shift() ?? "").trim();
  process.stdout.write(line + "\n");
  return line;
}

// Key codes compared numerically rather than via literal control
// characters in the source — backspace/DEL/ETX don't round-trip
// reliably through every editor and file-write path.
const CODE_LF = 10;
const CODE_CR = 13;
const CODE_ETX = 3; // Ctrl+C
const CODE_BS = 8; // Backspace
const CODE_DEL = 127; // Delete

// Masks input with `*` as it's typed, using raw-mode keypress access —
// only possible on a real TTY. Piped input has no keypress stream to
// intercept, so it falls back to `ask()` (visible, from the line queue).
function askPassword(question) {
  if (!isInteractive) {
    console.warn("(stdin is not an interactive terminal - password will be visible)");
    return ask(question);
  }

  return new Promise((resolve) => {
    process.stdout.write(question);
    let value = "";
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding("utf8");

    const onData = (char) => {
      const code = char.charCodeAt(0);
      if (code === CODE_LF || code === CODE_CR) {
        process.stdin.setRawMode(false);
        process.stdin.pause();
        process.stdin.removeListener("data", onData);
        process.stdout.write("\n");
        resolve(value);
      } else if (code === CODE_ETX) {
        process.stdout.write("\n");
        process.exit(1);
      } else if (code === CODE_BS || code === CODE_DEL) {
        if (value.length > 0) {
          value = value.slice(0, -1);
          process.stdout.write(" ");
        }
      } else {
        value += char;
        process.stdout.write("*");
      }
    };

    process.stdin.on("data", onData);
  });
}

async function main() {
  console.log("ARCA admin account setup\n");

  const emailInput = await ask("Email: ");
  const email = emailInput.toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error("That doesn't look like a valid email address.");
    process.exit(1);
  }

  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing) {
    console.log(`\nAn admin with this email already exists (role: ${existing.role}, created ${existing.createdAt.toDateString()}).`);
    const confirm = await ask("This will reset their password. Continue? [y/N]: ");
    if (confirm.toLowerCase() !== "y") {
      console.log("Cancelled - no changes made.");
      process.exit(0);
    }
  } else {
    console.log("\nCreating a new admin account.");
  }

  let password;
  for (;;) {
    password = await askPassword("Password (min 8 characters): ");
    if (password.length < 8) {
      console.log("Too short - try again.\n");
      continue;
    }
    const confirmPassword = await askPassword("Confirm password: ");
    if (password !== confirmPassword) {
      console.log("Passwords didn't match - try again.\n");
      continue;
    }
    break;
  }

  let role = "ADMIN";
  if (!existing) {
    const roleInput = await ask("Role [ADMIN/SUPERADMIN] (default ADMIN): ");
    if (roleInput.toUpperCase() === "SUPERADMIN") role = "SUPERADMIN";
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash, role },
  });

  console.log(`\nDone. Admin account ready: ${admin.email} (role: ${admin.role}).`);
  console.log("Log in at /#/admin/login, and set up 2FA from the Security page - strongly recommended.");
  rl?.close();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  rl?.close();
  process.exit(1);
});
