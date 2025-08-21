import { ChangeEvent, useState } from "react";
import { House } from "../types/House";
import toBase64 from "../toBase64";

type Args = {
  house: House;
  onSubmitted: (house: House) => void;
};

export default function HouseForm({ house, onSubmitted }: Args) {
  const [houseState, setHouseState] = useState({ ...house }); // initialize with obj with house prop

  const onSubmit: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    event.preventDefault(); // the default that the browser would send post request with the form data refresh the page

    // notify parent components with the new house data
    onSubmitted(houseState);
  };

  const onFileSelected = async (
    event: ChangeEvent<HTMLInputElement>
  ): Promise<void> => {
    event.preventDefault();
    // check if there is a file selected and if it is the first file then modify the houseState
    event.target.files &&
      event.target.files[0] &&
      setHouseState({
        ...houseState,
        photo: await toBase64(event.target.files[0]), // convert the file to base64 string
      });
  };

  // display the form with the current house data
  return (
    <form className="mt-2">
      <div className="form-group">
        <label htmlFor="address">Address</label>
        <input
          type="text"
          className="form-control"
          placeholder="Address"
          value={houseState.address}
          onChange={(e) =>
            setHouseState({ ...houseState, address: e.target.value })
          }
        />
      </div>
      <div className="form-group mt-2">
        <label htmlFor="country">Country</label>
        <input
          type="text"
          className="form-control"
          placeholder="Country"
          value={houseState.country}
          onChange={(e) =>
            setHouseState({ ...houseState, country: e.target.value })
          }
        />
      </div>
      <div className="form-group mt-2">
        <label htmlFor="description">Description</label>
        <textarea
          className="form-control"
          placeholder="Description"
          value={houseState.description}
          onChange={(e) =>
            setHouseState({ ...houseState, description: e.target.value })
          }
        />
      </div>
      <div className="form-group mt-2">
        <label htmlFor="price">Price</label>
        <input
          type="number"
          className="form-control"
          placeholder="Price"
          value={houseState.price}
          onChange={(e) =>
            setHouseState({ ...houseState, price: parseInt(e.target.value) })
          }
        />
      </div>

      <div className="form-group mt-2">
        <label htmlFor="image">Image</label>
        <input
          id="image"
          type="file"
          className="form-control"
          onChange={onFileSelected}
        />
      </div>
      <div className="mt-2">
        <img src={houseState.photo}></img>
      </div>
      <button
        className="btn btn-primary mt-2"
        disabled={!houseState.address || !houseState.country} // client side validation
        onClick={onSubmit}
      >
        Submit
      </button>
    </form>
  );
}
