export default function ProductCard({ product, onSelect }) {
return (
    <div className="flex flex-col">
    <div className="rounded-lg overflow-hidden flex items-center justify-center mb-3">
        <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover"
        />
    </div>
    <h3 className="text-sm font-semibold text-gray-900 mb-1">{product.name}</h3>
    <p className="text-gray-500 mb-3 flex-1">{product.description}</p>
    <button
        onClick={() => onSelect && onSelect(product)}
        className="w-full py-2 text-sm text-white bg-cyan-500 rounded hover:bg-cyan-600 transition-colors"
    >
        Смотреть
    </button>
    </div>
)
}