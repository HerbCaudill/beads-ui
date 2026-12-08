import type { CreateBeadsMcpServerOptions } from "@beads/mcp"

import type { StartMcpDependencies } from "./types.js"

/**
 * Bind the MCP data dependencies to the launch directory. When the directory is not a usable Beads
 * workspace, the returned loaders reject with the original error, so the server can still complete
 * its handshake and report the problem when a tool is called.
 */
export async function loadMcpWorkspace(
  /** Directory from which the command was launched. */
  cwd: string,
  /** Runtime dependencies for the local MCP server. */
  dependencies: StartMcpDependencies,
): Promise<Omit<CreateBeadsMcpServerOptions, "viewHtml">> {
  try {
    const workspace = await dependencies.validateWorkspace(cwd)
    const issuePrefix = await dependencies.getIssuePrefix(workspace)
    return {
      getIssue: (id) => dependencies.getIssue(workspace, id),
      issuePrefix,
      listIssues: () => dependencies.listIssues(workspace),
      workspace,
    }
  } catch (error) {
    const reject = async () => {
      throw error
    }
    return { getIssue: reject, issuePrefix: "", listIssues: reject, workspace: cwd }
  }
}
