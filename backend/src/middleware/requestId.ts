import type { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';

export const requestIdMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const headerName = 'x-request-id';
  const incomingId = req.headers[headerName];
  
  // Use incoming ID if present, otherwise generate a new one
  const requestId = typeof incomingId === 'string' && incomingId ? incomingId : randomUUID();

  // Attach to request object
  req.requestId = requestId;

  // Set outgoing header
  res.setHeader('X-Request-ID', requestId);

  next();
};
