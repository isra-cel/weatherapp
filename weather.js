function getWeather()
{
    let city = document.getElementById("cityInput").value

    if (city === "")
    {
       document.getElementById("weatherWarning").innerHTML="Please enter city"
       return 
    }

     document.getElementById("weatherWarning").innerHTML=""

   document.getElementById("cityName").textContent=city
   document.getElementById("temperature").textContent="20C"
   document.getElementById("comment").textContent="Sunny"

   document.getElementById("cityInput").value=""
}

function addNote()
{
    let note = document.getElementById("noteInput").value
    let list = document.createElement("li")
    let ul = document.getElementById("noteList")

    list.textContent=note    
    ul.appendChild(list)


    let buttondiv = document.createElement("div")
    let deleteButton = document.createElement("button")
    deleteButton.textContent="Delete"

    deleteButton.onclick=()=>
    {
        ul.removeChild(list)
    }

    list.appendChild(buttondiv)
    buttondiv.appendChild(deleteButton)

    document.getElementById("noteInput").value=""
}

   

