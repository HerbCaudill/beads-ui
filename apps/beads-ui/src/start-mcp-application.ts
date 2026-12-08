import { loadMcpWorkspace } from "./load-mcp-workspace.js"
import type { StartMcpDependencies } from "./types.js"

/** Expose the launch directory's Beads workspace over an MCP stdio transport. */
export async function startMcpApplication(
  /** Directory from which the command was launched. */
  cwd: string,
  /** Runtime dependencies for the local MCP server. */
  dependencies: StartMcpDependencies,
): Promise<void> {
  const [workspaceOptions, viewHtml] = await Promise.all([
    loadMcpWorkspace(cwd, dependencies),
    dependencies.readViewHtml(),
  ])
  const server = dependencies.createServer({ ...workspaceOptions, viewHtml })
  await server.connect(dependencies.transport)
}
