
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b1117] border-t border-white/5 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 text-white mb-6">
            <div className="size-8 rounded text-white flex items-center justify-center">
              <img src="./images/capytecSF.png" alt="" />
            </div>
            <span className="font-bold text-2xl tracking-tight font-display">
              Capitec
            </span>
          </div>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            Desarrollo de software y diseño digital en Huaraz, Ancash.
            Transformando la manera en que las empresas interactúan con la
            tecnología.
          </p>
          <div className="flex gap-4 text-slate-400">
            <a href="#" className="hover:text-primary transition-colors">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              <span className="material-symbols-outlined">call</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 font-display">Servicios</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>
              <a
                href="#/servicios"
                className="hover:text-primary transition-colors"
              >
                Desarrollo Web
              </a>
            </li>
            <li>
              <a
                href="#/servicios"
                className="hover:text-primary transition-colors"
              >
                Aplicaciones Móviles
              </a>
            </li>
            <li>
              <a
                href="#/servicios"
                className="hover:text-primary transition-colors"
              >
                Diseño Gráfico
              </a>
            </li>
            <li>
              <a
                href="#/servicios"
                className="hover:text-primary transition-colors"
              >
                Automatización
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 font-display">Empresa</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>
              <a href="#" className="hover:text-primary transition-colors">
                Sobre Nosotros
              </a>
            </li>
            <li>
              <a
                href="#/portafolio"
                className="hover:text-primary transition-colors"
              >
                Portafolio
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors">
                Carreras
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors">
                Blog
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 font-display">Contacto</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl">
                location_on
              </span>
              <span>Av. Luzuriaga, Huaraz, Ancash - Perú</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-xl">
                mail
              </span>
              <span>hola@capitec.pe</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-xl">
                phone_iphone
              </span>
              <span>+51 999 999 999</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-600 text-sm">
          © 2026 Capitec. Todos los derechos reservados.
        </p>
        <div className="flex gap-8 text-sm text-slate-600">
          <a href="#" className="hover:text-white transition-colors">
            Términos
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Privacidad
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
