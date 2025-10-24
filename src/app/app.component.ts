import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface College {
  id?: number;
  name: string;
  location: string;
  email: string;
  phoneNumber: number;
  establishedYear: number;
  numberOfDepartments: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  colleges: College[] = [];
  collegeToUpdate: College = {
    name: '',
    location: '',
    email: '',
    phoneNumber: 0,
    establishedYear: 0,
    numberOfDepartments: 0
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getColleges();
  }

  getColleges() {
    this.http.get<College[]>('http://localhost:8080/api/college').subscribe(data => {
      this.colleges = data;
    });
  }

  addCollege(form: any) {
    if (form.valid) {
      this.http.post('http://localhost:8080/api/college', form.value).subscribe(() => {
        form.resetForm();
        this.getColleges();
      });
    }
  }

  editCollege(college: College) {
    this.collegeToUpdate = { ...college };
  }

  updateCollege() {
    this.http.put(`http://localhost:8080/api/college/${this.collegeToUpdate.id}`, this.collegeToUpdate)
      .subscribe(() => this.getColleges());
  }

  deleteCollege(college: College) {
    this.http.delete(`http://localhost:8080/api/college/${college.id}`)
      .subscribe(() => this.getColleges());
  }
}
