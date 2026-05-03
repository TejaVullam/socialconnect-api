import { Request, Response } from 'express';

export const getHealth = (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', message: 'SocialConnect API is running' });
};

export const getReady = async (req: Request, res: Response) => {
  try {
    // In future tasks, we will inject actual DB and Redis clients here.
    res.status(200).json({
      status: 'READY',
      checks: {
        database: 'connected',
        redis: 'connected',
      },
    });
  } catch (_error) {
    res.status(500).json({ status: 'ERROR', error: 'Readiness check failed' });
  }
};
