# Connect ChatGPT

**Time:** 30 to 45 minutes the first time. **Privacy:** unlike the Claude guides, this one puts your server on the public internet for as long as the tunnel is open. Read Part 1 before you decide to do it.

> **Status of this guide.** The steps were checked against OpenAI's help center and developer documentation on 2026-12-08. The server side (Parts 3 and 5) was tested. The ChatGPT side (Parts 6 and 7) has not been run end to end by CAAI, because it needs a workspace plan with the right permission. ChatGPT's menus change often. If a label does not match what you see, look for the nearest equivalent and tell us so we can update the guide.

## Part 1: Understand why ChatGPT is different

Claude Desktop and Claude Code are programs on your laptop. They can start your server themselves and talk to it without anything leaving your machine.

ChatGPT runs in OpenAI's cloud. It cannot start a program on your laptop or see anything on it. For ChatGPT to reach your server, the server needs a public web address. Getting one takes two extra pieces:

1. **Web mode.** You start the server yourself with `--http`, so it listens at a web address on your laptop.
2. **A tunnel.** A small program that gives your laptop a temporary public address and forwards requests to the server.

```
ChatGPT (OpenAI's cloud)
      |
      v
https://yourname.ngrok-free.app/<secret>/mcp     <- public address
      |
      v   tunnel (ngrok, running on your laptop)
      |
      v
http://127.0.0.1:8000/<secret>/mcp               <- your server, in web mode
      |
      v
your context folder
```

What this means for you:

- Your laptop must be on, with two terminal windows open, whenever you want ChatGPT to read your context.
- Anyone who has the full address can read the files in the folder you serve. The address contains a long random secret, which makes it hard to guess, but it is a password and not a login.
- You close the door by stopping the tunnel.

## Part 2: Check that your plan allows it

Do this before anything else. It is the most common place to get stuck.

| Your ChatGPT plan | Can you add a custom MCP server? |
|---|---|
| Business | Yes, if you are a workspace admin or owner |
| Enterprise or Edu | Yes, if an admin has given your role the "Create plugins with MCPs" permission |
| Free, Go, Plus, Pro | Not confirmed in OpenAI's documentation when we checked. Look for the option in Step 6.2. If it is not there, your plan does not have it. |

Two more limits: this works on the ChatGPT **website only**, not the phone apps, and if you are on a university or employer workspace your IT team decides whether it is switched on.

**If you cannot do it, use the fallback.** Create a ChatGPT Project, open its settings, and upload your context files. It is the static approach this track is trying to move you past, and you will have to upload again whenever a file changes, but it works on every plan. Then use Claude Desktop or Claude Code for the MCP experience.

## Part 3: Decide what ChatGPT gets to see

Do not point a public address at your full portfolio on day one.

1. Make a new folder next to your portfolio, for example `context-portfolio-chatgpt`.
2. Copy in only the files you are comfortable serving through a public address. A sensible first set is `bio.md`, `goals.md`, `career-thesis.md`, and `communication-style.md`.
3. Leave `relationships.md` out. It names other people.

For your first run, skip this and use the sample portfolio. Get the plumbing working with fictional data, then switch.

## Part 4: Set up the tunnel (one time)

We use ngrok because OpenAI's own quickstart uses it and its free plan gives you an address that stays the same between sessions.

