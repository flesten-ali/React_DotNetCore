import { useAddHouse } from "../hooks/HouseHooks";
import { House } from "../types/House";
import ValidationSummary from "../validationSummary";
import HouseForm from "./HouseForm";

export default function HouseAdd() {
  const addHouseMutation = useAddHouse();

  // for the fildes in the form to be empty initially
  const initialHouse: House = {
    address: "",
    country: "",
    description: "",
    price: 0,
    id: 0,
    imageUrl: "",
  };
  return (
    <>
      {addHouseMutation.isError && (
        <ValidationSummary error={addHouseMutation.error} />
      )}
      <HouseForm
        house={initialHouse}
        onSubmitted={(h) => addHouseMutation.mutate(h)}
      />
      ;
    </>
  );
}
