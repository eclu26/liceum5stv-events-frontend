import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Service()
export class TournamentsAPI {
    private http = inject(HttpClient);

    private readonly API_URL = environment.apiUrl;

    getAll(): Observable<any> {
        return this.http.get(`${this.API_URL}/tournaments/get-all`);
    }

    getMembers(id: any): Observable<any> {
        return this.http.get(`${this.API_URL}/tournaments/${id}/get-members`);
    }
}
