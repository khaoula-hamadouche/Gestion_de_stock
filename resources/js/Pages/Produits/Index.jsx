import { useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { Tag } from 'primereact/tag';
import { Badge } from 'primereact/badge';
import { Toast } from 'primereact/toast';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { Calendar } from 'primereact/calendar';
import Layout from "@/Layouts/layout/layout.jsx";
import { useRef } from 'react';



export default function ProduitsIndex({ produits, statistiques, moisSelectionne }) {
    
    const [mois, setMois] = useState(moisSelectionne ? new Date(moisSelectionne + '-01') : new Date());
    const [visible, setVisible] = useState(false);
    const [visibleVente, setVisibleVente] = useState(false);
    const [visibleAjout, setVisibleAjout] = useState(false);
    const [visibleAjustement, setVisibleAjustement] = useState(false);
    const [visibleRetour, setVisibleRetour] = useState(false);
    const [visibleEdit, setVisibleEdit] = useState(false);
    const [visibleHistorique, setVisibleHistorique] = useState(false);
    const [produitSelectionne, setProduitSelectionne] = useState(null);
    const [visibleFraisTransport, setVisibleFraisTransport] = useState(false);
    const [visibleAutresFrais, setVisibleAutresFrais] = useState(false);
    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(10);
    const toast = useRef(null);
const generateTicket = (produit) => {
    fetch(`/produits/${produit.id}/ticket`, {
      method: 'GET',
      headers: { 'Accept': 'application/pdf' },
    })
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        window.open(url, '_blank'); // ouvre le PDF dans un nouvel onglet
      })
      .catch(err => console.error("Erreur lors de la génération du ticket:", err));
  };

  // Template du bouton pour chaque ligne
  const ticketBodyTemplate = (rowData) => (
    <Button
      label="Ticket"
      icon="pi pi-print"
      className="p-button-sm p-button-outlined p-button-primary"
      onClick={() => generateTicket(rowData)}
      tooltip="Générer le ticket PDF"
    />
  );
const handleFraisTransport = (e) => {
    e.preventDefault();
    fraisTransportForm.post(route('frais.transport.store'), {
        onSuccess: () => {
            fraisTransportForm.reset();
            setVisibleFraisTransport(false);
            toast.current?.show({severity:'success', summary: 'Frais ajouté', detail:'Frais de transport enregistré', life: 3000});
        },
    });
};

