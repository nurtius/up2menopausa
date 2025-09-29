"use client"

export default function UpsellPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-amber-50 to-purple-100">
      {/* Hero Section - Ultra Direto */}
      <section className="px-4 py-8 text-center">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 text-balance leading-tight">
            <span className="text-purple-700">Segredos da Libido Feminina</span>
            <br />+ Guia de Vitalidade
          </h1>

          <p className="text-lg text-gray-700 mb-6 text-pretty">
            O complemento perfeito para despertar seu desejo e energia feminina naturalmente
          </p>

          <div className="mb-6">
            <div className="text-3xl font-bold text-purple-700">Apenas R$19,00</div>
            <p className="text-gray-600 text-sm">acesso imediato</p>
          </div>

          {/* CTA Principal */}
          <div className="mb-8 flex justify-center">
            <div style={{ width: "auto", maxWidth: "400px" }}>
              <a href="javascript:void(0)" data-fornpay="qonrzjsvol" className="fornpay_btn">
                SIM, EU ACEITO ESSA OFERTA
              </a>
              <a href="javascript:void(0)" data-downsell="null" className="fornpay_downsell">
                Vou recusar essa oferta
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 bg-white/80">
        <div className="max-w-lg mx-auto">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">O que você recebe:</h2>
          <div className="space-y-3 mb-8">
            {[
              "Guia prático para despertar libido naturalmente",
              "Técnicas de 3-7 min para energia diária",
              "Rituais de autoestima e confiança",
              "Alimentos que aumentam o desejo",
            ].map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  ✓
                </div>
                <p className="text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
            <p className="text-red-800 font-medium text-center">
              ⚠️ Esta oferta sai do ar quando você fechar esta página
            </p>
          </div>

          <div className="flex justify-center">
            <div style={{ width: "auto", maxWidth: "400px" }}>
              <a href="javascript:void(0)" data-fornpay="qonrzjsvol" className="fornpay_btn">
                QUERO COMPLETAR MINHA TRANSFORMAÇÃO
              </a>
              <a href="javascript:void(0)" data-downsell="null" className="fornpay_downsell">
                Não, obrigada
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Estilos do botão CTA */}
      <style jsx>{`
        .fornpay_btn {
          background: #3d94f6;
          background-image: -webkit-linear-gradient(top, #3d94f6, #1e62d0);
          background-image: -moz-linear-gradient(top, #3d94f6, #1e62d0);
          background-image: -ms-linear-gradient(top, #3d94f6, #1e62d0);
          background-image: -o-linear-gradient(top, #3d94f6, #1e62d0);
          background-image: -webkit-gradient(to bottom, #3d94f6, #1e62d0);
          -webkit-border-radius: 10px;
          -moz-border-radius: 10px;
          border-radius: 10px;
          color: #fff;
          font-family: Arial;
          font-size: 18px;
          font-weight: 100;
          padding: 10px 20px;
          border: 1px solid #337fed;
          text-decoration: none;
          display: block;
          cursor: pointer;
          text-align: center;
        }
        .fornpay_downsell {
          color: #004faa;
          font-family: Arial;
          margin-top: 10px;
          font-size: 16px!important;
          font-weight: 100;
          text-decoration: none;
          display: block;
          cursor: pointer;
          text-align: center;
        }
      `}</style>

      {/* Script do one-click */}
      <script src="https://app.paradisepagbr.com/js/oneclick.js"></script>
    </div>
  )
}
