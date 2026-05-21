require('dotenv').config();
const app = require('./src/app');
const { prisma } = require('./src/config/database.config');
const PORT = process.env.PORT || 3000;

const handleServerError = (error) => {
    if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Use a different PORT or stop the existing process.`);
    } else {
        console.error('Server error:', error);
    }
    process.exit(1);
};

const start = async () => {
    try {
        await prisma.$connect();
        console.log('Database connected.');

        const server = app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

        server.on('error', handleServerError);
    } catch (error) {
        console.error('Startup failed:', error);
        process.exit(1);
    }
};

start();