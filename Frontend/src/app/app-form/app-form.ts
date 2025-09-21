import { ChangeDetectorRef, Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';  
import { postService } from '../services/postService';
import { error } from 'node:console';

@Component({
  selector: 'app-form',   
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    HttpClientModule,
    RouterModule,
    RouterOutlet   
  ],
  templateUrl: './app-form.html',  
  styleUrls: ['./app-form.scss']
})
export class AppForm {
  
 
        
  constructor(private post: postService,
     private router: Router,
    private cdr: ChangeDetectorRef

    ) {}

  data: any = {};
  countries: any[] = [];
  states: any[] = [];
   cities: any[] = [];
   employees: any[] = [];
 

  onSubmit() {
  console.log('Form submitted');
  alert(JSON.stringify(this.data));
  
  this.post.createPost(this.data).subscribe({
    next: (res: any) => {
      console.log('Data saved successfully:', res);
      alert('Form submitted successfully!');
      this.router.navigate(['/helper']);
      this.cdr.detectChanges(); 
    },
    error: (err: any) => {
      console.error('Error saving data:', err.error);
      alert(err.error);
    }
  });
}


ngOnInit(): void {
  this.loadCountries();
}

loadCountries() {
    this.post.getCountries().subscribe({
      next: (res: any) => {
        console.log('Countries fetched:', res);
        this.countries = res;   
      },
      error: (err: any) => {
        console.error('Error fetching countries:', err);
      }
    });
  }

onCountryChange(event: any) {
  const selectedOption = event.target.selectedOptions[0];
  const countryName = selectedOption.value;
  const countryCode = selectedOption.getAttribute('data-code');

  this.data.countryName = countryName;

  if (!countryCode) {
    this.states = [];
    this.cities = [];
    this.data.statename = '';
    this.data.cityname = '';
    return;
  }

  this.post.getStates(countryCode).subscribe({
    next: (res) => {
      this.states = res;
      this.cities = []; 
      this.data.statename = '';
      this.data.cityname = '';
    },
    error: (err: any) => console.error('Error fetching states:', err)
  });
}

onStateChange(event: any) {
  const selectedOption = event.target.selectedOptions[0];
  const statename = selectedOption.value;
  const statecode = selectedOption.getAttribute('data-code');

  this.data.statename = statename;

  if (!statecode) {
    this.cities = [];
    this.data.cityname = '';
    return;
  }

  this.post.getCities(statecode).subscribe({
    next: (res : any) => {
      this.cities = res;
      this.data.cityname = ''; 
      
    },
    error: (err) => console.error('Error fetching cities:', err)
  });
}



dobError: string | null = null;
joiningDateError: string | null = null;

onDobChange(event: any) {
  const dob = new Date(event.target.value);
  const today = new Date();

  if (dob > today) {
    this.dobError = "Date of Birth cannot be in the future";
    this.data.age = null;
    return;
  }

  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  const dayDiff = today.getDate() - dob.getDate();
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;

  this.data.age = age; 

  if (age < 20) {
    this.dobError = "You must be at least 20 years old";
  } else {
    this.dobError = null;
  }
}


validateJoiningDate(event: any) {
  const selectedDate = new Date(event.target.value);
  const today = new Date();

  if (selectedDate > today) {
    this.joiningDateError = "Joining Date cannot be in the future";
  } else {
    this.joiningDateError = null;
  }
}




goBack(){
  this.router.navigate(['/helper']);
  this.cdr.detectChanges(); 
}

}
