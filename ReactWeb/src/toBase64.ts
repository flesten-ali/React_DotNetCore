const toBase64 = (file: File): Promise<string> => {
  // return a promise cuz  asynchronous operation and file reader is synchronous
  return new Promise((resolve, reject) => {
    const fileReader = new FileReader();
    fileReader.onload = () => resolve(fileReader.result as string); // resolve the promise with the base64 string
    fileReader.onerror = () => reject(); // reject the promise if there is an error
    fileReader.readAsDataURL(file); // this is the main method that reads the file as a base64 encoded string
  });
};

export default toBase64;
// explain the code
// This function converts a File object to a Base64 string using FileReader.
// It returns a Promise that resolves with the Base64 string or rejects if an error occurs during reading.
// The FileReader's onload event is used to get the result once the file is read
// and the onerror event is used to handle any errors that occur during the reading process.
// The readAsDataURL method is called to read the file as a Base64 encoded string.
