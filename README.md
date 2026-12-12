# postscheduling

Connect an MCP client to [Postscheduling.com](https://postscheduling.com) and
schedule social posts from Claude, Cursor, Codex or any other MCP tool.

```bash
npx postscheduling                  # sign in through your browser
npx postscheduling --key pb_live_…  # or use an API key
```

## You may not need this

The Postscheduling.com MCP server is hosted and speaks Streamable HTTP. Any
client that can reach a remote server needs no package at all — point it at:

```
https://mcp.postscheduling.com/mcp
```

and sign in. This command exists for clients that can only launch a local
process: it bridges stdio to that endpoint with
[`mcp-remote`](https://www.npmjs.com/package/mcp-remote), so you don't have to
remember the URL or the header syntax.

## With an API key

Create one under **AI & API** in Postscheduling.com. Pass it with `--key`, or
set `POSTSCHEDULING_API_KEY` in the environment. The same endpoint accepts the
key as a bearer token, so a client that speaks HTTP can send it directly
instead of using this command.

## What your agent can do

List channels, create drafts and scheduled posts or threads, check what is
queued, retry a failed channel and cancel. Everything lands on your
Postscheduling.com calendar, where you can edit or cancel it before it goes
out. Nothing publishes past your review.

Setup guides per client: https://postscheduling.com/docs/mcp/connect

## Licence

MIT
