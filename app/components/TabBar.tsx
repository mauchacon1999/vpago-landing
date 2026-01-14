"use client";

import React, { useState } from "react";
import Link from "next/link";

type TabType = "persona" | "empresa";

export default function TabBar(): React.ReactElement {
    const [activeTab, setActiveTab] = useState<TabType>("empresa");

    return (
        <section className="bg-light-gray py-4">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    {/* Tabs */}
                    <div className="flex items-center gap-6">
                        <button
                            type="button"
                            onClick={() => setActiveTab("empresa")}
                            className="relative text-base font-medium text-dark-blue transition-colors duration-200 pb-2"
                        >
                            Protege tus clientes con V-Pago, sin preocupaciones.

                        </button>

                    </div>

                    {/* Register Button - Empresas */}
                    <Link
                        href="#pse-empresas"
                        className="px-4 py-2 text-sm font-semibold text-white bg-lime-green rounded-full hover:bg-lime-green/90 transition-all duration-200"
                    >
                        Módulo V-PAGO para Empresas
                    </Link>
                </div>
            </div>
        </section>
    );
}
