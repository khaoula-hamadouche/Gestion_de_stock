import { useForm } from '@inertiajs/react';
import { useRef } from 'react';
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { Toast } from "primereact/toast";
import Layout from "@/Layouts/layout/layout.jsx";

const TYPES_LIVRAISON = [
    { label: '🏠 Domicile', value: '0' },
    { label: '🏬 Stopdesk', value: '1' },
];

const TYPES_COLIS = [
    { label: '📦 Normal', value: '0' },
    { label: '🔄 Échange', value: '1' },
];

export default function ColisForm() {
    const toast = useRef(null);

    const { data, setData, post, reset, errors, processing } = useForm({
        type_livraison: '0',
        type_colis: '0',
        confirmee: '',
        client: '',
        mobile_a: '',
        mobile_b: '',
        adresse: '',
        id_wilaya: '',
        commune: '',
        total: '',
        note: '',
        produit: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('colis.store'), {
            onSuccess: () => {
                reset();
                toast.current?.show({ severity: 'success', summary: 'Succès', detail: 'Colis créé avec succès', life: 3000 });
            },
            onError: () => {
                toast.current?.show({ severity: 'error', summary: 'Erreur', detail: 'Veuillez vérifier le formulaire', life: 3000 });
            },
        });
    };

    return (
        <Layout>
            <Toast ref={toast} />

            <div className="grid">
                <div className="col-12 md:col-10 lg:col-8 mx-auto">
                    <div className="card">
                        <div className="flex justify-content-between align-items-center mb-4">
                            <h5 className="m-0">Nouveau Colis</h5>
                        </div>

                        <form onSubmit={submit} className="p-fluid">
                            <div className="grid">
                                {/* Type de livraison / colis */}
                                <div className="col-12 md:col-6">
                                    <div className="field">
                                        <label htmlFor="type_livraison" className="font-medium">Type de livraison *</label>
                                        <Dropdown
                                            id="type_livraison"
                                            value={data.type_livraison}
                                            options={TYPES_LIVRAISON}
                                            onChange={e => setData('type_livraison', e.value)}
                                            className={errors.type_livraison ? 'p-invalid' : ''}
                                        />
                                        {errors.type_livraison && <small className="p-error">{errors.type_livraison}</small>}
                                    </div>
                                </div>

                                <div className="col-12 md:col-6">
                                    <div className="field">
                                        <label htmlFor="type_colis" className="font-medium">Type de colis *</label>
                                        <Dropdown
                                            id="type_colis"
                                            value={data.type_colis}
                                            options={TYPES_COLIS}
                                            onChange={e => setData('type_colis', e.value)}
                                            className={errors.type_colis ? 'p-invalid' : ''}
                                        />
                                        {errors.type_colis && <small className="p-error">{errors.type_colis}</small>}
                                    </div>
                                </div>

                                {/* Infos client */}
                                <div className="col-12">
                                    <div className="field">
                                        <label htmlFor="client" className="font-medium">Nom du client *</label>
                                        <InputText
                                            id="client"
                                            value={data.client}
                                            onChange={e => setData('client', e.target.value)}
                                            placeholder="Ex: Amina Bensalem"
                                            className={errors.client ? 'p-invalid' : ''}
                                        />
                                        {errors.client && <small className="p-error">{errors.client}</small>}
                                    </div>
                                </div>

                                <div className="col-12 md:col-6">
                                    <div className="field">
                                        <label htmlFor="mobile_a" className="font-medium">Mobile 1 *</label>
                                        <InputText
                                            id="mobile_a"
                                            value={data.mobile_a}
                                            onChange={e => setData('mobile_a', e.target.value)}
                                            placeholder="0555 00 00 00"
                                            className={errors.mobile_a ? 'p-invalid' : ''}
                                        />
                                        {errors.mobile_a && <small className="p-error">{errors.mobile_a}</small>}
                                    </div>
                                </div>

                                <div className="col-12 md:col-6">
                                    <div className="field">
                                        <label htmlFor="mobile_b" className="font-medium">Mobile 2 (optionnel)</label>
                                        <InputText
                                            id="mobile_b"
                                            value={data.mobile_b}
                                            onChange={e => setData('mobile_b', e.target.value)}
                                            placeholder="0555 00 00 00"
                                            className={errors.mobile_b ? 'p-invalid' : ''}
                                        />
                                        {errors.mobile_b && <small className="p-error">{errors.mobile_b}</small>}
                                    </div>
                                </div>

                                {/* Adresse */}
                                <div className="col-12">
                                    <div className="field">
                                        <label htmlFor="adresse" className="font-medium">Adresse *</label>
                                        <InputText
                                            id="adresse"
                                            value={data.adresse}
                                            onChange={e => setData('adresse', e.target.value)}
                                            placeholder="Rue, quartier..."
                                            className={errors.adresse ? 'p-invalid' : ''}
                                        />
                                        {errors.adresse && <small className="p-error">{errors.adresse}</small>}
                                    </div>
                                </div>

                                <div className="col-12 md:col-6">
                                    <div className="field">
                                        <label htmlFor="id_wilaya" className="font-medium">Numero Wilaya *</label>
                                        <InputText
                                            id="id_wilaya"
                                            value={data.id_wilaya}
                                            onChange={e => setData('id_wilaya', e.target.value)}
                                            placeholder="16"
                                            className={errors.id_wilaya ? 'p-invalid' : ''}
                                        />
                                        {errors.id_wilaya && <small className="p-error">{errors.id_wilaya}</small>}
                                    </div>
                                </div>

                                <div className="col-12 md:col-6">
                                    <div className="field">
                                        <label htmlFor="commune" className="font-medium">Commune *</label>
                                        <InputText
                                            id="commune"
                                            value={data.commune}
                                            onChange={e => setData('commune', e.target.value)}
                                            placeholder="Ex: Hydra"
                                            className={errors.commune ? 'p-invalid' : ''}
                                        />
                                        {errors.commune && <small className="p-error">{errors.commune}</small>}
                                    </div>
                                </div>

                                {/* Produit & total */}
                                <div className="col-12 md:col-12">
                                    <div className="field">
                                        <label htmlFor="produit" className="font-medium">Produit *</label>
                                        <InputText
                                            id="produit"
                                            value={data.produit}
                                            onChange={e => setData('produit', e.target.value)}
                                            placeholder="Ex: Robe rose taille M"
                                            className={errors.produit ? 'p-invalid' : ''}
                                        />
                                        {errors.produit && <small className="p-error">{errors.produit}</small>}
                                    </div>
                                </div>

                                <div className="col-12 md:col-12">
                                    <div className="field">
                                        <label htmlFor="total" className="font-medium">Total (DA) *</label>
                                        <InputNumber
                                            id="total"
                                            value={data.total === '' ? null : Number(data.total)}
                                            onValueChange={e => setData('total', e.value ?? '')}
                                            mode="decimal"
                                            minFractionDigits={0}
                                            maxFractionDigits={2}
                                            className={errors.total ? 'p-invalid' : ''}
                                        />
                                        {errors.total && <small className="p-error">{errors.total}</small>}
                                    </div>
                                </div>

                                {/* Note */}
                                <div className="col-12">
                                    <div className="field">
                                        <label htmlFor="note" className="font-medium">Note (optionnel)</label>
                                        <InputTextarea
                                            id="note"
                                            value={data.note}
                                            onChange={e => setData('note', e.target.value)}
                                            rows={3}
                                            placeholder="Instructions particulières..."
                                        />
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="flex justify-content-end gap-2">
                                        <Button
                                            label="Réinitialiser"
                                            icon="pi pi-times"
                                            onClick={() => reset()}
                                            className="p-button-text"
                                            type="button"
                                            disabled={processing}
                                        />
                                        <Button
                                            label={processing ? 'Envoi en cours...' : 'Envoyer le colis'}
                                            icon="pi pi-check"
                                            type="submit"
                                            className="p-button-success"
                                            loading={processing}
                                        />
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </Layout>
    );
}