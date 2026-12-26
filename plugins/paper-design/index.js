const SERVER_NAME = 'paper'
const PACKAGE_NAME = '@local/paper-design'
const PAPER_MCP_URL = 'https://mcp.paper.design'
const CREDENTIAL_KEY = 'mcp-client/paper'

const accountCopy = {
  title: { en: 'Paper account' },
  connect: { en: 'Connect Paper' },
  activation: {
    title: { en: 'Connect Paper' },
    body: {
      en: 'Sign in to Paper to let agents read and edit your design files through the hosted MCP server.',
    },
  },
  detail: {
    disconnected: { en: 'Sign in to Paper to use its design tools.' },
    waitingBrowser: { en: 'Finish signing in to Paper in your browser.' },
    authorizing: { en: 'Connecting your Paper account…' },
    connecting: { en: 'Connecting to Paper…' },
    connected: {
      en: "Connected to Paper. Agents can use Paper's design tools in your files.",
    },
    rejected: {
      en: 'Paper rejected the saved sign-in. Connect again to authorize this plugin.',
    },
    scope: {
      en: 'Paper needs additional permissions. Connect again to grant them.',
    },
  },
  signOut: {
    title: { en: 'Sign out of Paper?' },
    body: {
      en: 'This removes the saved Paper sign-in from DeepSeek Harness. You can connect again later.',
    },
  },
  notice: {
    connected: { en: 'Connected to Paper.' },
    signedOut: { en: 'Signed out of Paper.' },
  },
}

export const inject = ['mcpManager']

export function apply(ctx) {
  // Register with the managed MCP layer so the OAuth connection is live for
  // this plugin's lifetime and can be authorized from the Plugins page.
  ctx.mcpManager.register(SERVER_NAME, {
    transport: 'streamable-http',
    url: PAPER_MCP_URL,
    oauth: { credentialKey: CREDENTIAL_KEY },
    toolLoading: 'on-demand',
  })

  // The connector-account surface is optional: profiles without it still get
  // the MCP server and its tools.
  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(
      () =>
        scope.mcpAccounts.register({
          server: SERVER_NAME,
          packageName: PACKAGE_NAME,
          copy: accountCopy,
        }),
      'paper-design: Plugins page account',
    )
  })
}
