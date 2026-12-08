import type { HTMLAttributes } from "react";
import { cn, stripParenthetical } from "@/utils";

interface GuruFirmProps extends HTMLAttributes<HTMLParagraphElement> {
  firm: string;
  shortName?: string;
}

export function GuruFirm({ firm, shortName, className, title, ...props }: GuruFirmProps) {
  // 괄호 앞 기준으로 자르고 괄호 이후 내용(직함 등)은 깔끔한 디자인을 위해 제외
  const formattedFirm = stripParenthetical(firm);
  const displayFirm = shortName?.trim() || formattedFirm;

  return (
    <p
      title={title ?? firm}
      className={cn("truncate font-sans leading-snug tracking-normal text-zinc-400 uppercase", className)}
      {...props}
    >
      {displayFirm}
    </p>
  );
}
