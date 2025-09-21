package com.example.demo.Entity;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "Employee")
public class Employee {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY) 
	private int id;
	
	@Column(name = "firstName")
	private String firstName;
	
	@Column(name = "lastName")
	private String lastName;
	
	@Column(name = "email")
	private String email;
	
	@Column(name = "phoneNumber")
	private String phoneNumber;
	
	@Column(name = "dob")
	private LocalDate dob;
	
	@Column(name = "joiningDate")
	private LocalDate joiningDate;
	
	@Column(name = "gender")
	private String gender;
	
	@Column(name = "maritalStatus")
	private String maritalStatus;
	
	@Column(name = "age")
	private String age;
	
	@Column(name = "address")
	private String address;
	
	@Column(name = "countryName")
	private String countryName;
	
	@Column(name = "statename")
	private String statename;
	
	@Column(name = "cityname")
	private String cityname;
	
	
	public Employee() {
		super();
	}
	
	public Employee(String email) {
		super();
		this.email = email;
	}

	

	public Employee(int id, String firstName, String lastName, String email, String phoneNumber, LocalDate dob,
			LocalDate joiningDate, String gender, String maritalStatus, String age, String address, String countryName,
			String statename, String cityname) {
		super();
		this.id = id;
		this.firstName = firstName;
		this.lastName = lastName;
		this.email = email;
		this.phoneNumber = phoneNumber;
		this.dob = dob;
		this.joiningDate = joiningDate;
		this.gender = gender;
		this.maritalStatus = maritalStatus;
		this.age = age;
		this.address = address;
		this.countryName = countryName;
		this.statename = statename;
		this.cityname = cityname;
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getFirstName() {
		return firstName;
	}

	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}

	public String getLastName() {
		return lastName;
	}

	public void setLastName(String lastName) {
		this.lastName = lastName;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPhoneNumber() {
		return phoneNumber;
	}

	public void setPhoneNumber(String phoneNumber) {
		this.phoneNumber = phoneNumber;
	}

	public LocalDate getDob() {
		return dob;
	}

	public void setDob(LocalDate dob) {
		this.dob = dob;
	}

	public String getGender() {
		return gender;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}

	public String getMaritalStatus() {
		return maritalStatus;
	}

	public void setMaritalStatus(String maritalStatus) {
		this.maritalStatus = maritalStatus;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}
	
	public String getCountryName() {
		return countryName;
	}

	public void setCountryName(String countryName) {
		this.countryName = countryName;
	}

	public String getStatename() {
		return statename;
	}

	public void setStatename(String statename) {
		this.statename = statename;
	}

	public String getCityname() {
		return cityname;
	}

	public void setCityname(String cityname) {
		this.cityname = cityname;
	}

	public LocalDate getJoiningDate() {
		return joiningDate;
	}

	public void setJoiningDate(LocalDate joiningDate) {
		this.joiningDate = joiningDate;
	}

	public String getAge() {
		return age;
	}

	public void setAge(String age) {
		this.age = age;
	}

	@Override
	public String toString() {
		return "Employee [id=" + id + ", firstName=" + firstName + ", lastName=" + lastName + ", email=" + email
				+ ", phoneNumber=" + phoneNumber + ", dob=" + dob + ", joiningDate=" + joiningDate + ", gender="
				+ gender + ", maritalStatus=" + maritalStatus + ", age=" + age + ", address=" + address
				+ ", countryName=" + countryName + ", statename=" + statename + ", cityname=" + cityname + "]";
	}

	

	

	

}
