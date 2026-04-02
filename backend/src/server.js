require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Authenticate and sync database models
    await sequelize.authenticate();
    console.log('✅ Connection to the database has been established successfully.');
    
    // In production you might want to use migrations instead of sync({ alter: true })
    // For this boilerplate, syncing ensures tables are created correctly based on the definitions
    await sequelize.sync({ alter: true });
    console.log('✅ All models were synchronized successfully.');

    // Start listening for requests
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
    process.exit(1); // Exit with failure
  }
}

startServer();
