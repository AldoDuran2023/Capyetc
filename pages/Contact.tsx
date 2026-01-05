
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Gracias ${formData.name}, te contactaremos pronto!`);
  };

  return (
    <div className="min-h-screen pt-16 pb-24 px-4 sm:px-10 max-w-7xl mx-auto flex flex-col gap-16">
      <header className="py-20 max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight font-display text-slate-900 dark:text-white mb-8">
          Impulsa tu negocio <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
            con Capitec
          </span>
        </h1>
        <p className="text-xl leading-relaxed text-slate-600 dark:text-slate-400">
          ¿Listo para digitalizar tu idea en Huaraz? Escríbenos y comencemos a construir el futuro hoy mismo.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Form */}
        <div className="lg:col-span-7 bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/5 p-8 md:p-12 rounded-[2.5rem] shadow-xl">
          <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-10 font-display">Envíanos un mensaje</h3>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                <label className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest px-1">Nombre completo</label>
                <div className="relative">
                  <input 
                    className="w-full rounded-2xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-background-dark/50 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary h-14 px-6 text-lg placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all outline-none" 
                    placeholder="Ej. Juan Pérez" 
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                  <span className="material-symbols-outlined absolute right-6 top-4 text-slate-400 dark:text-slate-600">person</span>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest px-1">Correo electrónico</label>
                <div className="relative">
                  <input 
                    className="w-full rounded-2xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-background-dark/50 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary h-14 px-6 text-lg placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all outline-none" 
                    placeholder="juan@ejemplo.com" 
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                  <span className="material-symbols-outlined absolute right-6 top-4 text-slate-400 dark:text-slate-600">mail</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest px-1">Tipo de servicio</label>
              <div className="relative">
                <select 
                  className="w-full rounded-2xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-background-dark/50 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary h-14 px-6 pr-12 text-lg appearance-none cursor-pointer outline-none"
                  required
                  value={formData.service}
                  onChange={e => setFormData({...formData, service: e.target.value})}
                >
                  <option value="" disabled className="text-slate-400">Selecciona un servicio</option>
                  <option value="web" className="text-slate-900 dark:text-white bg-white dark:bg-background-dark">Desarrollo Web</option>
                  <option value="app" className="text-slate-900 dark:text-white bg-white dark:bg-background-dark">Aplicación Móvil</option>
                  <option value="auto" className="text-slate-900 dark:text-white bg-white dark:bg-background-dark">Automatización</option>
                  <option value="design" className="text-slate-900 dark:text-white bg-white dark:bg-background-dark">Diseño & Branding</option>
                </select>
                <span className="material-symbols-outlined absolute right-6 top-4 text-slate-400 dark:text-slate-600 pointer-events-none">expand_more</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest px-1">¿Cómo podemos ayudarte?</label>
              <textarea 
                className="w-full rounded-2xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-background-dark/50 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary min-h-[180px] p-6 text-lg placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all outline-none resize-none" 
                placeholder="Cuéntanos sobre tu proyecto..."
                required
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button type="submit" className="w-full md:w-auto h-16 px-12 bg-primary hover:bg-primary-dark text-white rounded-2xl font-black text-xl transition-all shadow-xl shadow-primary/30 flex items-center justify-center gap-3 active:scale-95">
              <span>Enviar mensaje</span>
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>

        {/* Info Column */}
        <div className="lg:col-span-5 flex flex-col gap-12">
          <div className="flex flex-col gap-8">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white font-display">Información de contacto</h3>
            <div className="flex flex-col gap-8">
              {[
                { label: 'Correo electrónico', val: 'contacto@capitec.pe', icon: 'alternate_email', link: 'mailto:contacto@capitec.pe' },
                { label: 'Teléfono / WhatsApp', val: '+51 999 999 999', icon: 'call', link: 'tel:+51999999999' },
                { label: 'Ubicación', val: 'Av. Luzuriaga, Huaraz, Perú', icon: 'location_on' },
              ].map(item => (
                <div key={item.val} className="group flex items-center gap-6">
                  <div className="size-14 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-center text-slate-400 dark:text-slate-500 group-hover:border-primary group-hover:text-primary transition-all duration-300 shadow-sm dark:shadow-none">
                    <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1">{item.label}</p>
                    {item.link ? (
                      <a href={item.link} className="text-xl font-bold text-slate-900 dark:text-white hover:text-primary transition-colors">{item.val}</a>
                    ) : (
                      <p className="text-xl font-bold text-slate-900 dark:text-white">{item.val}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full h-[320px] rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-white/5 group shadow-xl">
            <div 
              className="absolute inset-0 bg-slate-200 dark:bg-slate-800 bg-cover bg-center opacity-70 transition-transform duration-1000 group-hover:scale-110" 
              style={{ 
                backgroundImage: 'url("https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1000")', 
                filter: 'grayscale(50%)' 
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 dark:from-background-dark/90 via-transparent to-transparent"></div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
              <div className="relative flex items-center justify-center">
                <div className="absolute size-16 bg-primary/40 rounded-full animate-ping"></div>
                <div className="relative size-16 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl border-4 border-white dark:border-background-dark">
                  <span className="material-symbols-outlined text-3xl font-bold">business</span>
                </div>
              </div>
              <div className="bg-white/90 dark:bg-background-dark/90 backdrop-blur-md px-5 py-2 rounded-2xl border border-slate-200 dark:border-white/10 shadow-2xl">
                <p className="text-slate-900 dark:text-white text-xs font-black uppercase tracking-widest">Oficinas Capitec</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
