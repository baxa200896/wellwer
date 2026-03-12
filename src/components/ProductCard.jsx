import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { api } from '../api';

function AccordionItem({ title, content, defaultOpen = false }) {
const [open, setOpen] = useState(defaultOpen);
return (
    <div className="border border-gray-200 rounded-lg overflow-hidden mb-3">
    <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left bg-white hover:bg-gray-50 transition-colors"
    >
        <span className="text-sm font-medium text-gray-900">{title}</span>
        <img className='h-8 w-8' src='/paw-print.png' alt='0'/>
    </button>
    {open && <div className="px-4 pb-4 text-sm text-gray-600">{content}</div>}
    </div>
);
}

function ContactForm() {
return (
    <section className="mx-6 my-8 rounded-2xl overflow-hidden flex flex-col sm:flex-row bg-white min-h-[280px]">
    <div className="sm:w-1/3 flex items-end justify-center">
        <img src='/dog.png' alt='Собака' className='object-contain' />
    </div>

    <div className="sm:w-2/3 p-6 flex flex-col justify-center">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Остались вопросы?</h2>
        <p className="text-sm text-gray-500 mb-4">
        Мы поможем разобраться с выбором корма и ответим на вопросы о продукции WellWet.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <input
            type="text"
            placeholder="Ваше имя"
            className="border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-cyan-400 transition-colors"/>
        <input
            type="text"
            placeholder="Email или телефон"
            className="border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-cyan-400 transition-colors"/>
        </div>
        <div className="mb-3">

<div className="relative">
            <select className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-400 outline-none appearance-none focus:border-cyan-400 transition-colors bg-white">
            <option value="">Тип организации</option>
            <option>Физическое лицо</option>
            <option>Юридическое лицо</option>
            <option>ИП</option>
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
        </div>
        </div>
        <textarea
        placeholder="Ваш вопрос или комментарий"
        rows={2}
        className="border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-cyan-400 transition-colors mb-3 resize-none"/>
        <div className="flex items-center gap-2 mb-4">
        <input type="checkbox" id="consent" className="accent-cyan-500" />
        <label htmlFor="consent" className="text-xs text-gray-500">Согласен на обработку персональных данных</label>
        </div>
        <div>
        <button className="flex items-center gap-2 bg-pink-200 hover:bg-cyan-600 text-blek text-sm px-5 py-2 rounded transition-colors">
            Отправить
            <svg className="w-4 h-4 bg-white rounded text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
        </button>
        </div>
    </div>
    </section>
)
}


export default function ProductCard() {
const { id } = useParams();
const navigate = useNavigate();
const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
    const load = async () => {
    try {
        const data = await api.getProduct(id);
        setProduct(data);
    } catch (error) {
        console.error('Ошибка:', error);
    } finally {
        setLoading(false);
    }
    };
    load();
}, [id]);

if (loading) return <p className="p-6">Загрузка...</p>;
if (!product) return <p className="p-6">Товар не найден</p>;

return (
    <div>
        <Header />
    <div className='max-w-[1200px] mx-auto'>
    <section className="px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center ">
        <div className="flex items-center justify-center">
        <img src='/productcard.png' alt={product.name} className="max-h-[600px] object-contain" />
        </div>
        <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">{product.name}</h1>
        <p className="text-sm text-gray-400 mb-4">{product.category_name}</p>
        <p className="text-sm text-gray-600 mb-6">{product.description}</p>
        <div>
            {[
            { title: 'Ключевые характеристики', content: product.characteristic?.split('\n').map((line, i) => <p key={i}>{line}</p>) },
            { title: 'О составе', content: product.product_composition },
            { title: 'Рекомендации по кормлению', content: product.recommendation },
            { title: 'Для кого подойдёт', content: product.purpose },
            ].map((item) => (
            <AccordionItem key={item.title} {...item} />
            ))}
        </div>
        </div>
    </section>

    <ContactForm />
    </div>
    <Footer />
    </div>
);
}