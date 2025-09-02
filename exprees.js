app.get('/dashboard', verifyToken, (req, res) => {
    // Fetch disaster-prone area data from database
    const disasterData = getDisasterData(); // Assume this function fetches data
    res.json({ disasterData });
});

function verifyToken(req, res, next) {
    const token = req.header('auth-token');
    if (!token) return res.status(401).send('Access Denied');

    try {
        const verified = jwt.verify(token, 'secretKey');
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).send('Invalid Token');
    }
}
