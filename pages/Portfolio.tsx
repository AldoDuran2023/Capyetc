
import React, { useState } from 'react';
import { PROJECTS } from '../constants';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('Todos');
  const categories = ['Todos', 'Sitios Web', 'Aplicaciones', 'Diseño', 'Automatización'];

  const filteredProjects = filter === 'Todos' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category.includes(filter) || p.tag.includes(filter));

  return (
    <div className="min-h-screen pt-16 pb-24 px-4 sm:px-10 max-w-7xl mx-auto">
      <header className="py-20 flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-slate-200 dark:border-white/5 mb-16">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-8">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">Casos de Éxito</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight text-slate-900 dark:text-white mb-8">
            Nuestro <span className="text-primary">Portafolio</span>
          </h1>
          <p className="text-xl leading-relaxed text-slate-600 dark:text-slate-400">
            Explora soluciones digitales de alto impacto desarrolladas para diversas industrias.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <div className="flex -space-x-3">
            {[1, 2, 3].map(i => (
              <img 
                key={i} 
                src={`https://i.pravatar.cc/150?u=${i}`} 
                className="h-12 w-12 rounded-full border-2 border-white dark:border-background-dark object-cover" 
                alt="Client" 
              />
            ))}
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white dark:border-background-dark bg-slate-100 dark:bg-surface-dark text-xs font-bold text-slate-700 dark:text-white">
              +40
            </div>
          </div>
          <div className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            Clientes satisfechos
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="mb-12 flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`whitespace-nowrap rounded-2xl px-8 py-3 text-sm font-black transition-all duration-300 ${
              filter === cat 
              ? 'bg-primary text-white shadow-lg shadow-primary/30' 
              : 'bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white hover:border-primary/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <div key={project.id} className="group relative flex flex-col overflow-hidden rounded-3xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/5 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
            <div className="relative aspect-video w-full overflow-hidden">
              <img 
                src={project.imageUrl} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={project.title} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-6 left-6 flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                <span className="rounded-lg bg-white/20 backdrop-blur-md px-3 py-1 text-[10px] font-black text-white uppercase tracking-widest">{project.tag}</span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-8">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">{project.category}</span>
                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">arrow_outward</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-3">{project.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
