import { NextResponse } from "next/server";

function sanitizeValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const formData = await request.formData();

  const company = sanitizeValue(formData.get("company"));
  if (company) {
    return NextResponse.redirect(new URL("/gracias?from=spam-blocked", request.url), 303);
  }

  const payload = {
    formType: sanitizeValue(formData.get("formType")) || "lead-magnet",
    source: sanitizeValue(formData.get("source")) || "landing",
    name: sanitizeValue(formData.get("name")),
    email: sanitizeValue(formData.get("email")),
    sector: sanitizeValue(formData.get("sector")),
    message: sanitizeValue(formData.get("message")),
    createdAt: new Date().toISOString(),
  };

  if (!payload.name || !payload.email) {
    return NextResponse.redirect(new URL("/gracias?from=invalid", request.url), 303);
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      });
    } catch (error) {
      console.error("Lead webhook failed", error);
    }
  } else {
    console.info("Lead captured without external webhook", payload);
  }

  const thankYouUrl = new URL("/gracias", request.url);
  thankYouUrl.searchParams.set("source", payload.source);
  thankYouUrl.searchParams.set("type", payload.formType);

  return NextResponse.redirect(thankYouUrl, 303);
}
