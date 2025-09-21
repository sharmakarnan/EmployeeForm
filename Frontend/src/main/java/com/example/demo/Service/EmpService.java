package com.example.demo.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import com.example.demo.DTO.EmpSaveDTO;
import com.example.demo.DTO.EmpUpdateDTO;
import com.example.demo.Entity.Employee;

public interface EmpService {

	String addEmp(EmpSaveDTO empSaveDTO);

	List<Employee> getAllEmployee();

	Optional<Employee> getEmployee(int id);

	void deleteEmployee(int id);

	Employee updateEmployee(int id, EmpUpdateDTO empUpdateDTO);

	List<Map<String, Object>> getCountry();

	List<Map<String, Object>> getState(String countrycode);

	List<Map<String, Object>> getCity(String statecode);

}
