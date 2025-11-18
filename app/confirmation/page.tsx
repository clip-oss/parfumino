export default function ConfirmationPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center bg-white rounded-xl shadow-lg p-12">
        <div className="mb-6">
          <svg
            className="w-20 h-20 text-green-500 mx-auto"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        <h1 className="text-4xl font-bold mb-4 text-gray-900">Mulțumim!</h1>
        <p className="text-xl text-gray-700 mb-8">
          Comanda ta a fost plasată cu succes. Te vom contacta în curând pentru
          confirmare și livrare.
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h2 className="font-semibold text-blue-900 mb-2">
            Ce urmează?
          </h2>
          <ul className="text-left text-blue-800 space-y-2">
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 mt-1">✓</span>
              <span>Vei primi un apel pentru confirmarea comenzii</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 mt-1">✓</span>
              <span>Livrarea se va face în 1-3 zile lucrătoare</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 mt-1">✓</span>
              <span>Plata se face la primirea coletului</span>
            </li>
          </ul>
        </div>

        <a
          href="/"
          className="inline-block bg-gold-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gold-600 transition-colors"
        >
          Înapoi la magazine
        </a>
      </div>
    </div>
  );
}
