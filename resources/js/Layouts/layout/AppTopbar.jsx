/* eslint-disable @next/next/no-img-element */

import { classNames } from 'primereact/utils';
import React, { forwardRef, useContext, useImperativeHandle, useRef } from 'react';
import { LayoutContext } from './context/layoutcontext';
import {Link} from "@inertiajs/react";

const AppTopbar = forwardRef((props, ref) => {
    const { layoutConfig, layoutState, onMenuToggle, showProfileSidebar } = useContext(LayoutContext);
    const menubuttonRef = useRef(null);
    const topbarmenuRef = useRef(null);
    const topbarmenubuttonRef = useRef(null);

    useImperativeHandle(ref, () => ({
        menubutton: menubuttonRef.current,
        topbarmenu: topbarmenuRef.current,
        topbarmenubutton: topbarmenubuttonRef.current
    }));

    return (
        <div className="layout-topbar">
            <div className="topbar-logo-split">
                <span className="logo-part-blue">Stock</span>
                <span className="logo-part-red">Pro</span>
            </div>

            <button ref={menubuttonRef} type="button" className="p-link layout-menu-button layout-topbar-button" onClick={onMenuToggle}>
                <i className="pi pi-bars" />
            </button>

            <button ref={topbarmenubuttonRef} type="button" className="p-link layout-topbar-menu-button layout-topbar-button" onClick={showProfileSidebar}>
                <i className="pi pi-user" />
            </button>

            <div ref={topbarmenuRef} className={classNames('layout-topbar-menu', { 'layout-topbar-menu-mobile-active': layoutState.profileSidebarVisible })}>
                <Link href={route('profile.edit')} className="p-link layout-topbar-button">
                    <i className="pi pi-user"></i>
                    <span>Profile</span>
                </Link>
                <Link href={route('logout')} method="post" as="button" className="p-link layout-topbar-button">
                    <i className="pi pi-lock"></i>
                    <span>Logout</span>
                </Link>
            </div>

            <style jsx>{`
                /* Logo StockPro avec roses */
                .topbar-logo-split {
                    display: inline-flex;
                    align-items: center;
                    font-family: 'Poppins', 'Inter', sans-serif;
                    font-weight: 900;
                    font-size: 1.75rem;
                    letter-spacing: -0.04em;
                    user-select: none;
                    position: relative;
                    white-space: nowrap;
                    cursor: pointer;
                }

                .logo-part-blue {
                    color: #ec4899;
                    background: linear-gradient(135deg, #f9a8d4, #ec4899);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    position: relative;
                    padding-right: 2px;
                }

                .logo-part-blue::after {
                    content: '';
                    position: absolute;
                    right: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 2px;
                    height: 70%;
                    background: #be185d;
                }

                .logo-part-red {
                    color: #be185d;
                    background: linear-gradient(135deg, #ec4899, #9f1239);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    padding-left: 2px;
                }

                /* Animations hover */
                .topbar-logo-split:hover .logo-part-blue {
                    animation: slideLeft 0.3s ease;
                }

                .topbar-logo-split:hover .logo-part-red {
                    animation: slideRight 0.3s ease;
                }

                @keyframes slideLeft {
                    50% { transform: translateX(-3px); }
                }

                @keyframes slideRight {
                    50% { transform: translateX(3px); }
                }

                /* Responsive - Tablette */
                @media (max-width: 991px) {
                    .topbar-logo-split {
                        font-size: 1.5rem;
                    }
                }

                /* Responsive - Mobile */
                @media (max-width: 768px) {
                    .topbar-logo-split {
                        font-size: 1.35rem;
                    }
                }

                /* Très petit écran */
                @media (max-width: 480px) {
                    .topbar-logo-split {
                        font-size: 1.25rem;
                    }
                }
            `}</style>
        </div>
    );
});

AppTopbar.displayName = 'AppTopbar';

export default AppTopbar;