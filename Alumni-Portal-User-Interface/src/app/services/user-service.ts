import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
 private baseUrl = 'https://localhost:7060/api/User';

  constructor(private http: HttpClient) {}

  //  for getting all users
  getAllUsers(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }

}