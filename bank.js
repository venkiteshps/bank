function register() {
    const username = document.getElementById('uname').value
    const password = document.getElementById('pass').value
    const accountNo = document.getElementById('accno').value

    if (username == "" || password == "" || accountNo == "") {
        alert("All Fields Required")

    }
    else {
       const bank = {
            name: username,
            account: accountNo,
            code: password,
            balance: 0
        }

        if (bank.account in localStorage) {
            alert("Account Already Exists")

        }
        else {
            localStorage.setItem(bank.account, JSON.stringify(bank))
            alert("Account Created")
            console.log(bank);

            uname.value = ""
            accno.value = ""
            pass.value = ""

            window.location = './login.html'
        }
    }
}

function login() {
    let key2 = document.getElementById('accno2').value
    let pas = document.getElementById('pass2').value

    if (key2 in localStorage) {
        const user = JSON.parse(localStorage.getItem(key2))
        console.log(user);


        if (pas == user.code) {
            alert("Login Successfull")
            localStorage.setItem("loggedUser", key2)
            window.location = './dashboard.html'
            accno2.value = ""
            pass2.value = ""

          
        }
        else {
            alert("Incorrect Password")
        }


    }
    else {
        alert("Invalid Account Number")
    }
}

function deposit() {
    result.innerHTML = `<div class="w-[100%] border border-white bg-white/70 p-8">
                <h1 class="text-center text-4xl font-black mb-8">DEPOSIT</h1>
                <input id="accno3" class="bg-white w-full rounded-2xl p-5" type="number" placeholder="Enter Account Number">
                <input id="amount" class="bg-white w-full rounded-2xl mt-5 p-5" type="number" placeholder="Enter Amount">
                <h1 class="text-center mt-5"><button onclick="deposited()" class="bg-blue-500 text-white p-3 text-xl font-bold rounded-2xl hover:bg-blue-600">Deposit</button></h1>
                <p id="show"></p>
            </div>`
}


function withdraw() {
    result.innerHTML = `<div class="w-[100%] border border-white bg-white/70 p-8">
                <h1 class="text-center text-4xl font-black mb-8">WITHDRAW</h1>
                <input id="accno4" class="bg-white w-full rounded-2xl p-5" type="number" placeholder="Enter Account Number">
                <input id="cash" class="bg-white w-full rounded-2xl mt-5 p-5" type="number" placeholder="Enter Amount">
                <h1 class="text-center mt-5"><button onclick="withdrawed()" class="bg-blue-500 text-white p-3 text-xl font-bold rounded-2xl hover:bg-blue-600">Withdraw</button></h1>
                <p id="output"></p>

            </div>`
}


function deposited() {
    let key3 = accno3.value
    let dep = Number(amount.value)


    const data = JSON.parse(localStorage.getItem(key3))
    data.balance += dep

    localStorage.setItem(key3, JSON.stringify(data))

    show.innerHTML = ` <h1 class="text-center text-2xl font-bold text-green-500">Deposited ${dep}</h1>`
    // dispbal.innerText = `Available Balance: ${data.balance}
    loadUser()

    // alert("Deposited Successfully")

    accno3.value = ""
    amount.value = ""


}


function withdrawed() {
    let key4 = accno4.value
    let deb = Number(cash.value)

    const debit = JSON.parse(localStorage.getItem(key4))
    if (deb > debit.balance) {
        alert("Insufficient fund")

    }
    else {
        debit.balance -= deb
        localStorage.setItem(key4, JSON.stringify(debit))
        // alert("Transaction Succesful")
        output.innerHTML = ` <h1 class="text-center text-xl font-bold text-green-500">Withdrawed ${deb}</h1>`
        // dispbal.innerText = `Available Balance: ${debit.balance}`
        loadUser()
        accno4.value = ""
        cash.value = ""

    }

}

if (window.location.pathname.includes("dashboard.html")) {
    loadUser()
    const key = localStorage.getItem("loggedUser")

    if (key) {
        const user = JSON.parse(localStorage.getItem(key))

        document.getElementById("greeting").innerHTML = `
        Welcome ${user.name}<br>
        <span class="text-3xl">Available Balance: ${user.balance}</span>
        `

        document.getElementById("dispbal").innerText =
            `Available Balance: ${user.balance}`
    }
}

function loadUser() {
    const key = localStorage.getItem("loggedUser")

    if (key) {
        const user = JSON.parse(localStorage.getItem(key))

        document.getElementById("greeting").innerHTML = `
        Welcome ${user.name}<br>
        <span class="text-3xl">Available Balance: ${user.balance}</span>
        `
    }
}