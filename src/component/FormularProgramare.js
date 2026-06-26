import React, { useState } from 'react';
import './FormularProgramare.css';

export default function FormularProgramare() {
    const [formData, setFormData] = useState({
        nume: '',
        email: '',
        telefon: '',
        data: '',
        ora: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulează trimiterea formularului
        alert('Formularul a fost trimis!');
        setFormData({
            nume: '',
            email: '',
            telefon: '',
            data: '',
            ora: ''
        });
    };

    return (
        <div className="container">
            <h2>Formular de Programare Consultație</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="nume">Nume complet:</label>
                    <input
                        type="text"
                        id="nume"
                        name="nume"
                        value={formData.nume}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Adresă de e-mail:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="telefon">Număr de telefon:</label>
                    <input
                        type="tel"
                        id="telefon"
                        name="telefon"
                        value={formData.telefon}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="data">Data consultației:</label>
                    <input
                        type="date"
                        id="data"
                        name="data"
                        value={formData.data}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="ora">Ora consultației:</label>
                    <input
                        type="time"
                        id="ora"
                        name="ora"
                        value={formData.ora}
                        onChange={handleChange}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">Trimite</button>
            </form>
        </div>
    );
}
