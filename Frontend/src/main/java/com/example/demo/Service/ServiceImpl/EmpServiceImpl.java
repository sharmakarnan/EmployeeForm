package com.example.demo.Service.ServiceImpl;


import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import com.example.demo.DTO.EmpSaveDTO;
import com.example.demo.DTO.EmpUpdateDTO;
import com.example.demo.Entity.Employee;
import com.example.demo.Repository.EmpRepo;
import com.example.demo.Service.EmpService;

@Service
public class EmpServiceImpl implements EmpService{
	
	@Autowired
	EmpRepo empRepo;	
	
	@Autowired
    private JdbcTemplate jdbcTemplate;

	@Override
	public String addEmp(EmpSaveDTO empSaveDTO) {
		
		if(empRepo.existsByEmail(empSaveDTO.getEmail())) {
			throw new RuntimeException("Email already exists");
		}
		
		if (empRepo.existsByPhoneNumber(empSaveDTO.getPhoneNumber())) {
	        throw new RuntimeException("Phone number already exists!");
	    }
		
		Employee emp = new Employee(
				0,
				empSaveDTO.getFirstName(),
				empSaveDTO.getLastName(),
				empSaveDTO.getEmail(),
				empSaveDTO.getPhoneNumber(),
				empSaveDTO.getDob(),
				empSaveDTO.getJoiningDate(),
				empSaveDTO.getGender(),
				empSaveDTO.getMaritalStatus(),
				empSaveDTO.getAge(),
				empSaveDTO.getAddress(),
				empSaveDTO.getCountryName(),
				empSaveDTO.getStatename(),
				empSaveDTO.getCityname()
				);
		
		empRepo.save(emp);
		
		return emp.getEmail();
	}

	@Override
	public List<Employee> getAllEmployee() {
		return empRepo.findAll();
	}

	@Override
	public Optional<Employee> getEmployee(int id) {
		return empRepo.findById(id);
	}

	@Override
	public void deleteEmployee(int id) {
		if(empRepo.existsById(id)) {
			 empRepo.deleteById(id);
		}else {
			throw new RuntimeException("Employee Not Found By Id " + id);
		}
		
	}

	@Override
	public Employee updateEmployee(int id, EmpUpdateDTO empUpdateDTO) {
 
		Employee empUpdate = empRepo.findById(id)
				.orElseThrow(() -> new RuntimeException("Employee not found with ID " + id));
				
		empUpdate.setFirstName(empUpdateDTO.getFirstName());
		empUpdate.setLastName(empUpdateDTO.getLastName());
		empUpdate.setEmail(empUpdateDTO.getEmail());
		empUpdate.setPhoneNumber(empUpdateDTO.getPhoneNumber());
		empUpdate.setDob(empUpdateDTO.getDob());
		empUpdate.setJoiningDate(empUpdateDTO.getJoiningDate());
		empUpdate.setGender(empUpdateDTO.getGender());
		empUpdate.setMaritalStatus(empUpdateDTO.getMaritalStatus());
		empUpdate.setAge(empUpdateDTO.getAge());
		empUpdate.setAddress(empUpdateDTO.getAddress());
		empUpdate.setCountryName(empUpdateDTO.getCountryName());
		empUpdate.setStatename(empUpdateDTO.getStatename());
		empUpdate.setCityname(empUpdateDTO.getCityname());
		
		
		return empRepo.save(empUpdate);
	}

	@Override
	public List<Map<String, Object>> getCountry() {
        String sql = "SELECT countryCode, countryName FROM country";
        return jdbcTemplate.queryForList(sql);
    }

	@Override
	public List<Map<String, Object>> getState(String countrycode) {
		System.out.println("Fetching country code in state table " +  countrycode);
		String str = "SELECT statecode, statename from state WHERE countrycode = ?";
		return jdbcTemplate.queryForList(str,countrycode);
	}

	@Override
	public List<Map<String, Object>> getCity(String statecode) {
		System.out.println("Fetching country code in state table " +  statecode);
	    String qry = "SELECT citycode, cityname FROM city WHERE statecode = ?";
		return jdbcTemplate.queryForList(qry,statecode);
	}

}
