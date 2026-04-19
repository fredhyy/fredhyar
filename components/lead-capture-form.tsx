type LeadCaptureFormProps = {
  source: "landing" | "contacto";
  compact?: boolean;
  includeMessage?: boolean;
  submitLabel?: string;
  className?: string;
};

export function LeadCaptureForm({
  source,
  compact = false,
  includeMessage = false,
  submitLabel = "Quiero recibir la guía",
  className = "",
}: LeadCaptureFormProps) {
  return (
    <form action="/api/leads" method="POST" className={`grid gap-4 ${className}`.trim()}>
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="formType" value={includeMessage ? "contacto" : "lead-magnet"} />

      <label className="grid gap-2 text-sm text-[var(--muted)]">
        Nombre
        <input
          type="text"
          name="name"
          required
          placeholder="Tu nombre"
          className="rounded-2xl border border-white/8 bg-white/3 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-[var(--accent)]"
        />
      </label>

      <label className="grid gap-2 text-sm text-[var(--muted)]">
        Email
        <input
          type="email"
          name="email"
          required
          placeholder="nombre@correo.com"
          className="rounded-2xl border border-white/8 bg-white/3 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-[var(--accent)]"
        />
      </label>

      <label className="grid gap-2 text-sm text-[var(--muted)]">
        Tu proyecto es... {!includeMessage ? <span className="text-white/40">(opcional)</span> : null}
        <select
          name="sector"
          defaultValue=""
          className="rounded-2xl border border-white/8 bg-white/3 px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
        >
          <option value="">Elegir una opción</option>
          <option value="destino-turistico-o-municipio">Destino turístico o municipio</option>
          <option value="empresa-turistica">Empresa turística</option>
          <option value="equipo-politico">Equipo político</option>
          <option value="marca-personal-u-organizacion">Marca personal u organización</option>
          <option value="formacion-o-mentoria">Formación o mentoría</option>
        </select>
      </label>

      {includeMessage ? (
        <label className="grid gap-2 text-sm text-[var(--muted)]">
          Contame brevemente tu caso
          <textarea
            name="message"
            rows={5}
            placeholder="¿Qué estás necesitando ordenar o potenciar?"
            className="rounded-[1.5rem] border border-white/8 bg-white/3 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-[var(--accent)]"
          />
        </label>
      ) : null}

      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <button
        type="submit"
        className="mt-2 w-full rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:opacity-90"
      >
        {submitLabel}
      </button>

      <p className={`text-sm leading-7 text-[var(--muted)] ${compact ? "" : "mt-1"}`.trim()}>
        {includeMessage
          ? "Tu consulta entra por el sitio y queda lista para seguir la conversación por mail o WhatsApp."
          : "Te la envío por mail. Sin vueltas, sin spam y con una base lista para sumar automatizaciones después."}
      </p>
    </form>
  );
}
