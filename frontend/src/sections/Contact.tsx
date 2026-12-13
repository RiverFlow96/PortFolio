import { useState, FormEvent } from "react";
import { useContactConfig, useSocial } from "../data/usePortfolio";
import {
  Send,
  CheckCircle,
  Loader2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope } from "react-icons/fa6";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

export function Contact(): JSX.Element {
  const contactConfig = useContactConfig();
  const socials = useSocial();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [deliveryError, setDeliveryError] = useState("");
  const emailFallback = `mailto:${contactConfig.email}?subject=${encodeURIComponent(contactConfig.subject)}&body=${encodeURIComponent(`Nombre: ${formData.name.trim()}\nCorreo: ${formData.email.trim()}\n\n${formData.message.trim()}`)}`;

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "El nombre es requerido";
    else if (formData.name.trim().length < 2)
      newErrors.name = "Mínimo 2 caracteres";
    if (!formData.email.trim()) newErrors.email = "El email es requerido";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Correo electrónico no válido";
    if (!formData.message.trim()) newErrors.message = "El mensaje es requerido";
    else if (formData.message.trim().length < 10)
      newErrors.message = "Mínimo 10 caracteres";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    if (!validateForm()) return;

    if (status === "loading") return;
    setStatus("loading");
    setDeliveryError("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const recipient = encodeURIComponent(contactConfig.email).replace(/%40/gi, "@");
      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        referrerPolicy: "strict-origin-when-cross-origin",
        signal: controller.signal,
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: contactConfig.subject,
          _replyto: formData.email.trim(),
          _template: "table",
          _url: window.location.origin + window.location.pathname,
        }),
      });

      const result: { success?: boolean | string; message?: string } = await response.json();
      const providerMessage = typeof result.message === "string" ? result.message : "";
      // FormSubmit can return a response about activation instead of actual acceptance.
      if (/activat|confirm.*(?:email|form)|verif.*(?:email|form)/i.test(providerMessage)) {
        setDeliveryError("El formulario está pendiente de activación. Puedes enviarme el mensaje directamente por correo.");
        setStatus("error");
        return;
      }
      if (!response.ok || (result.success !== true && result.success !== "true")) {
        throw new Error("No se pudo enviar el mensaje");
      }

      setFormData({ name: "", email: "", message: "" });
      setStatus("success");
    } catch {
      setDeliveryError(controller.signal.aborted
        ? "El servicio no respondió a tiempo. No se ha confirmado el envío."
        : "No se ha confirmado el envío. Tu mensaje sigue aquí; puedes reintentar o enviarlo por correo.");
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const handleChange = (field: keyof FormData, value: string): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setStatus("idle");
    setDeliveryError("");
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <section
      id="contact"
      className="section-padding-lg scroll-offset relative"
      aria-labelledby="contact-heading"
    >
      <div className="container-main contact-grid">
        <div data-rf-reveal="heading">
          <h2 id="contact-heading">¿Hablamos?</h2>
          <p>¿Necesitas lanzar un producto, mejorar una aplicación o conectar tus herramientas? Cuéntame el problema y en qué etapa está tu proyecto.</p>
          <a className="direct" href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
          <div className="channels">
              {socials.map(
                (social: { label: string; href: string; icon: string }) => (
                  <a
                    key={social.label}
                    href={social.href.startsWith("mailto:") ? social.href : social.icon === "mail" ? `mailto:${social.href}` : social.href}
                    target={social.href.startsWith("mailto:") || social.icon === "mail" ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto:") || social.icon === "mail" ? undefined : "noopener noreferrer"}
                    aria-label={`Abrir ${social.label}${social.icon === "mail" ? "" : " en una pestaña nueva"}`}
                    className="group cursor-pointer flex items-center justify-between p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--border-hover)] hover:bg-[var(--accent-subtle)] transition-all duration-500"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border)] flex items-center justify-center group-hover:border-[var(--border-hover)] transition-colors">
                        {social.icon === "github" && (
                          <FaGithub className="w-5 h-5" />
                        )}
                        {social.icon === "linkedin" && (
                          <FaLinkedin className="w-5 h-5" />
                        )}
                        {social.icon === "mail" && (
                          <FaEnvelope className="w-5 h-5" />
                        )}
                        {social.icon === "facebook" && (
                          <FaFacebook className="w-5 h-5" />
                        )}
                      </div>
                      <span className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors font-medium">
                        {social.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
                  </a>
                ),
              )}
            </div>
          </div>
          <div className="message" data-rf-reveal="card">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-6">
              Envía un mensaje
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-5">
              El mensaje se enviará a mi correo mediante <a href="https://formsubmit.co/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--text-secondary)]">FormSubmit</a>.
            </p>
            <form onSubmit={handleSubmit} className="space-y-5" aria-busy={status === "loading"}>
              <div className="space-y-2">
                <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--text-secondary)]">Tu nombre</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  placeholder="Tu nombre *"
                  aria-required="true"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  disabled={status === "loading"}
                  className={`w-full px-5 py-4 rounded-xl bg-[var(--bg-tertiary)] border text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-all duration-300 ${errors.name ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)]"} ${status === "loading" ? "opacity-50 cursor-not-allowed" : ""}`}
                />
                {errors.name && (
                  <p id="contact-name-error" className="text-red-400 text-xs">{errors.name}</p>
                )}
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--text-secondary)]">Tu correo electrónico</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  autoComplete="email"
                  maxLength={254}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  placeholder="Tu correo electrónico *"
                  aria-required="true"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  disabled={status === "loading"}
                  className={`w-full px-5 py-4 rounded-xl bg-[var(--bg-tertiary)] border text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-all duration-300 ${errors.email ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)]"} ${status === "loading" ? "opacity-50 cursor-not-allowed" : ""}`}
                />
                {errors.email && (
                  <p id="contact-email-error" className="text-red-400 text-xs">{errors.email}</p>
                )}
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-sm font-medium text-[var(--text-secondary)]">Tu mensaje</label>
                <textarea
                  id="contact-message"
                  name="message"
                  maxLength={5000}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  aria-required="true"
                  placeholder="Cuéntame qué necesitas, quién usará el producto y en qué etapa está tu proyecto. *"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  disabled={status === "loading"}
                  className={`w-full px-5 py-4 rounded-xl bg-[var(--bg-tertiary)] border text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-all duration-300 resize-none ${errors.message ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)]"} ${status === "loading" ? "opacity-50 cursor-not-allowed" : ""}`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="text-red-400 text-xs">{errors.message}</p>
                )}
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                aria-live="polite"
                className={`group cursor-pointer w-full py-4 font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2.5 ${status === "success" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : status === "error" ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-[var(--accent)] text-[var(--text-primary)] hover:bg-[var(--accent-hover)] hover:shadow-lg hover:shadow-[var(--accent-dim)]"} disabled:cursor-not-allowed active:scale-[0.98]`}
              >
                {status === "loading" ? <Loader2 className="w-5 h-5 animate-spin" /> : status === "success" ? <CheckCircle className="w-5 h-5" /> : status === "error" ? <AlertCircle className="w-5 h-5" /> : <Send className="w-5 h-5" />}
                {status === "loading" ? "Enviando..." : status === "success" ? contactConfig.successMessage : status === "error" ? contactConfig.errorMessage : "Enviar mensaje"}
              </button>
              {status === "error" && (
                <div role="alert" className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <p>{deliveryError}</p>
                  <a href={emailFallback} className="inline-flex min-h-11 items-center gap-2 underline text-[var(--text-primary)]">Enviar con mi aplicación de correo <ArrowUpRight size={16} aria-hidden="true" /></a>
                </div>
              )}
              {status === "success" && <p role="status" className="text-sm text-[var(--text-secondary)]">El servicio ha aceptado tu mensaje.</p>}
            </form>
          </div>
      </div>
    </section>
  );
}
