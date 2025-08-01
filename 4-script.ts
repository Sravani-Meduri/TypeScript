//interface --> contract
//intrface is nothing but a  contract .. where we are going to provide the methods into it.

interface IAgriService extends IAgriFarmerRelatedFundRelief{
    getCropList() : number
    PrintCropList() : void
}

interface IAgriGovtRelatedFundReeif{
    getFundReliefForSeptember() : number[];
}

interface IAgriFarmerRelatedFundRelief{
    getAgriIncome() : string;
}

interface IcscService{
    getJavaScriptStudents(): string[];
}

class Agricultureclass implements IAgriService, IAgriGovtRelatedFundReeif{
    getCropList() : number{
        return 1;
    }
        PrintCropList():void{
            console.log("Prinitng the crop list details");

        }
        getFundReliefForSeptember() : number[]{
            return [1,2,3,4];
        }
        getAgriIncome():string{
            return "1000rupees";
        }

    }

    class cssImplementation implements IcscService{
        getJavaScriptStudents(): string[]{
            return ["Sravani", "Mounica", "Bhavya"];
        }
    }

    //in typescript, we call methods by using below
    let agricultureclass = new Agricultureclass();
    agricultureclass.PrintCropList();
    console.log(agricultureclass.getAgriIncome());

    
    

        

