type Error = {
  // dictionary of error codes as it is in the API .net
  [key: string]: string[]; // for example: { "InvalidEmail": ["The email address is invalid."] }
  // for each key there can be multiple error messages
};

type Problem = {
  type: string; // e.g. "https://example.com/probs/out-of-credit"
  title: string; // e.g. "You do not have enough credit."
  status: number; // e.g. 403
  errors: Error; // e.g.  { "InvalidEmail": ["The email address is invalid."] }
};

export default Problem;
