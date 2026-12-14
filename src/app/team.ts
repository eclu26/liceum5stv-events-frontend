import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Service()
export class Team {
    private http = inject(HttpClient);

    private readonly API_URL = environment.apiUrl;

    getAll(): Observable<any> {
        return this.http.get(`${this.API_URL}/teams/get-all`);
    }

    getMembers(id: any): Observable<any> {
        return this.http.get(`${this.API_URL}/teams/${id}/get-members`);
    }

    postCreate(token: any, data: any): Observable<any> {
        return this.http.post(`${this.API_URL}/teams/create`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    postAddMember(token: any, teamId: any, data: any): Observable<any> {
        return this.http.post(`${this.API_URL}/teams/${teamId}/add-member`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    deleteMember(token: any, teamId: any, userId: any): Observable<any> {
        return this.http.delete(`${this.API_URL}/teams/${teamId}/members/${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
    }

    deleteTeam(token: any, teamId: any): Observable<any> {
        return this.http.delete(`${this.API_URL}/teams/${teamId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
    }
}
