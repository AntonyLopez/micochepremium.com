import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Gauge, Fuel, Zap, Phone, Mail, Eye } from 'lucide-react';
import clsx from 'clsx';
import { generateCarSlug } from '../utils/slug';



const CarCard = ({ car }) => {
    const isSold = car.status === 'sold';

    return (
        <Link to={`/coche/${generateCarSlug(car)}`} className={clsx(
            "group bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 transition-all duration-300 block",
            isSold ? "opacity-80" : "hover:shadow-2xl"
        )}>
            {/* Image Container */}
            <div className="relative overflow-hidden aspect-[4/3]">
                <img
                    src={car.image}
                    alt={car.name}
                    className={clsx(
                        "w-full h-full object-cover transition-transform duration-500",
                        isSold ? "grayscale" : "group-hover:scale-105"
                    )}
                />

                {/* Badges */}
                {car.badge && (
                    <div className={clsx(
                        "absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold",
                        isSold ? "sold-stamp border-4 border-primary text-primary bg-white/90 text-4xl font-display font-black tracking-widest uppercase inset-0 flex items-center justify-center h-auto w-auto m-auto top-0 left-0 bg-transparent p-0 rounded-none border-none rotate-[-15deg]" : (car.badgeColor || "bg-primary text-white")
                    )}>
                        {isSold ? (
                            <div className="border-4 border-primary text-primary px-6 py-2 bg-white/90">VENDIDO</div>
                        ) : (
                            car.badge
                        )}
                    </div>
                )}

                {/* Discount Badge special placement */}
                {car.oldPrice && !isSold && (
                    <div className="absolute top-4 right-4 bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-xs font-bold">
                        -{car.oldPrice - car.price}€
                    </div>
                )}
            </div>

            <div className="p-6">
                <div className="mb-4">
                    <h3 className="text-xl font-bold font-display">{car.name}</h3>
                    <p className="text-sm text-slate-500">{car.model}</p>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-4 gap-2 mb-6">
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-2 rounded text-center">
                        <Calendar size={14} className="mx-auto text-slate-400 mb-1" />
                        <span className="text-[10px] font-bold">{car.year}</span>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-2 rounded text-center">
                        <Gauge size={14} className="mx-auto text-slate-400 mb-1" />
                        <span className="text-[10px] font-bold">{car.km} KM</span>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-2 rounded text-center">
                        <Fuel size={14} className="mx-auto text-slate-400 mb-1" />
                        <span className="text-[10px] font-bold">{car.fuel}</span>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-2 rounded text-center">
                        <Zap size={14} className="mx-auto text-slate-400 mb-1" />
                        <span className="text-[10px] font-bold">{car.power}</span>
                    </div>
                </div>

                {/* Price and Actions */}
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700 pt-4">
                    <div>
                        {isSold ? (
                            <>
                                <p className="text-2xl font-extrabold text-slate-400 line-through">{car.price.toLocaleString()}€</p>
                                <span className="text-sm font-medium text-slate-400">No disponible</span>
                            </>
                        ) : (
                            <>
                                {car.oldPrice && <p className="text-xs text-slate-400 line-through">{car.oldPrice.toLocaleString()}€</p>}
                                {!car.oldPrice && <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Precio</p>}
                                <p className={clsx("text-2xl font-extrabold", car.oldPrice ? "text-primary" : "text-slate-900 dark:text-white")}>
                                    {car.price.toLocaleString()}€
                                </p>
                            </>
                        )}
                    </div>

                    {!isSold && (
                        <div className="flex space-x-2">
                            <button className="p-2 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-400" onClick={(e) => { e.preventDefault(); }}>
                                <Phone size={18} />
                            </button>
                            <button className="p-2 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-400" onClick={(e) => { e.preventDefault(); }}>
                                <Mail size={18} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default CarCard;
