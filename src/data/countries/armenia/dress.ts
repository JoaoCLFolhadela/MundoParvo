import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import ararat from './dress/ararat.jpg';
import chukha from './dress/chukha.jpg';
import vaspurakan from './dress/vaspurakan.jpg';

export const dress: Dress[] = [
{ name: 'Women’s taraz of the Ararat plain', region: 'Ararat valley and Yerevan', image: ararat, imageCredit: 'CREDIT_ararat', imagePage: 'PAGE_ararat', detail: 'A long silk gown with an embroidered apron or belt, a headband and veil, and strings of coins.' },
{ name: 'Men’s taraz with chukha', region: 'Eastern Armenia', image: chukha, imageCredit: 'CREDIT_chukha', imagePage: 'PAGE_chukha', detail: 'A fitted long coat over a high-collared shirt, with wide trousers, a belt and a fur cap.' },
{ name: 'Vaspurakan dress', region: 'Van region, among western Armenians', image: vaspurakan, imageCredit: 'CREDIT_vaspurakan', imagePage: 'PAGE_vaspurakan', detail: 'Bright layered clothes with a richly embroidered apron, now worn by folk dancers.' },
];
