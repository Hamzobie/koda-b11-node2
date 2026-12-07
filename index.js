import moment from "moment";
import readline from "readline"
import { createInterface } from "readline";

const rl = createInterface({
    input : process.stdin,
    output : process.stdout
})

const userInput = (question) => {
    return new Promise((resolve) => {
        rl.question(question,(answer)=>{
            resolve(answer)
        })
    })
}

// console.log(moment("25-13-2026","DD-MM-YYYY").isValid())

const convertDate = async ()=>{
    let open = true
    while(open){
        console.log("Convert Tanggal".padStart(20,"=")+"".padEnd(10,"="))
        const input = await userInput("\nMasukan tanggal dengan format DD-MM-YYYY : ")
        if(moment(input,"DD-MM-YYYY").isValid() && input.length == 10){
            let newDate = moment(input,"DD-MM-YYYY").format("DD/MM/YYYY")
            console.log("\nHasil Convert Menjadi DD/MM/YYYY : "+newDate)
            const again = await userInput("Ingin Konversi lagi ? : (y/n)")
            if(again.trim().toLowerCase() === "n"){
                console.clear()
                open = false
            }else{
                console.clear()
            }
            
        }else{
            console.clear()
            console.log("Format salah")
        }
    }
    rl.close()
}

const convertDateMan = async ()=>{
    let open = true
    while(open){
        console.log("Convert Tanggal".padStart(20,"=")+"".padEnd(10,"="))
        const input = await userInput("\nMasukan tanggal dengan format DD-MM-YYYY : ")
        const arr = input.split("-")
        if(arr.length==3 && arr[1]<=12){
            let newDate = input.replaceAll("-","/")
            console.log("\nHasil Convert Menjadi DD/MM/YYYY : "+newDate)
            const again = await userInput("Ingin Konversi lagi ? : (y/n)")
            if(again.trim().toLowerCase() === "n"){
                console.clear()
                open = false
            }else{
                console.clear()
            }
            
        }else{
            console.clear()
            console.log("Format salah")
        }
    }
    rl.close()
}


// convertDate()
convertDateMan()