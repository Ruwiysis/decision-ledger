<p align="center">
  <img src="docs/assets/decision-ledger-512.png" alt="Decision Ledger icon" width="112">
</p>

<h1 align="center">Decision Ledger</h1>

<p align="center">
  Remember why your team decided, and catch new work that quietly undoes it.<br>
  A Forge app for Jira, Confluence and Rovo.
</p>

<p align="center">
  <a href="https://ruwiysis.github.io/decision-ledger/install.html"><img alt="Install Decision Ledger" src="https://img.shields.io/badge/Install-Decision%20Ledger-0B6B5E?style=for-the-badge"></a>
  &nbsp;
  <a href="https://youtu.be/G31_PRB73fw"><img alt="Watch the demo video" src="https://img.shields.io/badge/Watch-demo%20video-FF0000?style=for-the-badge&logo=youtube&logoColor=white"></a>
</p>

**Before you install:**
- Install as a **site admin**.
- Keep **both Jira and Confluence** selected on the install screen.
- **Rovo** must be enabled on the site (for the Decision Keeper agent and the MCP tools).
- After installing, hard refresh (Ctrl+Shift+R) if a page still shows an old view.

## What it does

- **Capture.** Decisions are recorded automatically, with who decided, when, why and a link back to the source, from:
  - Confluence's native **Decision** element (`/decision`)
  - Jira comments that start with **`Decision:`** (reason after `Because:`)
  - **Rovo chat**: "Log a decision: we keep weekly releases on Tuesdays because Monday is our support peak."

  Editing a decision at the source updates the ledger instead of duplicating it.
- **Ledger.** A Confluence page (**Apps → Decision Ledger**) with search, filters (status, space, date) and a detail view with the full reason, **Mark superseded** and **Open source**.
- **Guard.** Every Jira work item gets a **Related decisions** panel. When the work item looks like it undoes an active decision (change words such as *migrate*, *replace* or *drop* near the decision's subject), it shows a conflict warning. New work items are checked automatically, and the app posts **one** heads-up comment when the conflict is strong.
- **Decision Keeper (Rovo agent).** Ask "Why did we choose PostgreSQL?" or "Does NP-1 go against any decision?". It answers only from the ledger, cites the source, and gives a verdict: *Conflicts*, *Related, no conflict* or *Unclear*.
- **MCP tools + Rovo skill.** The same four tools (search, get, check conflicts, log) are exposed as an **MCP server**, and the `decision-guard` **Rovo skill** teaches any agent to check plans against past decisions.
- **Teamwork Graph.** Each decision's detail view shows its **connected work**: the people who worked on its page and the pages it links to.
- **Permission-aware.** Every read is checked as the viewing user (Confluence page restrictions, Jira work item security). You never see a decision from something you can't open.

## How to try it

1. **Install** with the button above (site admin, Jira and Confluence both selected).
2. **Capture a decision in Confluence.** On any page, type `/decision`, write *"Stay on PostgreSQL for the reporting database"*, add *"because reporting needs joins"* on the next line, and publish.
3. **Open the ledger.** In Confluence, go to **Apps → Decision Ledger**, search for *PostgreSQL* and open the decision to see the reason, the decider, the source and its connected work.
4. **Trigger the guard.** In Jira, create a work item called *"Migrate the reporting database to MongoDB"*. Open the **Related decisions** panel to see the conflict warning; within a few seconds the app adds one heads-up comment.
5. **Ask Decision Keeper.** Open Rovo chat, pick **Decision Keeper** and ask *"Does NP-5 go against any past decision?"* (use your work item's key), or *"Log a decision: …"*.

## How it works

- Runs **entirely on Atlassian Forge**: no outside servers, no third-party AI.
- **Forge SQL** stores the ledger, per site.
- **Triggers** capture decisions from Confluence page and Jira comment events, and check new work items.
- **UI Kit** builds the Jira panel and the Confluence ledger page.
- **Rovo** provides the agent, the actions, the skill and the MCP server; **Teamwork Graph** provides the connected work.
- **No data leaves Atlassian.**

More: [Privacy](docs/privacy.md) · [Terms](docs/terms.md) · [Security review](docs/SECURITY-REVIEW.md)

---

Built for **Atlassian Codegeist 2026** · [MIT license](LICENSE)
