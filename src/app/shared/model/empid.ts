import { AbstractControl, ValidationErrors } from "@angular/forms";


export class empidvalidators{
    static empIdvalid(control : AbstractControl) : ValidationErrors | null {
        let val:string =  control.value

        if(!val){
            return null
        }


        let empregex = /^[A-Z]\d{3}$/

        let isValid = empregex.test(val)


        if(isValid){
            return null
        }else{
            return {
                invalidempid:'invalid Employee Id Ex:(E123)'
            }
        }
    }

   
}