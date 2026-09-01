import React, { useContext, useMemo } from 'react';
import AppMenuitem from './AppMenuitem';
import { LayoutContext } from './context/layoutcontext';
import { MenuProvider } from './context/menucontext';
import { usePage } from '@inertiajs/react';

const AppMenu = () => {
    const { layoutConfig } = useContext(LayoutContext);
    const { props } = usePage();
    const permissions = props.userspermissions || props.permissions || [];

    const hasPermission = (perm) => permissions.includes(perm);

    const model = useMemo(() => {

        /** ---------------------------
         *  Sécurisation intelligente
         --------------------------- **/
        const safeRoute = (name, params = {}) => {
            try {
                return route(name, params);
            } catch (error) {
                console.warn(`Route "${name}" ignorée:`, error.message);
                return '#';
            }
        };

        /** ---------------------------
         * 1) DASHBOARD
         --------------------------- **/
        const dashboard = {
            label: 'Dashboard',
            icon: 'pi pi-fw pi-home',
            to: safeRoute('dashboard'),
            items: [
                {
                    label: 'Dashboard',
                    icon: 'pi pi-fw pi-home',
                    to: safeRoute('dashboard'),
                },
            ],
        };

       
        const gestionStocks = {
            label: 'Gestion des Stocks',
            icon: 'pi pi-fw pi-box',
            items: [
                {
                    label: 'Produits',
                    icon: 'pi pi-fw pi-shopping-cart',
                    to: safeRoute('produits.index'),
                },
                    {
                    label: 'Frais',
                    icon: 'pi pi-dollar',
                    to: safeRoute('frais.historique'),
                
                },
            ],
        };

          const gestionColis = {
            label: 'Gestion des Colis',
            icon: 'pi pi-fw pi-truck',
            items: [
                {
                    label: 'Commande Vres ABEX',
                    icon: 'pi pi-plus',
                    to: safeRoute('colis.create'),
                },
                  
            ],
        };

       
        const administration = {
            label: 'Administration',
            icon: 'pi pi-fw pi-cog',
            items: [
                 {
                    label: 'Gestion des utilisateurs',
                    icon: 'pi pi-fw pi-users',
                    to: safeRoute('users'),
                },
                 {
                    label: 'Gestion des rôles',
                    icon: 'pi pi-fw pi-shield',
                    to: safeRoute('roles.index'),
                },
                hasPermission('getallhidden') && {
                    label: 'Masquer utilisateur',
                    icon: 'pi pi-fw pi-eye-slash',
                    to: safeRoute('hidden.list'),
                },
                hasPermission('getlog') && {
                    label: 'LOG',
                    icon: 'pi pi-fw pi-file',
                    to: safeRoute('ad.logs.index'),
                },
                hasPermission('managedn') && {
                    label: 'Périmètre Administrateur',
                    icon: 'pi pi-link',
                    to: safeRoute('dns.index'),
                },
                hasPermission('manageuserou') && {
                    label: 'Unités Organisationnelles',
                    icon: 'pi pi-sitemap',
                    to: safeRoute('ad.ou.explorer'),
                },
                hasPermission('managemailbox') && {
                    label: 'Gestions des Mailbox',
                    icon: 'pi pi-server',
                    to: safeRoute('mailboxes.index'),
                },
            ].filter(Boolean),
        };

        const administrationBlock = administration.items.length > 0 ? administration : null;

        /** ---------------------------
         * 4) GESTION UTILISATEURS AD
         --------------------------- **/
        const gestionUtilisateurs = {
            label: 'Gestion des utilisateurs',
            icon: 'pi pi-fw pi-user-edit',
            items: [
                 hasPermission('updateaduser') &&{
                    label: 'Ajouter utilisateur',
                    icon: 'pi pi-fw pi-user-plus',
                    to: safeRoute('ad.add-user'),
                },
                hasPermission('updateaduser') && {
                    label: 'Modifier utilisateur',
                    icon: 'pi pi-fw pi-pencil',
                    to: safeRoute('ad.users.manage-update'),
                },
                hasPermission('blockaduser') && {
                    label: 'Bloquer/Débloquer utilisateur',
                    icon: 'pi pi-ban',
                    to: safeRoute('ad.users.manage-lock'),
                },
                hasPermission('resetpswaduser') && {
                    label: 'Réinitialiser Mdp utilisateur',
                    icon: 'pi pi-fw pi-key',
                    to: safeRoute('ad.users.manage-password'),
                },
                hasPermission('getadpc') && {
                    label: 'Mdp Admin Local',
                    icon: 'pi pi-unlock',
                    to: safeRoute('computers.find'),
                },
            ].filter(Boolean),
        };

        const gestionUtilisateursBlock =
            gestionUtilisateurs.items.length > 0 ? gestionUtilisateurs : null;

        /** ---------------------------
         * 5) GESTION ORDINATEURS
         --------------------------- **/
        const gestionOrdinateurs = {
            label: 'Gestion des ordinateurs',
            icon: 'pi pi-fw pi-desktop',
            items: [
                hasPermission('getadpc') && {
                    label: 'Voir liste des ordinateurs',
                    icon: 'pi pi-fw pi-desktop',
                    to: safeRoute('ad.computers.laps'),
                },
            ].filter(Boolean),
        };

        const gestionOrdinateursBlock =
            gestionOrdinateurs.items.length > 0 ? gestionOrdinateurs : null;

        /** ---------------------------
         * Rendu final
         --------------------------- **/
        return [
            dashboard,
            gestionStocks,
            gestionColis,
            administrationBlock,
            gestionUtilisateursBlock,
            gestionOrdinateursBlock,
        ].filter(Boolean);

    }, [permissions]);

    return (
        <MenuProvider>
            <ul className="layout-menu">
                {model.map((item, i) =>
                    !item?.separator ? (
                        <AppMenuitem item={item} root={true} index={i} key={item.label} />
                    ) : (
                        <li className="menu-separator" key={`sep-${i}`}></li>
                    )
                )}
            </ul>
        </MenuProvider>
    );
};

export default AppMenu;
