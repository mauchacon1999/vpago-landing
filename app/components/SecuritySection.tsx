"use client";

import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";

export default function SecuritySection(): React.ReactElement {
    return (
        <section className="bg-dark-blue py-12 sm:py-16 lg:py-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
                    {/* Left Side - Content */}
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                            Protégete contra las estafas
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg lg:text-lg text-white/80 mb-6 sm:mb-8 max-w-xl leading-relaxed">
                            Cada mes, millones de nuestros clientes personales y de empresa confían en nosotros para transferir más de 14 mil millones€ de forma segura.
                        </p>
                        <Link
                            href="#security"
                            className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-dark-blue bg-lime-green rounded-full hover:bg-lime-green/90 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto text-center"
                        >
                            Cómo protegemos tu dinero
                        </Link>
                    </div>

                    {/* Right Side - Lock Graphic */}
                    <div className="flex justify-center lg:justify-end order-1 lg:order-2">
                        <div className="relative w-64 h-32 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-96 lg:h-96">
                            {/* Lock Icon with watercolor effect */}
                            <div className="relative w-full h-full flex items-center justify-center">
                                {/* Background gradient circles - watercolor effect */}
                                <div className="absolute inset-0">
                                    <div className="absolute top-8 left-8 sm:top-10 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-white/10 rounded-full blur-2xl sm:blur-3xl animate-pulse"></div>
                                    <div className="absolute bottom-8 right-8 sm:bottom-10 sm:right-10 w-40 h-40 sm:w-64 sm:h-64 bg-lime-green/20 rounded-full blur-2xl sm:blur-3xl"></div>
                                    <div className="absolute top-1/3 right-1/4 w-32 h-32 sm:w-48 sm:h-48 bg-lime-green/15 rounded-full blur-xl sm:blur-2xl"></div>
                                    <div className="absolute bottom-1/3 left-1/4 w-36 h-36 sm:w-56 sm:h-56 bg-white/8 rounded-full blur-xl sm:blur-2xl"></div>
                                </div>

                                {/* Lock Icon */}
                                <div className="relative z-10 transform rotate-[-15deg]">
                                    <div className="relative">
                                        {/* Main lock with gradient */}
                                        <div className="relative">
                                            <FontAwesomeIcon
                                                icon={faLock}
                                                className="text-7xl sm:text-9xl md:text-[10rem] lg:text-[12rem] text-dark-blue drop-shadow-2xl"
                                            />

                                            {/* Gradient overlay for watercolor effect */}
                                            <div
                                                className="absolute inset-0 opacity-50"
                                                style={{
                                                    background: 'linear-gradient(135deg, rgba(75, 175, 71, 0.3) 0%, rgba(255, 255, 255, 0.2) 100%)',
                                                    mixBlendMode: 'overlay',
                                                    borderRadius: '20%'
                                                }}
                                            ></div>

                                            {/* Additional watercolor splashes */}
                                            <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-20 h-20 sm:w-32 sm:h-32 bg-lime-green/25 rounded-full blur-xl sm:blur-2xl"></div>
                                            <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-16 h-16 sm:w-24 sm:h-24 bg-white/20 rounded-full blur-lg sm:blur-xl"></div>
                                        </div>

                                        {/* Keyhole accent */}
                                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-lime-green rounded-full shadow-lg"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
