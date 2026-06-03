import type { Request, Response, NextFunction } from 'express';

export const loggerMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const start = process.hrtime();
  const { method, originalUrl } = req;
  const ip = req.ip || req.socket.remoteAddress || 'unknown';

  // Listen to response finish event to log details
  res.on('finish', () => {
    const diff = process.hrtime(start);
    const durationMs = (diff[0] * 1e3 + diff[1] * 1e-6).toFixed(2);
    const status = res.statusCode;
    const reqId = req.requestId || 'unknown';

    console.log(`[HTTP] ${new Date().toISOString()} | ID: ${reqId} | ${method} ${originalUrl} | Status: ${status} | Duration: ${durationMs}ms | IP: ${ip}`);
  });

  next();
};
