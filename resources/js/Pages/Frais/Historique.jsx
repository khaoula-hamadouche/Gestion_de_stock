import { router } from '@inertiajs/react';
import { Button } from "primereact/button";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import Layout from "@/Layouts/layout/layout.jsx";
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { Toast } from 'primereact/toast';
import { useRef } from 'react';

export default function HistoriqueFrais({ frais }) {
    const toast = useRef(null);

    const handleDelete = (fraisItem) => {
        confirmDialog({
            message: `Êtes-vous sûr de vouloir supprimer ce frais de ${fraisItem.montant} DA ?`,
            header: 'Confirmation',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Oui',
            rejectLabel: 'Non',
            accept: () => {
                router.delete(route('frais.destroy', fraisItem.id), {
                    onSuccess: () => {
                        toast.current?.show({
                            severity:'success', 
                            summary: 'Supprimé', 
                            detail:'Frais supprimé', 
                            life: 3000
                        });
                    }
                });
            }
        });
    };

    const typeBodyTemplate = (rowData) => {
        return (
            <Tag 
                value={rowData.type === 'transport' ? 'Transport' : 'Autres'} 
                severity={rowData.type === 'transport' ? 'info' : 'warning'}
                icon={rowData.type === 'transport' ? 'pi pi-truck' : 'pi pi-wallet'}
            />
        );
    };

    const montantBodyTemplate = (rowData) => {
        return (
            <span className="font-semibold text-red-600">
                -{parseFloat(rowData.montant).toFixed(2)} DA
            </span>
        );
    };

    const dateBodyTemplate = (rowData) => {
        return new Date(rowData.created_at).toLocaleString('fr-FR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const userBodyTemplate = (rowData) => {
        return rowData.user?.name || 'N/A';
    };

    const actionsBodyTemplate = (rowData) => {
        return (
            <Button 
                icon="pi pi-trash" 
                rounded 
                text 
                severity="danger"
                tooltip="Supprimer"
                tooltipOptions={{position: 'top'}}
                onClick={() => handleDelete(rowData)}
            />
        );
    };

    // Calculer le total des frais
    const totalFrais = frais.data.reduce((sum, item) => sum + parseFloat(item.montant), 0);

    return (
        <Layout>
            <Toast ref={toast} />
            <ConfirmDialog />
            
            <div className="grid">
                {/* Carte résumé */}
                <div className="col-12">
                    <div className="card">
                        <div className="flex justify-content-between align-items-center mb-4">
                            <div>
                                <h5 className="m-0 mb-2">Historique des Frais</h5>
                                <p className="text-500 m-0">
                                    Total des frais : <span className="font-bold text-red-600 text-xl">{totalFrais.toFixed(2)} DA</span>
                                </p>
                            </div>
                            <Button 
                                label="Retour" 
                                icon="pi pi-arrow-left" 
                                onClick={() => router.visit(route('produits.index'))}
                                className="p-button-outlined"
                            />
                        </div>
                    </div>
                </div>

                {/* Statistiques */}
                <div className="col-12 md:col-6">
                    <div className="card mb-0">
                        <div className="flex justify-content-between mb-3">
                            <div>
                                <span className="block text-500 font-medium mb-3">Frais de Transport</span>
                                <div className="text-900 font-medium text-xl">
                                    {frais.data
                                        .filter(f => f.type === 'transport')
                                        .reduce((sum, f) => sum + parseFloat(f.montant), 0)
                                        .toFixed(2)} DA
                                </div>
                            </div>
                            <div className="flex align-items-center justify-content-center bg-blue-100 border-round" 
                                 style={{width: '2.5rem', height: '2.5rem'}}>
                                <i className="pi pi-truck text-blue-500 text-xl"></i>
                            </div>
                        </div>
                        <span className="text-blue-500 font-medium">
                            {frais.data.filter(f => f.type === 'transport').length} entrées
                        </span>
                    </div>
                </div>

                <div className="col-12 md:col-6">
                    <div className="card mb-0">
                        <div className="flex justify-content-between mb-3">
                            <div>
                                <span className="block text-500 font-medium mb-3">Autres Frais</span>
                                <div className="text-900 font-medium text-xl">
                                    {frais.data
                                        .filter(f => f.type === 'autres')
                                        .reduce((sum, f) => sum + parseFloat(f.montant), 0)
                                        .toFixed(2)} DA
                                </div>
                            </div>
                            <div className="flex align-items-center justify-content-center bg-orange-100 border-round" 
                                 style={{width: '2.5rem', height: '2.5rem'}}>
                                <i className="pi pi-wallet text-orange-500 text-xl"></i>
                            </div>
                        </div>
                        <span className="text-orange-500 font-medium">
                            {frais.data.filter(f => f.type === 'autres').length} entrées
                        </span>
                    </div>
                </div>

                {/* Table des frais */}
                <div className="col-12">
                    <div className="card">
                        <h5 className="mb-4">Liste des Frais</h5>
                        
                        <DataTable 
                            value={frais.data} 
                            paginator 
                            rows={10}
                            rowsPerPageOptions={[10, 25, 50]}
                            tableStyle={{ minWidth: '50rem' }}
                            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                            currentPageReportTemplate="Affichage de {first} à {last} sur {totalRecords} frais"
                        >
                            <Column 
                                field="type" 
                                header="Type" 
                                body={typeBodyTemplate}
                                style={{ width: '15%' }}
                            ></Column>
                            
                            <Column 
                                field="montant" 
                                header="Montant" 
                                body={montantBodyTemplate}
                                sortable 
                                style={{ width: '15%' }}
                            ></Column>
                            
                            <Column 
                                field="description" 
                                header="Description" 
                                style={{ width: '35%' }}
                            ></Column>
                            
                            <Column 
                                field="created_at" 
                                header="Date" 
                                body={dateBodyTemplate}
                                sortable 
                                style={{ width: '20%' }}
                            ></Column>
                            
                            <Column 
                                field="user" 
                                header="Utilisateur" 
                                body={userBodyTemplate}
                                style={{ width: '10%' }}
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