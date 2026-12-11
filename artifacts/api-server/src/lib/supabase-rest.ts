type CommunicationTable = "emda_contact_messages" | "emda_email_subscribers";

export async function insertCommunication(
  table: CommunicationTable,
  values: Record<string, string>,
  upsertByEmail = false,
) {
  const supabaseUrl = process.env["SUPABASE_URL"]?.replace(/\/$/, "");
  const serviceRoleKey = process.env["SUPABASE_SERVICE_ROLE_KEY"];

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Supabase server credentials are not configured.");
  }

  const query = upsertByEmail ? "?on_conflict=email" : "";
  const response = await fetch(`${supabaseUrl}/rest/v1/${table}${query}`, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      authorization: `Bearer ${serviceRoleKey}`,
      "content-type": "application/json",
      prefer: upsertByEmail
        ? "resolution=merge-duplicates,return=minimal"
        : "return=minimal",
    },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    throw new Error(`Supabase rejected the ${table} request (HTTP ${response.status}).`);
  }
}

export async function sendResendEmail({
  to,
  subject,
  html,
  replyTo,
}: {
  to: string[];
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const apiKey = process.env["RESEND_API_KEY"];
  const from = process.env["RESEND_FROM_EMAIL"];

  if (!apiKey || !from || to.length === 0) {
    return { status: "not-configured" as const };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        subject,
        html,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });

    return response.ok
      ? { status: "sent" as const }
      : { status: "failed" as const, httpStatus: response.status };
  } catch {
    return { status: "failed" as const };
  }
}

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export function getContactRecipients() {
  return (process.env["CONTACT_EMAIL_TO"] ?? "")
    .split(",")
    .map(email => email.trim())
    .filter(Boolean);
}
