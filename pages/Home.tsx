
import React from 'react';
import { SERVICES, TECH_STACK } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative px-4 py-16 md:py-24 lg:py-32 flex justify-center overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 -mr-20 w-96 h-96 bg-primary/10 dark:bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 w-80 h-80 bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-12 items-center z-10">
          <div className="flex flex-col gap-8 lg:w-1/2">
            <div className="inline-flex w-fit items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold text-primary tracking-wider uppercase">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
              </span>
              Disponible para proyectos en Huaraz
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight font-display text-slate-900 dark:text-white">
              Transformando Ideas <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
                Digitales & Creativas
              </span>
            </h1>

            <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed">
              Impulsamos tu negocio con soluciones tecnológicas integrales: desde desarrollo web a medida hasta automatizaciones inteligentes y diseño de alto impacto.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#/servicios" className="h-14 px-8 bg-primary hover:bg-primary-dark rounded-xl text-white font-bold text-lg transition-all shadow-xl shadow-primary/30 flex items-center gap-3 active:scale-95">
                Ver Servicios
                <span className="material-symbols-outlined">arrow_downward</span>
              </a>
              <a href="#/portafolio" className="h-14 px-8 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-900 dark:text-white font-bold text-lg transition-all flex items-center gap-3 active:scale-95 shadow-sm">
                Portafolio
              </a>
            </div>

            <div className="flex items-center gap-6 pt-4 text-slate-500 font-bold text-sm">
              <span className="flex items-center gap-2"><span className="material-symbols-outlined text-green-500">check_circle</span> Web</span>
              <span className="flex items-center gap-2"><span className="material-symbols-outlined text-green-500">check_circle</span> Móvil</span>
              <span className="flex items-center gap-2"><span className="material-symbols-outlined text-green-500">check_circle</span> Diseño</span>
            </div>
          </div>

          <div className="lg:w-1/2 w-full relative">
            <div className="relative w-full aspect-video md:aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl bg-white dark:bg-surface-dark group">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 dark:from-background-dark/80 via-transparent to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" 
                alt="Technology background"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Floating Dashboard Card */}
              <div className="absolute bottom-8 left-8 z-20 bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl p-6 rounded-2xl border border-slate-200 dark:border-white/10 max-w-[280px] shadow-2xl animate-pulse-slow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary">
                    <span className="material-symbols-outlined">trending_up</span>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Crecimiento</div>
                    <div className="text-lg font-black text-slate-900 dark:text-white">+145% Eficiencia</div>
                  </div>
                </div>
                <div className="w-full bg-slate-200 dark:bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[82%] rounded-full shadow-[0_0_15px_rgba(13,127,242,0.5)]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-4 py-24 bg-slate-50 dark:bg-surface-dark/20 border-y border-slate-200 dark:border-white/5" id="services">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-primary font-black text-sm tracking-[0.2em] uppercase mb-4">Nuestras Especialidades</h2>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight font-display">Soluciones tecnológicas a medida</h3>
              <p className="text-slate-600 dark:text-slate-400 mt-6 text-lg leading-relaxed">
                Diseñamos y desarrollamos herramientas digitales que se adaptan perfectamente a las necesidades de tu empresa en Huaraz y el mundo.
              </p>
            </div>
            <a href="#/servicios" className="flex items-center gap-2 text-primary font-bold hover:text-primary-dark transition-all group">
              Ver todos los servicios 
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group relative p-8 rounded-3xl bg-white dark:bg-background-dark border border-slate-200 dark:border-white/5 hover:border-primary/50 transition-all duration-500 hover:shadow-xl dark:hover:bg-surface-dark hover:-translate-y-2">
                <div className="size-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 font-display">{service.title}</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
                <ul className="text-sm text-slate-500 space-y-3 border-t border-slate-100 dark:border-white/5 pt-6 mb-6">
                  {service.features.map(f => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#/contacto" className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Saber más
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Ticker - Adaptive */}
      <section className="py-16 bg-white dark:bg-background-dark border-t border-slate-100 dark:border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-12 text-center">
          <h3 className="text-slate-400 dark:text-slate-500 text-xs font-black tracking-[0.3em] uppercase">Tecnologías de Vanguardia</h3>
        </div>
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 px-4 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          {TECH_STACK.map(tech => (
            <div key={tech.name} className="flex items-center gap-3 text-slate-700 dark:text-white font-black text-2xl font-display">
              <span className={`material-symbols-outlined text-3xl ${tech.color}`}>{tech.icon}</span>
              {tech.name}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section - Fixed contrast */}
      <section className="py-32 px-4 relative overflow-hidden flex justify-center bg-slate-50 dark:bg-transparent">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 dark:from-primary/10 to-transparent z-0"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 font-display tracking-tight">¿Listo para escalar tu negocio?</h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Agenda una consulta gratuita. Analizaremos tu caso y te propondremos la mejor solución digital desde Huaraz.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#/contacto" className="h-16 px-12 bg-primary hover:bg-primary-dark rounded-2xl text-white font-bold text-xl transition-all shadow-2xl shadow-primary/30 flex items-center justify-center active:scale-95">
              Solicitar Cotización
            </a>
            <a 
              href="https://wa.me/51999999999" 
              target="_blank" 
              rel="noopener noreferrer"
              className="h-16 px-12 bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-900 dark:text-white font-bold text-xl transition-all flex items-center justify-center gap-3 active:scale-95 shadow-sm rounded-2xl"
            >
              WhatsApp
              <span className="material-symbols-outlined">chat</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
