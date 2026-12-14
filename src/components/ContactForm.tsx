import React, { useState } from "react";

type ContactState = { name: string; email: string; message: string };

// Les messages sont envoyes via Web3Forms (https://web3forms.com) :
// aucun serveur a heberger, le service transfere le message a ta boite mail.
// La cle (access key) est liee a ton adresse mail ; elle est publique par conception.
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

export const ContactForm: React.FC = () => {
  const [state, setState] = useState<ContactState>({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<boolean | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function update(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setState((s) => ({ ...s, [name]: value }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setErrorMsg(null);

    if (!ACCESS_KEY) {
      setErrorMsg("Le formulaire n'est pas configuré (clé VITE_WEB3FORMS_KEY manquante).");
      setSuccess(false);
      setLoading(false);
      return;
    }

    // champ piege anti-spam : un humain ne le remplit jamais
    const botcheck = new FormData(e.currentTarget).get("botcheck");

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Message depuis ton portfolio — ${state.name || state.email}`,
          from_name: "Portfolio",
          name: state.name || "Anonyme",
          email: state.email,
          message: state.message,
          botcheck,
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || `Erreur ${res.status}`);
      }

      setSuccess(true);
      setState({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Failed to send contact message", err);
      setSuccess(false);
      setErrorMsg((err as Error).message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3" aria-live="polite">
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        style={{ display: "none" }}
      />
      <label htmlFor="name" className="text-sm text-[var(--text)]">
        Nom
      </label>
      <input
        id="name"
        name="name"
        title="Name"
        placeholder="Votre nom"
        value={state.name}
        onChange={update}
        className="w-full px-3 py-2 rounded-md bg-[var(--surface)] border border-[var(--border)] text-[var(--text)]"
      />
      <label htmlFor="email" className="text-sm text-[var(--text)]">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        title="Email"
        placeholder="Votre email"
        value={state.email}
        onChange={update}
        className="w-full px-3 py-2 rounded-md bg-[var(--surface)] border border-[var(--border)] text-[var(--text)]"
      />
      <label htmlFor="message" className="text-sm text-[var(--text)]">
        Message
      </label>
      <textarea
        id="message"
        name="message"
        title="Message"
        placeholder="Votre message"
        value={state.message}
        onChange={update}
        rows={6}
        className="w-full px-3 py-2 rounded-md bg-[var(--surface)] border border-[var(--border)] text-[var(--text)]"
        required
      />

      <div className="pt-2 flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded-lg text-white bg-[var(--brand)] disabled:opacity-60"
        >
          {loading ? "Envoi en cours..." : "Envoyer le message"}
        </button>

        {success === true && (
          <div className="text-sm text-green-600">
            Message envoyé — merci!
          </div>
        )}
        {success === false && (
          <div className="text-sm text-red-600">
            Échec de l'envoi.
            {errorMsg && (
              <>
                {" "}
                <span className="block text-xs text-red-400">{errorMsg}</span>
              </>
            )}
          </div>
        )}
      </div>
    </form>
  );
};
