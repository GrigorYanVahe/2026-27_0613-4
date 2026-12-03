let nameLabel = document.getElementById("nameLabel")
let fetchBtn = document.getElementById("fetchBtn")

fetchBtn.addEventListener("click", (element) =>{
    
    fetch("/writerInfo").then((responseData) => {
        return responseData.json()
    }).then((response) => {
        nameLabel.textContent = response.name + " " + response.surname
        
    })
})