function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let success = true;
      if (success) {
        resolve("Data fetched successfully");
      } else {
        reject("Error fetching data");
      }
    }, 3000);
  });
}

fetchData()
  .then((data) => {
    console.log(data); //Data fetched successfully
    return data.toLowerCase();
  })
  .then((value) => {
    console.log(value);  // data fetched successfully
  })
  .catch((error) => console.error(error));
