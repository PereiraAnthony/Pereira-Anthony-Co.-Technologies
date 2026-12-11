export const metadata = {
  title: 'Política de Privacidade',
};

export default function PrivacidadePage() {
  return (
    <div className="relative pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
      <div className="relative max-w-3xl mx-auto px-6">
        <div className="p-8 sm:p-10 premium-card rounded-sm space-y-6 text-sm text-zinc-400 leading-relaxed">
          <span className="text-xs font-semibold uppercase tracking-widest text-sky-400/80 block">
            Legal & Conformidade
          </span>
          <h1 className="text-3xl font-semibold text-white">Política de Privacidade</h1>
          <p>
            A <strong className="text-zinc-200">Pereira Anthony Co. | Technologies</strong> respeita a privacidade dos visitantes e trata os dados enviados voluntariamente por meio de nossos formulários de contato exclusivamente para fins de atendimento comercial e elaboração de propostas técnicas.
          </p>
          <p>
            Não comercializamos, alugamos ou compartilhamos informações de contato com terceiros. Caso deseje solicitar a atualização ou exclusão de seus dados enviados pelo site, entre em contato pelo e-mail <span className="text-sky-300">contato.anthonypereira@gmail.com</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
