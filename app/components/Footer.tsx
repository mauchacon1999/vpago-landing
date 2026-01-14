"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebook,
    faTwitter,
    faLinkedin,
    faInstagram,
} from "@fortawesome/free-brands-svg-icons";

type FooterLink = {
    label: string;
    href: string;
};

type FooterSection = {
    title: string;
    links: FooterLink[];
};

const footerSections: FooterSection[] = [
    {
        title: "Personal",
        links: [
            { label: "Comprar", href: "#" },
            { label: "Enviar y recibir", href: "#" },
            { label: "PayPal.Me", href: "#" },
            { label: "Descarga la aplicación", href: "#" },
            { label: "Cómo funciona V-PAGO", href: "#" },
        ],
    },
    {
        title: "Empresas",
        links: [
            { label: "Introducción", href: "#" },
            { label: "Primeros pasos", href: "#" },
            { label: "Soluciones", href: "#" },
            { label: "Aceptar pagos", href: "#" },
            { label: "Realizar pagos", href: "#" },
            { label: "Precios", href: "#" },
        ],
    },
    {
        title: "Recursos",
        links: [
            { label: "Ayuda", href: "#" },
            { label: "Contacto", href: "#" },
            { label: "Seguridad", href: "#" },
            { label: "Centro de ayuda", href: "#" },
            { label: "Desarrolladores", href: "#" },
        ],
    },
    {
        title: "Legal",
        links: [
            { label: "Acerca de V-PAGO", href: "#" },
            { label: "Privacidad", href: "#" },
            { label: "Cookies", href: "#" },
            { label: "Términos y condiciones", href: "#" },
            { label: "Licencias", href: "#" },
        ],
    },
];

export default function Footer(): React.ReactElement {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white text-dark-blue">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-8">
                    {/* Logo Section */}
                    <div className="col-span-2 md:col-span-4 lg:col-span-1">
                        <Link href="/" className="inline-block mb-4">
                            <Image
                                src="/vpagologos.png"
                                alt="V-PAGO Logo"
                                width={140}
                                height={80}
                                className="h-12 w-auto object-contain logo-enhanced"
                            />
                        </Link>
                        <p className="text-sm text-gray-medium mb-4 max-w-xs">
                            La forma más segura de realizar pagos en línea.
                        </p>
                        {/* Social Media */}
                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-light-gray hover:bg-lime-green hover:text-white transition-colors duration-200 text-dark-blue"
                                aria-label="Facebook"
                            >
                                <FontAwesomeIcon icon={faFacebook} className="text-sm" />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-light-gray hover:bg-lime-green hover:text-white transition-colors duration-200 text-dark-blue"
                                aria-label="Twitter"
                            >
                                <FontAwesomeIcon icon={faTwitter} className="text-sm" />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-light-gray hover:bg-lime-green hover:text-white transition-colors duration-200 text-dark-blue"
                                aria-label="LinkedIn"
                            >
                                <FontAwesomeIcon icon={faLinkedin} className="text-sm" />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-light-gray hover:bg-lime-green hover:text-white transition-colors duration-200 text-dark-blue"
                                aria-label="Instagram"
                            >
                                <FontAwesomeIcon icon={faInstagram} className="text-sm" />
                            </a>
                        </div>
                    </div>

                    {/* Footer Links Sections */}
                    {footerSections.map((section) => (
                        <div key={section.title}>
                            <h3 className="text-sm font-semibold mb-4 text-dark-blue">
                                {section.title}
                            </h3>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-gray-medium hover:text-lime-green transition-colors duration-200"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-light-gray pt-8 mt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-gray-medium">
                            © {currentYear} V-PAGO. Todos los derechos reservados.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-medium">
                            <Link
                                href="#accessibility"
                                className="hover:text-lime-green transition-colors duration-200"
                            >
                                Accesibilidad
                            </Link>
                            <span className="text-gray-medium/30">|</span>
                            <Link
                                href="#privacy"
                                className="hover:text-lime-green transition-colors duration-200"
                            >
                                Privacidad
                            </Link>
                            <span className="text-gray-medium/30">|</span>
                            <Link
                                href="#cookies"
                                className="hover:text-lime-green transition-colors duration-200"
                            >
                                Cookies
                            </Link>
                            <span className="text-gray-medium/30">|</span>
                            <Link
                                href="#legal"
                                className="hover:text-lime-green transition-colors duration-200"
                            >
                                Acuerdos legales
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
