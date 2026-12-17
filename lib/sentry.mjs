import * as Sentry from '@sentry/node';

// Error monitoring for server errors only (same privacy setup as ReflectAI).
// Each event is rebuilt from an allowlist: the error type, its stack trace
// (code locations only) and the request method and path. Visitor details
// (IP, headers, cookies, query strings) and error messages are dropped.
// Without SENTRY_DSN this does nothing.
export function scrubEvent(event) {
  const scrubbed = {
    event_id: event.event_id,
    timestamp: event.timestamp,
    level: event.level,
    platform: event.platform,
    release: event.release,
    environment: event.environment,
    sdk: event.sdk,
  };
  if (event.exception?.values) {
    scrubbed.exception = {
      values: event.exception.values.map((exception) => ({
        type: exception.type,
        mechanism: exception.mechanism && { type: exception.mechanism.type, handled: exception.mechanism.handled },
        stacktrace: exception.stacktrace && {
          frames: exception.stacktrace.frames?.map((frame) => ({
            filename: frame.filename,
            module: frame.module,
            function: frame.function,
            lineno: frame.lineno,
            colno: frame.colno,
            in_app: frame.in_app,
          })),
        },
      })),
    };
  }
  if (event.request) {
    scrubbed.request = {
      method: event.request.method,
      // Path only: query strings can carry anything.
      url: event.request.url?.split('?')[0],
    };
  }
  return scrubbed;
}

export function initSentry() {
  const dsn = process.env.SENTRY_DSN;
  if (!dsn) return false;
  Sentry.init({
    dsn,
    environment: process.env.NODE_ENV,
    // Collect nothing beyond the error itself.
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: false,
      httpBodies: [],
      urlQueryParams: false,
      stackFrameVariables: false,
    },
    // Errors only: no performance tracing.
    tracesSampleRate: 0,
    beforeBreadcrumb: () => null,
    beforeSend: (event) => scrubEvent(event),
  });
  return true;
}

export function captureServerError(err) {
  Sentry.captureException(err);
}
