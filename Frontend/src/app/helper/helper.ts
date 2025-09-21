import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import {  Router, RouterModule, RouterOutlet } from '@angular/router';
import { postService } from '../services/postService';



@Component({
  selector: 'app-helper',
  standalone: true,
  imports: [CommonModule, RouterModule,RouterOutlet],
   providers: [DatePipe],
  templateUrl: './helper.html'
})
export class Helper implements OnInit {
   employees: any[] = []; 
   constructor(private get: postService,
     private router: Router,
    private cdr: ChangeDetectorRef

    ) {} 


   ngOnInit(): void {
      
  this.get.getEmployee().subscribe({
    next: (res: any) => {
       console.log(res);
      this.employees = res;  
      this.cdr.detectChanges();   
    },
    error: (err: any) => {
      console.error('Error fetching employees', err);
      // alert('Failed to load employees');
    }
  });
} 
      viewDetails(id: number) 
          { 

            this.router.navigate(['/emp-list', id]); 
            this.cdr.detectChanges();             
          }



    deleteEmp(id: number) {
  if (confirm('Are you sure you want to delete this employee : ' + id)) {
    this.get.deleteEmployee(id).subscribe({
      next: (res: any) => {
        alert(res.message); 
        this.employees = this.employees.filter(emp => emp.id !== id); 
        this.cdr.detectChanges(); 
      },
      error: (err: any) => {
        console.error(err);
        alert('Failed to delete employee');
      }
    });
  }
}


     updateEmp(id: number) {
  this.router.navigate(['/emp-update', id]);
  this.cdr.detectChanges(); 
   }



   goBack(){
    this.router.navigate(['/']);
    this.cdr.detectChanges(); 
   }


   getAge(dob: string | Date): number | null {
  if (!dob) return null;

  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;

  return age;
}


  }