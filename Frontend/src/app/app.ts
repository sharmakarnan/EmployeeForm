import { ChangeDetectorRef, Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, RouterModule    ,CommonModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  title = 'AngularForms';

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

goForm(){
   this.router.navigate(['/']);
   this.cdr.detectChanges();
}

goList(){
  this.router.navigate(['/helper']);
  this.cdr.detectChanges();
}

}
