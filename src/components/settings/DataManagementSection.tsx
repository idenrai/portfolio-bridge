import { useState } from "react";
import {
  Cloud,
  HardDrive,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  FileJson,
} from "lucide-react";
import { useT, useStoragePersistence } from "@/hooks";
import { Card, Button, Modal } from "@/components/common";
import { STORAGE_KEYS } from "@/constants";
import { importFullBackupFromJson } from "@/utils";
import { GoogleDriveSyncPanel } from "./GoogleDriveSyncPanel";
import { LocalBackupPanel } from "./LocalBackupPanel";

export function DataManagementSection() {
  const t = useT();
  const {
    isPersisted,
    formattedLocalUsage,
    formattedBrowserQuota,
    requestPersistence,
    isRequesting,
  } = useStoragePersistence();

  const [confirmModal, setConfirmModal] = useState<{
    open: boolean;
    title: string;
    message: string;
    confirmText: string;
    isDanger?: boolean;
    onConfirm: () => void;
  }>({
    open: false,
    title: "",
    message: "",
    confirmText: "",
    onConfirm: () => {},
  });

  const [alertModal, setAlertModal] = useState<{
    open: boolean;
    title: string;
    message: string;
    isError?: boolean;
    onClose?: () => void;
  }>({
    open: false,
    title: "",
    message: "",
  });

  const handleResetAll = () => {
    setConfirmModal({
      open: true,
      title: t.settings_data_reset_title,
      message: t.settings_data_reset_confirm,
      confirmText: t.settings_data_reset,
      isDanger: true,
      onConfirm: () => {
        setConfirmModal((prev) => ({ ...prev, open: false }));
        Object.values(STORAGE_KEYS).forEach((key) =>
          localStorage.removeItem(key),
        );
        window.location.reload();
      },
    });
  };

  const handleSelectBackupContent = (content: string) => {
    setConfirmModal({
      open: true,
      title: t.backup_json_import_title,
      message: t.backup_json_confirm,
      confirmText: t.modal_confirm,
      isDanger: false,
      onConfirm: () => {
        setConfirmModal((prev) => ({ ...prev, open: false }));
        const res = importFullBackupFromJson(content);
        if (res.success) {
          setAlertModal({
            open: true,
            title: t.backup_json_import_title,
            message: t.backup_json_success,
            onClose: () => window.location.reload(),
          });
        } else {
          setAlertModal({
            open: true,
            title: t.backup_json_import_title,
            message:
              res.error === "quota_exceeded"
                ? t.backup_json_quota_exceeded
                : t.backup_json_error,
            isError: true,
          });
        }
      },
    });
  };

  const handleBackupReadError = () => {
    setAlertModal({
      open: true,
      title: t.backup_json_import_title,
      message: t.backup_json_error,
      isError: true,
    });
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* 1. 로컬 저장소 상태 & 지속성 진단 */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <HardDrive aria-hidden="true" className="size-4 text-amber-400" />
            <span>{t.settings_storage_title}</span>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex items-start gap-2.5 rounded-none border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 font-mono text-xs text-emerald-400">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-emerald-400" />
            <span className="leading-relaxed font-medium">
              {t.settings_data_local_auto_note}
            </span>
          </div>

          <div className="space-y-2.5 rounded-none border border-zinc-800 bg-zinc-900/50 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <HardDrive aria-hidden="true" className="size-4 text-amber-400" />
                <span className="font-mono text-xs font-semibold text-zinc-200 tabular-nums">
                  {t.storage_usage_label(
                    formattedLocalUsage,
                    formattedBrowserQuota || "50MB+",
                  )}
                </span>
              </div>
              {isPersisted ? (
                <span className="inline-flex items-center gap-1 rounded-none border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-400">
                  <ShieldCheck aria-hidden="true" className="size-3.5" />
                  {t.storage_persisted_active}
                </span>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-none border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-amber-400">
                    <AlertTriangle aria-hidden="true" className="size-3.5" />
                    {t.storage_persisted_inactive}
                  </span>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="h-7 px-2.5 text-xs"
                    onClick={requestPersistence}
                    disabled={isRequesting}
                  >
                    {t.storage_request_persist}
                  </Button>
                </div>
              )}
            </div>
            <p className="text-xs leading-relaxed text-zinc-400">
              {t.storage_persisted_desc}
            </p>
          </div>
        </div>
      </Card>

      {/* 2. 클라우드 동기화 & 로컬 JSON 백업 (2열 분리) */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-6">
        <Card
          title={
            <div className="flex items-center gap-2">
              <Cloud aria-hidden="true" className="size-4 text-cyan-400" />
              <span>{t.settings_data_drive_subtitle}</span>
            </div>
          }
        >
          <GoogleDriveSyncPanel hideTitle />
        </Card>

        <Card
          title={
            <div className="flex items-center gap-2">
              <FileJson aria-hidden="true" className="size-4 text-amber-400" />
              <span>{t.backup_json_title}</span>
            </div>
          }
        >
          <LocalBackupPanel
            hideTitle
            onSelectBackupContent={handleSelectBackupContent}
            onReadError={handleBackupReadError}
          />
        </Card>
      </div>

      {/* 3. 위험 구역 (전체 데이터 초기화 시각적 격리) */}
      <Card
        className="border-rose-500/30 bg-rose-950/10"
        title={
          <div className="flex items-center gap-2 text-rose-400">
            <AlertTriangle aria-hidden="true" className="size-4" />
            <span>{t.settings_danger_zone_title}</span>
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-zinc-200">
              {t.settings_data_local_title}
            </p>
            <p className="text-xs leading-relaxed text-zinc-400">
              {t.settings_data_desc}
            </p>
          </div>
          <Button
            variant="danger"
            size="sm"
            className="shrink-0 self-start sm:self-center"
            onClick={handleResetAll}
          >
            {t.settings_data_reset}
          </Button>
        </div>
      </Card>

      {/* 확인 모달 */}
      <Modal
        open={confirmModal.open}
        onClose={() => setConfirmModal((prev) => ({ ...prev, open: false }))}
        title={
          <div className="flex items-center gap-2">
            {confirmModal.isDanger ? (
              <AlertTriangle className="size-4 text-rose-400" />
            ) : (
              <FileJson className="size-4 text-amber-400" />
            )}
            <span>{confirmModal.title}</span>
          </div>
        }
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-zinc-300">
            {confirmModal.message}
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="secondary"
              autoFocus={confirmModal.isDanger}
              onClick={() =>
                setConfirmModal((prev) => ({ ...prev, open: false }))
              }
            >
              {t.modal_cancel}
            </Button>
            <Button
              variant={confirmModal.isDanger ? "danger" : "primary"}
              onClick={confirmModal.onConfirm}
            >
              {confirmModal.confirmText}
            </Button>
          </div>
        </div>
      </Modal>

      {/* 결과 알림 모달 */}
      <Modal
        open={alertModal.open}
        onClose={() => {
          setAlertModal((prev) => ({ ...prev, open: false }));
          alertModal.onClose?.();
        }}
        title={
          <div className="flex items-center gap-2">
            {alertModal.isError ? (
              <AlertTriangle className="size-4 text-rose-400" />
            ) : (
              <CheckCircle2 className="size-4 text-emerald-400" />
            )}
            <span>{alertModal.title}</span>
          </div>
        }
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-zinc-300">
            {alertModal.message}
          </p>
          <div className="flex justify-end pt-2">
            <Button
              variant="secondary"
              onClick={() => {
                setAlertModal((prev) => ({ ...prev, open: false }));
                alertModal.onClose?.();
              }}
            >
              {t.modal_close}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
