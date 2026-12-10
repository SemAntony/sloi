// Server-readable entry (`@sloi/ui-kit/icon-catalog`): plain data, deliberately without a client directive.
// Do not re-export it from `src/index.ts`: the root is a client module and would hide the data from Server Components.
export * from './shared/ui/icon/icon-catalog';

// Brand metadata (name, official colour, guidelines URL, source) is plain data as well, so it lives in this
// server-safe entry and not in the client-only `icons/brands` entry.
export * from './shared/ui/brand-icon/brand-catalog';
