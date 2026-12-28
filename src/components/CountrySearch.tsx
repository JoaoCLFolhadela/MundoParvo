import { nationById, searchNations, type Nation } from '../data/nations';
import { SearchBox } from './SearchBox';

/** Find a country by name */
export function CountrySearch({ onPick }: { onPick: (nation: Nation) => void }) {
  return (
    <SearchBox
      label="Search for a country"
      placeholder="Find a country"
      none="No country by that name"
      search={(query) => searchNations(query).map((n) => ({
        id: n.id, name: n.name, icon: n.flag ? <img src={n.flag} alt="" /> : <span className="search-noflag" aria-hidden />,
      }))}
      onPick={(id) => onPick(nationById.get(id)!)}
    />
  );
}
