import { useEffect, useState } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import { Head, useForm, Link } from '@inertiajs/react';
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        return () => reset('password');
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Connexion - Boutique de Princesse" />

            <div className="min-h-screen flex align-items-center justify-content-center bg-pink-50 p-4">
                
                <div className="surface-card p-6 shadow-2 border-round w-full lg:w-5">
                    
                    {/* Logo et titre */}
                    <div className="text-center mb-5">
                        <img 
                            src="/images/logo/logo.jpg" 
                            alt="Boutique de Princesse" 
                            className="mb-4 mx-auto border-circle"
                            style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                        />
                        <div className="text-900 text-3xl font-bold mb-2">Boutique de Princesse</div>
                        <span className="text-600 font-medium">Connectez-vous à votre compte</span>
                    </div>

                    {/* Message de statut */}
                    {status && (
                        <div className="mb-4 p-3 bg-green-100 border-round text-green-700 text-center">
                            {status}
                        </div>
                    )}

                    {/* Formulaire */}
                    <form onSubmit={submit}>
                        
                        {/* Champ Email */}
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-900 font-medium mb-2">
                                Adresse Email
                            </label>
                            <InputText
                                id="email"
                                type="email"
                                className="w-full p-inputtext-lg"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                autoComplete="email"
                            />
                            <InputError message={errors.email} className="mt-2" />
                        </div>

                        {/* Champ Mot de passe */}
                        <div className="mb-4">
                            <label htmlFor="password" className="block text-900 font-medium mb-2">
                                Mot de passe
                            </label>
                            <div className="p-inputgroup">
                                <InputText
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    className="w-full p-inputtext-lg"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    autoComplete="current-password"
                                />
                                <Button 
                                    type="button"
                                    icon={showPassword ? "pi pi-eye-slash" : "pi pi-eye"}
                                    className="p-button-secondary"
                                    onClick={() => setShowPassword(!showPassword)}
                                />
                            </div>
                            <InputError message={errors.password} className="mt-2" />
                        </div>

                    

                        {/* Bouton de connexion */}
                        <Button
                            type="submit"
                            label={processing ? "Connexion..." : "Se connecter"}
                            icon={processing ? "pi pi-spin pi-spinner" : "pi pi-sign-in"}
                            className="w-full p-button-lg p-button-pink"
                            disabled={processing}
                            style={{
                                background: 'linear-gradient(to right, #ec4899, #a855f7)',
                                border: 'none'
                            }}
                        />
                    </form>

                  

                    {/* Pied de page */}
                    <div className="text-center mt-5">
                        <span className="text-600 text-sm">
                            © 2025 Boutique de Princesse - Tous droits réservés
                        </span>
                    </div>

                </div>
            </div>
        </GuestLayout>
    );
}