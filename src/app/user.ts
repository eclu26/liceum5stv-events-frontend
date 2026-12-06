import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class User {
    private http = inject(HttpClient);

    private readonly API_URL = environment.apiUrl;

    postRegister(data: any): Observable<any> {
        return this.http.post(`${this.API_URL}/users/register`, data);
    }

    postAuth(data: any): Observable<any> {
        return this.http.post(`${this.API_URL}/users/auth`, data);
    }

    getCheckLoggedUser(token: any): Observable<any> {
        return this.http.get(`${this.API_URL}/users/check-logged-user`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    getUser(id: any): Observable<any> {
        return this.http.get(`${this.API_URL}/users/${id}`);
    }
    getAll(): Observable<any> {
        return this.http.get(`${this.API_URL}/users/get-all`);
    }
}
