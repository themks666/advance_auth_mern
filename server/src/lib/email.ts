import nodemailer, { type Transporter } from "nodemailer";
import crypto from "crypto";

interface VerifyEmailTemplateParams {
  appName: string;
  username: string;
  verifyUrl: string;
  expiresInText?: string;
}

export const sendEmail = async (to: string, username: string, rawToken: string) => {
  console.log("send Email");
  
  const {
    SMTP_HOST: host,
    SMTP_PORT: port,
    EMAIL_FROM,
    SMTP_PASS: pass,
    SMTP_USER: user,
  } = process.env;
  if (!host || !port || !EMAIL_FROM || !pass || !user) {
    console.log("Email env are not fullfilled");
    throw new Error("Email envs not found")
  }
  const transport: Transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.NODE_ENV != "development" ? true : false,
    auth: {
      user,
      pass,
    },
  });
  let baseUrl = process.env.CLIENT_BASE || "http://localhost:3000";
  const verifyUrl = `${baseUrl}/api/auth/verify-email?token=${rawToken}`;
  await transport.sendMail({
    from: EMAIL_FROM,
    to,
    subject: "verify your Email",
    html: renderVerifyEmailHtml({ appName: "authUser", username, verifyUrl }),
  });
};

export const createEmailVerificationToken = () => {
  const verificationToken = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto
    .createHash("sha256")
    .update(verificationToken)
    .digest("hex");
  const expiresIn = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return { verificationToken, hashedToken, expiresIn };
};

export const renderVerifyEmailHtml = ({
  appName,
  username,
  verifyUrl,
  expiresInText = "24 hours",
}: VerifyEmailTemplateParams): string => {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Verify Your Email - ${appName}</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #0f172a; font-family: Arial, Helvetica, sans-serif; color: #e2e8f0;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #0f172a; padding: 32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 560px; background-color: #1e293b; border-radius: 10px; border: 1px solid #334155; overflow: hidden;">
            <tr>
              <td style="padding: 24px 28px; background-color: #111827; border-bottom: 1px solid #334155;">
                <h1 style="margin: 0; font-size: 20px; font-weight: 700; color: #f8fafc;">${appName}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding: 28px;">
                <p style="margin: 0 0 14px; font-size: 16px; line-height: 1.5; color: #f1f5f9;">
                  Hi ${username},
                </p>
                <p style="margin: 0 0 22px; font-size: 15px; line-height: 1.6; color: #cbd5e1;">
                  Thanks for signing up. Please confirm your email address so we can finish setting up your account. This link expires in <strong>${expiresInText}</strong>.
                </p>
                <table role="presentation" cellspacing="0" cellpadding="0" style="margin: 0 0 24px;">
                  <tr>
                    <td align="center" style="border-radius: 6px; background-color: #10b981;">
                      <a href="${verifyUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 12px 24px; font-size: 15px; font-weight: 600; color: #06281e; text-decoration: none;">
                        Verify Email Address
                      </a>
                    </td>
                  </tr>
                </table>
                <p style="margin: 0 0 8px; font-size: 13px; line-height: 1.5; color: #94a3b8;">
                  If the button does not open, copy and paste this link into your browser:
                </p>
                <p style="margin: 0 0 20px; font-size: 13px; line-height: 1.5; word-break: break-all; color: #6ee7b7;">
                  ${verifyUrl}
                </p>
                <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #64748b;">
                  If you did not create this account, you can safely ignore this email.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};
