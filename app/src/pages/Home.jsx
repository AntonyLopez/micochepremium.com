import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import CarCard from '../components/CarCard';
import { cars } from '../data/cars';

const Home = () => {
    return (
        <>
            <Helmet>
                <title>Micochepremium - Tu coche ideal, sin límites</title>
                <meta name="description" content="Especialistas en vehículos premium de ocasión. Si no está en nuestro stock, lo buscamos y lo traemos para ti." />
            </Helmet>

            <Hero />

            {/* Stats Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
                <div className="bg-gradient-to-r from-slate-800 to-slate-900 dark:from-slate-700 dark:to-slate-800 rounded-2xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-2xl border border-white/10">
                    <div className="mb-6 md:mb-0">
                        <p className="text-slate-400 font-medium uppercase tracking-widest text-xs mb-2">Empezar septiembre estrenando,</p>
                        <h2 className="text-3xl md:text-5xl font-display font-bold">SIENTA BIEN</h2>
                    </div>
                    <div className="text-center md:text-right">
                        <span className="text-5xl md:text-6xl font-display font-extrabold text-primary">+4.000</span>
                        <p className="text-slate-400">coches en el radar para ti</p>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="stock">
                {/* Filters Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
                    <div>
                        <h2 className="text-3xl font-display font-extrabold mb-2 text-slate-900 dark:text-white">Vehículos destacados</h2>
                        <p className="text-slate-500 dark:text-slate-400">Explora nuestra selección exclusiva de vehículos listos para entrega inmediata.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-slate-500">Ordenar por:</span>
                        <select className="rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-sm focus:ring-primary focus:border-primary py-2 pl-3 pr-10 text-slate-700 dark:text-slate-200">
                            <option>Precio (menor a mayor)</option>
                            <option>Precio (mayor a menor)</option>
                            <option>Más recientes</option>
                            <option>Menos kilómetros</option>
                        </select>
                    </div>
                </div>

                {/* Cars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cars.map(car => (
                        <CarCard key={car.id} car={car} />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <button className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-700 px-10 py-4 rounded-full font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                        CARGAR MÁS VEHÍCULOS
                    </button>
                </div>
            </main>

            {/* CTA Section */}
            <section className="bg-slate-100 dark:bg-slate-900 py-20">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-display font-extrabold mb-6 text-slate-900 dark:text-white">¿Buscas algo específico?</h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-10">
                        Nuestro equipo de expertos localiza por ti el vehículo que desees, encargándose de toda la gestión, revisión y logística. La tranquilidad de un premium, sin complicaciones.
                    </p>
                    <a href="#" className="inline-block bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:shadow-xl hover:scale-105 transition-all">
                        CUÉNTANOS QUÉ BUSCAS
                    </a>
                </div>
            </section>
        </>
    );
};

export default Home;
