
import React from 'react';
import { SERVICES } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-16 pb-24 px-4 sm:px-10 max-w-7xl mx-auto">
      <header className="py-24 max-w-3xl">
        <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight text-slate-900 dark:text-white mb-8">
          Soluciones a <br/><span className="text-primary">Tu Medida</span>
        </h1>
        <p className="text-xl leading-relaxed text-slate-600 dark:text-slate-400">
          Ofrecemos un catálogo completo de servicios digitales diseñados para llevar tu presencia al siguiente nivel.
        </p>
      </header>

      <div className="flex flex-col gap-8">
        {SERVICES.map((service) => (
          <div 
            key={service.id} 
            className="group flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-surface-dark/40 p-8 md:p-12 transition-all hover:border-primary/50 hover:shadow-lg dark:hover:bg-surface-dark/60"
          >
            <div className="flex flex-col md:flex-row items-start gap-8 lg:w-3/5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                <span className="material-symbols-outlined text-4xl">{service.icon}</span>
              </div>
              <div>
                <h4 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-4">{service.title}</h4>
                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">{service.description}</p>
                <div className="flex flex-wrap gap-3 mt-6">
                  {service.features.map(f => (
                    <span key={f} className="px-4 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-[10px] font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex w-full lg:w-auto items-center justify-between lg:justify-end gap-12 pt-8 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-white/5">
              <div className="text-right">
                <span className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Desde</span>
                <span className="block font-display text-3xl font-black text-slate-900 dark:text-white">{service.priceRange}</span>
              </div>
              <a 
                href="#/contacto"
                className="h-14 px-10 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-lg transition-all hover:bg-primary dark:hover:bg-primary hover:text-white dark:hover:text-white shadow-xl flex items-center justify-center active:scale-95"
              >
                Cotizar
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 p-12 rounded-[2.5rem] bg-gradient-to-br from-primary to-blue-800 text-white flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none -mr-32 -mt-32"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-black font-display mb-4">¿No encuentras lo que buscas?</h2>
          <p className="text-xl text-blue-100 font-medium">Desarrollamos proyectos personalizados adaptados a necesidades complejas.</p>
        </div>
        <a 
          href="#/contacto"
          className="relative z-10 h-16 px-12 bg-white text-primary rounded-2xl font-black text-xl shadow-xl hover:scale-105 transition-transform flex items-center justify-center active:scale-95"
        >
          Solicitar Análisis
        </a>
      </div>
    </div>
  );
};

export default ServicesPage;
