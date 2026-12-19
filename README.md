# Meridian MCP server

Connect your AI tool to [Meridian](https://www.meridian4pm.com), the project management office (PMO)
workspace. Ask Claude, ChatGPT, Grok Build (formerly Cursor), Codex, Gemini CLI, Pi, Hermes Agent or any
MCP client about your projects, work items, risks, requirements, status reports, stakeholders and time,
and let it log time, update work items or save a status report for you.

This is a hosted (remote) server. There is nothing to install or run.

```
https://www.meridian4pm.com/api/mcp
```

Use the `www` address exactly as shown. Full setup guide for each client:
**https://www.meridian4pm.com/mcp-server**

## Before you connect

- **A paid plan.** The MCP server is part of the Professional, Business and Enterprise plans.
- **An admin turns it on** under Settings, Integrations. Writes are a separate switch, off until an
  admin allows them.
- **Your role sets the limits.** Your AI tool acts as you. Viewers can read, and can send a problem
  report to the Meridian team; they cannot change project data. Guests
  cannot connect.

## Connect

**OAuth (recommended).** Add a remote MCP server (Streamable HTTP) with the address above. Your
client opens Meridian in the browser, you sign in, and you approve the connection. Meridian supports
dynamic client registration, so there is no client ID to copy. Every app is offered the same access:
everything your role and your organization allow, with the write permissions ticked by default. You
can untick them.

The steps below follow each vendor's own documentation, checked on 2026-12-04. Only the Claude Code
steps have been run end to end against Meridian. Menus change, so the
[setup page](https://www.meridian4pm.com/mcp-server) links each vendor's current docs.

| App | How to add Meridian | Sign in |
| --- | --- | --- |
| Claude.ai and Claude Desktop | Customize, Connectors, Add, Add custom connector, paste the address | Choose to sign in |
| ChatGPT (web; Business, Enterprise, Edu) | Plugins, +, Add custom MCP server, paste the address, choose OAuth | Prompted on create |
| Claude Code (verified 2026-10-14) | `claude mcp add --transport http meridian https://www.meridian4pm.com/api/mcp` | `/mcp`, Authenticate |
| Grok Build (formerly Cursor), terminal | `grok mcp add --transport http meridian https://www.meridian4pm.com/api/mcp` | Browser on first use, or `/mcps` |
| Grok Build (formerly Cursor), desktop app | `~/.cursor/mcp.json`: `{"mcpServers": {"meridian": {"url": "https://www.meridian4pm.com/api/mcp"}}}` | Browser on first use |
| Codex CLI | `~/.codex/config.toml`: `[mcp_servers.meridian]` with `url = "https://www.meridian4pm.com/api/mcp"` | `codex mcp login meridian` |
| Gemini CLI | `~/.gemini/settings.json`: `{"mcpServers": {"meridian": {"httpUrl": "https://www.meridian4pm.com/api/mcp"}}}` | `/mcp auth meridian` |
| VS Code with GitHub Copilot | Chat: Open Customizations, MCP Servers, Add Server, HTTP, paste the address | Authenticate when asked |
| Pi (0.99 and later) | `~/.pi/agent/mcp.json`: `{"mcpServers": {"meridian": {"url": "https://www.meridian4pm.com/api/mcp"}}}` | `pi mcp login meridian` |
| Hermes Agent | `hermes mcp add meridian --url https://www.meridian4pm.com/api/mcp --auth oauth` | Starts automatically |
| Amp | `amp mcp add meridian https://www.meridian4pm.com/api/mcp` | Browser on next start |
| Devin Desktop (formerly Windsurf) | `devin mcp add meridian https://www.meridian4pm.com/api/mcp` | `devin mcp login meridian` |
| Factory Droid | `droid mcp add meridian https://www.meridian4pm.com/api/mcp --type http` | `/mcp` or `droid mcp auth` |
| OpenCode | `opencode mcp add meridian --url https://www.meridian4pm.com/api/mcp` | `/mcps` |
| goose | `goose configure`, Add Extension, Remote Extension (Streamable HTTP) | Prompted |
| Kiro, Warp, Zed, Kilo Code, Cline CLI | See the [setup page](https://www.meridian4pm.com/mcp-server) | OAuth |

**Personal access token.** For a client without OAuth (GitHub Copilot CLI, LM Studio, the Cline
editor extension), create a token in Meridian under Settings, Integrations and send it as a header:

```
Authorization: Bearer <your token>
```

Not supported yet: JetBrains AI Assistant (its docs show no sign-in or header option for remote
servers). Cursor is now Grok Build: an existing Cursor `mcp.json` entry keeps working.

## Tools

139 tools on production (Meridian 1.4). Read tools use the `read:core` scope. Some groups appear only when
that part of Meridian is switched on for your organization (work items, requirements, Pages, test management,
delivery reports, code mode, earned value).

Read:

| Area | Tools | Who |
| --- | --- | --- |
| Projects and milestones | `list_projects`, `get_project`, `list_milestones` | Every role that can connect |
| Risks and change requests | `get_risk_register`, `list_change_requests` | Every role that can connect |
| Status reports | `get_status_report` | Every role that can connect |
| Your time | `list_time_entries`, `get_timesheet_summary`, `list_time_projects`, `list_time_tags` | Admins can also read time across the whole organization. |
| Team status | `get_team_status` | Admins only. |
| Team directory | `list_resources` | Every role that can connect |
| Your dashboard | `get_my_dashboard` | Every role that can connect |
| Who is away | `list_leave` | Every role that can connect |
| Earned value | `get_evm_metrics` | Admins only, on the Team plan or higher, once earned value is switched on. |
| My access | `get_my_access` | Every role that can connect |
| Your running timer | `get_active_timer` | Every role that can connect |
| Status report context | `get_status_report_context` | Admins and Scrum Masters. |
| Stakeholders | `list_stakeholders`, `get_stakeholder` | Every role that can connect |
| Retrospectives and action items | `list_retrospectives`, `get_retrospective`, `list_retro_action_items` | Every role that can connect |
| Access matrix and reviews | `get_access_matrix`, `get_access_review_status`, `get_access_entry_history` | Every role that can connect |
| Scripts across several lookups | `search_meridian_api`, `run_meridian_script` | Every role except Guests, with a standard read connection. Available only once Meridian switches it on. |
| Work items | `list_work_items`, `get_work_item`, `search_work_items`, `list_work_item_states`, `list_saved_views`, `run_saved_view`, `list_comments`, `list_notifications`, `list_cycles`, `get_cycle_board`, `get_branch_name`, `get_work_item_prompt`, `list_my_work_items`, `list_attachments`, `get_attachment`, `list_work_item_activity`, `list_work_item_imports` | When work items are switched on for your Meridian. |
| Project members and labels | `list_project_members`, `list_labels`, `get_project_membership_report` | The project access report is for Admins only. |
| Requirements | `list_responsibility_roles`, `list_requirements`, `get_requirement`, `get_traceability_matrix` | When requirements are switched on for your Meridian. Product roles need Products switched on. |
| Pages | `list_pages`, `get_page`, `list_page_versions`, `list_page_comments`, `list_page_reviews`, `list_my_page_approvals` | When Pages are switched on for your Meridian. |
| Tests | `list_test_cases`, `get_test_case`, `list_test_plans`, `list_test_runs`, `get_test_run`, `get_requirement_coverage`, `get_test_report` | When test management is switched on for your Meridian. |
| Delivery reports | `get_control_chart`, `get_cycle_report`, `get_velocity`, `get_cumulative_flow`, `get_created_vs_resolved` | Paid plans, when delivery reports are switched on for your Meridian. |

Write (all need the organization's writes switch):

| Area | Tools | Scope | Who |
| --- | --- | --- | --- |
| Log and edit your time | `create_time_entry`, `update_time_entry` | `write:time-tracking` | Admins, Scrum Masters and Members. Needs the writes switch. |
| Run your timer | `start_timer`, `update_active_timer`, `stop_timer`, `discard_timer` | `write:time-tracking` | Admins, Scrum Masters and Members. Needs the writes switch. |
| Save a status report | `create_status_report` | `write:status-reports` | Admins and Scrum Masters. Needs the writes switch. |
| Feedback | `report_meridian_issue` | `read:core` | Every role except Guests, with a standard read connection. Needs the writes switch. |
| Create and update work items | `create_work_item`, `update_work_item`, `archive_work_item`, `restore_work_item`, `add_link`, `remove_link`, `add_project_members`, `move_work_item`, `create_work_item_state`, `update_work_item_state`, `copy_work_item_states_from_project`, `add_sub_work_item`, `set_parent`, `add_relation`, `remove_relation`, `mark_duplicate`, `bulk_update_work_items`, `undo_bulk_update`, `add_comment`, `reply_to_comment`, `edit_own_comment`, `mark_notifications_read`, `subscribe_to_work_item`, `unsubscribe_from_work_item`, `create_cycle`, `update_cycle`, `complete_cycle`, `convert_to_work_item`, `upload_attachment`, `delete_attachment` | `write:work-items` | Admins, Scrum Masters and Members, when work items are switched on. Needs the writes switch. |
| Requirements | `assign_responsibility_role`, `unassign_responsibility_role`, `create_requirement`, `update_requirement`, `add_requirement_link`, `remove_requirement_link`, `add_requirement_source`, `remove_requirement_source`, `pull_requirements`, `release_requirement`, `supersede_requirement` | `write:requirements` | Admins and Scrum Masters, when requirements are switched on. Needs the writes switch and the requirements permission. |
| Page comments | `add_page_comment`, `reply_to_page_comment`, `edit_own_page_comment`, `resolve_page_comment` | `write:requirements` | Admins, Scrum Masters and Members, when Pages are switched on. Needs the writes switch. |
| Tests | `create_test_case`, `update_test_case`, `create_test_plan`, `update_test_plan`, `create_test_run`, `add_cases_to_run`, `assign_run_cases`, `record_test_result`, `raise_bug_from_failure`, `link_test_requirement`, `unlink_test_requirement`, `mark_test_coverage_reviewed`, `complete_test_run` | `write:tests` | Admins, Scrum Masters and Members (completing a run and closing a plan: Admins and Scrum Masters), when test management is switched on. Raising a bug also needs work items. Needs the writes switch. |

Writes can be previewed first (`dryRun`), a retry never creates a duplicate, and edits refuse to
overwrite a change made since you last looked.

### Actions that reach other people or remove data

With the writes switch on, and only with the write permissions you keep ticked when you approve the
connection:

- **Send**: comments, @mentions, assigning a work item and changing its state notify teammates in
  Meridian (`create_work_item`, `add_sub_work_item`, `convert_to_work_item`, `update_work_item`,
  `move_work_item`, `bulk_update_work_items`, `mark_duplicate`, `add_comment`, `reply_to_comment`,
  `edit_own_comment`), and by email where work item emails are on. Page comments and @mentions notify the
  people mentioned and the people in the thread (`add_page_comment`, `reply_to_page_comment`,
  `edit_own_page_comment`). `raise_bug_from_failure` notifies the bug's assignee. With test management on,
  `update_requirement` notifies the owners of test cases that verify a requirement whose text changed.
  `report_meridian_issue` emails a problem report, with your email and role, to the Meridian team.
- **Publish**: `create_status_report` publishes the report at once under your name to everyone who can see
  the project.
- **Delete**: `delete_attachment` permanently deletes a file attached to a work item (its uploader, or an
  Admin or Scrum Master); `edit_own_comment` with `attachmentIds` deletes your comment's files left out of
  the list. `remove_link`, `remove_relation`, `remove_requirement_link`, `remove_requirement_source` and
  `unlink_test_requirement` remove one link, relation or source. `discard_timer` throws away your running
  timer. `copy_work_item_states_from_project` replaces the states of a project that has no work items.
- **Change access**: `add_project_members` (Admins and Scrum Masters) adds workspace members to a project,
  which lets them see it where your organization limits people to their projects.
  `assign_responsibility_role` also adds the person to the project.

There are no tools that delete a project, work item, comment, saved time entry, status report, page or test
case, approve or reject a change request or a page, invite people or change anyone's workspace role or permissions, take payment, or
move a work item to another project.

Meridian calls the time-boxed delivery period a cycle (from 1.3.0). The older tool names `list_sprints`,
`get_sprint_board` and `complete_sprint` still work as aliases of `list_cycles`, `get_cycle_board` and
`complete_cycle`, with the same arguments and results, so existing connections keep working.

## Releases and the MCP Registry

This server is listed in the official [MCP Registry](https://registry.modelcontextprotocol.io) as
`com.meridian4pm/meridian`. Its version follows the Meridian app release that changed the MCP tools
(for example 1.3.0 when Meridian 1.3 ships).

To publish a new version:

1. In one commit, set `version` in `server.json` to the release (and update `description`, at most
   100 characters, if the tools changed), and update the tool list above.
2. Tag that commit `v<version>` and push the tag. The **Publish to the MCP Registry** workflow checks
   that the tag matches `server.json`, logs in with the meridian4pm.com DNS key and publishes.

The workflow needs the repository secret `MCP_PRIVATE_KEY`: the Ed25519 key whose public half is
the `v=MCPv1` TXT record on meridian4pm.com, stored as a 64-character hex seed. Published versions
cannot be changed or deleted, only deprecated, so each tag publishes a new version.

Other directories that list this server:

- [Glama](https://glama.ai/mcp/servers/meridian4pm/meridian-mcp) (imported from this repository and the
  registry). `glama.json` names the GitHub accounts that may claim and maintain the listing.

## Security

- Every request runs with your role and project access. If you cannot see something in Meridian,
  your AI tool cannot either.
- Disconnect an app or revoke a token under Settings, Integrations and it stops working at once.
  Changing your password also disconnects your connections.
- Every tool call is recorded against the connection that made it.
- Connections last up to 90 days. Anonymous retrospective cards never reveal their author.

## Support

Questions or problems: [www.meridian4pm.com/contact](https://www.meridian4pm.com/contact).

This repository holds the registry listing and documentation only. The server itself is part of
the Meridian service.
