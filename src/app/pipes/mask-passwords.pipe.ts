import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'maskPasswords'
})
export class MaskPasswordsPipe implements PipeTransform {

  transform(password:string): string{
    const size=password.length
    let maskPassword='';
    for (let i=0;i<=size;i++){
      
      maskPassword=maskPassword+'*';

    }
    return maskPassword;

  }

}
