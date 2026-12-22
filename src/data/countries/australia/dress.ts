import type { Dress } from '../../types';
// Photos and drawings: Wikimedia Commons, credited on each card
import akubra from './dress/akubra.jpg';
import slouch from './dress/slouch.jpg';
import boots from './dress/boots.jpg';
import cloak from './dress/cloak.jpg';
import surf from './dress/surf.jpg';
import corkhat from './dress/corkhat.jpg';
import ugg from './dress/ugg.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: "Akubra and bush hats",
    region: "Rural Australia",
    image: akubra,
    imageCredit: "State Library of New South Wales collection, No restrictions",
    imagePage: commons("A_young_man_in_an_Akubra_hat_(31523078262).jpg"),
    detail: "The wide-brimmed felt hat, best known under the brand name Akubra, is standard wear for farmers and stockmen. The brim shades the face and neck from a fierce sun, and it has become a national emblem worn by politicians visiting the bush.",
    wiki: "https://en.wikipedia.org/wiki/Akubra",
  },
  {
    name: "Slouch hat",
    region: "Army, nationwide",
    image: slouch,
    imageCredit: "Lieut P.V. Ryan, public domain",
    imagePage: commons("AIF_Slouch_hat_SLNSW_FL1517275.jpg"),
    detail: "A khaki felt hat with one side of the brim turned up, worn by Australian soldiers since colonial times and above all linked with the two world wars and Anzac Day. The drawing shows the turned-up side as soldiers wore it.",
    wiki: "https://en.wikipedia.org/wiki/Slouch_hat",
  },
  {
    name: "Elastic-sided boots",
    region: "Nationwide, farms and worksites",
    image: boots,
    imageCredit: "User AYArktos on en.wikipedia, public domain",
    imagePage: commons("AustralianElasticSidedBoots.JPG"),
    detail: "Pull-on leather boots with elastic side panels and tabs front and back, made for riding and farm work and now worn in town as well. R.M. Williams and Blundstone are well-known makers.",
    wiki: "https://en.wikipedia.org/wiki/Australian_work_boot",
  },
  {
    name: "Possum-skin cloak",
    region: "Aboriginal peoples of the south-east",
    image: cloak,
    imageCredit: "Lentisco at English Wikipedia, public domain",
    imagePage: commons("Cloak_of_sewn_possum_skins_(Australian).gif"),
    detail: "Cloaks sewn from many possum pelts, with designs cut and painted on the inner side that told of a person’s country and family. Few old examples survive, and communities have revived the craft. The picture is a drawing of one.",
    wiki: "https://en.wikipedia.org/wiki/Possum-skin_cloak",
  },
  {
    name: "Surf club swimmers",
    region: "Coastal Australia",
    image: surf,
    imageCredit: "Chris Conrick, public domain",
    imagePage: commons("RedheadSurfLifsavingClub1908.jpg"),
    detail: "Surf lifesaving clubs have patrolled beaches since the early 1900s. Members are known today by their red and yellow caps and uniforms; the photograph shows a club in 1908 in the swimsuits of the time.",
    wiki: "https://en.wikipedia.org/wiki/Surf_lifesaving",
  },
  {
    name: "Cork hat",
    region: "Outback, now mostly a souvenir",
    image: corkhat,
    imageCredit: "Flickr user Mugley, CC BY-SA 2.0",
    imagePage: commons("Cork_hat_and_beer.jpg"),
    detail: "A brimmed hat with corks hanging on strings, which swing and keep flies off the face. Today it is mainly a joke and a souvenir rather than everyday wear.",
    wiki: "https://en.wikipedia.org/wiki/Cork_hat",
  },
  {
    name: "Ugg boots",
    region: "Nationwide",
    image: ugg,
    imageCredit: "SeanMack, CC BY-SA 3.0",
    imagePage: commons("UggBoots_SMC.JPG"),
    detail: "Soft sheepskin boots with the fleece inside, used by surfers and at home for warmth. In Australia “ugg” is a general word for the style, not a single brand.",
    wiki: "https://en.wikipedia.org/wiki/Ugg_boots",
  },
];
