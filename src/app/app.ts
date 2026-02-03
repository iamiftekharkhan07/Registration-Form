import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'registration';

  username:string="";
  password:string="";
  confirmPassowrd:string="";
  gender:string="";
  country:string="";
  licenseAgreement:boolean=false;

  msg:string="";

  RegisterClick(){
    this.msg="Username : "+this.username+"<br> Password : "+this.password+"<br> Confirm Password : "+this.confirmPassowrd+
    "<br> Gender : "+this.gender+"<br> Country : "+this.country+
    "<br> License Agreement : "+this.licenseAgreement;
  }
}
