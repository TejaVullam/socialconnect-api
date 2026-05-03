import { app } from './app';
import { env } from './config/env';
import { logger } from './shared/logger';

const startServer = async () => {
  try {
    // Note: Database connection will be initialized here in later tasks

    app.listen(env.PORT, () => {
      logger.info(`🚀 Server is running in ${env.NODE_ENV} mode on http://localhost:${env.PORT}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
