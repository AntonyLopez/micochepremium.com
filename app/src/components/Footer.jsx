import React from 'react';
import { Facebook, Instagram, Camera, ArrowRight, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-slate-950 pt-20 pb-10 border-t border-slate-100 dark:border-slate-900 text-slate-600 dark:text-slate-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <span className="text-2xl font-display font-extrabold tracking-tighter mb-6 block text-slate-900 dark:text-white">
                            micoche<span className="text-primary">premium</span>.com
                        </span>
                        <p className="text-sm leading-relaxed mb-6">
                            Su concesionario de confianza especializado en la importación y venta de vehículos de media y alta gama. Calidad garantizada.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-slate-900 dark:text-white">Enlaces Rápidos</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#" className="hover:text-primary transition-colors">Coches en Stock</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Compramos tu coche</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Coches a la carta</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Financiación</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-slate-900 dark:text-white">Legal</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#" className="hover:text-primary transition-colors">Aviso Legal</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Política de Cookies</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Términos y Condiciones</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-slate-900 dark:text-white">Newsletter</h4>
                        <p className="text-sm mb-4">Recibe las últimas novedades y ofertas exclusivas.</p>
                        <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Tu email"
                                className="bg-slate-50 dark:bg-slate-900 border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none"
                            />
                            <button
                                type="submit"
                                className="bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-bold py-3 rounded-lg hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-colors"
                            >
                                SUSCRIBIRME
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-900 pt-10 text-center">
                    <p className="text-slate-400 text-xs uppercase tracking-widest font-medium">
                        © {new Date().getFullYear()} Micochepremium.com - Todos los derechos reservados
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
