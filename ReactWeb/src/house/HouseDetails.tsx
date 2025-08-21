import { Link, useNavigate, useParams } from "react-router-dom";
import { useDeleteHouse, useFetchHouse } from "../hooks/HouseHooks";
import { ApiStatus } from "../ApiStatus";
import { currencyFormater } from "../config";
import defaultImage from "./defaultImage";

export default function HouseDetails() {
  const { id } = useParams();
  const deleteHouseMutation = useDeleteHouse();

  if (!id) throw new Error("House Id not found");
  const houseId = parseInt(id);

  const { data, isSuccess, status } = useFetchHouse(houseId);

  if (!isSuccess) <ApiStatus status={status} />;
  if (!data) return <div>House not found</div>;

  return (
    <div className="row">
      <div className="col-6">
        <div className="row">
          <img
            className="img-fluid"
            src={data.photo ? data.photo : defaultImage} //the defaultImage is encoded in base 64
            alt="House pic"
          />
        </div>

        <div className="row mt-3">
          <div className="col-2">
            <Link
              className="btn btn-primary w-100"
              to={`/houses/${data.id}/edit`}
            >
              Edit
            </Link>
          </div>
          <div className="col-2">
            <button
              className="btn btn-danger w-100"
              onClick={() => {
                if (window.confirm("Are you sure?")) {
                  // Call the delete mutation here
                  deleteHouseMutation.mutate(data);
                }
              }}
            >
              Delete
            </button>
          </div>{" "}
        </div>
        {/* <div className="row mt-3">
          <div className="col-2">
            <Link
              className="btn btn-primary w-100"
              to={`/house/edit/${data.id}`}
            >
              Edit
            </Link>
          </div>
          <div className="col-2">
            <button
              className="btn btn-danger w-100"
              onClick={() => {
                if (window.confirm("Are you sure?"))
                  deleteHouseMutation.mutate(data);
              }}
            >
              Delete
            </button>
          </div>
        </div> */}
      </div>
      <div className="col-6">
        <div className="row mt-2">
          <h5 className="col-12">{data.country}</h5>
        </div>
        <div className="row">
          <h3 className="col-12">{data.address}</h3>
        </div>
        <div className="row">
          <h2 className="themeFontColor col-12">
            {currencyFormater.format(data.price)}
          </h2>
        </div>
        <div className="row">
          <div className="col-12 mt-3">{data.description}</div>
        </div>
        {/* <Bids house={data} /> */}
      </div>
    </div>
  );
}
