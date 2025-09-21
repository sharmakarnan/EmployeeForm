import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { postService } from '../services/postService';

@Component({
  selector: 'app-emp-list',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterOutlet],
  templateUrl: './emp-list.html',
  styleUrls: ['./emp-list.scss']
})
export class EmpList implements OnInit {
  employee: any | null = null;   // default null, not {}
  

  constructor(
    private route: ActivatedRoute,
    private employeeService: postService,
    private router: Router,
     private cdr: ChangeDetectorRef
  ) {}

ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  console.log("Route ID:", id);

  if (id) {
    this.employeeService.getEmployeeById(id).subscribe({
      next: (data: any) => {
        console.log("API Response:", data);
        this.employee = data;
        this.cdr.detectChanges(); 

      },
      error: (err) => {
        console.error("Error fetching employee", err);
        this.employee = null;
         this.cdr.detectChanges(); 

      }
    });
  } else {
    console.warn("No ID found in route params");
  }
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


  goBack() {
    this.router.navigate(['/helper']);
    this.cdr.detectChanges(); 

  }

  goHome(){
    this.router.navigate(['/']);
    this.cdr.detectChanges(); 
  }
}
