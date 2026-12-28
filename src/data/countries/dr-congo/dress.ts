import type { Dress } from '../../types';
import pagne from './dress/pagne.jpg';
import raffia from './dress/raffia.jpg';
import abacost from './dress/abacost.jpg';

export const dress: Dress[] = [
{ "name": "Liputa", "region": "Across the country", "imageCredit": "CREDIT_pagne", "imagePage": "PAGE_pagne", "detail": "Bright printed wax cloth worn as wrap skirts, fitted tops and head ties.", "image": pagne },
{ "name": "Kuba raffia cloth", "region": "Kasai", "imageCredit": "CREDIT_raffia", "imagePage": "PAGE_raffia", "detail": "Woven palm fibre with cut-pile and appliqué patterns, worn as long skirts at ceremonies.", "image": raffia },
{ "name": "Abacost", "region": "Kinshasa", "imageCredit": "CREDIT_abacost", "imagePage": "PAGE_abacost", "detail": "A collarless men’s suit promoted under Mobutu in place of the Western suit and tie.", "image": abacost },
];
