/**
 * A credit is shown beside a photo only when the licence demands one. Public domain, CC0 and "free use"
 * photos do not, so theirs is listed on the ledger's Sources page instead.
 */
export const mustCredit = (credit?: string) => !!credit && !/public domain|CC0|copyrighted free use/i.test(credit);