1. Create a free account at [ngrok.com](https://ngrok.com).
2. Install ngrok.
   - macOS: `brew install ngrok`
   - Windows: download it from the ngrok dashboard's setup page, or run `winget install ngrok.ngrok`
3. Connect it to your account. The dashboard shows your personal command, which looks like this:

   ```bash
   ngrok config add-authtoken <your-token>
   ```

4. Find your address. Run:

   ```bash
   ngrok http 8000
   ```

   Look for the line that starts with `Forwarding`. It shows something like `https://yourname-abc123.ngrok-free.app -> http://localhost:8000`. The part between `https://` and the arrow is your **public hostname**. Write it down. It does not include `https://`.

   Leave this terminal open. ngrok will show errors until the server starts in the next part, which is expected.

## Part 5: Start the server in web mode

Open a **second** terminal.

**macOS**

```bash
cd tracks/02-personal-context-mcp/server
PORTFOLIO_DIR=~/context-portfolio-chatgpt uv run server.py --http --public-host yourname-abc123.ngrok-free.app
```

**Windows PowerShell**

```powershell
cd tracks\02-personal-context-mcp\server
$env:PORTFOLIO_DIR = "$HOME\context-portfolio-chatgpt"
uv run server.py --http --public-host yourname-abc123.ngrok-free.app
```

To use the sample portfolio, leave out the `PORTFOLIO_DIR` part.

The server prints something like this:

```text
Serving context files from: /Users/you/context-portfolio-chatgpt
Local address:  http://127.0.0.1:8000/kJ3...long-secret.../mcp
Public address: https://yourname-abc123.ngrok-free.app/kJ3...long-secret.../mcp
Paste the public address into ChatGPT. Treat it like a password.
```

Check three things:

- The folder on the first line is the one you meant to serve.
- The hostname in the public address matches what ngrok showed you.
- You copy the **whole** public address, including the secret and `/mcp` at the end.

**Test it before you touch ChatGPT.** Open a third terminal:

```bash
cd tracks/02-personal-context-mcp/server
uv run check_connection.py https://yourname-abc123.ngrok-free.app/kJ3...long-secret.../mcp
```

If it lists your files, the server and the tunnel both work, and anything that fails after this is a ChatGPT setting.

## Part 6: Add the server to ChatGPT

1. Go to [chatgpt.com](https://chatgpt.com) in a browser and sign in.
2. Open **Plugins**. It is under **Customize** in the left sidebar, or go to `chatgpt.com/plugins`.
3. Select the **plus** button, then **Add custom MCP server**.
   - If you do not see that option, your plan or your workspace permissions do not allow it. Go back to Part 2.
4. Fill in the form.

   | Field | What to enter |
   |---|---|
   | Name | `Personal Context` |
   | Description | `My personal context portfolio: bio, goals, career thesis, projects, and communication style. Use it before giving me advice or drafting on my behalf.` |
   | Connection, Server URL | The full public address from Part 5 |
   | Authentication | `No authentication` |

   The description matters. ChatGPT reads it to decide when to use your server.

5. Read the risk warning. It is there because a custom server can see what you send it and can feed instructions back to ChatGPT. Yours is safe because you wrote it and it only reads your own files. Tick **I understand and want to continue**.
6. Select **Create as a plugin**.
7. ChatGPT connects and shows the tools it found. You should see three: `list_context_files`, `read_context_file`, `search_context`. If the list is empty, see the troubleshooting table.
8. Install the plugin, then start a **new chat**.

An older path, **Settings, Apps, Create**, may still appear in some workspaces and leads to the same place.

## Part 7: Use it in a chat

1. In the message box, type `@` and choose **Personal Context**.
2. Ask:

   ```text
   What context files do you have about me?
   ```

3. Then try something real:

   ```text
   Using my context, draft a 90 word outreach note to a product lead at a
   healthcare scheduling company. Do not send anything.
   ```

Things to know:

- **You choose the plugin per message.** Typing `@` applies it to that message only. If an answer ignores your context, you probably forgot the `@`.
- **You should not be asked to approve each call,** because every tool in this server is marked read-only. If ChatGPT does ask, approve it.
- **After you change `server.py`,** open the plugin's page, select **Refresh**, and start a new chat. Editing your context files needs no refresh, since the server reads them fresh each time.

## Part 8: Shut it down

When you finish a session:

1. In the server terminal, press **Ctrl+C**.
2. In the ngrok terminal, press **Ctrl+C**.

The public address now leads nowhere. Next time, start ngrok, start the server with the same command, and the same address works again, so you do not need to add the plugin a second time.

**If you think the address leaked** (you pasted it in a chat, a screenshot, or a commit), delete the file `.url-secret` in the `server` folder and restart the server. It creates a new secret and prints a new address. Then update the Server URL in the ChatGPT plugin.

## Troubleshooting

| What you see | Likely cause | Fix |
|---|---|---|
| No "Add custom MCP server" option | Plan or permission | Part 2. Ask your workspace admin, or use the fallback. |
| ChatGPT says it cannot connect | The tunnel or the server is not running, or the address is incomplete | Run `check_connection.py` with the public address. Confirm the address ends in `/mcp` and includes the secret. |
| `check_connection.py` fails on the public address but works on the local one | `--public-host` does not match the hostname ngrok shows. The server refuses requests addressed to a name it was not told about (you will see `421` or "Invalid Host header" in the server terminal). | Restart the server with the exact hostname from ngrok's `Forwarding` line, without `https://`. |
| ngrok shows `502 Bad Gateway` | The server is not running, or it is on a different port | Start the server. If you changed the port with `--port`, run `ngrok http <that port>`. |
| ChatGPT connects but shows no tools | A stale connection | Open the plugin, select **Refresh**, start a new chat. |
| The tools appear but answers ignore your context | The plugin was not selected for that message | Type `@`, choose the plugin, ask again. |
| Your address changes every time you restart ngrok | You are using an older ngrok account without an assigned domain | In the ngrok dashboard, claim your free static domain, then run `ngrok http --url=<that-domain> 8000`. |

## What would a permanent setup look like?

A tunnel from your laptop is a demo arrangement. If you wanted ChatGPT to reach your context all day, an engineer would do two things differently, and both are beyond this track:

- **Host the server in the cloud,** so it has a permanent address and does not depend on your laptop.
- **Add a real sign-in (OAuth),** so access is tied to your identity and can be revoked, instead of depending on a secret address.

OpenAI also offers its own "Secure MCP Tunnel," which avoids a public address altogether. It needs an OpenAI developer organization, an API key, and a command line client, so it suits someone already building on OpenAI's platform.

## Safety rules to keep

- Only connect ChatGPT to MCP servers you trust. This one qualifies because you can read every line of it.
- Never serve a folder that contains files about other people, anything under NDA, or anything you would not hand to a mentor.
- Never commit `.url-secret` or paste the public address anywhere. The repo's `.gitignore` already excludes the file.
- Stop the tunnel when you are done.
