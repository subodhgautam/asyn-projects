// const name = document.getElementById("name") selection lai tempktate
const quoteEl = document.getElementById("quote")
const timeEl = document.getElementById("time")
const temperatureEl = document.getElementById("temperature")

const loadDashboard = async () => {
    temperatureEl.textContent = "Temp:", getTemp() + "C"
    timeEl.textContent = getTime()
    quoteEl.textContent = getQuote()
}


async function getTemp() {

    try {
        let weather_response = await fetch(url)
        if (!weather_response.ok) {
            throw new Error("Weather response interrupted.");
        }
        let weather_data = await weather_response.json()
    } catch (error) {
        console.log(error);
    }

    // temperature = 
    return temperature;
}