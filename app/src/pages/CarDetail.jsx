import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, Gauge, Fuel, Zap, Mail, CalendarDays, CheckCircle, Share2, Heart, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import { cars } from '../data/cars';
import CarCard from '../components/CarCard';
import { getIdFromSlug } from '../utils/slug';

const CarDetail = () => {
    const { slug } = useParams();
    const [car, setCar] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    // Simulate data fetching
    useEffect(() => {
        const id = getIdFromSlug(slug);
        const foundCar = cars.find(c => c.id === parseInt(id));
        setCar(foundCar);
    }, [slug]);

    if (!car) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold mb-4">Cargando vehículo...</h2>
                {/* Debugging help if id is present but car not found */}
                <p className="text-slate-500">Si esto tarda demasiado, el coche podría no existir.</p>
            </div>
        );
    }

    // Placeholder gallery images (using the main image for now)
    const gallery = [
        car.image,
        // Add more placeholder images if needed
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCzzGsye2fbdS7RwNsc47dcorDEMmtRd0Wh_2ezkL2HSERPT-3nhYLaIgQcX0XhyncxAyqx9lvMEnV1t7e_0-jv14-Q0s2VQ7AIC7KFVFTG3nE8j0qWBj-tHmP7uxbZCqLHKz73lYCSzV3N-IZXs5GQDChrF2l7xoLLsg4zo0C0ZOf7l8iry6JICELNYtVCyymT_K7MMvNxGkaEogNgTpTEs0mVj2Uq29Czv2pmXSj6NszemlAC-L1B4WmmBnvBpa_H4eTUuNKUAunapSI",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAJZUh_Eascu0RblQk8mnIDw4wcnZ9R4oCDIDKnInp15tIKH8L35QYpKkbycd8aLCWsmbBbv4PD12c8YfQcJWvPsv1mAFZK2zd0c-q3_orNNcCP4fxRLh2iziyM69rjcbddJTasFevjrSNuU2AWZy7O0BHKh4l-8NQmym0slds_whRb6lJRTK54nDXWxZ4yeGc_SzqPxz7Ta6bJgeLuOhp-c-j0M-4B_NoDB4IBag5b81N-JEzENZalWXGpwEwhWYPHn2b5xkqTZTqb78Y",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCg7XuG8k7xn2x_0VjvJrIbEAHn2fBxs14oozdsMkHeT2c_b4NR7eDdWdUTFMDpWwubFhPS-aPa1a1JgeJaMhROKS9MadDmcOePCQKgcvBdNq67nNAU212nyKYGuZx_cdNQ4FM-_cVKm7og-bTbJnl1WslFwxiMLnW73iUHda4dNXe1n9vdgl86ksedmEu9wxYc1TpJpK2urd2LYSaubdWLTdNEWDl1EXeTwpLOPlcK5f7vHaU1rZirl3XhAHN5vA_sDik0bKyZ41UHdak"
    ];

    // Helper handling image rotation
    const nextImage = () => setActiveImageIndex((prev) => (prev + 1) % gallery.length);
    const prevImage = () => setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);

    // JSON-LD Structured Data for Product/Vehicle
    const structuredData = {
        "@context": "https://schema.org/",
        "@type": "Vehicle",
        "name": car.name + " " + (car.model || ""),
        "image": car.image,
        "description": `Compra este ${car.name} ${car.model} de ${car.year} con ${car.km} km. Garantía Premium incluida.`,
        "brand": {
            "@type": "Brand",
            "name": car.name.split(' ')[0]
        },
        "model": car.name.split(' ').slice(1).join(' '),
        "vehicleConfiguration": car.model,
        "productionDate": car.year,
        "mileageFromOdometer": {
            "@type": "QuantitativeValue",
            "value": car.km.replace('k', '000').replace(' KM', ''),
            "unitCode": "KMT"
        },
        "fuelType": car.fuel,
        "vehicleEngine": {
            "@type": "EngineSpecification",
            "enginePower": {
                "@type": "QuantitativeValue",
                "value": car.power.replace(' CV', ''),
                "unitCode": "HP" // Approximate unit code
            }
        },
        "offers": {
            "@type": "Offer",
            "url": window.location.href,
            "priceCurrency": "EUR",
            "price": car.price,
            "itemCondition": "https://schema.org/UsedCondition",
            "availability": car.status === 'available' ? "https://schema.org/InStock" : "https://schema.org/SoldOut"
        }
    };

    return (
        <>
            <Seo
                title={`${car.name} ${car.model}`}
                description={`Compra este ${car.name} ${car.model} de ${car.year}. Precio: ${car.price}€. Garantía oficial.`}
                image={car.image}
                data={structuredData}
                type="product"
            />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="flex mb-8 text-sm font-medium text-slate-500 dark:text-slate-400">
                    <ol className="inline-flex items-center space-x-1 md:space-x-3">
                        <li><Link to="/" className="hover:text-primary">Inicio</Link></li>
                        <li><span className="mx-2">/</span></li>
                        <li><Link to="/#stock" className="hover:text-primary">Stock</Link></li>
                        <li><span className="mx-2">/</span></li>
                        <li className="text-slate-900 dark:text-slate-100">{car.name}</li>
                    </ol>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Left Column: Images & Details */}
                    <div className="lg:col-span-8 space-y-6">

                        {/* Main Image Carousel */}
                        <div className="relative aspect-[16/9] bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl group">
                            <img
                                src={gallery[activeImageIndex]}
                                alt={`${car.name} view ${activeImageIndex + 1}`}
                                className="w-full h-full object-cover transition-opacity duration-300"
                            />
                            <button
                                onClick={(e) => { e.preventDefault(); prevImage(); }}
                                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition-all opacity-0 group-hover:opacity-100"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button
                                onClick={(e) => { e.preventDefault(); nextImage(); }}
                                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition-all opacity-0 group-hover:opacity-100"
                            >
                                <ChevronRight size={24} />
                            </button>
                            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm">
                                {activeImageIndex + 1} / {gallery.length}
                            </div>
                        </div>

                        {/* Thumbnail Grid */}
                        <div className="grid grid-cols-4 gap-4">
                            {gallery.map((img, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setActiveImageIndex(idx)}
                                    className={`aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-all ${activeImageIndex === idx ? 'ring-2 ring-primary' : 'hover:ring-2 hover:ring-primary/50'}`}
                                >
                                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                                </div>
                            ))}
                            {/* Placeholder for "More" */}
                            <div className="aspect-[4/3] relative rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary transition-all bg-slate-900">
                                <img src={car.image} className="w-full h-full object-cover opacity-50" alt="More" />
                                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">+14</div>
                            </div>
                        </div>

                        {/* Description & Specs */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 space-y-8 mt-8">
                            <div>
                                <h2 className="text-2xl font-bold mb-4 font-display">Descripción del Vehículo</h2>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    Espectacular {car.name} en estado impecable. Una unidad configurada con gusto exquisito, combinando deportividad y elegancia.
                                    El vehículo ha sido mantenido escrupulosamente, contando con historial de mantenimiento completo y garantía oficial vigente.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                                <div>
                                    <h3 className="text-lg font-bold mb-4 flex items-center font-display">
                                        <Zap size={20} className="mr-2 text-primary" />
                                        Especificaciones Técnicas
                                    </h3>
                                    <ul className="space-y-3 text-sm">
                                        <li className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-800">
                                            <span className="text-slate-500 dark:text-slate-400">Motor</span>
                                            <span className="font-medium">2.0 Turbo (Ej.)</span>
                                        </li>
                                        <li className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-800">
                                            <span className="text-slate-500 dark:text-slate-400">Potencia</span>
                                            <span className="font-medium">{car.power}</span>
                                        </li>
                                        <li className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-800">
                                            <span className="text-slate-500 dark:text-slate-400">Tracción</span>
                                            <span className="font-medium">Trasera (RWD)</span>
                                        </li>
                                        <li className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-800">
                                            <span className="text-slate-500 dark:text-slate-400">Consumo medio</span>
                                            <span className="font-medium">7.5 l/100km</span>
                                        </li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-4 flex items-center font-display">
                                        <CheckCircle size={20} className="mr-2 text-primary" />
                                        Equipamiento Destacado
                                    </h3>
                                    <ul className="space-y-3 text-sm">
                                        <li className="flex items-center text-slate-600 dark:text-slate-400">
                                            <CheckCircle size={14} className="text-green-500 mr-2" />
                                            Paquete Sport Chrono
                                        </li>
                                        <li className="flex items-center text-slate-600 dark:text-slate-400">
                                            <CheckCircle size={14} className="text-green-500 mr-2" />
                                            Navegación Profesional
                                        </li>
                                        <li className="flex items-center text-slate-600 dark:text-slate-400">
                                            <CheckCircle size={14} className="text-green-500 mr-2" />
                                            Faros LED Matrix
                                        </li>
                                        <li className="flex items-center text-slate-600 dark:text-slate-400">
                                            <CheckCircle size={14} className="text-green-500 mr-2" />
                                            Asientos Calefactables
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sticky Pricing & Action Card */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 sticky top-28 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                {car.status === 'available' ? (
                                    <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Disponible</span>
                                ) : (
                                    <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Vendido</span>
                                )}
                                <div className="flex space-x-2">
                                    <button className="p-2 text-slate-400 hover:text-primary transition-colors"><Heart size={20} /></button>
                                    <button className="p-2 text-slate-400 hover:text-primary transition-colors"><Share2 size={20} /></button>
                                </div>
                            </div>

                            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2 leading-tight font-display">{car.name}</h1>
                            <p className="text-slate-500 dark:text-slate-400 text-lg mb-6">{car.model}</p>

                            <div className="flex items-baseline space-x-2 mb-8">
                                <span className={`text-4xl font-bold ${car.oldPrice ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>
                                    {car.price.toLocaleString()}€
                                </span>
                                {car.oldPrice && (
                                    <span className="text-slate-400 dark:text-slate-600 line-through text-lg">{car.oldPrice.toLocaleString()}€</span>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                                    <Calendar size={20} className="text-primary mb-1" />
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Año</p>
                                    <p className="font-bold text-slate-900 dark:text-white">{car.year}</p>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                                    <Gauge size={20} className="text-primary mb-1" />
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Kilómetros</p>
                                    <p className="font-bold text-slate-900 dark:text-white">{car.km} KM</p>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                                    <Fuel size={20} className="text-primary mb-1" />
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Combustible</p>
                                    <p className="font-bold text-slate-900 dark:text-white">{car.fuel}</p>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                                    <Zap size={20} className="text-primary mb-1" />
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Cambio</p>
                                    <p className="font-bold text-slate-900 dark:text-white">Auto</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <button className="w-full bg-primary hover:bg-orange-700 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center">
                                    <Mail size={20} className="mr-2" />
                                    Contactar por el vehículo
                                </button>
                                <button className="w-full bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-xl transition-all flex items-center justify-center">
                                    <CalendarDays size={20} className="mr-2" />
                                    Reservar cita previa
                                </button>
                            </div>

                            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                                <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/30">
                                    <CheckCircle size={32} className="text-blue-600 dark:text-blue-400" />
                                    <div>
                                        <p className="text-sm font-bold text-blue-900 dark:text-blue-100">Garantía Premium</p>
                                        <p className="text-xs text-blue-700 dark:text-blue-300">12 meses de garantía oficial incluida.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Similar Vehicles */}
                <section className="mt-24 pb-16">
                    <div className="flex justify-between items-end mb-10">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-display">Vehículos Similares</h2>
                            <p className="text-slate-500 dark:text-slate-400 mt-2">Otras opciones que podrían interesarte</p>
                        </div>
                        <Link to="/#stock" className="text-primary font-bold hover:underline flex items-center">
                            Ver todo el stock
                            <ArrowRight size={18} className="ml-1" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {cars.filter(c => c.id !== car.id).slice(0, 3).map(c => (
                            <CarCard key={c.id} car={c} />
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
};

export default CarDetail;
