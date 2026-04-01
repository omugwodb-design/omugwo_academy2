type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
  error?: Error;
  userId?: string;
  sessionId?: string;
  requestId?: string;
}

interface LoggerConfig {
  minLevel: LogLevel;
  enableConsole: boolean;
  enableRemote: boolean;
  remoteEndpoint?: string;
  includeStackTrace: boolean;
  sampleRate: number;
}

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
  fatal: 4,
};

class Logger {
  private config: LoggerConfig;
  private sessionId: string;
  private logQueue: LogEntry[] = [];
  private flushInterval: ReturnType<typeof setInterval> | null = null;

  constructor(config: Partial<LoggerConfig> = {}) {
    this.config = {
      minLevel: 'info',
      enableConsole: true,
      enableRemote: false,
      includeStackTrace: true,
      sampleRate: 1,
      ...config,
    };
    
    this.sessionId = this.generateSessionId();
    
    if (this.config.enableRemote) {
      this.startFlushInterval();
    }
  }

  private generateSessionId(): string {
    return `sess-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateRequestId(): string {
    return `req-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private shouldLog(level: LogLevel): boolean {
    return LOG_LEVELS[level] >= LOG_LEVELS[this.config.minLevel];
  }

  private formatLogEntry(entry: LogEntry): string {
    const timestamp = new Date(entry.timestamp).toISOString();
    const level = entry.level.toUpperCase().padEnd(5);
    let message = `[${timestamp}] ${level} ${entry.message}`;
    
    if (entry.context && Object.keys(entry.context).length > 0) {
      message += ` | Context: ${JSON.stringify(entry.context)}`;
    }
    
    if (entry.error && this.config.includeStackTrace) {
      message += `\n${entry.error.stack || entry.error.message}`;
    }
    
    if (entry.requestId) {
      message += ` | Request: ${entry.requestId}`;
    }
    
    return message;
  }

  private log(level: LogLevel, message: string, context?: Record<string, unknown>, error?: Error): void {
    if (!this.shouldLog(level)) return;
    
    // Sample rate check (for high-volume logs)
    if (Math.random() > this.config.sampleRate) return;

    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
      error,
      sessionId: this.sessionId,
      requestId: this.generateRequestId(),
    };

    // Console logging
    if (this.config.enableConsole) {
      const formatted = this.formatLogEntry(entry);
      
      switch (level) {
        case 'debug':
          console.debug(formatted);
          break;
        case 'info':
          console.info(formatted);
          break;
        case 'warn':
          console.warn(formatted);
          break;
        case 'error':
        case 'fatal':
          console.error(formatted);
          break;
      }
    }

    // Remote logging queue
    if (this.config.enableRemote) {
      this.logQueue.push(entry);
    }

    // Send critical errors immediately
    if (level === 'fatal' || level === 'error') {
      this.sendToRemote([entry]);
    }
  }

  private startFlushInterval(): void {
    this.flushInterval = setInterval(() => {
      this.flush();
    }, 5000); // Flush every 5 seconds
  }

  private flush(): void {
    if (this.logQueue.length === 0) return;
    
    const logsToSend = [...this.logQueue];
    this.logQueue = [];
    
    this.sendToRemote(logsToSend);
  }

  private async sendToRemote(entries: LogEntry[]): Promise<void> {
    if (!this.config.remoteEndpoint) return;
    
    try {
      await fetch(this.config.remoteEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logs: entries }),
      });
    } catch {
      // Silently fail - don't create error loops
    }
  }

  // Public API methods
  debug(message: string, context?: Record<string, unknown>): void {
    this.log('debug', message, context);
  }

  info(message: string, context?: Record<string, unknown>): void {
    this.log('info', message, context);
  }

  warn(message: string, context?: Record<string, unknown>, error?: Error): void {
    this.log('warn', message, context, error);
  }

  error(message: string, error?: Error, context?: Record<string, unknown>): void {
    this.log('error', message, context, error);
  }

  fatal(message: string, error?: Error, context?: Record<string, unknown>): void {
    this.log('fatal', message, context, error);
  }

  // Performance logging
  time(label: string): () => void {
    const start = performance.now();
    
    return () => {
      const duration = performance.now() - start;
      this.debug(`Timer [${label}]: ${duration.toFixed(2)}ms`, { duration, label });
    };
  }

  // User context
  setUserId(userId: string): void {
    this.logQueue.forEach(entry => {
      entry.userId = userId;
    });
  }

  // Cleanup
  destroy(): void {
    if (this.flushInterval) {
      clearInterval(this.flushInterval);
    }
    this.flush();
  }
}

// Create default logger instance
export const logger = new Logger({
  minLevel: import.meta.env.DEV ? 'debug' : 'info',
  enableConsole: true,
  enableRemote: false, // Set to true when remote endpoint is configured
  includeStackTrace: import.meta.env.DEV,
});

// React hook for component logging
export function useLogger(componentName: string) {
  return {
    debug: (message: string, context?: Record<string, unknown>) => 
      logger.debug(`[${componentName}] ${message}`, context),
    info: (message: string, context?: Record<string, unknown>) => 
      logger.info(`[${componentName}] ${message}`, context),
    warn: (message: string, context?: Record<string, unknown>, error?: Error) => 
      logger.warn(`[${componentName}] ${message}`, context, error),
    error: (message: string, error?: Error, context?: Record<string, unknown>) => 
      logger.error(`[${componentName}] ${message}`, error, context),
  };
}

export default logger;
export type { LogLevel, LogEntry, LoggerConfig };
