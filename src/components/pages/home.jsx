import React, { useState, useEffect } from 'react'
import Container from '../Container';
import Header from '../Header'
import ProductCatalog from '../ProductCatalog'
import Footer from '../Footer';
import FilterTads from '../FilterTabs'
import { api } from '../../api'
/**
* Главная страница каталога товаров
* Управляет фильтрацией по категории и загрузкой данных
*/
const Home = () => {
// Состояния: список товаров, выбранная категория, статус загрузки
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState('all');
    const [loading, setLoading] = useState(true);
// Загружаем товары при каждом изменении категории
useEffect(() => {
    const loadProducts = async () => {
        try {
    setLoading(true);
    const data = await api.getProducts(category);
    setProducts(data);
} catch (error) {
    console.error('Ошибка загрузки товаров:', error);
} finally {
    setLoading(false); // Гарантированно выключаем лоадер
}
};
loadProducts();
}, [category]); // Перезапуск при смене category
    return (
    <>
    <Header />
    <Container className='flex flex-col gap-12'>
        
        {/* Заголовок страницы */}
        <h3 className='text-5xl font-medium'>Каталог товаров</h3>
        {/* Фильтры: передаём активную категорию и колбэк для её смены */}
        <FilterTads
        active={category}
        onChange={setCategory}
        />
        {/* Каталог: отображаем товары или индикатор загрузки */}
        <ProductCatalog products={products}loading={loading}/>
            </Container>
            <Footer 
            active={category}
            onChange={setCategory}
            />
        </>
    );
};   
export default Home;