import nodemailer from "nodemailer";

const senEmail = async (to: string) => {
  const {
    SMTP_HOST: host,
    SMTP_PORT: port,
    EMAIL_FROM,
    SMTP_PASS: pass,
    SMTP_USER: user,
  } = process.env;
  if (!host || !port || !EMAIL_FROM || !pass || !user) {
    console.log("Email env are not fullfilled");
    return;
  }
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: process.env.NODE_ENV != "development" ? true : false,
    auth:{
      user,
      pass
    }
    await transport.sendMail({
      from:EMAIL_FROM,
      to,
      
    })
  });
};
