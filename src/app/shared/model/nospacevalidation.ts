
import { AbstractControl, ValidationErrors } from "@angular/forms";


export class nospacevalidation{
    static nospace(control: AbstractControl): ValidationErrors | null {
        let val:string = control.value

        if(!val){
            return null
        }

        if(val.includes(' ')){
            return {
                nospacebar:'space is not allowed'
            }
        }else{
            return null
        }
    }
}