"use client";

import React from "react";
import Image from "next/image";

const banks = [
    { name: "Banca Amiga", image: "/bancos/banca amiga.png" },
    { name: "Banesco", image: "/bancos/banesco.png" },
    { name: "Mercantil", image: "/bancos/mercantil.png" },
    { name: "Nacional Crédito", image: "/bancos/nacional credito.png" },
    { name: "Provincial", image: "/bancos/provincial.png" },
    { name: "Sofitasa", image: "/bancos/sofitasa.png" },
    { name: "Venezuela", image: "/bancos/venezuela.png" },
];

const renderBankLogos = (): React.ReactElement[] => {
    return banks.map((bank, index) => (
        <div
            key={`${bank.name}-${index}`}
            className="flex items-center justify-center w-40 h-20 bg-white rounded-lg shadow-sm border border-light-gray p-3 grayscale hover:grayscale-0 transition-all duration-300"
        >
            <Image
                src={bank.image}
                alt={bank.name}
                width={160}
                height={80}
                className="h-full w-auto object-contain"
            />
        </div>
    ));
};

export default function PaymentMethodsBar(): React.ReactElement {
    return (
        <section className="bg-light-gray py-8 lg:py-12 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden">
                    {/* Scrolling container */}
                    <div 
                        className="flex gap-8 lg:gap-12 w-max"
                        style={{
                            animation: 'scroll 30s linear infinite',
                            willChange: 'transform'
                        }}
                    >
                        {/* First set of payment methods */}
                        <div className="flex items-center gap-8 lg:gap-12 shrink-0">
                            {renderBankLogos()}
                        </div>

                        {/* Duplicate set for seamless loop */}
                        <div className="flex items-center gap-8 lg:gap-12 shrink-0" aria-hidden="true">
                            {renderBankLogos()}
                        </div>
                    </div>

                    {/* Gradient fade edges */}
                    <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-light-gray to-transparent pointer-events-none z-10"></div>
                    <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-light-gray to-transparent pointer-events-none z-10"></div>
                </div>
            </div>
        </section>
    );
}
