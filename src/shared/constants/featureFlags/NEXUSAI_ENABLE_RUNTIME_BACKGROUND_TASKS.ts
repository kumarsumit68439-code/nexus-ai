import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NEXUSAI_ENABLE_RUNTIME_BACKGROUND_TASKS",
  envOnly: true,
  label: "Runtime Background Tasks",
  description: "Enable background task processing at runtime",
  descriptionI18nKey: "featureFlagNexusaiEnableRuntimeBackgroundTasksDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
