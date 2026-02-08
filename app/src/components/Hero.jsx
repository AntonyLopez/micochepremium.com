import React from 'react';

const Hero = () => {
    return (
        <header className="relative h-[70vh] w-full overflow-hidden bg-slate-900">
            <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCj8vBfniuJbPlQqZtXNAZa7IOB4ju9t2rdMHW_-H-w8y-H__vIv-AIac55Du9SDViPGN_SNMAhDrXqlXr9usO_dvxzb01HXMnlqUuDqFw777JqlXhsVouNJ-C8sNth8PKRZs_cU8NUmhQZq2qhY20ePZrzcyl1nZvLomgUytvzwPek9qnHxbVJs6aRGfmtdqoHOPWB3JiMQ2KDNuw7vDBtDDPGIPxt-JjEY8w6iDJjb2YD-v7NHuJ-P23XZjPo7sjkZczZ8uXZL4z-GbM"
                alt="High-end sports car in a showroom"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 hero-overlay flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-4xl md:text-7xl font-display font-extrabold text-white mb-6 tracking-tight">
                    Tu coche ideal, <span className="text-primary">sin límites</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-200 max-w-2xl mb-10 font-light">
                    Si no está en nuestro stock, lo buscamos y lo traemos para ti. Especialistas en vehículos premium de ocasión.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <a
                        href="#stock"
                        className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-primary/30"
                    >
                        BUSCA ENTRE NUESTROS COCHES
                    </a>
                    <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                        SOLICITAR INFORMACIÓN
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Hero;
