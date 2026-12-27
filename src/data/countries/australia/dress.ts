import type { Dress } from '../../types';
// Photos and drawings: Wikimedia Commons, credited on each card
import akubra from './dress/akubra.jpg';
import boots from './dress/boots.jpg';
import cloak from './dress/cloak.jpg';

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
];
