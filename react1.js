import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
    const [disasterData, setDisasterData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const res = await axios.get('/dashboard', {
                headers: { 'auth-token': localStorage.getItem('token') }
            });
            setDisasterData(res.data.disasterData);
        };
        fetchData();
    }, []);

    return (
        <div>
            <h1>Disaster Management Dashboard</h1>
            {disasterData.map((data, index) => (
                <div key={index}>
                    <h3>{data.name}</h3>
                    <p>{data.details}</p>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;