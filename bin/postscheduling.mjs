#!/usr/bin/env node
/*
 * Connects an MCP client to the hosted Postscheduling.com server.
 *
 * The server is remote and speaks Streamable HTTP, so a client that can reach
 * it directly needs nothing from npm — point it at the endpoint and sign in.
 * This exists for clients that can only launch a local command: it hands over
 * to mcp-remote, which bridges stdio to that endpoint, so nobody has to
 * remember the URL or the header syntax.
 *
 *   npx postscheduling                 # sign in with Postscheduling.com
 *   npx postscheduling --key pb_live_… # or use an API key
 */
import { spawn } from "node:child_process";

const ENDPOINT = "https://mcp.postscheduling.com/mcp";
const argv = process.argv.slice(2);

if (argv.includes("--help") || argv.includes("-h")) {
  console.log(`Postscheduling.com — MCP

  npx postscheduling                  connect, signing in through your browser
  npx postscheduling --key pb_live_…  connect with an API key instead

Add this to your MCP client's config as the command. Clients that can reach a
remote server need no command at all — point them at:

  ${ENDPOINT}

Keys are created under AI & API at https://postscheduling.com. Docs:
https://postscheduling.com/docs/mcp/connect`);
  process.exit(0);
}

const i = argv.indexOf("--key");
const key = i !== -1 ? argv[i + 1] : process.env.POSTSCHEDULING_API_KEY;
if (i !== -1 && !key) {
  console.error("--key needs a value, e.g. --key pb_live_…");
  process.exit(1);
}

const args = ["-y", "mcp-remote", ENDPOINT];
if (key) args.push("--header", `Authorization: Bearer ${key}`);

spawn("npx", args, { stdio: "inherit" }).on("exit", (code) => process.exit(code ?? 0));
