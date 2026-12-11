import { Router, type IRouter, type Request as ExpressRequest, type Response as ExpressResponse } from "express";
import { logger } from "../lib/logger.js";
import { escapeHtml, getContactRecipients, insertCommunication, sendResendEmail } from "../lib/supabase-rest.js";

const router: IRouter = Router();

router.post("/contact", async (req: ExpressRequest, res: ExpressResponse) => {
  const { name, email, phone, subject, message } = req.body as {
    name?: string;
    email?: string;
    phone?: string;
    subject?: string;
    message?: string;
  };
  const normalizedName = name?.trim();
  const normalizedEmail = email?.trim();
  const normalizedPhone = phone?.trim() || "";
  const normalizedSubject = subject?.trim() || "General Inquiry";
  const normalizedMessage = message?.trim();

  if (!normalizedName || !normalizedEmail || !normalizedMessage) {
    res.status(400).json({ success: false, message: "Name, email, and message are required" });
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    res.status(400).json({ success: false, message: "Valid email is required" });
    return;
  }

  if (
    normalizedName.length > 200 ||
    normalizedEmail.length > 320 ||
    normalizedPhone.length > 80 ||
    normalizedSubject.length > 200 ||
    normalizedMessage.length > 10_000
  ) {
    res.status(400).json({ success: false, message: "One or more fields exceed the allowed length." });
    return;
  }

  try {
    await insertCommunication("emda_contact_messages", {
      name: normalizedName,
      email: normalizedEmail,
      phone: normalizedPhone,
      subject: normalizedSubject,
      message: normalizedMessage,
    });

    const emailDelivery = await sendResendEmail({
      to: getContactRecipients(),
      replyTo: normalizedEmail,
      subject: `[Emda contact] ${normalizedSubject.replace(/[\r\n]/g, " ")} — ${normalizedName.replace(/[\r\n]/g, " ")}`,
      html: `
        <h2>New contact message</h2>
        <p><strong>Name:</strong> ${escapeHtml(normalizedName)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(normalizedEmail)}">${escapeHtml(normalizedEmail)}</a></p>
        ${normalizedPhone ? `<p><strong>Phone:</strong> ${escapeHtml(normalizedPhone)}</p>` : ""}
        <p><strong>Subject:</strong> ${escapeHtml(normalizedSubject)}</p>
        <hr>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(normalizedMessage).replace(/\n/g, "<br>")}</p>
      `,
    });

    if (emailDelivery.status !== "sent") {
      logger.warn({ emailDelivery }, "Contact message saved; Resend email notification was not delivered.");
    }

    res.status(201).json({
      success: true,
      message: emailDelivery.status === "sent"
        ? "Your message has been received. We'll be in touch soon."
        : emailDelivery.status === "not-configured"
          ? "Your message has been saved. Email notifications are not configured yet."
          : "Your message has been saved, but the email notification could not be delivered.",
    });
  } catch (error) {
    logger.error({ err: error }, "Could not save contact message.");
    res.status(503).json({
      success: false,
      message: "We couldn't save your message right now. Please try again later.",
    });
  }
});

export default router;
