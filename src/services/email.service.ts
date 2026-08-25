import transporter from "../config/mailer";

export const sendResetEmail = async (to: string, rawToken: string) => {
  await transporter.sendMail({
    from: '"User Management Service" <noreply@example.com>',
    to,
    subject: "Password Reset Request",
    html: `
      <p>You requested a password reset.</p>
      <p>Your reset token is: <strong>${rawToken}</strong></p>
      <p>This token expires in 15 minutes.</p>
      <p>If you did not request this, ignore this email.</p>
    `,
  });
};