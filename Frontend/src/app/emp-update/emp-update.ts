import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';  
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { postService } from '../services/postService';

@Component({
  selector: 'app-emp-update',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterOutlet], 
  templateUrl: './emp-update.html'
})
export class EmpUpdate implements OnInit {
  data: any = {};
  countries: any[] = [];
  states: any[] = [];
   cities: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: postService,
    private post : postService,
    private cdr: ChangeDetectorRef

  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
     this.loadCountries();
    this.service.getEmployeeById(id).subscribe({
      next: (res) => {
        this.data = res;
       this.cdr.detectChanges(); 

      },
      error: (err) => {
        console.error(err);
        alert('Failed to load employee details');

      }
    });
  }

  onSubmit(form: any) {
    if (form.valid) {
      this.service.updateEmployee(this.data.id, this.data).subscribe({
        next: (res) => {
          alert('Employee updated successfully!');
          this.router.navigate(['/helper']);
         this.cdr.detectChanges(); 
         
        },
        error: (err) => {
          console.error(err);
          alert('Failed to update employee');

        }
      });
    } else {
      form.form.markAllAsTouched();
    }
  }

// ngOnInit(): void {
//   this.loadCountries();
// }

loadCountries() {
    this.post.getCountries().subscribe({
      next: (res: any) => {
        console.log('Countries fetched:', res);
        this.countries = res;  
        this.cdr.detectChanges(); 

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
    next: (res: any) => {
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
    error: (err: any) => console.error('Error fetching cities:', err)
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


}
