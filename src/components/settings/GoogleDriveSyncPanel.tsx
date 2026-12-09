import { Cloud } from "lucide-react";
import { format } from "date-fns";
import { useGoogleDrive, useT } from "@/hooks";
import { Button } from "@/components/common";

function formatTimestamp(ts: string, fmt: string): string {
  const d = new Date(ts);
  return Number.isNaN(d.getTime()) ? "-" : format(d, fmt);
}

interface GoogleDriveSyncPanelProps {
  hideTitle?: boolean;
}

export function GoogleDriveSyncPanel({ hideTitle = false }: GoogleDriveSyncPanelProps) {
  const t = useT();
  const drive = useGoogleDrive();

  return (
    <div className="space-y-2.5">
      {!hideTitle && (
        <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-zinc-400">
          <Cloud className="size-3.5 text-cyan-400" />
          {t.settings_data_drive_subtitle}
        </div>
      )}
      {drive.isConnected ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={drive.loadFromDrive}
              disabled={drive.isSyncing}
            >
              {drive.isLoading ? (
                <span className="animate-pulse">{t.drive_syncing}</span>
              ) : (
                t.drive_load_from_drive
              )}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={drive.syncNow}
              disabled={drive.isSyncing}
            >
              {drive.isSaving ? (
                <span className="animate-pulse">{t.drive_saving}</span>
              ) : (
                t.drive_save_to_drive
              )}
            </Button>
            {drive.syncedAt && (
              <span className="font-mono text-xs text-zinc-400 tabular-nums">
                {t.drive_synced_at(formatTimestamp(drive.syncedAt, "HH:mm"))}
              </span>
            )}
            <Button
              size="sm"
              variant="danger"
              onClick={drive.disconnect}
              disabled={drive.isSyncing}
            >
              {t.drive_disconnect}
            </Button>
          </div>
          {drive.syncError && (
            <p className="rounded-none border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 font-mono text-xs text-rose-400">
              {t.drive_error_prefix}{" "}
              {drive.syncError === "no_client_id"
                ? t.drive_error_no_client_id
                : drive.syncError === "gis_not_loaded"
                  ? t.drive_error_gis_not_loaded
                  : drive.syncError}
            </p>
          )}
          {drive.pendingConflict && (
            <div className="space-y-2 rounded-none border border-amber-500/40 bg-amber-500/10 p-3">
              <p className="font-mono text-xs font-semibold text-amber-300">
                {t.drive_conflict_title}
              </p>
              <p className="font-mono text-xs text-amber-200/80">
                {t.drive_conflict_desc(
                  formatTimestamp(drive.pendingConflict.syncedAt, "MM/dd HH:mm"),
                  drive.syncedAt
                    ? formatTimestamp(drive.syncedAt, "MM/dd HH:mm")
                    : "-",
                )}
              </p>
              <div className="flex gap-2">
                <Button size="sm" onClick={drive.resolveWithDrive}>
                  {t.drive_use_drive}
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={drive.resolveWithLocal}
                >
                  {t.drive_use_local}
                </Button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-sm text-zinc-400">{t.drive_desc}</p>
          <Button size="sm" variant="secondary" onClick={drive.connect}>
            {t.drive_connect}
          </Button>
        </div>
      )}
      <div className="space-y-1 rounded-none border border-zinc-800 bg-zinc-900/50 px-3 py-2.5">
        <p className="text-xs font-medium text-zinc-300">
          {t.settings_data_drive_title}
        </p>
        <p className="text-xs leading-relaxed text-zinc-400">
          {t.settings_data_drive_note}
        </p>
        <a
          href="https://myaccount.google.com/permissions"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-0.5 inline-block rounded-none font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
        >
          myaccount.google.com/permissions →
        </a>
      </div>
    </div>
  );
}
