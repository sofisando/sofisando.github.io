import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = `
    relative inline-block
    after:absolute after:left-0 after:bottom-0
    after:h-px after:w-0
    after:bg-(--color-details)
    after:transition-all after:duration-300
    hover:after:w-full
  `;

  const closeMenu = () => setOpen(false);

  return (
    <nav
      aria-label="Navegación principal"
      className="relative z-50 py-6 border-b border-(--color-details) rounded-2xl"
    >
      <div className="flex w-9/10 mx-auto justify-end items-center relative">

        {/* Botón mobile */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="z-50 md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="navbar-menu"
        >
          {!open ? (
            <svg
              className="w-7 h-7 stroke-(--color-details)"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
          ) : (
            <svg
              className="w-7 h-7 stroke-(--color-details)"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          )}
        </button>

        {/* Menú */}
        <ul
          id="navbar-menu"
          className={`
            flex gap-8 items-center

            fixed inset-0 z-40 bg-(--bg) flex-col justify-center
            transition-transform duration-300

            ${open ? "translate-y-0" : "-translate-y-full"}

            md:static md:flex md:flex-row
            md:translate-y-0 md:bg-transparent
          `}
        >
          <li>
            <a
              href="#about"
              className={linkClass}
              onClick={closeMenu}
            >
              Acerca de mí
            </a>
          </li>

          <li>
            <a
              href="#proyectos"
              className={linkClass}
              onClick={closeMenu}
            >
              Proyectos
            </a>
          </li>

          <li>
            <a
              href="#contacto"
              className="bg-(--color-button) text-black py-3 px-6 rounded-full"
              onClick={closeMenu}
            >
              Contacto
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;