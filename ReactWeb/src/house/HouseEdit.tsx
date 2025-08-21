import { useParams } from "react-router-dom";
import { useFetchHouse, useUpdateHouse } from "../hooks/HouseHooks";
import HouseForm from "./HouseForm";
import { ApiStatus } from "../ApiStatus";
import ValidationSummary from "../validationSummary";

export default function HouseEdit() {
  // first fetch the house id from the route params url <Route path="/houses/:id/edit">
  // then fetch the house data using that id
  // check if the house data is available
  // then render the form with the house data
  //

  const { id } = useParams();
  if (!id) throw new Error("House ID is required for editing.");

  const houseId = parseInt(id);

  const { data, status, isSuccess } = useFetchHouse(houseId);
  const updateHouseMutation = useUpdateHouse();

  if (!isSuccess) return <ApiStatus status={status} />;

  return (
    <>
      {updateHouseMutation.isError && (
        <ValidationSummary error={updateHouseMutation.error} />
      )}
      <HouseForm
        house={data}
        onSubmitted={(h) => updateHouseMutation.mutate(h)}
      />
    </>
  );
}
