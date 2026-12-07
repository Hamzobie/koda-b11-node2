import moment from "moment";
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



