import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
            setIsDark(true);
        } else {
            document.documentElement.classList.remove('dark');
            setIsDark(false);
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.theme = 'light';
            setIsDark(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.theme = 'dark';
            setIsDark(true);
        }
    };

    return (
        <>
            {/* Top Bar */}
            <div className="bg-black text-white py-2 px-6 flex justify-between items-center text-xs">
                <div className="flex space-x-4">
                    <a href="#" className="hover:text-primary transition-colors"><Facebook size={14} /></a>
                    <a href="#" className="hover:text-primary transition-colors"><Instagram size={14} /></a>
                    <a href="#" className="hover:text-primary transition-colors"><Twitter size={14} /></a>
                </div>
                <div className="hidden md:flex space-x-6">
                    <span className="flex items-center gap-1"><Phone size={14} /> +34 900 000 000</span>
                    <span className="flex items-center gap-1"><MapPin size={14} /> Madrid, España</span>
                </div>
            </div>

            <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex-shrink-0 flex items-center cursor-pointer">
                            <span className="text-2xl font-display font-extrabold tracking-tighter text-slate-900 dark:text-white">
                                micoche<span className="text-primary">premium</span>.com
                            </span>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex space-x-8 items-center">
                            <a href="#" className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors">COCHES</a>
                            <a href="#" className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors">COMPRAMOS TU COCHE</a>
                            <a href="#" className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors">SOBRE NOSOTROS</a>
                            <a href="#" className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors">MÁS SERVICIOS</a>

                            <button className="bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-5 py-2.5 rounded-full text-sm font-bold hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all">
                                CONTACTO
                            </button>

                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                            >
                                {isDark ? <Sun size={20} /> : <Moon size={20} />}
                            </button>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden flex items-center gap-4">
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                            >
                                {isDark ? <Sun size={20} /> : <Moon size={20} />}
                            </button>
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="text-slate-700 dark:text-slate-200 hover:text-primary transition-colors"
                            >
                                {isOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 absolute w-full left-0">
                        <div className="px-4 pt-2 pb-6 space-y-2 shadow-lg">
                            <a href="#" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary">COCHES</a>
                            <a href="#" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary">COMPRAMOS TU COCHE</a>
                            <a href="#" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary">SOBRE NOSOTROS</a>
                            <a href="#" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-primary">MÁS SERVICIOS</a>
                            <div className="pt-4">
                                <button className="w-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-5 py-3 rounded-xl text-sm font-bold hover:bg-primary transition-all">
                                    CONTACTO
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
};

export default Navbar;