const handleAutresFrais = (e) => {
    e.preventDefault();
    autresFraisForm.post(route('frais.autres.store'), {
        onSuccess: () => {
            autresFraisForm.reset();
            setVisibleAutresFrais(false);
            toast.current?.show({severity:'success', summary: 'Frais ajouté', detail:'Autres frais enregistrés', life: 3000});
        },
    });
};

    // Form pour ajouter un produit
    const { data, setData, post, reset, errors } = useForm({
        nom: '',
        reference: '',
        description: '',
        prix_achat: '',
        prix_vente: '',
        quantite: '',
        stock_alerte: '5',
        frais_transport: '',
        frais_retour: '',
        autres_frais: '',
    });

    // Form pour vendre
    const venteForm = useForm({
        quantite: '',
        prix_vente: '',
        client: '',
        reference: '',
    });

    // Form pour ajouter du stock
    const ajoutForm = useForm({
        quantite: '',
        motif: '',
    });

    // Form pour ajuster le stock
    const ajustementForm = useForm({
        nouvelle_quantite: '',
        motif: '',
    });

    // Form pour retour
    const retourForm = useForm({
        quantite: '',
        motif: '',
    });

    // Form pour éditer
    const editForm = useForm({
        nom: '',
        reference: '',
        description: '',
        prix_achat: '',
        prix_vente: '',
        stock_alerte: '',
       
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('produits.store'), {
            onSuccess: () => {
                reset();
                setVisible(false);
                toast.current?.show({severity:'success', summary: 'Succès', detail:'Produit ajouté avec succès', life: 3000});
            },
        });
    };

    const handleVente = (e) => {
        e.preventDefault();
        venteForm.post(route('stock.vendre', produitSelectionne.id), {
            onSuccess: () => {
                venteForm.reset();
                setVisibleVente(false);
                setProduitSelectionne(null);
                toast.current?.show({severity:'success', summary: 'Vente enregistrée', detail:'Stock mis à jour', life: 3000});
            },
            onError: () => {
                toast.current?.show({severity:'error', summary: 'Erreur', detail:'Stock insuffisant', life: 3000});
            }
        });
    };

    const handleAjout = (e) => {
        e.preventDefault();
        ajoutForm.post(route('stock.ajouter', produitSelectionne.id), {
            onSuccess: () => {
                ajoutForm.reset();
                setVisibleAjout(false);
                setProduitSelectionne(null);
                toast.current?.show({severity:'success', summary: 'Stock ajouté', detail:'Quantité mise à jour', life: 3000});
            },
        });
    };

    const handleAjustement = (e) => {
        e.preventDefault();
        ajustementForm.post(route('stock.ajuster', produitSelectionne.id), {
            onSuccess: () => {
                ajustementForm.reset();
                setVisibleAjustement(false);
                setProduitSelectionne(null);
                toast.current?.show({severity:'success', summary: 'Stock ajusté', detail:'Ajustement effectué', life: 3000});
            },
        });
    };

    const handleRetour = (e) => {
        e.preventDefault();
        retourForm.post(route('stock.retour', produitSelectionne.id), {
            onSuccess: () => {
                retourForm.reset();
                setVisibleRetour(false);
                setProduitSelectionne(null);
                toast.current?.show({severity:'success', summary: 'Retour enregistré', detail:'Stock mis à jour', life: 3000});
            },
        });
    };

    const handleEdit = (e) => {
        e.preventDefault();
        editForm.put(route('produits.update', produitSelectionne.id), {
            onSuccess: () => {
                editForm.reset();
                setVisibleEdit(false);
                setProduitSelectionne(null);
                toast.current?.show({severity:'success', summary: 'Produit modifié', detail:'Modifications enregistrées', life: 3000});
            },
        });
    };

    const handleDelete = (produit) => {
        confirmDialog({
            message: `Êtes-vous sûr de vouloir supprimer "${produit.nom}" ?`,
            header: 'Confirmation',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Oui',
            rejectLabel: 'Non',
            accept: () => {
                router.delete(route('produits.destroy', produit.id), {
                    onSuccess: () => {
                        toast.current?.show({severity:'success', summary: 'Supprimé', detail:'Produit supprimé', life: 3000});
                    }
                });
            }
        });
    };

    const openVente = (produit) => {
        setProduitSelectionne(produit);
        venteForm.setData({ quantite: '', prix_vente: produit.prix_vente, client: '', reference: '' });
        setVisibleVente(true);
    };

    const openAjout = (produit) => {
        setProduitSelectionne(produit);
        ajoutForm.reset();
        setVisibleAjout(true);
    };

    const openAjustement = (produit) => {
        setProduitSelectionne(produit);
        ajustementForm.setData({ nouvelle_quantite: produit.quantite, motif: '' });
        setVisibleAjustement(true);
    };

    const openRetour = (produit) => {
        setProduitSelectionne(produit);
        retourForm.reset();
        setVisibleRetour(true);
    };

    const openEdit = (produit) => {
        setProduitSelectionne(produit);
        editForm.setData({
            nom: produit.nom,
            reference: produit.reference,
            description: produit.description || '',
            prix_achat: produit.prix_achat,
            prix_vente: produit.prix_vente,
            stock_alerte: produit.stock_alerte || 5,
            
        });
        setVisibleEdit(true);
    };

    const openHistorique = (produit) => {
        try {
            console.log('Ouverture historique pour produit:', produit.id);
            router.visit(route('stock.historique', produit.id));
        } catch (error) {
            console.error('Erreur lors de l\'ouverture de l\'historique:', error);
            toast.current?.show({
                severity: 'error', 
                summary: 'Erreur', 
                detail: 'Impossible d\'ouvrir l\'historique', 
                life: 3000
            });
        }
    };

// Form pour frais de transport
const fraisTransportForm = useForm({
    montant: '',
    description: '',
});

