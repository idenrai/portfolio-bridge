import { useRef } from "react";
import { Download, FileJson, Upload } from "lucide-react";
import { useT } from "@/hooks";
import { Button } from "@/components/common";
import { exportFullBackupAsJson } from "@/utils";

interface LocalBackupPanelProps {
  onSelectBackupContent: (content: string) => void;
  onReadError: () => void;
  hideTitle?: boolean;
}

export function LocalBackupPanel({
  onSelectBackupContent,
  onReadError,
  hideTitle = false,
}: LocalBackupPanelProps) {
  const t = useT();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      onReadError();
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result !== "string") {
        onReadError();
        return;
      }
      onSelectBackupContent(result);
    };
    reader.onerror = () => {
      onReadError();
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-2.5">
      {!hideTitle && (
        <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-zinc-400">
          <FileJson className="size-3.5 text-amber-400" />
          {t.backup_json_title}
        </div>
      )}
      <p className="text-sm leading-relaxed text-zinc-400">
        {t.backup_json_desc}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          className="flex items-center gap-1.5"
          onClick={() => exportFullBackupAsJson()}
        >
          <Download className="size-3.5" />
          {t.backup_json_export_btn}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          className="flex items-center gap-1.5"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="size-3.5" />
          {t.backup_json_import_btn}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={handleImportJson}
        />
      </div>
    </div>
  );
}
