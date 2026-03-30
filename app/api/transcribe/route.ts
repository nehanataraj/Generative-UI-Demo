import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60;

const ELEVENLABS_STT_URL = "https://api.elevenlabs.io/v1/speech-to-text";

export async function POST(req: NextRequest) {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "ELEVENLABS_API_KEY is not configured" },
      { status: 500 }
    );
  }

  let incoming: FormData;
  try {
    incoming = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const file = incoming.get("file");
  if (!(file instanceof Blob) || file.size === 0) {
    return NextResponse.json({ error: "Missing or empty audio file" }, { status: 400 });
  }

  const outbound = new FormData();
  outbound.append("model_id", "scribe_v2");
  outbound.append("file", file, "recording.webm");

  const res = await fetch(ELEVENLABS_STT_URL, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
    },
    body: outbound,
  });

  const raw = await res.text();
  if (!res.ok) {
    return NextResponse.json(
      { error: raw || "ElevenLabs transcription failed" },
      { status: res.status }
    );
  }

  let data: unknown;
  try {
    data = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid response from transcription service" }, { status: 502 });
  }

  const obj = data as Record<string, unknown>;
  let text = "";
  if (typeof obj.text === "string") {
    text = obj.text;
  } else if (
    Array.isArray(obj.transcripts) &&
    obj.transcripts.length > 0 &&
    typeof (obj.transcripts[0] as { text?: string }).text === "string"
  ) {
    text = (obj.transcripts[0] as { text: string }).text;
  }

  return NextResponse.json({ text: text.trim() });
}
