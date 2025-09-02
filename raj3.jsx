import React, { useState } from 'react';
import axios from 'axios';

function VolunteerRegistration() {
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/volunteer', { name, contact });
            alert('Volunteer registered successfully');
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" onChange={e => setName(e.target.value)} required />
            <input type="text" placeholder="Contact" onChange={e => setContact(e.target.value)} required />
            <button type="submit">Register as Volunteer</button>
        </form>
    );
}

export default VolunteerRegistration;
