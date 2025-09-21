package com.example.demo.Controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.EmpSaveDTO;
import com.example.demo.DTO.EmpUpdateDTO;
import com.example.demo.Entity.Employee;
import com.example.demo.Service.EmpService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins="http://localhost:4200")
public class EmpController {
	
	@Autowired
	EmpService empService;
	
	@PostMapping("/saveEmployee")
	public ResponseEntity<?> saveEmployee(@RequestBody EmpSaveDTO empSaveDTO) {
		try {
			 String saveEmp = empService.addEmp(empSaveDTO);
			    Map<String, String> response = new HashMap<>();
			    response.put("message", "Added successfully");
			    response.put("status", "success");
			    System.out.println(saveEmp);
			    return ResponseEntity.ok(response);
		}catch(RuntimeException e) {
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	   
	}	
	
	  @GetMapping("/getAllEmployee")
	  public ResponseEntity<List<Employee>> getAllEmployee() {
		  return   ResponseEntity.ok(empService.getAllEmployee());
   }
	  
	  @GetMapping("/getCountryList")
	    public List<Map<String, Object>> getCountryList() {
	        return empService.getCountry();
	    }
	  
	  @GetMapping("/getState/{countrycode}")
	  public List<Map<String,Object>> getStateList(@PathVariable String countrycode){
		  List<Map<String,Object>> str = empService.getState(countrycode);
		  System.out.println(str);
		return str; 
	  }
	  
	  @GetMapping("/getCity/{statecode}")
	  public List<Map<String, Object>> getCity(@PathVariable String statecode){
		  List<Map<String, Object>> str = empService.getCity(statecode);
		  System.out.println(str);
		return str;	  
	  }
	 
	
	  @GetMapping("/getEmployeeById/{id}")
	  public ResponseEntity<Employee> getEmployee(@PathVariable int id){
		  ResponseEntity<Employee> str = empService.getEmployee(id)
				  .map(ResponseEntity::ok)
					.orElse(ResponseEntity.notFound().build());
		  System.out.println(str);
		return   str;
				
	 }	  
	  
	  @DeleteMapping("/deleteEmployeeById/{id}")
	  public ResponseEntity<Map<String, String>> deleteEmployee(@PathVariable int id) {
		  empService.deleteEmployee(id);
	      Map<String, String> response = new HashMap<>();
	      response.put("message", "Employee deleted successfully");
	      return ResponseEntity.ok(response);
	  }

	  
	  @PutMapping("/updateEmployeeById/{id}")
	  public ResponseEntity<Employee> updateEmployee(@PathVariable int id, @RequestBody  EmpUpdateDTO empUpdateDTO){
	      return ResponseEntity.ok(empService.updateEmployee(id,empUpdateDTO));
	  }

	  
	
	

	

}
