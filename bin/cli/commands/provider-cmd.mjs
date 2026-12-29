export function registerProvider(program) {
  program
    .command("provider [subcommand]")
    .description("Manage provider connections (use 'providers' for the full interface)")
    .allowUnknownOption()
    .allowExcessArguments()
    .action(() => {
      console.log(`
  Use \`nexusai providers\` for the full provider management interface:

    nexusai providers available   — show provider catalog
    nexusai providers list        — list configured connections
    nexusai providers test <name> — test a provider connection
    nexusai providers test-all    — test all active connections
    nexusai providers validate    — validate local configuration
    nexusai providers add <id>    — add an API-key connection
    nexusai providers auth <id>   — start an existing OAuth flow
    nexusai providers remove <id> — remove a connection (requires confirmation)
`);
    });
}
