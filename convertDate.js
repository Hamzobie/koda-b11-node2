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


export const convertDate = async ()=>{
    let open = true
    while(open){
        console.log("Convert Tanggal".padStart(40,"=")+"".padEnd(30,"="))
        const input = await userInput("\nMasukan tanggal dengan format DD-MM-YYYY : ")
        if(moment(input,"DD-MM-YYYY").isValid()){
            let newDate = moment(input,"DD-MM-YYYY").format("DD/MM/YYYY")
            console.log("\nHasil Convert Menjadi DD/MM/YYYY : "+newDate)
            const again = await userInput("Ingin Konversi lagi ? : (y/n) ")
            if(again.trim().toLowerCase() === "n"){
                console.clear()
                open = false
            }else{
                console.clear()
            }
            
        }else{
            console.clear()
            console.log("Format tanggal salah")
        }
    }
    rl.close()
}

export const convertDateMan = async ()=>{
    let open = true
    while(open){
        console.log("Convert Tanggal".padStart(40,"=")+"".padEnd(30,"="))
        const input = await userInput("\nMasukan tanggal dengan format DD-MM-YYYY : ")
        const arr = input.split("-")
        const tanggal = [31,28,31,30,31,30,31,31,30,31,30,31]
        if(parseInt(arr[2])%4 ==0){
            tanggal[1]=29
        }
        if(arr.length === 3 && parseInt(arr[0])<=tanggal[parseInt(arr[1])-1]){
            let newDate = input.replaceAll("-","/")
            console.log("\nHasil Convert Menjadi DD/MM/YYYY : "+newDate)
            const again = await userInput("Ingin Konversi lagi ? : (y/n) ")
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


