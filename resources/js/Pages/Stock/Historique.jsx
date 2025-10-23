import { router } from '@inertiajs/react';
import { Button } from "primereact/button";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { Card } from 'primereact/card';
import Layout from "@/Layouts/layout/layout.jsx";

export default function Historique({ produit, mouvements }) {
    
    const typeBodyTemplate = (rowData) => {
        const types = {
            'vente': { label: 'Vente', severity: 'success', icon: 'pi-shopping-cart' },
            'entree': { label: 'Entrée', severity: 'info', icon: 'pi-arrow-down' },
            'sortie': { label: 'Sortie', severity: 'danger', icon: 'pi-arrow-up' },
            'ajustement': { label: 'Ajustement', severity: 'warning', icon: 'pi-refresh' },
            'retour': { label: 'Retour', severity: 'help', icon: 'pi-replay' },
        };

        const type = types[rowData.type] || types['entree'];
        
        return (
            <Tag 
                value={type.label} 
                severity={type.severity} 
                icon={`pi ${type.icon}`}
            />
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
            <div className="flex flex-column gap-1">
                <span className="text-sm text-500">Avant: {rowData.quantite_avant}</span>
                <span className="font-semibold">Après: {rowData.quantite_apres}</span>
            </div>
        );
    };

    const dateBodyTemplate = (rowData) => {
        const date = new Date(rowData.created_at);
        return date.toLocaleString('fr-FR');
    };

    const prixBodyTemplate = (rowData) => {
        if (!rowData.prix_unitaire) return '-';
        return `${parseFloat(rowData.prix_unitaire).toFixed(2)} DA`;
    };

    const detailsBodyTemplate = (rowData) => {
        return (
            <div className="flex flex-column gap-1">
                {rowData.client && <div><strong>Client:</strong> {rowData.client}</div>}
                {rowData.reference && <div><strong>Réf:</strong> {rowData.reference}</div>}
                {rowData.motif && <div><strong>Motif:</strong> {rowData.motif}</div>}
                {rowData.user && <div className="text-sm text-500">Par: {rowData.user.name}</div>}
            </div>
        );
    };

    return (
        <Layout>
            <div className="grid">
                {/* En-tête */}
                <div className="col-12">
                    <div className="flex justify-content-between align-items-center mb-3">
                        <div className="flex align-items-center gap-3">
                            <Button 
                                icon="pi pi-arrow-left" 
                                rounded 
                                text 
                                onClick={() => router.visit('/produits')}
                            />
                            <div>
                                <h2 className="m-0">{produit.nom}</h2>
                                <p className="text-500 m-0">Réf: {produit.reference}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Carte informations produit */}
                <div className="col-12 md:col-6 lg:col-3">
                    <Card title="Stock Actuel" className="text-center">
                        <div className="text-5xl font-bold text-primary mb-2">
                            {produit.quantite}
                        </div>
                        <span className="text-500">unités</span>
                    </Card>
                </div>

                <div className="col-12 md:col-6 lg:col-3">
                    <Card title="Prix de Vente" className="text-center">
                        <div className="text-3xl font-bold text-green-600 mb-2">
                            {parseFloat(produit.prix_vente).toFixed(2)} DA
                        </div>
                    </Card>
                </div>

                <div className="col-12 md:col-6 lg:col-3">
                    <Card title="Bénéfice Net" className="text-center">
                        <div className={`text-3xl font-bold mb-2 ${produit.benefice_net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {parseFloat(produit.benefice_net || 0).toFixed(2)} DA
                        </div>
                    </Card>
                </div>

                <div className="col-12 md:col-6 lg:col-3">
                    <Card title="Total Mouvements" className="text-center">
                        <div className="text-5xl font-bold text-cyan-600 mb-2">
                            {mouvements.length}
                        </div>
                        <span className="text-500">opérations</span>
                    </Card>
                </div>

                {/* Historique des mouvements */}
                <div className="col-12">
                    <div className="card">
                        <h5>Historique des Mouvements</h5>
                        
                        <DataTable 
                            value={mouvements} 
                            paginator 
                            rows={25}
                            rowsPerPageOptions={[10, 25, 50, 100]}
                            tableStyle={{ minWidth: '50rem' }}
                            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                            currentPageReportTemplate="Affichage de {first} à {last} sur {totalRecords} mouvements"
                            emptyMessage="Aucun mouvement trouvé"
                        >
                            <Column 
                                field="created_at" 
                                header="Date" 
                                body={dateBodyTemplate}
                                sortable 
                                style={{ width: '12%' }}
                            ></Column>
                            <Column 
                                field="type" 
                                header="Type" 
                                body={typeBodyTemplate}
                                sortable 
                                style={{ width: '10%' }}
                            ></Column>
                            <Column 
                                field="quantite" 
                                header="Quantité" 
                                body={quantiteBodyTemplate}
                                sortable 
                                style={{ width: '10%' }}
                            ></Column>
                            <Column 
                                header="Stock" 
                                body={stockBodyTemplate}
                                style={{ width: '12%' }}
                            ></Column>
                            <Column 
                                field="prix_unitaire" 
                                header="Prix Unit." 
                                body={prixBodyTemplate}
                                style={{ width: '10%' }}
                            ></Column>
                            <Column 
                                header="Détails" 
                                body={detailsBodyTemplate}
                                style={{ width: '46%' }}
                            ></Column>
                        </DataTable>
                    </div>
                </div>
            </div>
        </Layout>
    );
}