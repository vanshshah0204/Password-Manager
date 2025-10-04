function maskPassword(pass){
    let str = ""
    for (let index = 0; index < pass.length; index++) {
        str  += "*"
    }
    return str
}

function copyText(txt) {
    navigator.clipboard.writeText(txt).then(
        () => {
          document.getElementById("alert").style.display = "inline"
          setTimeout(() => {
            document.getElementById("alert").style.display = "none"
          }, 2000);

        },
        () => {
          alert("Clipboard copying failed")
        },
      );
}

const deletePassword = (website)=>{
    let data = localStorage.getItem("passwords")
    let arr = JSON.parse(data);
    arrUpdated = arr.filter((e)=>{
        return e.website != website
    })
    localStorage.setItem("passwords", JSON.stringify(arrUpdated))
    alert(`Successfully removed password for ${website}`)
    showPasswords()
}

const showPasswords = () => {
    let tb = document.querySelector("table")
    let data = localStorage.getItem("passwords")
    if (data == null || JSON.parse(data).length == 0) {
        tb.innerHTML = "No saved logins to show"
    }
    else {
        tb.innerHTML =  `<tr>
        <th>Site</th>
        <th>User ID</th>
        <th>Password</th>
        <th>Remove</th>
    </tr> `
        let arr = JSON.parse(data);
        let str = ""
        for (let index = 0; index < arr.length; index++) {
            const element = arr[index];

            str += `<tr>
    <td>${element.website} <button class='copy-button' onclick="copyText('${element.website}')" width="10" height="10">Copy</button>
    </td>
    <td>${element.username} <button class='copy-button' onclick="copyText('${element.username}')" width="10" height="10">Copy</button>
    </td>
    <td>${maskPassword(element.password)} <button class='copy-button' onclick="copyText('${element.password}')"  width="10" height="10">Copy</button>
    </td>
    <td><button class="btnsm" onclick="deletePassword('${element.website}')">Remove</button></td>
        </tr>`
        }
        tb.innerHTML = tb.innerHTML + str

    }
    website.value = ""
    username.value = ""
    password.value = ""
}

showPasswords()
document.querySelector(".btn").addEventListener("click", (e) => {
    e.preventDefault()
    let passwords = localStorage.getItem("passwords")
    if (passwords == null) {
        let json = []
        json.push({website: website.value, username: username.value, password: password.value })
        alert("Login saved");
        localStorage.setItem("passwords", JSON.stringify(json))
    }
    else {
        let json = JSON.parse(localStorage.getItem("passwords"))
        json.push({ website: website.value, username: username.value, password: password.value })
        alert("Login saved");
        localStorage.setItem("passwords", JSON.stringify(json))
    }
    showPasswords()
})
