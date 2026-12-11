import { SITE_CONFIG } from '../data/siteConfig'

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE_CONFIG.contactWhatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Admin REVIVE via WhatsApp"
      title="Chat Admin REVIVE via WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-[0_10px_26px_rgba(37,211,102,0.38)] ring-2 ring-gold/65 hover:scale-105 hover:ring-gold transition-all duration-200"
    >
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true"
        className="w-6 h-6"
      >
        <path d="M16.004 3.2C8.948 3.2 3.2 8.948 3.2 16.004c0 2.262.59 4.47 1.712 6.416L3.09 29.06l6.81-1.786a12.76 12.76 0 0 0 6.104 1.552h.005c7.055 0 12.804-5.748 12.804-12.804 0-3.42-1.332-6.635-3.75-9.054A12.718 12.718 0 0 0 16.004 3.2Zm7.466 18.187c-.315.887-1.842 1.698-2.548 1.803-.65.098-1.473.139-2.378-.15-.548-.174-1.253-.408-2.156-.798-3.794-1.638-6.272-5.453-6.461-5.706-.189-.252-1.542-2.052-1.542-3.915 0-1.863.976-2.778 1.322-3.157.347-.378.756-.473 1.008-.473.252 0 .504.003.724.013.232.012.543-.088.85.649.315.756 1.071 2.615 1.166 2.804.094.189.158.41.031.662-.126.252-.189.41-.378.63-.189.22-.398.493-.567.662-.189.189-.386.394-.166.772.221.378.98 1.617 2.104 2.62 1.445 1.289 2.664 1.689 3.042 1.878.378.189.599.158.82-.094.22-.252.945-1.103 1.197-1.481.252-.378.504-.315.85-.189.347.126 2.205 1.04 2.583 1.229.378.189.63.284.725.441.094.157.094.914-.221 1.801Z" />
      </svg>
    </a>
  )
}
