import { Ripple } from 'primereact/ripple';
import { classNames } from 'primereact/utils';
import React, { useEffect, useContext } from 'react';
import { CSSTransition } from 'react-transition-group';
import { MenuContext } from './context/menucontext';
import { LayoutContext } from './context/layoutcontext';
import { Link } from '@inertiajs/react';

const AppMenuitem = (props) => {
    const { activeMenu, setActiveMenu } = useContext(MenuContext);
    const { selectedProduit } = useContext(LayoutContext); // <-- context produit sélectionné
    const item = props.item;
    const key = props.parentKey ? props.parentKey + '-' + props.index : String(props.index);

    const pathname = route().current();
    const isActiveRoute = typeof item.to === 'string' ? pathname === item.to : false;
    const active = activeMenu === key || activeMenu.startsWith(key + '-');

    const onRouteChange = (url) => {
        if (item.to && (typeof item.to === 'string' ? item.to === url : false)) {
            setActiveMenu(key);
        }
    };

    useEffect(() => {
        onRouteChange(pathname);
    }, [pathname]);

    const itemClick = (event) => {
        if (item.disabled) {
            event.preventDefault();
            return;
        }
        if (item.command) {
            item.command({ originalEvent: event, item: item });
        }
        if (item.items) setActiveMenu(active ? props.parentKey : key);
        else setActiveMenu(key);
    };

    // Sous-menu
    const subMenu = item.items && item.visible !== false && (
        <CSSTransition
            timeout={{ enter: 1000, exit: 450 }}
            classNames="layout-submenu"
            in={props.root ? true : active}
            key={item.label}
        >
            <ul>
                {item.items.map((child, i) => (
                    <AppMenuitem item={child} index={i} className={child.badgeClass} parentKey={key} key={child.label} />
                ))}
            </ul>
        </CSSTransition>
    );

    // Fonction pour gérer les liens dynamiques avec Ziggy
    const getLink = () => {
        if (typeof item.to === 'function') {
            if (!selectedProduit) return '#'; // aucun produit sélectionné, lien inactif
            return item.to(selectedProduit.id);
        }
        return item.to;
    };

    return (
        <li className={classNames({ 'layout-root-menuitem': props.root, 'active-menuitem': active })}>
            {props.root && item.visible !== false && <div className="layout-menuitem-root-text">{item.label}</div>}

            {(!item.to || item.items) && item.visible !== false ? (
                <a
                    href={item.url}
                    onClick={(e) => itemClick(e)}
                    className={classNames(item.class, 'p-ripple')}
                    target={item.target}
                    tabIndex={0}
                >
                    <i className={classNames('layout-menuitem-icon', item.icon)}></i>
                    <span className="layout-menuitem-text">{item.label}</span>
                    {item.items && <i className="pi pi-fw pi-angle-down layout-submenu-toggler"></i>}
                    <Ripple />
                </a>
            ) : null}

            {item.to && !item.items && item.visible !== false ? (
                <Link
                    href={getLink()}
                    replace={item.replaceUrl}
                    target={item.target}
                    onClick={(e) => {
                        if (!selectedProduit && typeof item.to === 'function') e.preventDefault(); // bloque le clic si pas de produit
                        itemClick(e);
                    }}
                    className={classNames(item.class, 'p-ripple', { 'active-route': isActiveRoute })}
                    tabIndex={0}
                >
                    <i className={classNames('layout-menuitem-icon', item.icon)}></i>
                    <span className="layout-menuitem-text">{item.label}</span>
                    {item.items && <i className="pi pi-fw pi-angle-down layout-submenu-toggler"></i>}
                    <Ripple />
                </Link>
            ) : null}

            {subMenu}
        </li>
    );
};

export default AppMenuitem;
