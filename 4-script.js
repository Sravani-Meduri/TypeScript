//interface --> contract
//intrface is nothing but a  contract .. where we are going to provide the methods into it.
class Agricultureclass {
    getCropList() {
        return 1;
    }
    PrintCropList() {
        console.log("Prinitng the crop list details");
    }
    getFundReliefForSeptember() {
        return [1, 2, 3, 4];
    }
    getAgriIncome() {
        return "1000rupees";
    }
}
class cssImplementation {
    getJavaScriptStudents() {
        return ["Sravani", "Mounica", "Bhavya"];
    }
}
//in typescript, we call methods by using below
let agricultureclass = new Agricultureclass();
agricultureclass.PrintCropList();
console.log(agricultureclass.getAgriIncome());
