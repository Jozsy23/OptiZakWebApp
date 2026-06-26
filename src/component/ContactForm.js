import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import emailjs from 'emailjs-com';
import './ContactForm.css';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const emailParams = {
            user_name: formData.name,
            user_email: formData.email,
            message: formData.message,
        };

        emailjs.send('service_optizak', 'template_ssg1mat', emailParams, 'Marius Sima')
            .then((result) => {
                alert('Mesajul a fost trimis cu succes!');
                setFormData({ name: '', email: '', message: '' });
            })
            .catch((error) => {
                alert('A apărut o eroare la trimiterea mesajului. Te rugăm să încerci din nou.');
            });
    };

    return (
        <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
                <Form.Label>Nume</Form.Label>
                <Form.Control 
                    type="text" 
                    placeholder="Introdu numele" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    required 
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control 
                    type="email" 
                    placeholder="Introdu emailul" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    required 
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Mesaj</Form.Label>
                <Form.Control 
                    as="textarea" 
                    rows={3} 
                    name="message" 
                    value={formData.message} 
                    onChange={handleInputChange} 
                />
            </Form.Group>

            <Button variant="primary" type="submit">
                Trimite
            </Button>
        </Form>
    );
}
