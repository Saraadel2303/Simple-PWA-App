function Employee(name , age ,department) {
    this.Name = name;
    this.Age = age
    this.Department = department;

    this.setSalary = function(value) {
        salary = value + value * 0.1;
    }
    this.getSalary = function() {
        return salary;
    }
    this.toString = function() {
        return "StudenName:" + this.Name + " StudentAge:" + this.Age; 
    }
}


function validatInput() {
    document.getElementById("nameError").innerHTML= "";
    document.getElementById("ageError").innerHTML= "";
    document.getElementById("salaryError").innerHTML= "";
    document.getElementById("deptError").innerHTML= "";

    var name=document.getElementById("name").value;
    var age=document.getElementById("age").value;
    var salary=document.getElementById("salary").value;
    var department=document.getElementById("departmentSelect").value;

    var valid = true

    if (name === "" || !isNaN(name)) {
       document.getElementById("nameError").innerHTML= "Name is required"; 
       valid = false;  
    }

    if (isNaN(age) || age < 25 || age > 60) {
       document.getElementById("ageError").innerHTML= "Age should be from 25:60"; 
       valid = false;  
    }

    if (isNaN(salary) || salary === "") {
       document.getElementById("salaryError").innerHTML= "Salary should be a number"; 
       valid = false;  
    }
    if (department === "") {
       document.getElementById("deptError").innerHTML= "Please select a department"; 
       valid = false;  
    }

return valid ;
}

var empArray = [];

function getInputData() {
    var name=document.getElementById("name").value;
    var age=document.getElementById("age").value;
    var salary=document.getElementById("salary").value;
    var department=document.getElementById("departmentSelect").value;

    var newEmp = new Employee(name , Number(age) , department)
    newEmp.setSalary(Number(salary));
    empArray.push(newEmp);
    return newEmp
}

function createNewTr(empObject) {
    var newTr = document.createElement("tr")

    for(var key in empObject ) {
        if (typeof empObject[key] !== "function") {
            var newTd = document.createElement("td")
            newTd.innerText = empObject[key]
            newTr.appendChild(newTd);
        }
    }

    var salaryTd = document.createElement("td");
    salaryTd.innerText = empObject.getSalary();
    newTr.appendChild(salaryTd);

    var deleteTd=document.createElement("td");
    var deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete"
    deleteBtn.onclick = function () {
        var index = empArray.indexOf(empObject)
        if (index !== -1) {
            empArray.splice(index , 1);
            newTr.remove();
        }  
    }
    deleteTd.appendChild(deleteBtn);
    newTr.appendChild(deleteTd);

    document.getElementById("employeeBody").appendChild(newTr);
}


function addNewEmployee(e) {
    e.preventDefault();

    if (!validatInput()) return;
    var empObj = getInputData();
    createNewTr(empObj);   
}

function sortByName() {
     empArray.sort(function (a , b) {
        if (a.Name > b.Name) return 1;
        if (a.Name < b.Name) return -1;
        return 0
});
 rebuildTable(empArray); 
}

function sortByDept() {
     empArray.sort(function (a , b) {
        if (a.Department > b.Department) return 1;
        if (a.Department < b.Department) return -1;
        return 0
});
 rebuildTable(empArray); 
}

document.getElementById("sortSelect").onchange = function(){
    var selected = this.value;
    if (selected === "name") {
    sortByName();
  } else if (selected === "department") {
    sortByDept();
  }
}
   

document.getElementById("filterSelect").onchange = function () {
    var selected = this.value;
    var filtered = [];

    if (selected === "gt50") {
        filtered = empArray.filter(function(emp) {
          return  emp.Age > 50;
        })
    } else if(selected === "le50"){
        filtered = empArray.filter(function(emp) {
          return emp.Age <= 50; 
        })
    }else{
        filtered = empArray;
    }
     rebuildTable(filtered);
}


function rebuildTable(array) {
    document.getElementById("employeeBody").innerHTML = "";
    for (var i = 0; i < array.length; i++) {
        createNewTr(array[i]) ;
    }
}


window.onload = function() {
  document.getElementById("Add").onclick = function(e) {
    addNewEmployee(e);
    
  };
}