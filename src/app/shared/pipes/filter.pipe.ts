import { Pipe, PipeTransform } from "@angular/core";
import { Iplayer } from "../models/player";

@Pipe({
    name:'filterPlayer'
})

export class FilterPipe implements PipeTransform{

    transform(
        value: Array<Iplayer>,
        searchValue:string,
        selectedValue:string
    ) :Array<Iplayer>{

        if(!searchValue){
            return value;
        }

        let filstervalue = value.filter((p:any)=>{

            return p[selectedValue]
            .toString()
            .toLowerCase()
            .includes(searchValue.toLowerCase())

        })

        return filstervalue;
    }

}