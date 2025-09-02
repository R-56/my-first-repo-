import React, { useState } from 'react';
import axios from 'axios';

function ReportDisaster() {
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('description', description);
        formData.append('image', image);

        try {
            await axios.post('/report-disaster', formData);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <textarea onChange={(e) => setDescription(e.target.value)} placeholder="Describe the disaster"></textarea>
            <input type="file" onChange={(e) => setImage(e.target.files[0])} />
            <button type="submit">Submit Report</button>
        </form>
    );
}

export default ReportDisaster;
