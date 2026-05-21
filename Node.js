const provinces = [
    {
        name: "Gauteng", 
        population: 15810000, 
        area: 18178,
    },
    {
        name: "Western Cape",
        population: 7000000,
        area: 129462,
    },
    {
        name: "KwaZulu-Natal",
        population: 11500000,
        area: 94361,

    },
    {
        name: "Northern Cape",
        population: 2000000,
        area: 372889,
    },
    {
        name: "Free State",
        population: 3000000,
        area: 129825,
    }
]

function getTotalPopulation(provincesArray) {
    let total = 0
    for (const province of provincesArray){
        total += province.population
    }
    return total
}

function getDensestProvince(provincesArray) {
    let highestDensity = 0
    let densestProvince = null

    for (const province of provincesArray) {
        let currentDensity = province.population / province.area
        if (currentDensity > highestDensity) {
            highestDensity = currentDensity
            densestProvince = province
        } 
    }
    return densestProvince
}

function getLargeProvincePopulation(provincesArray, minPopulation = 1000000) {
    return provincesArray.filter((province) => province.population > minPopulation)
}

const sortedByPopulation = [...provinces].sort((a, b) => b.population - a.population)

function formattedReport(provincesArray) {
    let report = ""
    
    for (const province of provincesArray){
        report += `Province: ${province.name} 
                   Population: ${province.population} 
                   Area: ${province.area}`
    }
    return report
}


console.log("Total Population")
console.log(getTotalPopulation(provinces))

console.log("Densest Province")
console.log(getDensestProvince(provinces))

console.log("Large Provinces")
console.log((getLargeProvincePopulation(provinces, 1000000)))

console.log("Sorted by Population")
console.log((sortedByPopulation))

console.log("Report")
console.log((formattedReport(provinces)))
