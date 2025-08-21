import useFetchHouses from "../hooks/HouseHooks";
import { House } from "../types/House";
import { currencyFormater } from "../config";
import { ApiStatus } from "../ApiStatus";
import { Link, useNavigate } from "react-router-dom";

export default function HouseList() {
  const { data, status, isSuccess } = useFetchHouses();

  if (!isSuccess) {
    <ApiStatus status={status} />;
  }
  const nav = useNavigate();

  return (
    <div>
      <div className="row mb-2">
        <h5 className="themeFontColor text-center">
          Houses currently on the market
        </h5>
      </div>
      <table className="table table-hover">
        <thead>
          <tr>
            <th>Address</th>
            <th>Country</th>
            <th>Asking Price</th>
          </tr>
        </thead>
        <tbody>
          {data &&
            data.map((h: House) => (
              <tr key={h.id} onClick={() => nav(`/house/${h.id}`)}>
                <td>{h.address}</td>
                <td>{h.country}</td>
                <td>{currencyFormater.format(h.price)}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <Link to="/houses/add" className="btn btn-primary">
        Add New House
      </Link>
    </div>
  );
}
