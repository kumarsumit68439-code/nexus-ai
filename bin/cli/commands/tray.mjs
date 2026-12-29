import { t } from "../i18n.mjs";

export function registerTray(program) {
  const cmd = program
    .command("tray")
    .description(t("tray.description") || "Control the system tray icon");

  cmd
    .command("show")
    .description(t("tray.show") || "Show the tray icon (if server is running with --tray)")
    .action(() => {
      process.stderr.write(
        "The tray is managed by `nexusai serve --tray`. Start the server with --tray to enable it.\n"
      );
    });

  cmd
    .command("hide")
    .description(t("tray.hide") || "Hide the tray icon")
    .action(() => {
      process.stderr.write("Restart with `nexusai serve --no-tray` to hide the tray icon.\n");
    });

  cmd
    .command("quit")
    .description(t("tray.quit") || "Quit NexusAI via tray")
    .action(async () => {
      const { default: pidUtils } = await import("../utils/pid.mjs").catch(() => ({
        default: null,
      }));
      process.stderr.write("Use `nexusai stop` to stop the server.\n");
      process.exit(0);
    });
}
