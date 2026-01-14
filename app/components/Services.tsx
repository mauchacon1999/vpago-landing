"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
    faCreditCard,
    faShield,
    faMoneyBills,
    faHandHoldingDollar,
} from "@fortawesome/free-solid-svg-icons";

type Service = {
    icon: IconDefinition;
    iconSecondary?: IconDefinition;
    title: string;
    description: string;
};

const services: Service[] = [
    {
        icon: faCreditCard,
        iconSecondary: faShield,
        title: "Pagos Seguros",
        description: "Realiza pagos de forma conveniente y segura.",
    },
    {
        icon: faMoneyBills,
        title: "Gestión de Pagos",
        description: "Administra tus pagos y transacciones.",
    },
    {
        icon: faHandHoldingDollar,
        iconSecondary: faShield,
        title: "Soluciones Flexibles",
        description: "Automatizamos tus pagos de forma fácil.",
    },
];

export default function Services(): React.ReactElement {
    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold text-dark-blue text-center mb-12">
                    Nuestros Servicios
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="flex flex-col items-center text-center"
                        >
                            <div className="relative mb-6 flex items-center justify-center">
                                <div className="relative inline-block">
                                    <FontAwesomeIcon
                                        icon={service.icon}
                                        className="text-7xl text-dark-blue"
                                    />
                                    {service.iconSecondary && (
                                        <div className="absolute -bottom-1 -right-1 bg-lime-green rounded-full p-2.5 shadow-md border-2 border-white">
                                            <FontAwesomeIcon
                                                icon={service.iconSecondary}
                                                className="text-lg text-white"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-dark-blue mb-3">
                                {service.title}
                            </h3>
                            <p className="text-gray-medium text-base leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
