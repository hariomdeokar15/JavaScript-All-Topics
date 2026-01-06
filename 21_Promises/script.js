

function uploadFile(id, error) {
  return new Promise((resolve, reject) => {
    if (error) {
      reject("Failed to load a data");
    } else {
      resolve("File uploaded successfully")
    }
  })
}

function errormessage() {
  return "failed to upload a file"
}
uploadFile("1001", errormessage())
  .then((response) => {
    console.log(response);

  })
  .catch((error) => console.log(error));