"use client";

import React from "react";
import Link from "next/link";

export default function PromoBar(): React.ReactElement {
    return (
        <section className="bg-dark-blue py-6 lg:py-8">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                    {/* Text Content */}
                    <div className="flex flex-col items-start gap-3">
                        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white leading-tight">
                            Paga{" "}
                            <span className="relative inline-block px-4 py-2 bg-white text-dark-blue rounded-lg shadow-md">
                                seguro en línea
                            </span>
                        </h2>
                        <p className="text-base lg:text-lg text-white/90">
                            Con nuestras soluciones:
                        </p>
                    </div>

                    {/* CTA Button */}
                    <div className="shrink-0">
                        <Link
                            href="#signup"
                            className="inline-flex items-center px-6 py-3 lg:px-8 lg:py-4 text-base lg:text-lg font-semibold text-white bg-lime-green rounded-full hover:bg-lime-green/90 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                        > Registrarse
                        </Link>
                    </div>
                </div>

                {/* Features List */}
                <div className="mt-6 lg:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4 lg:gap-6">
                    <div className="flex items-center gap-2 text-white/90">
                        <div className="w-2 h-2 rounded-full bg-lime-green"></div>
                        <span className="text-sm lg:text-base">Pagos seguros</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90">
                        <div className="w-2 h-2 rounded-full bg-lime-green"></div>
                        <span className="text-sm lg:text-base">Transacciones rápidas</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90">
                        <div className="w-2 h-2 rounded-full bg-lime-green"></div>
                        <span className="text-sm lg:text-base">Protección garantizada</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
