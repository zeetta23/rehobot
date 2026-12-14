import { urlVideoInsertable } from "@/lib/video";

export const ERROR_VIDEO =
  "El enlace del vídeo no es válido. Pega uno de YouTube o Vimeo.";

export function CampoVideo({
  value,
  onChange,
}: {
  value: string | null;
  onChange: (v: string | null) => void;
}) {
  const invalido = Boolean(value?.trim()) && !urlVideoInsertable(value);
  return (
    <label className="mt-6 block border-t border-black/5 pt-6">
      <span className="font-body text-xs font-semibold uppercase tracking-widest text-navy">
        Vídeo (opcional)
      </span>
      <input
        type="url"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || null)}
        placeholder="https://www.youtube.com/watch?v=…"
        className="mt-1.5 w-full rounded-lg border border-black/10 px-4 py-2.5 font-body text-sm outline-none focus:border-navy"
      />
      <span
        className={`mt-2 block font-body text-xs ${invalido ? "text-red-700" : "text-gray-text"}`}
      >
        {invalido
          ? ERROR_VIDEO
          : "Súbelo a YouTube o Vimeo y pega aquí el enlace. En YouTube puedes ponerlo como «Oculto»."}
      </span>
    </label>
  );
}
