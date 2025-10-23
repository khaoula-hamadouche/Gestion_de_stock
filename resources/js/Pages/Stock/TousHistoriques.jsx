import { router } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from "primereact/button";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { InputText } from "primereact/inputtext";
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import Layout from "@/Layouts/layout/layout.jsx";
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function TousHistoriques({ mouvements }) {
    const [globalFilter, setGlobalFilter] = useState('');
    const [typeFilter, setTypeFilter] = useState(null);
    const [dateDebut, setDateDebut] = useState(null);
    const [dateFin, setDateFin] = useState(null);
    
    const types = [
        { label: 'Tous', value: null },
        { label: 'Vente', value: 'vente' },
        { label: 'Entrée', value: 'entree' },
        { label: 'Sortie', value: 'sortie' },
        { label: 'Ajustement', value: 'ajustement' },
        { label: 'Retour', value: 'retour' },
    ];

    // Filtrage des données
    const filteredData = mouvements.data.filter(mouvement => {
        // Filtre par type
        if (typeFilter && mouvement.type !== typeFilter) return false;
        
        // Filtre par date
        if (dateDebut && new Date(mouvement.created_at) < dateDebut) return false;
        if (dateFin && new Date(mouvement.created_at) > dateFin) return false;
        
        return true;
    });

    const typeBodyTemplate = (rowData) => {
        const typeConfig = {
            'vente': { label: 'Vente', severity: 'success', icon: 'pi-shopping-cart' },
            'entree': { label: 'Entrée', severity: 'info', icon: 'pi-arrow-down' },
            'sortie': { label: 'Sortie', severity: 'danger', icon: 'pi-arrow-up' },
            'ajustement': { label: 'Ajustement', severity: 'warning', icon: 'pi-refresh' },
            'retour': { label: 'Retour', severity: 'help', icon: 'pi-replay' },
        };

        const type = typeConfig[rowData.type] || typeConfig['entree'];
        
        return (
            <Tag 
                value={type.label} 
                severity={type.severity} 
                icon={`pi ${type.icon}`}
            />
        );
    };

    const produitBodyTemplate = (rowData) => {
        return (
            <div className="flex flex-column gap-1">
                <span className="font-semibold">{rowData.produit?.nom}</span>
                <span className="text-sm text-500">Réf: {rowData.produit?.reference}</span>
            </div>
        );
    };

    const quantiteBodyTemplate = (rowData) => {
        const isPositive = ['entree', 'retour'].includes(rowData.type);
        return (
            <span className={`font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? '+' : '-'}{Math.abs(rowData.quantite)}
            </span>
        );
    };

    const stockBodyTemplate = (rowData) => {
        return (
            <div className="flex align-items-center gap-2">
                <span className="text-500">{rowData.quantite_avant}</span>
                <i className="pi pi-arrow-right text-500"></i>
                <span className="font-semibold">{rowData.quantite_apres}</span>
            </div>
        );
    };

    const dateBodyTemplate = (rowData) => {
        return (
            <div className="flex flex-column gap-1">
                <span>{format(new Date(rowData.created_at), 'dd/MM/yyyy', { locale: fr })}</span>
                <span className="text-sm text-500">{format(new Date(rowData.created_at), 'HH:mm', { locale: fr })}</span>
            </div>
        );
    };

    const prixBodyTemplate = (rowData) => {
        if (!rowData.prix_unitaire) return '-';
        const total = parseFloat(rowData.prix_unitaire) * Math.abs(rowData.quantite);
        return (
            <div className="flex flex-column gap-1">
                <span>{parseFloat(rowData.prix_unitaire).toFixed(2)} DA</span>
                <span className="text-sm text-500">Total: {total.toFixed(2)} DA</span>
            </div>
        );
    };

    const detailsBodyTemplate = (rowData) => {
        return (
            <div className="flex flex-column gap-1">
                {rowData.client && <div><i className="pi pi-user text-500 mr-1"></i> {rowData.client}</div>}
                {rowData.reference && <div><i className="pi pi-tag text-500 mr-1"></i> {rowData.reference}</div>}
                {rowData.motif && <div><i className="pi pi-info-circle text-500 mr-1"></i> {rowData.motif}</div>}
                {rowData.user && <div className="text-sm text-500"><i className="pi pi-user text-500 mr-1"></i> {rowData.user.name}</div>}
            </div>
        );
    };

    const actionsBodyTemplate = (rowData) => {
        return (
            <Button 
                icon="pi pi-eye" 
                rounded 
                text 
                severity="info"
                tooltip="Voir le produit"
                tooltipOptions={{position: 'top'}}
                onClick={() => router.visit(route('stock.historique', rowData.produit.id))}
            />
        );
    };

    // Statistiques rapides
    const totalVentes = filteredData.filter(m => m.type === 'vente').reduce((sum, m) => sum + Math.abs(m.quantite), 0);
    const totalEntrees = filteredData.filter(m => m.type === 'entree').reduce((sum, m) => sum + Math.abs(m.quantite), 0);
    const totalRetours = filteredData.filter(m => m.type === 'retour').reduce((sum, m) => sum + Math.abs(m.quantite), 0);
    const chiffreAffaires = filteredData
        .filter(m => m.type === 'vente' && m.prix_unitaire)
        .reduce((sum, m) => sum + (parseFloat(m.prix_unitaire) * Math.abs(m.quantite)), 0);

    const header = (
        <div className="flex flex-wrap gap-3 align-items-center justify-content-between">
            <h5 className="m-0">Tous les Mouvements de Stock</h5>
            <div className="flex gap-2">
                <span className="p-input-icon-left">
                    <i className="pi pi-search" />
                    <InputText 
                        value={globalFilter} 
                        onChange={(e) => setGlobalFilter(e.target.value)} 
                        placeholder="Rechercher..." 
                    />
                </span>
                <Dropdown 
                    value={typeFilter} 
                    options={types} 
                    onChange={(e) => setTypeFilter(e.value)} 
                    placeholder="Type"
                    className="w-10rem"
                />
                <Calendar 
                    value={dateDebut} 
                    onChange={(e) => setDateDebut(e.value)} 
                    placeholder="Date début"
                    dateFormat="dd/mm/yy"
                    showIcon
                />
                <Calendar 
                    value={dateFin} 
                    onChange={(e) => setDateFin(e.value)} 
                    placeholder="Date fin"
                    dateFormat="dd/mm/yy"
                    showIcon
                />
                {(typeFilter || dateDebut || dateFin || globalFilter) && (
                    <Button 
                        icon="pi pi-times" 
                        rounded 
                        text 
                        severity="danger"
                        onClick={() => {
                            setTypeFilter(null);
                            setDateDebut(null);
                            setDateFin(null);
                            setGlobalFilter('');
                        }}
                        tooltip="Réinitialiser filtres"
                    />
                )}
            </div>
        </div>
    );

    return (
        <Layout>
            <div className="grid">
                {/* Bouton retour */}
                <div className="col-12">
                    <Button 
                        icon="pi pi-arrow-left" 
                        label="Retour aux produits"
                        text
                        onClick={() => router.visit(route('produits.index'))}
                        className="mb-3"
                    />
                </div>

                {/* Statistiques */}
                <div className="col-12 md:col-6 lg:col-3">
                    <div className="card mb-0">
                        <div className="flex justify-content-between mb-3">
                            <div>
                                <span className="block text-500 font-medium mb-3">Total Ventes</span>
                                <div className="text-900 font-medium text-xl">{totalVentes}</div>
                            </div>
                            <div className="flex align-items-center justify-content-center bg-green-100 border-round" style={{width: '2.5rem', height: '2.5rem'}}>
                                <i className="pi pi-shopping-cart text-green-500 text-xl"></i>
                            </div>
                        </div>
                        <span className="text-green-500 font-medium">Unités vendues</span>
                    </div>
                </div>

                <div className="col-12 md:col-6 lg:col-3">
                    <div className="card mb-0">
                        <div className="flex justify-content-between mb-3">
                            <div>
                                <span className="block text-500 font-medium mb-3">Total Entrées</span>
                                <div className="text-900 font-medium text-xl">{totalEntrees}</div>
                            </div>
                            <div className="flex align-items-center justify-content-center bg-blue-100 border-round" style={{width: '2.5rem', height: '2.5rem'}}>
                                <i className="pi pi-arrow-down text-blue-500 text-xl"></i>
                            </div>
                        </div>
                        <span className="text-blue-500 font-medium">Unités ajoutées</span>
                    </div>
                </div>

                <div className="col-12 md:col-6 lg:col-3">
                    <div className="card mb-0">
                        <div className="flex justify-content-between mb-3">
                            <div>
                                <span className="block text-500 font-medium mb-3">Total Retours</span>
                                <div className="text-900 font-medium text-xl">{totalRetours}</div>
                            </div>
                            <div className="flex align-items-center justify-content-center bg-purple-100 border-round" style={{width: '2.5rem', height: '2.5rem'}}>
                                <i className="pi pi-replay text-purple-500 text-xl"></i>
                            </div>
                        </div>
                        <span className="text-purple-500 font-medium">Unités retournées</span>
                    </div>
                </div>

                <div className="col-12 md:col-6 lg:col-3">
                    <div className="card mb-0">
                        <div className="flex justify-content-between mb-3">
                            <div>
                                <span className="block text-500 font-medium mb-3">Chiffre d'Affaires</span>
                                <div className="text-900 font-medium text-xl">{chiffreAffaires.toFixed(2)} DA</div>
                            </div>
                            <div className="flex align-items-center justify-content-center bg-orange-100 border-round" style={{width: '2.5rem', height: '2.5rem'}}>
                                <i className="pi pi-dollar text-orange-500 text-xl"></i>
                            </div>
                        </div>
                        <span className="text-orange-500 font-medium">Ventes totales</span>
                    </div>
                </div>

                {/* Table des mouvements */}
                <div className="col-12">
                    <div className="card">
                        <DataTable 
                            value={filteredData} 
                            paginator 
                            rows={25}
                            rowsPerPageOptions={[10, 25, 50, 100]}
                            tableStyle={{ minWidth: '60rem' }}
                            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                            currentPageReportTemplate="Affichage de {first} à {last} sur {totalRecords} mouvements"
                            globalFilter={globalFilter}
                            emptyMessage="Aucun mouvement trouvé"
                            header={header}
                            sortField="created_at"
                            sortOrder={-1}
                        >
                            <Column 
                                field="created_at" 
                                header="Date" 
                                body={dateBodyTemplate}
                                sortable 
                                style={{ width: '10%' }}
                            ></Column>
                            <Column 
                                field="type" 
                                header="Type" 
                                body={typeBodyTemplate}
                                sortable 
                                style={{ width: '10%' }}
                            ></Column>
                            <Column 
                                field="produit.nom" 
                                header="Produit" 
                                body={produitBodyTemplate}
                                sortable 
                                style={{ width: '15%' }}
                            ></Column>
                            <Column 
                                field="quantite" 
                                header="Quantité" 
                                body={quantiteBodyTemplate}
                                sortable 
                                style={{ width: '8%' }}
                            ></Column>
                            <Column 
                                header="Stock" 
                                body={stockBodyTemplate}
                                style={{ width: '10%' }}
                            ></Column>
                            <Column 
                                field="prix_unitaire" 
                                header="Prix / Total" 
                                body={prixBodyTemplate}
                                style={{ width: '12%' }}
                            ></Column>
                            <Column 
                                header="Détails" 
                                body={detailsBodyTemplate}
                                style={{ width: '30%' }}
                            ></Column>
                            <Column 
                                header="Actions" 
                                body={actionsBodyTemplate}
                                style={{ width: '5%' }}
                            ></Column>
                        </DataTable>
                    </div>
                </div>
            </div>
        </Layout>
    );
}