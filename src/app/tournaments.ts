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

    postCreate(token: any, data: any): Observable<any> {
        return this.http.post(`${this.API_URL}/tournaments/create`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    postAddMember(token: any, tournamentId: any, data: any): Observable<any> {
        return this.http.post(`${this.API_URL}/tournaments/${tournamentId}/add-member`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    deleteMember(token: any, tournamentId: any, teamId: any): Observable<any> {
        return this.http.delete(`${this.API_URL}/tournaments/${tournamentId}/members/${teamId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
    }

    deleteTournament(token: any, tournamentId: any): Observable<any> {
        return this.http.delete(`${this.API_URL}/tournaments/${tournamentId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
    }
}
