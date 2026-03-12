import React from 'react';
import { Link } from 'react-router-dom';
import { productImages, defaultProductImage } from './../assets/index';


/**
* Компонент каталога товаров
* Отображает сетку товаров с поддержкой загрузки и пустого состояния
*/
const ProductCatalog = ({ products, loading }) => {
// ─────────────────────────────────────
// Состояние: загрузка (скелетон-карточки)
// ─────────────────────────────────────
if (loading) {
    return (
    <div className="grid grid-cols-4 gap-7">
        {[...Array(4)].map((_, index) => (
            <div key={index} className='flex flex-col gap-6 animate-pulse'>
                <div className='h-70 w-50 bg-gray-200 rounded-lg'></div>
                <div className='h-8 bg-gray-200 rounded'></div>
                <div className='h-6 bg-gray-200 rounded'></div>
                <div className='h-14 bg-gray-200 rounded-xl'></div>
                </div>
        ))}
    </div>
    );
}


// ─────────────────────────────────────
// Состояние: нет товаров
// ─────────────────────────────────────
if (!products || products.length === 0) {
    return (
    <div className="col-span-4 text-center py-20">
        <p className="text-xl text-gray-500">Товары не найдены</p>
    </div>
    );
}
// ─────────────────────────────────────
// Состояние: успех — рендерим товары
// ─────────────────────────────────────
    return (
    <div style={{display: 'grid', gridTemplateColumns: window.innerWidth >= 768 ? 'repeat(4, 1fr)' : 'repeat(2, 1fr)', gap:'28px'}}>
        {products.map((product) => (
            <div className='flex flex-col ' key={product.id}>
            {/* Изображение товара: динамический источник из маппинга или заглушка */}
            <img
                className='max-h-[240px] max-w-[210px] mx-auto mb-1'
                src={product.image_filename ? productImages[product.image_filename] : defaultProductImage}
                alt={product.name}
                />
                {/* Название товара */}
                <span className='text-2xl mb-1'>{product.name}</span>
                {/* Краткое описание */}
                <span className='text text-[#4b4b4b] mb-3'>{product.description}</span>
                {/* Ссылка на страницу товара с hover-эффектом */}
                <Link
                to={`/product/${product.id}`}
                className='text-center text-base bg-[#06B2D3] rounded-xl px-6 py-3 text-white cursor-pointer hover:bg-[#069cd3] transition-colors '
            >
        Смотреть
        </Link>
    </div>
))}
</div>
);
};
export default ProductCatalog;