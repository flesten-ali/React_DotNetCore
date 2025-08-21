import { AxiosError } from "axios";
import Problem from "./types/problem";

type Args = {
  error: AxiosError<Problem>;
};

export default function validationSummary({ error }: Args) {
  if (error.response?.status !== 400) return <></>; // not a validation error

  // get the validation errors from the response
  const validationErrors = error.response?.data.errors;

  return (
    <>
      <div className="alert alert-danger">Please fix the following:</div>

      {Object.entries(validationErrors).map(([key, value]) => (
        <ul key={key}>
          <li>{key}</li>: {value.join(", ")}
        </ul>
      ))}
    </>
  );
}
