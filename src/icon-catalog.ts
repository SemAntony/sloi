// Server-readable entry (`@sloi/ui-kit/icon-catalog`): plain data, deliberately without a client directive.
// Do not re-export it from `src/index.ts`: the root is a client module and would hide the data from Server Components.
export * from './shared/ui/icon/icon-catalog';
