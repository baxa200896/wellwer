export default function Header({ onLogoClick }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white">
      <span className="text-xl font-semibold italic text-gray-900">WellWet</span>
      <div className="flex items-center gap-3">
        <button className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
          Войти
        </button>
        <button className="px-4 py-2 text-sm text-white bg-cyan-500 rounded hover:bg-cyan-600 transition-colors">
          Регистрация
        </button>
      </div>
    </header>
  )
}