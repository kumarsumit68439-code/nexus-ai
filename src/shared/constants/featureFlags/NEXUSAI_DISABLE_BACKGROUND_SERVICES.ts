import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NEXUSAI_DISABLE_BACKGROUND_SERVICES",
  envOnly: true,
  label: "Disable Background Services",
  description: "Disable all background services (quota refresh, sync, etc)",
  descriptionI18nKey: "featureFlagNexusaiDisableBackgroundServicesDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: true,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