// Form pour autres frais
const autresFraisForm = useForm({
    montant: '',
    description: '',
});
    // Templates
    const priceBodyTemplate = (rowData, field) => {
        return `${parseFloat(rowData[field] || 0).toFixed(2)} DA`;
    };

    const fraisTotalBodyTemplate = (rowData) => {
        const total = parseFloat(rowData.frais_transport || 0) + 
                     parseFloat(rowData.frais_retour || 0) + 
                     parseFloat(rowData.autres_frais || 0);
        return `${total.toFixed(2)} DA`;
    };

 const beneficeBodyTemplate = (rowData) => {
    const benefice = parseFloat(rowData.benefice_total || 0);
    return (
        <span className={`font-semibold ${benefice >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {benefice.toFixed(2)} DA
        </span>
    );
};
    const quantiteBodyTemplate = (rowData) => {
        const stockBas = rowData.stock_bas;
        return (
            <div className="flex align-items-center gap-2">
                <span className="font-semibold">{rowData.quantite}</span>
                {stockBas && <Badge value="Stock bas" severity="danger" />}
            </div>
        );
    };

    const actionsBodyTemplate = (rowData) => {
        return (
            <div className="flex gap-2">
                 
                <Button 
                    icon="pi pi-shopping-cart" 
                    rounded 
                    text 
                    severity="success"
                    tooltip="Vendre"
                    tooltipOptions={{position: 'top'}}
                    onClick={() => openVente(rowData)}
                />
                <Button 
                    icon="pi pi-plus" 
                    rounded 
                    text 
                    severity="info"
                    tooltip="Ajouter stock"
                    tooltipOptions={{position: 'top'}}
                    onClick={() => openAjout(rowData)}
                />
                <Button 
                    icon="pi pi-refresh" 
                    rounded 
                    text 
                    severity="warning"
                    tooltip="Ajuster"
                    tooltipOptions={{position: 'top'}}
                    onClick={() => openAjustement(rowData)}
                />
                <Button 
                    icon="pi pi-replay" 
                    rounded 
                    text 
                    severity="help"
                    tooltip="Retour"
                    tooltipOptions={{position: 'top'}}
                    onClick={() => openRetour(rowData)}
                />
                <Button 
                    icon="pi pi-history" 
                    rounded 
                    text
                    tooltip="Historique"
                    tooltipOptions={{position: 'top'}}
                    onClick={() => openHistorique(rowData)}
                />
                <Button 
                    icon="pi pi-pencil" 
                    rounded 
                    text 
                    severity="warning"
                    tooltip="Modifier"
                    tooltipOptions={{position: 'top'}}
                    onClick={() => openEdit(rowData)}
                />
                <Button 
                    icon="pi pi-trash" 
                    rounded 
                    text 
                    severity="danger"
                    tooltip="Supprimer"
                    tooltipOptions={{position: 'top'}}
                    onClick={() => handleDelete(rowData)}
                />
            </div>
        );
    };

    // Statistiques
    const totalProduits = produits.length;
    const quantiteTotal = produits.reduce((sum, p) => sum + parseInt(p.quantite || 0), 0);

    return (
        <Layout>
            <Toast ref={toast} />
            <ConfirmDialog />
            
            <div className="grid">
                {/* Cartes statistiques */}
                <div className="col-12 lg:col-6 xl:col-3">
                    <div className="card mb-0">
                        <div className="flex justify-content-between mb-3">
                            <div>
                                <span className="block text-500 font-medium mb-3">Total Produits</span>
                                <div className="text-900 font-medium text-xl">{totalProduits}</div>


                            </div>
                            <div className="flex align-items-center justify-content-center bg-blue-100 border-round" style={{width: '2.5rem', height: '2.5rem'}}>
                                <i className="pi pi-shopping-cart text-blue-500 text-xl"></i>
                                
                            </div>
                        </div>
                            <span className="text-green-500 font-medium">Nombre des produit</span>

                        <span className="text-500 font-medium">
                            {statistiques?.produits_stock_bas > 0 && (
                                <Tag severity="danger" value={`${statistiques.produits_stock_bas} en stock bas`} />
                            )}
                        </span>
                    </div>
                </div>

                <div className="col-12 lg:col-6 xl:col-3">
                    <div className="card mb-0">
                        <div className="flex justify-content-between mb-3">
                            <div>
                                <span className="block text-500 font-medium mb-3">Bénéfice Total</span>
<div className="text-900 font-medium text-xl">
    {produits.reduce((sum, p) => sum + parseFloat(p.benefice_total || 0), 0).toFixed(2)} DA
</div>                            </div>
                            <div className="flex align-items-center justify-content-center bg-orange-100 border-round" style={{width: '2.5rem', height: '2.5rem'}}>
                                <i className="pi pi-dollar text-orange-500 text-xl"></i>
                            </div>
                        </div>
                        <span className="text-green-500 font-medium">Revenu net</span>
                    </div>
                </div>

                <div className="col-12 lg:col-6 xl:col-3">
                    <div className="card mb-0">
                        <div className="flex justify-content-between mb-3">
                            <div>
                                <span className="block text-500 font-medium mb-3">Ventes Aujourd'hui</span>
                                <div className="text-900 font-medium text-xl">{statistiques?.ventes_aujourdhui || 0}</div>
                            </div>
                            <div className="flex align-items-center justify-content-center bg-cyan-100 border-round" style={{width: '2.5rem', height: '2.5rem'}}>
                                <i className="pi pi-shopping-bag text-cyan-500 text-xl"></i>
                            </div>
                        </div>
                        <span className="text-green-500 font-medium">Unités vendues</span>
                    </div>
                </div>

               <div className="col-12 lg:col-6 xl:col-3">
    <div className="card mb-0">
        <div className="flex justify-content-between mb-3">
            <div>
                <span className="block text-500 font-medium mb-3">Capital Investi</span>
                <div className="text-900 font-medium text-xl">
                    {(statistiques?.capital_investi || 0).toFixed(2)} DA
                </div>
            </div>
            <div className="flex align-items-center justify-content-center bg-purple-100 border-round" style={{width: '2.5rem', height: '2.5rem'}}>
                <i className="pi pi-wallet text-purple-500 text-xl"></i>
            </div>
        </div>
        <span className="text-purple-500 font-medium">Valeur stock actuel</span>
    </div>
</div>

                {/* Table des produits */}
                <div className="col-12">
                    <div className="card">
                        <div className="flex justify-content-between align-items-center mb-4">
                            <h5 className="m-0">Gestion des Produits et Stock</h5>
                            <div className="flex gap-2">
    <Button 
        label="Frais Transport" 
        icon="pi pi-truck" 
        onClick={() => setVisibleFraisTransport(true)}
        className="p-button-outlined p-button-info"
    />
    <Button 
        label="Autres Frais" 
        icon="pi pi-wallet" 
        onClick={() => setVisibleAutresFrais(true)}
        className="p-button-outlined p-button-warning"
    />
    <Button 
        label="Historique Frais" 
        icon="pi pi-list" 
        onClick={() => router.visit(route('frais.historique'))}
        className="p-button-outlined"
    />
    <Button 
        label="Historique complet" 
        icon="pi pi-history" 
        onClick={() => router.visit(route('stock.historiques'))}
        className="p-button-outlined"
    />
    <Button 
        label="Ajouter Produit" 
        icon="pi pi-plus" 
        onClick={() => setVisible(true)}
        className="p-button-success"
    />
</div>
                        </div>

                        <DataTable 
                            value={produits} 
                            paginator 
                            rows={rows}
                            first={first}
                            onPage={(e) => {
                                setFirst(e.first);
                                setRows(e.rows);
                            }}
                            rowsPerPageOptions={[5, 10, 25, 50]}
                            tableStyle={{ minWidth: '50rem' }}
                            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                            currentPageReportTemplate="Affichage de {first} à {last} sur {totalRecords} produits"
                            rowClassName={(data) => data.stock_bas ? 'bg-red-50' : ''}
                        >
                            <Column field="nom" header="Nom" sortable style={{ width: '12%' }}></Column>
                            <Column field="reference" header="Référence" sortable style={{ width: '10%' }}></Column>
                            <Column 
                                field="prix_achat" 
                                header="Prix Achat" 
                                body={(rowData) => priceBodyTemplate(rowData, 'prix_achat')}
                                sortable 
                                style={{ width: '10%' }}
                            ></Column>
                            <Column 
                                field="prix_vente" 
                                header="Prix Vente" 
                                body={(rowData) => priceBodyTemplate(rowData, 'prix_vente')}
                                sortable 
                                style={{ width: '10%' }}
                            ></Column>
                            <Column 
                                field="quantite" 
                                header="Stock" 
                                body={quantiteBodyTemplate}
                                sortable 
                                style={{ width: '10%' }}
                            ></Column>
                            <Column 
                                header="Frais Totaux" 
                                body={fraisTotalBodyTemplate}
                                style={{ width: '10%' }}
                            ></Column>
                          <Column 
    field="benefice_total"
    header="Bénéfice Réel" 
    body={beneficeBodyTemplate}
    sortable 
    style={{ width: '10%' }}
></Column>


                              <Column
          header="Ticket"
          body={ticketBodyTemplate}
          style={{ width: '8rem', textAlign: 'center' }}
        />

                            <Column 
                                header="Actions" 
                                body={actionsBodyTemplate}
                                style={{ width: '18%' }}
                            ></Column>
                        </DataTable>
                    </div>
                </div>
            </div>

            {/* Dialog Ajouter produit */}
            <Dialog 
                header="Ajouter un nouveau produit" 
                visible={visible} 
                style={{ width: '50vw' }} 
                onHide={() => setVisible(false)}
                breakpoints={{ '960px': '75vw', '641px': '90vw' }}
            >
                <form onSubmit={submit} className="p-fluid">
                    <div className="grid">
                        <div className="col-12 md:col-6">
                            <div className="field">
                                <label htmlFor="nom" className="font-medium">Nom *</label>
                                <InputText 
                                    id="nom"
                                    value={data.nom} 
                                    onChange={e => setData('nom', e.target.value)}
                                    className={errors.nom ? 'p-invalid' : ''}
                                />
                                {errors.nom && <small className="p-error">{errors.nom}</small>}
                            </div>
                        </div>

                        <div className="col-12 md:col-6">
                            <div className="field">
                                <label htmlFor="reference" className="font-medium">Référence *</label>
                                <InputText 
                                    id="reference"
                                    value={data.reference} 
                                    onChange={e => setData('reference', e.target.value)}
                                    className={errors.reference ? 'p-invalid' : ''}
                                />
                                {errors.reference && <small className="p-error">{errors.reference}</small>}
                            </div>
                        </div>

                        <div className="col-12">
                            <div className="field">
                                <label htmlFor="description" className="font-medium">Description</label>
                                <InputTextarea 
                                    id="description"
                                    value={data.description} 
                                    onChange={e => setData('description', e.target.value)}
                                    rows={3}
                                />
                            </div>
                        </div>

                        <div className="col-12 md:col-4">
                            <div className="field">
                                <label htmlFor="prix_achat" className="font-medium">Prix d'achat (DA) *</label>
                                <InputText 
                                    id="prix_achat"
                                    type="number"
                                    step="0.01"
                                    value={data.prix_achat} 
                                    onChange={e => setData('prix_achat', e.target.value)}
                                    className={errors.prix_achat ? 'p-invalid' : ''}
                                />
                                {errors.prix_achat && <small className="p-error">{errors.prix_achat}</small>}
                            </div>
                        </div>

                        <div className="col-12 md:col-4">
                            <div className="field">
                                <label htmlFor="prix_vente" className="font-medium">Prix de vente (DA) *</label>
                                <InputText 
                                    id="prix_vente"
                                    type="number"
                                    step="0.01"
                                    value={data.prix_vente} 
                                    onChange={e => setData('prix_vente', e.target.value)}
                                    className={errors.prix_vente ? 'p-invalid' : ''}
                                />
                                {errors.prix_vente && <small className="p-error">{errors.prix_vente}</small>}
                            </div>
                        </div>

                        <div className="col-12 md:col-4">
                            <div className="field">
                                <label htmlFor="quantite" className="font-medium">Quantité initiale *</label>
                                <InputText 
                                    id="quantite"
                                    type="number"
                                    value={data.quantite} 
                                    onChange={e => setData('quantite', e.target.value)}
                                    className={errors.quantite ? 'p-invalid' : ''}
                                />
                                {errors.quantite && <small className="p-error">{errors.quantite}</small>}
                            </div>
                        </div>

                        <div className="col-12 md:col-3">
                            <div className="field">
                                <label htmlFor="stock_alerte" className="font-medium">Alerte stock bas</label>
                                <InputText 
                                    id="stock_alerte"
                                    type="number"
                                    value={data.stock_alerte} 
                                    onChange={e => setData('stock_alerte', e.target.value)}
                                />
                            </div>
                        </div>


                        


                        <div className="col-12">
                            <div className="flex justify-content-end gap-2">
                                <Button 
                                    label="Annuler" 
                                    icon="pi pi-times" 
                                    onClick={() => setVisible(false)} 
                                    className="p-button-text"
                                    type="button"
                                />
                                <Button 
                                    label="Enregistrer" 
                                    icon="pi pi-check" 
                                    type="submit"
                                    className="p-button-success"
                                />
                            </div>
                        </div>
                    </div>
                </form>
            </Dialog>
{/* Dialog Frais Transport */}
<Dialog 
    header="Ajouter Frais de Transport"
    visible={visibleFraisTransport} 
    style={{ width: '30vw' }} 
    onHide={() => setVisibleFraisTransport(false)}
    breakpoints={{ '960px': '50vw', '641px': '90vw' }}
>
    <form onSubmit={handleFraisTransport} className="p-fluid">
        <div className="field">
            <label htmlFor="montant_transport" className="font-medium">Montant (DA) *</label>
            <InputText 
                id="montant_transport"
                type="number"
                step="0.01"
                value={fraisTransportForm.data.montant} 
                onChange={e => fraisTransportForm.setData('montant', e.target.value)}
                className={fraisTransportForm.errors.montant ? 'p-invalid' : ''}
            />
            {fraisTransportForm.errors.montant && <small className="p-error">{fraisTransportForm.errors.montant}</small>}
        </div>

        <div className="field">
            <label htmlFor="description_transport" className="font-medium">Description *</label>
            <InputTextarea 
                id="description_transport"
                value={fraisTransportForm.data.description} 
                onChange={e => fraisTransportForm.setData('description', e.target.value)}
                rows={3}
                placeholder="Ex: Livraison commande, Expédition..."
                className={fraisTransportForm.errors.description ? 'p-invalid' : ''}
            />
            {fraisTransportForm.errors.description && <small className="p-error">{fraisTransportForm.errors.description}</small>}
        </div>

        <div className="flex justify-content-end gap-2 mt-4">
            <Button 
                label="Annuler" 
                icon="pi pi-times" 
                onClick={() => setVisibleFraisTransport(false)} 
                className="p-button-text"
                type="button"
            />
            <Button 
                label="Enregistrer" 
                icon="pi pi-check" 
                type="submit"
                className="p-button-info"
            />
        </div>
    </form>
</Dialog>

{/* Dialog Autres Frais */}
<Dialog 
    header="Ajouter Autres Frais"
    visible={visibleAutresFrais} 
    style={{ width: '30vw' }} 
    onHide={() => setVisibleAutresFrais(false)}
    breakpoints={{ '960px': '50vw', '641px': '90vw' }}
>
    <form onSubmit={handleAutresFrais} className="p-fluid">
        <div className="field">
            <label htmlFor="montant_autres" className="font-medium">Montant (DA) *</label>
            <InputText 
                id="montant_autres"
                type="number"
                step="0.01"
                value={autresFraisForm.data.montant} 
                onChange={e => autresFraisForm.setData('montant', e.target.value)}
                className={autresFraisForm.errors.montant ? 'p-invalid' : ''}
            />
            {autresFraisForm.errors.montant && <small className="p-error">{autresFraisForm.errors.montant}</small>}
        </div>

        <div className="field">
            <label htmlFor="description_autres" className="font-medium">Description *</label>
            <InputTextarea 
                id="description_autres"
                value={autresFraisForm.data.description} 
                onChange={e => autresFraisForm.setData('description', e.target.value)}
                rows={3}
                placeholder="Ex: Maintenance, Réparation, Publicité..."
                className={autresFraisForm.errors.description ? 'p-invalid' : ''}
            />
            {autresFraisForm.errors.description && <small className="p-error">{autresFraisForm.errors.description}</small>}
        </div>

        <div className="flex justify-content-end gap-2 mt-4">
            <Button 
                label="Annuler" 
                icon="pi pi-times" 
                onClick={() => setVisibleAutresFrais(false)} 
                className="p-button-text"
                type="button"
            />
            <Button 
                label="Enregistrer" 
                icon="pi pi-check" 
                type="submit"
                className="p-button-warning"
            />
        </div>
    </form>
</Dialog>
            {/* Dialog Vente */}
            <Dialog 
                header={`Vendre - ${produitSelectionne?.nom}`}
                visible={visibleVente} 
                style={{ width: '30vw' }} 
                onHide={() => setVisibleVente(false)}
                breakpoints={{ '960px': '50vw', '641px': '90vw' }}
            >
                <form onSubmit={handleVente} className="p-fluid">
                    <div className="field">
                        <label className="font-medium">Stock disponible</label>
                        <div className="text-2xl font-bold text-primary">{produitSelectionne?.quantite}</div>
                    </div>

                    <div className="field">
                        <label htmlFor="quantite_vente" className="font-medium">Quantité à vendre *</label>
                        <InputText 
                            id="quantite_vente"
                            type="number"
                            min="1"
                            max={produitSelectionne?.quantite}
                            value={venteForm.data.quantite} 
                            onChange={e => venteForm.setData('quantite', e.target.value)}
                            className={venteForm.errors.quantite ? 'p-invalid' : ''}
                        />
                        {venteForm.errors.quantite && <small className="p-error">{venteForm.errors.quantite}</small>}
                    </div>

                    <div className="field">
                        <label htmlFor="prix_vente_modal" className="font-medium">Prix de vente unitaire (DA)</label>
                        <InputText 
                            id="prix_vente_modal"
                            type="number"
                            step="0.01"
                            value={venteForm.data.prix_vente} 
                            onChange={e => venteForm.setData('prix_vente', e.target.value)}
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="client" className="font-medium">Client</label>
                        <InputText 
                            id="client"
                            value={venteForm.data.client} 
                            onChange={e => venteForm.setData('client', e.target.value)}
                            placeholder="Nom du client (optionnel)"
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="reference_vente" className="font-medium">Référence vente</label>
                        <InputText 
                            id="reference_vente"
                            value={venteForm.data.reference} 
                            onChange={e => venteForm.setData('reference', e.target.value)}
                            placeholder="N° facture ou bon (optionnel)"
                        />
                    </div>

                    {venteForm.data.quantite && venteForm.data.prix_vente && (
                        <div className="field">
                            <label className="font-medium">Montant total</label>
                            <div className="text-2xl font-bold text-green-600">
                                {(parseFloat(venteForm.data.quantite) * parseFloat(venteForm.data.prix_vente)).toFixed(2)} DA
                            </div>
                        </div>
                    )}

                    <div className="flex justify-content-end gap-2 mt-4">
                        <Button 
                            label="Annuler" 
                            icon="pi pi-times" 
                            onClick={() => setVisibleVente(false)} 
                            className="p-button-text"
                            type="button"
                        />
                        <Button 
                            label="Vendre" 
                            icon="pi pi-check" 
                            type="submit"
                            className="p-button-success"
                        />
                    </div>
                </form>
            </Dialog>

            {/* Dialog Ajouter Stock */}
            <Dialog 
                header={`Ajouter du stock - ${produitSelectionne?.nom}`}
                visible={visibleAjout} 
                style={{ width: '30vw' }} 
                onHide={() => setVisibleAjout(false)}
                breakpoints={{ '960px': '50vw', '641px': '90vw' }}
            >
                <form onSubmit={handleAjout} className="p-fluid">
                    <div className="field">
                        <label className="font-medium">Stock actuel</label>
                        <div className="text-2xl font-bold text-primary">{produitSelectionne?.quantite}</div>
                    </div>

                    <div className="field">
                        <label htmlFor="quantite_ajout" className="font-medium">Quantité à ajouter *</label>
                        <InputText 
                            id="quantite_ajout"
                            type="number"
                            min="1"
                            value={ajoutForm.data.quantite} 
                            onChange={e => ajoutForm.setData('quantite', e.target.value)}
                            className={ajoutForm.errors.quantite ? 'p-invalid' : ''}
                        />
                        {ajoutForm.errors.quantite && <small className="p-error">{ajoutForm.errors.quantite}</small>}
                    </div>

                    <div className="field">
                        <label htmlFor="motif_ajout" className="font-medium">Motif</label>
                        <InputTextarea 
                            id="motif_ajout"
                            value={ajoutForm.data.motif} 
                            onChange={e => ajoutForm.setData('motif', e.target.value)}
                            rows={3}
                            placeholder="Réception commande, arrivage..."
                        />
                    </div>

                    {ajoutForm.data.quantite && (
                        <div className="field">
                            <label className="font-medium">Nouveau stock</label>
                            <div className="text-2xl font-bold text-green-600">
                                {parseInt(produitSelectionne?.quantite || 0) + parseInt(ajoutForm.data.quantite)}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-content-end gap-2 mt-4">
                        <Button 
                            label="Annuler" 
                            icon="pi pi-times" 
                            onClick={() => setVisibleAjout(false)} 
                            className="p-button-text"
                            type="button"
                        />
                        <Button 
                            label="Ajouter" 
                            icon="pi pi-check" 
                            type="submit"
                            className="p-button-info"
                        />
                    </div>
                </form>
            </Dialog>

            {/* Dialog Ajuster Stock */}
            <Dialog 
                header={`Ajuster le stock - ${produitSelectionne?.nom}`}
                visible={visibleAjustement} 
                style={{ width: '30vw' }} 
                onHide={() => setVisibleAjustement(false)}
                breakpoints={{ '960px': '50vw', '641px': '90vw' }}
            >
                <form onSubmit={handleAjustement} className="p-fluid">
                    <div className="field">
                        <label className="font-medium">Stock actuel</label>
                        <div className="text-2xl font-bold text-primary">{produitSelectionne?.quantite}</div>
                    </div>

                    <div className="field">
                        <label htmlFor="nouvelle_quantite" className="font-medium">Nouvelle quantité *</label>
                        <InputText 
                            id="nouvelle_quantite"
                            type="number"
                            min="0"
                            value={ajustementForm.data.nouvelle_quantite} 
                            onChange={e => ajustementForm.setData('nouvelle_quantite', e.target.value)}
                            className={ajustementForm.errors.nouvelle_quantite ? 'p-invalid' : ''}
                        />
                        {ajustementForm.errors.nouvelle_quantite && <small className="p-error">{ajustementForm.errors.nouvelle_quantite}</small>}
                    </div>

                    <div className="field">
                        <label htmlFor="motif_ajustement" className="font-medium">Motif *</label>
                        <InputTextarea 
                            id="motif_ajustement"
                            value={ajustementForm.data.motif} 
                            onChange={e => ajustementForm.setData('motif', e.target.value)}
                            rows={3}
                            placeholder="Inventaire, correction, casse..."
                            className={ajustementForm.errors.motif ? 'p-invalid' : ''}
                        />
                        {ajustementForm.errors.motif && <small className="p-error">{ajustementForm.errors.motif}</small>}
                    </div>

                    {ajustementForm.data.nouvelle_quantite && (
                        <div className="field">
                            <label className="font-medium">Différence</label>
                            <div className={`text-2xl font-bold ${
                                parseInt(ajustementForm.data.nouvelle_quantite) - parseInt(produitSelectionne?.quantite || 0) >= 0 
                                ? 'text-green-600' 
                                : 'text-red-600'
                            }`}>
                                {parseInt(ajustementForm.data.nouvelle_quantite) - parseInt(produitSelectionne?.quantite || 0) >= 0 ? '+' : ''}
                                {parseInt(ajustementForm.data.nouvelle_quantite) - parseInt(produitSelectionne?.quantite || 0)}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-content-end gap-2 mt-4">
                        <Button 
                            label="Annuler" 
                            icon="pi pi-times" 
                            onClick={() => setVisibleAjustement(false)} 
                            className="p-button-text"
                            type="button"
                        />
                        <Button 
                            label="Ajuster" 
                            icon="pi pi-check" 
                            type="submit"
                            className="p-button-warning"
                        />
                    </div>
                </form>
            </Dialog>

            {/* Dialog Retour */}
            <Dialog 
                header={`Retour produit - ${produitSelectionne?.nom}`}
                visible={visibleRetour} 
                style={{ width: '30vw' }} 
                onHide={() => setVisibleRetour(false)}
                breakpoints={{ '960px': '50vw', '641px': '90vw' }}
            >
                <form onSubmit={handleRetour} className="p-fluid">
                    <div className="field">
                        <label className="font-medium">Stock actuel</label>
                        <div className="text-2xl font-bold text-primary">{produitSelectionne?.quantite}</div>
                    </div>

                    <div className="field">
                        <label htmlFor="quantite_retour" className="font-medium">Quantité retournée *</label>
                        <InputText 
                            id="quantite_retour"
                            type="number"
                            min="1"
                            value={retourForm.data.quantite} 
                            onChange={e => retourForm.setData('quantite', e.target.value)}
                            className={retourForm.errors.quantite ? 'p-invalid' : ''}
                        />
                        {retourForm.errors.quantite && <small className="p-error">{retourForm.errors.quantite}</small>}
                    </div>

                    <div className="field">
                        <label htmlFor="motif_retour" className="font-medium">Motif du retour</label>
                        <InputTextarea 
                            id="motif_retour"
                            value={retourForm.data.motif} 
                            onChange={e => retourForm.setData('motif', e.target.value)}
                            rows={3}
                            placeholder="Retour client, défectueux..."
                        />
                    </div>

                    {retourForm.data.quantite && (
                        <div className="field">
                            <label className="font-medium">Nouveau stock</label>
                            <div className="text-2xl font-bold text-green-600">
                                {parseInt(produitSelectionne?.quantite || 0) + parseInt(retourForm.data.quantite)}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-content-end gap-2 mt-4">
                        <Button 
                            label="Annuler" 
                            icon="pi pi-times" 
                            onClick={() => setVisibleRetour(false)} 
                            className="p-button-text"
                            type="button"
                        />
                        <Button 
                            label="Enregistrer" 
                            icon="pi pi-check" 
                            type="submit"
                            className="p-button-help"
                        />
                    </div>
                </form>
            </Dialog>

            {/* Dialog Éditer Produit */}
            <Dialog 
                header={`Modifier - ${produitSelectionne?.nom}`}
                visible={visibleEdit} 
                style={{ width: '50vw' }} 
                onHide={() => setVisibleEdit(false)}
                breakpoints={{ '960px': '75vw', '641px': '90vw' }}
            >
                <form onSubmit={handleEdit} className="p-fluid">
                    <div className="grid">
                        <div className="col-12 md:col-6">
                            <div className="field">
                                <label htmlFor="nom_edit" className="font-medium">Nom *</label>
                                <InputText 
                                    id="nom_edit"
                                    value={editForm.data.nom} 
                                    onChange={e => editForm.setData('nom', e.target.value)}
                                    className={editForm.errors.nom ? 'p-invalid' : ''}
                                />
                                {editForm.errors.nom && <small className="p-error">{editForm.errors.nom}</small>}
                            </div>
                        </div>

                        <div className="col-12 md:col-6">
                            <div className="field">
                                <label htmlFor="reference_edit" className="font-medium">Référence *</label>
                                <InputText 
                                    id="reference_edit"
                                    value={editForm.data.reference} 
                                    onChange={e => editForm.setData('reference', e.target.value)}
                                    className={editForm.errors.reference ? 'p-invalid' : ''}
                                />
                                {editForm.errors.reference && <small className="p-error">{editForm.errors.reference}</small>}
                            </div>
                        </div>

                        <div className="col-12">
                            <div className="field">
                                <label htmlFor="description_edit" className="font-medium">Description</label>
                                <InputTextarea 
                                    id="description_edit"
                                    value={editForm.data.description} 
                                    onChange={e => editForm.setData('description', e.target.value)}
                                    rows={3}
                                />
                            </div>
                        </div>

                        <div className="col-12 md:col-4">
                            <div className="field">
                                <label htmlFor="prix_achat_edit" className="font-medium">Prix d'achat (DA) *</label>
                                <InputText 
                                    id="prix_achat_edit"
                                    type="number"
                                    step="0.01"
                                    value={editForm.data.prix_achat} 
                                    onChange={e => editForm.setData('prix_achat', e.target.value)}
                                    className={editForm.errors.prix_achat ? 'p-invalid' : ''}
                                />
                                {editForm.errors.prix_achat && <small className="p-error">{editForm.errors.prix_achat}</small>}
                            </div>
                        </div>

                        <div className="col-12 md:col-4">
                            <div className="field">
                                <label htmlFor="prix_vente_edit" className="font-medium">Prix de vente (DA) *</label>
                                <InputText 
                                    id="prix_vente_edit"
                                    type="number"
                                    step="0.01"
                                    value={editForm.data.prix_vente} 
                                    onChange={e => editForm.setData('prix_vente', e.target.value)}
                                    className={editForm.errors.prix_vente ? 'p-invalid' : ''}
                                />
                                {editForm.errors.prix_vente && <small className="p-error">{editForm.errors.prix_vente}</small>}
                            </div>
                        </div>

                        <div className="col-12 md:col-4">
                            <div className="field">
                                <label htmlFor="stock_alerte_edit" className="font-medium">Alerte stock bas</label>
                                <InputText 
                                    id="stock_alerte_edit"
                                    type="number"
                                    value={editForm.data.stock_alerte} 
                                    onChange={e => editForm.setData('stock_alerte', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="col-12 md:col-4">
                            <div className="field">
                              
                            </div>
                        </div>

                        


                        <div className="col-12">
                            <div className="flex justify-content-end gap-2">
                                <Button 
                                    label="Annuler" 
                                    icon="pi pi-times" 
                                    onClick={() => setVisibleEdit(false)} 
                                    className="p-button-text"
                                    type="button"
                                />
                                <Button 
                                    label="Enregistrer" 
                                    icon="pi pi-check" 
                                    type="submit"
                                    className="p-button-warning"
                                />
                            </div>
                        </div>
                    </div>
                </form>
            </Dialog>
        </Layout>
    );
}