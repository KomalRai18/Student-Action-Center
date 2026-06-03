import type { Request, Response, NextFunction } from 'express';

export const errorHandlerMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // If response headers have already been sent, pass error to default express handler
  if (res.headersSent) {
    return next(err);
  }

  const reqId = req.requestId || 'unknown';
  const errorMessage = err instanceof Error ? err.message : String(err);
  const errorStack = err instanceof Error ? err.stack : '';

  // Log error details with Request ID
  console.error(`[ERROR] ${new Date().toISOString()} | ID: ${reqId} | Message: ${errorMessage}\nStack: ${errorStack}`);

  res.status(500).json({
    error: 'Internal Server Error',
    message: errorMessage,
    requestId: reqId,
  });
};
