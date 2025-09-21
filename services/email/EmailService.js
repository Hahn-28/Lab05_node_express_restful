const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const path = require("path");

// Cargar variables de entorno intentando múltiples ubicaciones
// 1) cwd/.env (si ejecutas desde api_restful)
// 2) ../../../.env (raíz Laboratorio-05)
// 3) ../../.env (raíz api_restful, por si cambia el cwd)
let loaded = dotenv.config({ path: path.resolve(process.cwd(), ".env") });
if (loaded.error) {
  loaded = dotenv.config({ path: path.resolve(__dirname, "../../../.env") });
}
if (loaded.error) {
  loaded = dotenv.config({ path: path.resolve(__dirname, "../../.env") });
}

class EmailService {
  constructor() {
    const { MAILER_SERVICE, MAILER_EMAIL, MAILER_SECRET_KEY } = process.env;

    if (!MAILER_SERVICE || !MAILER_EMAIL || !MAILER_SECRET_KEY) {
      console.warn(
        "[EmailService] Variables de entorno incompletas. Revise MAILER_SERVICE, MAILER_EMAIL y MAILER_SECRET_KEY"
      );
    }

    this.transporter = nodemailer.createTransport({
      service: MAILER_SERVICE,
      auth: {
        user: MAILER_EMAIL,
        pass: MAILER_SECRET_KEY,
      },
    });

    // Verificación opcional para detectar errores de configuración SMTP
    this.transporter.verify((err, success) => {
      if (err) {
        console.error(
          "[EmailService] Fallo verificación SMTP:",
          err && err.message ? err.message : err
        );
      } else {
        console.info(
          "[EmailService] Transporte SMTP listo para enviar correos"
        );
      }
    });
  }

  sendEmail(options) {
    const { to, subject, htmlBody } = options;

    try {
      this.transporter
        .sendMail({
          from: process.env.MAILER_EMAIL,
          to,
          subject,
          html: htmlBody,
        })
        .then((info) => {
          console.log("Email enviado:", info.response);
        })
        .catch((err) => {
          console.error(
            "[EmailService] Error enviando el email:",
            err && err.message ? err.message : err
          );
        });

      return true;
    } catch (error) {
      console.error(
        "[EmailService] Excepción no controlada:",
        error && error.message ? error.message : error
      );
      return false;
    }
  }
}

module.exports = EmailService;
