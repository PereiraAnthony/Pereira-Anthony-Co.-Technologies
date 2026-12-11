export const metadata = {
  title: 'Política de Privacidade',
};

export default function PrivacidadePage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 space-y-6 text-sm text-zinc-400 leading-relaxed">
        <h1 className="text-3xl font-semibold text-white">Política de Privacidade</h1>
        <p>
          A <strong className="text-zinc-200">Pereira Anthony Co. | Technologies</strong> respeita a privacidade dos visitantes e trata os dados enviados voluntariamente por meio de nossos formulários de contato exclusivamente para fins de atendimento comercial e elaboração de propostas técnicas.
        </p>
        <p>
          Não comercializamos, alugamos ou compartilhamos informações de contato com terceiros. Caso deseje solicitar a atualização ou exclusão de seus dados enviados pelo site, entre em contato pelo e-mail <span className="text-zinc-200">contato@pereiraanthony.com</span>.
        </p>
      </div>
    </div>
  );
}