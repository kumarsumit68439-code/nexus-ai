import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NEXUSAI_DISABLE_TOKEN_HEALTHCHECK",
  envOnly: true,
  label: "Disable Token Health Check",
  description: "Disable the token validation health check",
  descriptionI18nKey: "featureFlagNexusaiDisableTokenHealthcheckDescription",
  category: "health",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
