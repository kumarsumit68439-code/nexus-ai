"use client";

import { useTranslations } from "next-intl";
import { Alert } from "@nexusai/ui-kit/alert";
import { buttonVariants } from "@nexusai/ui-kit/button";
import {
  NEXUSAI_FREE_TIER_CHANGE_ISSUE_URL,
  NEXUSAI_REPO_URL,
} from "@/shared/constants/projectLinks";
import { useLocalDismissal } from "@/shared/hooks/useLocalDismissal";
import Icon from "./Icon";

/** localStorage item that records the dismissal of the star invitation. */
const STAR_INVITE_DISMISSAL_ITEM = "nexusai-star-invite-dismissed-v1";

export default function StarInviteCard({
  storageKey = STAR_INVITE_DISMISSAL_ITEM,
}: {
  storageKey?: string;
}) {
  const t = useTranslations("starInvite");
  const { dismissed, dismiss } = useLocalDismissal(storageKey);

  if (dismissed) return null;

  return (
    <Alert
      variant="success"
      title={t("title")}
      description={t("body")}
      actions={
        <>
          <a
            href={NEXUSAI_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg", className: "max-w-full" })}
          >
            <Icon name="star" size={16} />
            <span className="whitespace-normal">{t("button")}</span>
          </a>
          <a
            href={NEXUSAI_FREE_TIER_CHANGE_ISSUE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "ghost", className: "max-w-full" })}
          >
            <span className="whitespace-normal">{t("reportChange")}</span>
          </a>
        </>
      }
      dismissLabel={t("dismiss")}
      onDismiss={dismiss}
    />
  );
}
