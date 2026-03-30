"use client";

import { useRef, useState, useCallback } from "react";
import { Mic, Square, Loader2 } from "lucide-react";

type Props = {
  onTranscript: (text: string) => void;
  disabled?: boolean;
};

function pickMimeType(): string {
  if (typeof MediaRecorder === "undefined") return "audio/webm";
  if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) {
    return "audio/webm;codecs=opus";
  }
  if (MediaRecorder.isTypeSupported("audio/webm")) return "audio/webm";
  if (MediaRecorder.isTypeSupported("audio/mp4")) return "audio/mp4";
  return "audio/webm";
}

export default function VoiceInputButton({ onTranscript, disabled }: Props) {
  const [phase, setPhase] = useState<"idle" | "recording" | "uploading">("idle");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const mimeRef = useRef<string>("audio/webm");

  const stopRecording = useCallback(() => {
    const mr = recorderRef.current;
    if (mr && mr.state !== "inactive") {
      mr.stop();
    }
  }, []);

  const startRecording = useCallback(async () => {
    if (disabled || phase !== "idle") return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunksRef.current = [];
      mimeRef.current = pickMimeType();
      let mr: MediaRecorder;
      try {
        mr = new MediaRecorder(stream, { mimeType: mimeRef.current });
      } catch {
        mr = new MediaRecorder(stream);
        mimeRef.current = mr.mimeType || "audio/webm";
      }
      recorderRef.current = mr;

      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mr.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        recorderRef.current = null;
        const blob = new Blob(chunksRef.current, { type: mimeRef.current });
        chunksRef.current = [];

        if (blob.size < 80) {
          setPhase("idle");
          return;
        }

        setPhase("uploading");
        try {
          const fd = new FormData();
          fd.append("file", blob, "recording.webm");
          const res = await fetch("/api/transcribe", { method: "POST", body: fd });
          const data = (await res.json()) as { text?: string; error?: string };
          if (!res.ok) {
            throw new Error(data.error || "Transcription failed");
          }
          if (typeof data.text === "string" && data.text.trim()) {
            onTranscript(data.text.trim());
          }
        } catch (e) {
          console.error("[VoiceInput]", e);
        } finally {
          setPhase("idle");
        }
      };

      mr.start();
      setPhase("recording");
    } catch (e) {
      console.error("[VoiceInput] getUserMedia:", e);
      setPhase("idle");
    }
  }, [disabled, phase, onTranscript]);

  const handleClick = () => {
    if (disabled || phase === "uploading") return;
    if (phase === "recording") {
      stopRecording();
      return;
    }
    void startRecording();
  };

  const label =
    phase === "recording"
      ? "Stop recording"
      : phase === "uploading"
        ? "Transcribing…"
        : "Speak your question";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || phase === "uploading"}
      title={label}
      aria-label={label}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-all ${
        phase === "recording"
          ? "border-red-300 bg-red-50 text-red-600 shadow-sm animate-pulse"
          : "border-honey-wood/25 bg-cream/90 text-warm-brown/70 hover:border-cat-orange/35 hover:bg-white hover:text-charcoal"
      } disabled:cursor-not-allowed disabled:opacity-40`}
    >
      {phase === "uploading" ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : phase === "recording" ? (
        <Square className="h-3.5 w-3.5 fill-current" />
      ) : (
        <Mic className="h-4 w-4" />
      )}
    </button>
  );
}
