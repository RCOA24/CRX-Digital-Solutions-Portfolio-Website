import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, mkdtemp, copyFile, writeFile, rm } from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

// Use a disposable public_html tree and a deliberately unavailable loopback mail transport.
const root = await mkdtemp(path.join(tmpdir(), "crx-mail-qa-"));
const web = path.join(root, "public_html"),
  api = path.join(web, "api"),
  priv = path.join(root, "crx-mail");
await mkdir(api, { recursive: true });
await mkdir(priv);
await copyFile("backend/contact.php", path.join(api, "contact.php"));
await copyFile("backend/inquiry.php", path.join(priv, "inquiry.php"));
const socket = createServer();
socket.listen(0, "127.0.0.1");
await once(socket, "listening");
const port = socket.address().port;
await new Promise((resolve) => socket.close(resolve));
const php = spawn(
  "php",
  ["-d", "display_errors=0", "-S", "127.0.0.1:" + port, "-t", web],
  { stdio: "ignore", windowsHide: true },
);
const closed = once(php, "exit");
const url = "http://127.0.0.1:" + port + "/api/contact.php";
const form = {
  name: "QA",
  email: "qa@example.invalid",
  description: "Test project",
  service: "Help me decide",
  budget: "To be discussed",
  consent: true,
  website: "",
};
const post = (body) =>
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
try {
  let ready = false;
  for (let i = 0; i < 30 && !ready; i++) {
    try {
      ready = (await fetch(url)).status === 405;
    } catch {
      await delay(100);
    }
  }
  assert.ok(ready);
  assert.equal(
    (await post({ ...form, description: "x".repeat(33000) })).status,
    413,
  );
  for (const change of [
    { email: "a\r\nb" },
    { name: "A\r\nB" },
    { consent: false },
    { service: "Other" },
    { website: "bot" },
    { description: "x".repeat(4001) },
  ])
    assert.equal((await post({ ...form, ...change })).status, 422);
  assert.equal((await post(form)).status, 503);
  await mkdir(path.join(priv, "vendor"));
  const vendor = path
    .resolve("backend/vendor/autoload.php")
    .replaceAll("\\", "/")
    .replaceAll("'", "\\'");
  await writeFile(
    path.join(priv, "vendor", "autoload.php"),
    "<?php require '" + vendor + "';",
  );
  await writeFile(
    path.join(priv, "config.php"),
    "<?php return ['host'=>'127.0.0.1','port'=>1,'encryption'=>'smtps','username'=>'test','password'=>'test','sender'=>'qa@example.invalid','recipient'=>'qa@example.invalid'];",
  );
  for (let n = 0; n < 5; n++) {
    const response = await post(form);
    assert.equal(response.status, 503);
    assert.equal((await response.json()).ok, false);
  }
  assert.equal((await post(form)).status, 429);
  console.log(
    "PHP method, size, validation, configuration, transport failure and throttling checks passed.",
  );
} finally {
  php.kill();
  await closed;
  await rm(root, { recursive: true, force: true });
}
