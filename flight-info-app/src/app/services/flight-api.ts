import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FlightInfoPayload } from '../models/flight-info.interface';

@Injectable({
  providedIn: 'root'
})
export class FlightApiService {
  private http = inject(HttpClient);
  private readonly API_URL = 'https://us-central1-crm-sdk.cloudfunctions.net/flightInfoChallenge';
  private readonly TOKEN = 'WW91IG11c3QgYmUgdGhlIGN1cmlvdXMgdHlwZS4gIEJyaW5nIHRoaXMgdXAgYXQgdGhlIGludGVydmlldyBmb3IgYm9udXMgcG9pbnRzICEh';
  private readonly CANDIDATE = 'Bharath';

  constructor() { }

  submitFlightInfo(flightData: FlightInfoPayload): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'token': this.TOKEN,
      'candidate': this.CANDIDATE
    });

    const formattedData = {
      ...flightData,
      arrivalDate: new Date(flightData.arrivalDate).toISOString()
    };

    return this.http.post(this.API_URL, formattedData, { headers });
  }
}
