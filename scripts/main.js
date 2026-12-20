let nameUser = document.querySelectorAll('.nameUser')
let URL_DB = "http://localhost:3000/users"


const params = new URLSearchParams(window.location.search)
const userID = params.get("userId")


let balanse = document.querySelector('.balanse')
let crowns = document.querySelector('.crowns')
let account = document.querySelector('.account')



async function getUserName() {
    let response = await fetch(URL_DB)
    let users = await response.json()
    
    let activeUser = users.find((user) => user.id === userID)
    

    nameUser.forEach(element => {
        element.textContent = activeUser.firstName
    });


   return activeUser
}



async function balanseFunc(activeUser) {
    setInterval(async () => {

        let newBalanse = activeUser.balanse += 1000
        let refreshBalanse = await fetch(`${URL_DB}/${userID}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                balanse: newBalanse
            }),
        });
        await refreshBalanse.json()
        
        balanse.textContent = newBalanse + '₽'
    }, 10000);
    balanse.textContent = activeUser.balanse + '₽'


    crowns.textContent = activeUser.crowns + '₽'
    account.textContent = activeUser.account

}

let activeUser = await getUserName()
balanseFunc(activeUser)