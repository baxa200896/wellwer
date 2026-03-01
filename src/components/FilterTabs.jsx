const TABS = ['Все корма', 'Для кошек', 'Для собак']

export default function FilterTabs({ active, onChange }) {
return (
    <div className="flex gap-2 mb-6">
    {TABS.map((tab) => {
        const isActive = active === tab
        return (
        <button
            key={tab}
            onClick={() => onChange(tab)}
            className={
            isActive
                ? 'px-4 py-2 text-sm rounded border bg-cyan-500 text-white border-cyan-500 transition-colors'
                : 'px-4 py-2 text-sm rounded border bg-white text-gray-700 border-gray-300 hover:bg-gray-50 transition-colors'
            }
        >
            {tab}
        </button>
        )
    })}
    </div>
)
}