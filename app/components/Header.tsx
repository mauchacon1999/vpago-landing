"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBars,
    faXmark,
    faChevronDown,
    faChevronUp,
    faUser,
    faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

type MenuItem = {
    label: string;
    href?: string;
    children?: Array<{ label: string; href: string }>;
};

const menuItems: MenuItem[] = [
    {
        label: "Personal",
        children: [
            { label: "Comprar", href: "#" },
            { label: "Enviar y recibir", href: "#" },
            { label: "PayPal.Me", href: "#" },
            { label: "Descarga la aplicación", href: "#" },
            { label: "Cómo funciona V-PAGO", href: "#" },
        ],
    },
    {
        label: "Empresas",
        children: [
            { label: "Introducción", href: "#" },
            { label: "Primeros pasos", href: "#" },
            { label: "Soluciones", href: "#" },
            { label: "Aceptar pagos", href: "#" },
            { label: "Realizar pagos", href: "#" },
            { label: "Gestionar el riesgo", href: "#" },
            { label: "Agilizar las operaciones", href: "#" },
            { label: "Precios", href: "#" },
        ],
    },
    {
        label: "Grandes empresas",
        children: [
            { label: "Introducción", href: "#" },
            { label: "Plataforma y soluciones", href: "#" },
            { label: "Aceptar pagos", href: "#" },
            { label: "Realizar pagos", href: "#" },
            { label: "Gestionar el riesgo", href: "#" },
            { label: "Agilizar las operaciones", href: "#" },
            { label: "Precios", href: "#" },
        ],
    },
    {
        label: "Ayuda",
        href: "#",
    },
];

export default function Header(): React.ReactElement {
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

    const handleMenuToggle = (label: string): void => {
        setOpenMenu(openMenu === label ? null : label);
    };

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-light-gray shadow-sm">
            <nav className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20 gap-4">
                    {/* Logo - Mobile and Desktop */}
                    <div className="shrink-0 flex items-center">
                        <Link href="/" className="flex items-center">
                            <Image
                                src="/vpagologos.png"
                                alt="V-PAGO Logo"
                                width={140}
                                height={80}
                                priority
                                className="h-14 w-auto object-contain logo-enhanced"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex md:items-center md:space-x-1">
                        {menuItems.map((item) => (
                            <div
                                key={item.label}
                                className="relative group"
                                onMouseEnter={() => {
                                    if (item.children) {
                                        setOpenMenu(item.label);
                                    }
                                }}
                                onMouseLeave={() => {
                                    if (item.children) {
                                        setOpenMenu(null);
                                    }
                                }}
                            >
                                {item.children ? (
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={() => handleMenuToggle(item.label)}
                                            className="px-3 py-2 text-sm font-medium text-dark-blue hover:text-dark-blue/80 transition-all duration-200 flex items-center gap-1.5 rounded-md hover:bg-light-gray/50"
                                            aria-expanded={openMenu === item.label}
                                        >
                                            {item.label}
                                            <FontAwesomeIcon
                                                icon={openMenu === item.label ? faChevronUp : faChevronDown}
                                                className="text-[10px] text-dark-blue transition-transform duration-200"
                                            />
                                        </button>
                                        {(openMenu === item.label) && (
                                            <div className="absolute left-0 mt-1 w-64 rounded-lg shadow-xl bg-white border border-light-gray overflow-hidden z-50">
                                                <div className="py-2">
                                                    {item.children.map((child) => (
                                                        <a
                                                            key={child.label}
                                                            href={child.href}
                                                            className="block px-5 py-2.5 text-sm text-dark-blue hover:bg-light-gray hover:text-dark-blue transition-colors duration-150"
                                                        >
                                                            {child.label}
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <a
                                        href={item.href}
                                        className="px-3 py-2 text-sm font-medium text-dark-blue hover:text-dark-blue/80 hover:bg-light-gray/50 transition-all duration-200 rounded-md"
                                    >
                                        {item.label}
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex md:items-center md:space-x-2">
                        <a
                            href="#login"
                            className="px-4 py-2 text-sm font-medium text-dark-blue border border-dark-blue rounded-full hover:bg-dark-blue hover:text-white transition-all duration-200 flex items-center gap-1.5 group"
                        >
                            <FontAwesomeIcon icon={faUser} className="text-dark-blue group-hover:text-white transition-colors duration-200 text-sm" />
                            Iniciar sesión
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center space-x-2">
                        <a
                            href="#login"
                            className="text-sm font-medium text-dark-blue border border-dark-blue rounded-full px-3 py-2 hover:bg-dark-blue hover:text-white transition-all duration-200 flex items-center gap-1.5"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <FontAwesomeIcon icon={faUser} className="text-dark-blue text-sm" />
                            <span className="">Iniciar sesión</span>
                        </a>
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2.5 rounded-md text-dark-blue hover:bg-light-gray transition-colors duration-200"
                            aria-label="Toggle menu"
                            aria-expanded={mobileMenuOpen}
                        >
                            <FontAwesomeIcon
                                icon={mobileMenuOpen ? faXmark : faBars}
                                className="h-6 w-6"
                            />
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-light-gray bg-white animate-in slide-in-from-top duration-200">
                        <div className="py-2">
                            {menuItems.map((item) => (
                                <div key={item.label} className="border-b border-light-gray last:border-b-0">
                                    {item.children ? (
                                        <div>
                                            <button
                                                type="button"
                                                onClick={() => handleMenuToggle(item.label)}
                                                className="w-full text-left px-5 py-4 text-base font-medium text-dark-blue hover:bg-light-gray active:bg-light-gray transition-colors duration-150 flex items-center justify-between"
                                            >
                                                <span>{item.label}</span>
                                                <FontAwesomeIcon
                                                    icon={openMenu === item.label ? faChevronUp : faChevronDown}
                                                    className="text-sm text-dark-blue transition-transform duration-200"
                                                />
                                            </button>
                                            {openMenu === item.label && (
                                                <div className="bg-light-gray/30 animate-in slide-in-from-top duration-200">
                                                    {item.children.map((child) => (
                                                        <a
                                                            key={child.label}
                                                            href={child.href}
                                                            onClick={() => setMobileMenuOpen(false)}
                                                            className="block px-8 py-3 text-sm text-dark-blue hover:bg-light-gray active:bg-light-gray transition-colors duration-150"
                                                        >
                                                            {child.label}
                                                        </a>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <a
                                            href={item.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="block px-5 py-4 text-base font-medium text-dark-blue hover:bg-light-gray active:bg-light-gray transition-colors duration-150"
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                        <div className="px-4 py-4 border-t border-light-gray bg-light-gray/30">
                            <a
                                href="#signup"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex w-full px-6 py-3.5 text-base font-semibold text-center text-white bg-lime-green rounded-full hover:bg-lime-green/90 active:bg-lime-green/90 transition-all duration-200 items-center justify-center gap-2 shadow-sm"
                            >
                                <FontAwesomeIcon icon={faUserPlus} className="text-white" />
                                Registrarse
                            </a>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
