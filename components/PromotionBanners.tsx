export default function PromotionBanners() {
  return (
    <div className="grid md:grid-cols-2 gap-6 mb-12">
      {/* 3+1 Promotion */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-3xl font-bold">Oferta 3+1</h3>
          <div className="bg-white text-blue-600 px-4 py-2 rounded-full font-bold text-lg">
            -279 MDL
          </div>
        </div>
        <p className="text-xl mb-6">
          Cumpără 3 parfumuri și primești unul gratuit!
        </p>
        <ul className="space-y-2">
          <li className="flex items-center space-x-2">
            <svg
              className="w-5 h-5 text-green-300"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Alege din toată colecția noastră</span>
          </li>
          <li className="flex items-center space-x-2">
            <svg
              className="w-5 h-5 text-green-300"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Cel mai ieftin este gratuit</span>
          </li>
          <li className="flex items-center space-x-2">
            <svg
              className="w-5 h-5 text-green-300"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Livrare gratuită în toată Moldova</span>
          </li>
        </ul>
      </div>

      {/* 4+2 Promotion */}
      <div className="bg-gradient-to-br from-gold-500 to-gold-700 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-3xl font-bold">Oferta 4+2</h3>
          <div className="bg-white text-gold-600 px-4 py-2 rounded-full font-bold text-lg">
            -558 MDL
          </div>
        </div>
        <p className="text-xl mb-6">
          Cumpără 4 parfumuri și primești 2 gratuite!
        </p>
        <ul className="space-y-2">
          <li className="flex items-center space-x-2">
            <svg
              className="w-5 h-5 text-green-300"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Cele mai avantajoase oferte</span>
          </li>
          <li className="flex items-center space-x-2">
            <svg
              className="w-5 h-5 text-green-300"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Cele mai ieftine 2 sunt gratuite</span>
          </li>
          <li className="flex items-center space-x-2">
            <svg
              className="w-5 h-5 text-green-300"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Se poate combina cu alte promoții</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
