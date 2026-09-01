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
            <Head title="Connexion - StockPro" />

            <div className="login-container">
                {/* Fond animé avec gradient */}
                <div className="login-background"></div>

                {/* Carte de connexion */}
                <div className="login-card">
                    
                    {/* Logo StockPro */}
                    <div className="login-header">
                        <div className="topbar-logo-split">
                            <span className="logo-part-blue">Stock</span>
                            <span className="logo-part-red">Pro</span>
                        </div>
                        <p className="login-subtitle">Gestion Professionnelle de Stock & Bénéfices</p>
                    </div>

                    {/* Message de statut */}
                    {status && (
                        <div className="status-message">
                            <i className="pi pi-check-circle"></i>
                            {status}
                        </div>
                    )}

                    {/* Formulaire */}
                    <form onSubmit={submit} className="login-form">
                        
                        {/* Champ Email */}
                        <div className="form-field">
                            <label htmlFor="email" className="form-label">
                                Adresse Email
                            </label>
                            <InputText
                                id="email"
                                type="email"
                                className="w-full"
                                placeholder="exemple@email.com"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                autoComplete="email"
                            />
                            <InputError message={errors.email} className="mt-2" />
                        </div>

                        {/* Champ Mot de passe */}
                        <div className="form-field">
                            <label htmlFor="password" className="form-label">
                                Mot de passe
                            </label>
                            <div className="p-inputgroup">
                                <InputText
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    className="w-full"
                                    placeholder="Entrez votre mot de passe"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    autoComplete="current-password"
                                />
                                <Button 
                                    type="button"
                                    icon={showPassword ? "pi pi-eye-slash" : "pi pi-eye"}
                                    className="p-button-text"
                                    onClick={() => setShowPassword(!showPassword)}
                                />
                            </div>
                            <InputError message={errors.password} className="mt-2" />
                        </div>

                        {/* Options */}
                        <div className="form-options">
                            <div className="flex align-items-center">
                                <Checkbox
                                    inputId="remember"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.checked)}
                                />
                                <label htmlFor="remember" className="ml-2 cursor-pointer">
                                    Se souvenir de moi
                                </label>
                            </div>
                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="forgot-password"
                                >
                                    Mot de passe oublié ?
                                </Link>
                            )}
                        </div>

                        {/* Bouton de connexion */}
                        <Button
                            type="submit"
                            label={processing ? "Connexion en cours..." : "Se connecter"}
                            icon={processing ? "pi pi-spin pi-spinner" : "pi pi-sign-in"}
                            className="login-button"
                            disabled={processing}
                        />
                    </form>

                    {/* Statistiques */}
                    <div className="login-stats">
                        <div className="stat-item">
                            <i className="pi pi-box"></i>
                            <span>Gestion Stock</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <i className="pi pi-chart-line"></i>
                            <span>Suivi Bénéfices</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <i className="pi pi-shield"></i>
                            <span>Sécurisé</span>
                        </div>
                    </div>

                    {/* Pied de page */}
                    <div className="login-footer">
                        <p>© 2025 StockPro - Tous droits réservés</p>
                    </div>
                </div>
            </div>

            <style jsx>{`
                /* Container principal */
                .login-container {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0;
                    position: relative;
                    overflow: hidden;
                }

                /* Fond animé avec gradient rose - PLEIN ÉCRAN */
                .login-background {
                    position: fixed;
                    inset: 0;
                    width: 100vw;
                    height: 100vh;
                    background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 25%, #f9a8d4 50%, #ec4899 75%, #be185d 100%);
                    background-size: 400% 400%;
                    z-index: 0;
                }

                @keyframes gradientShift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }

                .login-background::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: 
                        radial-gradient(circle at 20% 50%, rgba(236, 72, 153, 0.15) 0%, transparent 50%),
                        radial-gradient(circle at 80% 80%, rgba(190, 24, 93, 0.15) 0%, transparent 50%);
                    animation: pulse 8s ease-in-out infinite;
                }

                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }

                /* Carte de connexion */
                .login-card {
                    position: relative;
                    z-index: 1;
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(20px);
                    border-radius: 24px;
                    padding: 3rem;
                    width: 100%;
                    max-width: 480px;
                    margin: 2rem;
                    box-shadow: 
                        0 20px 60px rgba(236, 72, 153, 0.2),
                        0 0 0 1px rgba(255, 255, 255, 0.5);
                    animation: slideUp 0.6s ease;
                }

                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                /* En-tête avec logo */
                .login-header {
                    text-align: center;
                    margin-bottom: 2.5rem;
                }

                .topbar-logo-split {
                    display: inline-flex;
                    align-items: center;
                    font-family: 'Poppins', 'Inter', sans-serif;
                    font-weight: 900;
                    font-size: 2.5rem;
                    letter-spacing: -0.04em;
                    user-select: none;
                    position: relative;
                    white-space: nowrap;
                    margin-bottom: 0.5rem;
                    cursor: pointer;
                    transition: transform 0.2s ease;
                }

                .topbar-logo-split:hover {
                    transform: scale(1.05);
                }

                .logo-part-blue {
                    background: linear-gradient(135deg, #f9a8d4, #ec4899);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    position: relative;
                    padding-right: 3px;
                    transition: transform 0.3s ease;
                }

                .logo-part-blue::after {
                    content: '';
                    position: absolute;
                    right: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 3px;
                    height: 70%;
                    background: #be185d;
                    border-radius: 2px;
                }

                .logo-part-red {
                    background: linear-gradient(135deg, #ec4899, #9f1239);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    padding-left: 3px;
                    transition: transform 0.3s ease;
                }

                /* Animations hover pour le logo */
                .topbar-logo-split:hover .logo-part-blue {
                    animation: slideLeft 0.3s ease;
                }

                .topbar-logo-split:hover .logo-part-red {
                    animation: slideRight 0.3s ease;
                }

                @keyframes slideLeft {
                    50% { transform: translateX(-5px); }
                }

                @keyframes slideRight {
                    50% { transform: translateX(5px); }
                }

                .login-subtitle {
                    color: #64748b;
                    font-size: 0.875rem;
                    font-weight: 500;
                    margin: 0;
                    letter-spacing: 0.02em;
                }

                /* Message de statut */
                .status-message {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    padding: 1rem;
                    background: linear-gradient(135deg, #d1fae5, #a7f3d0);
                    border-radius: 12px;
                    color: #065f46;
                    font-weight: 500;
                    margin-bottom: 1.5rem;
                    animation: slideDown 0.4s ease;
                }

                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .status-message i {
                    font-size: 1.25rem;
                }

                /* Formulaire */
                .login-form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                .form-field {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .form-label {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: #334155;
                    font-weight: 600;
                    font-size: 0.875rem;
                }

                .form-label i {
                    color: #ec4899;
                    font-size: 1rem;
                }

                /* Options (Remember me + Forgot password) */
                .form-options {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: 0.875rem;
                }

                .forgot-password {
                    color: #ec4899;
                    text-decoration: none;
                    font-weight: 500;
                    transition: all 0.2s ease;
                }

                .forgot-password:hover {
                    color: #be185d;
                    text-decoration: underline;
                }

                /* Bouton de connexion */
                :global(.login-button) {
                    width: 100%;
                    padding: 0.875rem;
                    font-size: 1rem;
                    font-weight: 600;
                    background: linear-gradient(135deg, #f9a8d4, #ec4899, #be185d) !important;
                    border: none !important;
                    border-radius: 12px;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 12px rgba(236, 72, 153, 0.3);
                }

                :global(.login-button:hover:not(:disabled)) {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(236, 72, 153, 0.4);
                }

                :global(.login-button:active:not(:disabled)) {
                    transform: translateY(0);
                }

                /* Statistiques */
                .login-stats {
                    display: flex;
                    align-items: center;
                    justify-content: space-around;
                    margin-top: 2rem;
                    padding-top: 2rem;
                    border-top: 1px solid #f1f5f9;
                }

                .stat-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.5rem;
                    color: #64748b;
                    font-size: 0.75rem;
                    font-weight: 500;
                }

                .stat-item i {
                    font-size: 1.5rem;
                    color: #ec4899;
                }

                .stat-divider {
                    width: 1px;
                    height: 40px;
                    background: #e2e8f0;
                }

                /* Pied de page */
                .login-footer {
                    text-align: center;
                    margin-top: 2rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid #f1f5f9;
                }

                .login-footer p {
                    margin: 0;
                    color: #94a3b8;
                    font-size: 0.8rem;
                }

                /* Responsive - Tablette */
                @media (max-width: 768px) {
                    .login-card {
                        padding: 2rem;
                        margin: 1rem;
                    }

                    .topbar-logo-split {
                        font-size: 2rem;
                    }

                    .login-stats {
                        flex-wrap: wrap;
                        gap: 1rem;
                    }

                    .stat-divider {
                        display: none;
                    }
                }

                /* Responsive - Mobile */
                @media (max-width: 480px) {
                    .login-container {
                        padding: 1rem;
                    }

                    .login-card {
                        padding: 1.5rem;
                    }

                    .topbar-logo-split {
                        font-size: 1.75rem;
                    }

                    .login-subtitle {
                        font-size: 0.75rem;
                    }

                    .form-options {
                        flex-direction: column;
                        gap: 0.75rem;
                        align-items: flex-start;
                    }
                }
            `}</style>
        </GuestLayout>
    );
}