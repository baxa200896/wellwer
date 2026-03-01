const LINKS = ['Разделы', 'Продукты', 'О корме', 'Состав', 'Контакты', 'Партнёрам']

export default function Footer() {
return (
    <footer className=" bg-black-50 px-6 py-8 mt-auto  bg-gray-100">
    <div className="flex flex-col sm:flex-row justify-between gap-6 mb-2">
        <div className="max-w">
        <span className="text-xl font-semibold italic text-gray-900 ">WellWet</span>
        <p className=" text-gray-500 mt-2">Holistic-корм для собак и кошек.</p>
        <p className=" text-gray-500">Натуральный состав и контроль качества на каждом этапе производства.</p>
        </div>
        <div className="flex flex-col gap-1 text-right">
        {LINKS.map((link) => (
            <a key={link} href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
            {link}
            </a>
        ))}
        </div>
    </div>
    <div className="border-t border-gray-300"></div>
    </footer>
)
}

