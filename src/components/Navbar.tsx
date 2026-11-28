import { useEffect, useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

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
      className={`
      sticky top-0 z-50
      py-2 md:py-6 rounded-2xl
      transition-[background-color,box-shadow] duration-300
      ${
        scrolled
          ? "md:bg-(--bg)/95 md:shadow-lg md:border-b md:border-(--color-details)/30"
          : "md:bg-transparent md:shadow-none md:border-b md:border-transparent"
      }
    `}
    >
      <div className="flex w-9/10 mx-auto justify-end items-center relative">
        {/* Botón mobile */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={`
            z-50 md:hidden
            p-2.5 rounded-xl
            transition-[background-color,box-shadow] duration-300
            ${
              scrolled
                ? "bg-(--bg)/95 shadow-lg border border-(--color-details)/30"
                : "bg-transparent shadow-none border border-transparent"
            }
          `}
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
            fixed inset-0 z-40
            flex flex-col items-center justify-center gap-8
            bg-(--bg)
            transition-all duration-300

            ${
              open
                ? "translate-y-0 opacity-100 visible"
                : "-translate-y-full opacity-0 invisible"
            }

            md:visible md:opacity-100 md:translate-y-0
            md:static md:flex md:flex-row md:justify-end
            md:bg-transparent
          `}
        >
          <li>
            <a href="#about" className={linkClass} onClick={closeMenu}>
              Acerca de mí
            </a>
          </li>

          <li>
            <a href="#proyectos" className={linkClass} onClick={closeMenu}>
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
