"use client";

import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faShield, } from "@fortawesome/free-solid-svg-icons";

export default function Hero(): React.ReactElement {
    return (
        <section className="bg-white py-12 lg:py-24">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Side - Content */}
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                        {/* Main Heading */}
                        <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-dark-blue mb-6 leading-tight">
                            Paga seguro en Línea
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg lg:text-xl text-gray-medium mb-8 max-w-xl leading-relaxed">
                            Realiza pagos internacionales de forma segura en todo el mundo. Flexibilidad para realizar compras internacionales con tu forma de pago preferida.
                        </p>

                        {/* Benefits List */}
                        <div className="flex flex-col gap-4 mb-8 w-full max-w-xl">
                            <div className="flex items-center gap-3">
                                <div className="shrink-0 w-6 h-6 bg-lime-green rounded-full flex items-center justify-center">
                                    <FontAwesomeIcon icon={faCheck} className="text-white text-xs" />
                                </div>
                                <p className="text-base text-blue-950">Paga fácilmente en línea en todo el mundo</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="shrink-0 w-6 h-6 bg-lime-green rounded-full flex items-center justify-center">
                                    <FontAwesomeIcon icon={faCheck} className="text-white text-xs" />
                                </div>
                                <p className="text-base text-blue-950">Transacciones sencillas y seguras</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="shrink-0 w-6 h-6 bg-lime-green rounded-full flex items-center justify-center">
                                    <FontAwesomeIcon icon={faCheck} className="text-white text-xs" />
                                </div>
                                <p className="text-base text-blue-950">Protección al comprador incluida</p>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <Link
                                href="#signup"
                                className="px-8 py-4 text-base font-semibold text-white bg-lime-green rounded-full hover:bg-lime-green/90 transition-all duration-200 shadow-lg hover:shadow-xl text-center"
                            >
                                Abrir cuenta
                            </Link>
                            <Link
                                href="#learn-more"
                                className="px-8 py-4 text-base font-semibold text-dark-blue border-2 border-dark-blue rounded-full hover:bg-dark-blue hover:text-white transition-all duration-200 text-center"
                            >
                                Más información
                            </Link>
                        </div>

                    </div>

                    {/* Right Side - Mobile App Mockup */}
                    <div className="md:flex hidden justify-end">
                        <div className="relative w-72 lg:w-96 transform hover:scale-105 transition-transform duration-300">
                            {/* Phone Frame */}
                            <div className="relative bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 rounded-[3.5rem] p-4 shadow-2xl ring-4 ring-gray-700/50">
                                {/* Notch */}
                                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-10"></div>

                                {/* Screen */}
                                <div className="bg-white rounded-[3rem] overflow-hidden shadow-inner">
                                    {/* Top Section - Green with Shield */}
                                    <div className="bg-gradient-to-br from-lime-green via-lime-green to-lime-green/90 h-72 lg:h-80 flex items-center justify-center relative overflow-hidden">
                                        {/* Background Pattern */}
                                        <div className="absolute inset-0 opacity-10">
                                            <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
                                            <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full blur-2xl"></div>
                                        </div>
                                        <div className="relative z-10">
                                            <div className="bg-white/20 backdrop-blur-sm rounded-full p-8 lg:p-10 shadow-lg ring-4 ring-white/30">
                                                <FontAwesomeIcon
                                                    icon={faShield}
                                                    className="text-7xl lg:text-8xl text-white drop-shadow-lg"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Bottom Section - White with Payment Info */}
                                    <div className="bg-white p-6 lg:p-8">
                                        {/* Small text */}
                                        <p className="text-xs lg:text-sm text-gray-medium mb-3 font-medium uppercase tracking-wide">
                                            Solicitado por una de compra
                                        </p>

                                        {/* Amount */}
                                        <div className="mb-6">
                                            <p className="text-5xl lg:text-6xl font-bold text-dark-blue leading-none">
                                                $23.000
                                            </p>
                                            <p className="text-sm text-gray-medium mt-1">COP</p>
                                        </div>

                                        {/* Navigation Dots */}
                                        <div className="flex justify-center gap-2 mb-6">
                                            <div className="w-2.5 h-2.5 rounded-full bg-lime-green shadow-sm"></div>
                                            <div className="w-2 h-2 rounded-full bg-light-gray"></div>
                                            <div className="w-2 h-2 rounded-full bg-light-gray"></div>
                                        </div>

                                        {/* Button */}
                                        <button className="w-full py-3.5 bg-lime-green text-white font-semibold rounded-full hover:bg-lime-green/90 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95">
                                            CONTINUAR
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-lime-green/20 rounded-full blur-3xl animate-pulse"></div>
                            <div className="absolute -top-6 -right-6 w-40 h-40 bg-dark-blue/15 rounded-full blur-3xl"></div>
                            <div className="absolute top-1/2 -right-8 w-24 h-24 bg-lime-green/10 rounded-full blur-2xl"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
