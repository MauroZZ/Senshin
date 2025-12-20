import { useState, useEffect } from 'react';
import './AgeGate.css';

const AgeGate = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isDenied, setIsDenied] = useState(false);

    useEffect(() => {
        const isVerified = localStorage.getItem('senshin_age_verified');
        if (!isVerified) {
            setIsVisible(true);
        }
    }, []);

    const handleVerify = () => {
        localStorage.setItem('senshin_age_verified', 'true');
        setIsVisible(false);
    };

    const handleDeny = () => {
        setIsDenied(true);
    };

    if (!isVisible) return null;

    return (
        <div className="age-gate-overlay">
            <div className="age-gate-modal">
                {isDenied ? (
                    <div className="denied-message">
                        <h2>Lo sentimos</h2>
                        <p>Debes ser mayor de 18 años para entrar a este sitio.</p>
                    </div>
                ) : (
                    <>
                        <div className="logo-placeholder">SENSHIN</div>
                        <h1>Bienvenido</h1>
                        <p>Debes tener 18 años o más para ver este contenido.</p>
                        <p className="legal-text">Al entrar, confirmas que tienes la edad legal para beber en tu país.</p>

                        <div className="actions">
                            <button className="btn-deny" onClick={handleDeny}>NO, SOY MENOR</button>
                            <button className="btn-confirm" onClick={handleVerify}>SÍ, SOY MAYOR</button>
                        </div>
                        <p className="moderation-text">Beber con moderación.</p>
                    </>
                )}
            </div>
        </div>
    );
};

export default AgeGate;
