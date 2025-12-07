let teas = ["green tea", "black tea", "chai", "oolong tea"]
let selectedteas = []

for(i = 0; i < teas.length; i++){
    if(teas[i] === "chai"){
      break;
    }
   selectedteas.push(teas[i])
}
//console.log(selectedteas);

let cities = ["London", "New York", "Paris", "Berlin"]
let vistedCities = []

for(i = 0; i < cities.length; i++){
    if(cities[i] === "Paris"){
       continue;
    }
   vistedCities.push(cities[i])
}
console.log(vistedCities);
