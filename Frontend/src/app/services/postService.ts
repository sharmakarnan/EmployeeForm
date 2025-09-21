import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class postService {
  
  private apiUrl = 'http://localhost:8083/api/saveEmployee';
  private baseUrl = 'http://localhost:8083/api/getAllEmployee'; 
  private empUrl = 'http://localhost:8083/api/getEmployeeById'; 
  private delUrl = 'http://localhost:8083/api/deleteEmployeeById';   
  private updUrl = 'http://localhost:8083/api/updateEmployeeById';   
  private ctryUrl = 'http://localhost:8083/api/getCountryList';
  private stateUrl = 'http://localhost:8083/api/getState';
  private cityUrl = 'http://localhost:8083/api/getCity';



  constructor(private http: HttpClient) {}

  createPost(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  getEmployee(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  getEmployeeById(id: number): Observable<any> {
    return this.http.get<any>(`${this.empUrl}/${id}`);  
  }

  deleteEmployee(id: number): Observable<any> {
  return this.http.delete<any>(`${this.delUrl}/${id}`);
}

updateEmployee(id: number, data: any): Observable<any> {
  return this.http.put(`${this.updUrl}/${id}`, data);
}

 getCountries(): Observable<string[]> {
    return this.http.get<string[]>(this.ctryUrl);
  }

   getStates(countryCode: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.stateUrl}/${countryCode}`);
  }

  getCities(stateCode: string): Observable<any[]> {
  return this.http.get<any[]>(`${this.cityUrl}/${stateCode}`);
}

}
