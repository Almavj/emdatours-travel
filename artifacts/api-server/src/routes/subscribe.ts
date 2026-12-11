import { Router, type IRouter, type Request as ExpressRequest, type Response as ExpressResponse } from "express";
import { logger } from "../lib/logger.js";
import { escapeHtml, getContactRecipients, insertCommunication, sendResendEmail } from "../lib/supabase-rest.js";

const router: IRouter = Router();

router.post("/subscribe", async (req: ExpressRequest, res: ExpressResponse) => {
  const { email } = req.body as { email?: string };
  const normalizedEmail = email?.trim();

  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    res.status(400).json({ success: false, message: "Valid email is required" });
    return;
  }

  if (normalizedEmail.length > 320) {
    res.status(400).json({ success: false, message: "Email address is too long." });
    return;
  }

  try {
    await insertCommunication("emda_email_subscribers", {
      email: normalizedEmail,
      status: "subscribed",
    }, true);

    const emailDelivery = await sendResendEmail({
      to: getContactRecipients(),
      subject: "New Emda newsletter subscriber",
      html: `<p>New subscriber: <strong>${escapeHtml(normalizedEmail)}</strong></p>`,
    });

    if (emailDelivery.status !== "sent") {
      logger.warn({ emailDelivery }, "Newsletter subscription saved; Resend email notification was not delivered.");
    }

    res.status(201).json({
      success: true,
      message: emailDelivery.status === "sent"
        ? "You're subscribed. Thanks for joining us!"
        : emailDelivery.status === "not-configured"
          ? "You're subscribed. Email notifications are not configured yet."
          : "You're subscribed, but the email notification could not be delivered.",
    });
  } catch (error) {
    logger.error({ err: error }, "Could not save newsletter subscription.");
    res.status(503).json({
      success: false,
      message: "We couldn't save your subscription right now. Please try again later.",
    });
  }
});

export default router;
