type Args = {
  status: "pending" | "error" | "success";
};

export const ApiStatus = ({ status }: Args) => {
  switch (status) {
    case "pending":
      return (
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      );
    case "error":
      return (
        <div className="alert alert-danger" role="alert">
          An error occurred while fetching data.
        </div>
      );
    case "success":
      return null;
    default:
      return null;
  }
};
