/** On a phone a ledger covers the whole view, so it waits to be asked for */
export const onPhone = () => window.matchMedia('(max-width: 700px), (max-height: 510px) and (pointer: coarse)').matches;
