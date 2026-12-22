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
- On the install screen Jira is already included: **tick Confluence** too.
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

**Requirements**
- An Atlassian Cloud site with Jira and Confluence, where you are a site admin.
- Rovo enabled on the site (needed for the Decision Keeper agent and MCP tools).
- No credentials, API keys or external services are needed. Everything runs on Forge.
- A fresh site starts with an empty ledger, so step 2 creates the first decision.

**1. Install**
- Open the [installation link](https://ruwiysis.github.io/decision-ledger/install.html) and click **Get app**.
- Choose your site, then make sure **Confluence** is ticked. Jira is already included, but Confluence may start unticked. Without Confluence, capture and the Decision Ledger page won't work.
- Click **Install** and accept the permissions.
- If a page looks out of date afterwards, hard refresh it (Ctrl+Shift+R).

**2. Capture a decision (Confluence)**
- Create a Confluence page. Type `/decision`, choose **Decision**, and write exactly:
  ```
  Stay on PostgreSQL for the reporting database
  ```
  (Keep "reporting" and "database" in the title; the conflict check matches on them.)
- On the next line, outside the decision box, write:
  ```
  Because: reporting needs joins across ledgers and payouts
  ```
- Click **Publish**, then **Publish** again in the dialog (drafts are not captured).
- Wait about 30–60 seconds.

**3. See the ledger (Confluence)**
- Go to **Apps → Decision Ledger** and refresh. The decision appears with its reason, decider (**Decided by**), date and a link to the page.
- Type in the search box and click **Search** (or press Enter), try the filters, and open the decision to see the details, Teamwork Graph connected work, **Open source** and **Mark superseded**.

**4. See the guard (Jira)**
- In any Jira space, create a work item:
  - Summary: `Migrate reporting DB to MongoDB`
  - Description: `We want to move the reporting database to MongoDB.`
- Open it and click **Related decisions** under the summary (next to **Create subtask** and **Link work item**). If you don't see it, look inside the **View app actions** (grid icon) or **Apps** button.
- A yellow **Possible conflict with a past decision** warning appears, with **View discussion** and **Ask Decision Keeper**.
- Refresh after 10–30 seconds: the app has posted one heads-up comment. For privacy, it points to the panel instead of quoting the decision.

**5. Capture from Jira**
- On any work item, add a comment:
  ```
  Decision: Release on Tuesdays. Because: Monday is our support peak.
  ```
- Wait about 30–60 seconds; it appears in the Decision Ledger.

**6. Decision Keeper (Rovo)**
- Click **Ask Rovo**, choose the **Decision Keeper** agent and ask:
  ```
  Why did we choose PostgreSQL?
  Does <your work item key> go against any past decision?
  Log a decision: we use one shared staging environment because it keeps costs low.
  ```

**7. MCP tools in any agent (optional)**
- **Rovo → Create agent → Tools** → add the Decision Ledger tools: **Search decisions**, **Get decision**, **Check conflicts**.
- Ask the new agent to review your work item against past decisions.

**Notes**
- Users only see decisions from pages and work items they have access to.
- The [demo video](https://youtu.be/G31_PRB73fw) shows the full flow with a larger example dataset.
- Questions: [GitHub issues](https://github.com/Ruwiysis/decision-ledger/issues)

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
