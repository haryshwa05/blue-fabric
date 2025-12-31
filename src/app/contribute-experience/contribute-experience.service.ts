import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface FileUploadResponse {
  message: string;
  // Add other potential response fields if your API returns more
}

@Injectable({
  providedIn: 'root'
})
export class ContributeExperienceService {
  private apiUrl = 'http://192.168.1.203:8000/upload_pdf';

  constructor(private http: HttpClient) { }

  uploadPdf(file: File): Observable<FileUploadResponse> {
    const formData = new FormData();
    formData.append('file', file, file.name);

    // HttpClient sets Content-Type to multipart/form-data automatically with FormData
    // Do not set it manually, as it needs a boundary parameter set by the browser.
    return this.http.post<FileUploadResponse>(this.apiUrl, formData, {
      // Report progress if needed in the future, for now keeping it simple
      // reportProgress: true,
      // observe: 'events', 
    }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Unknown error!';
    if (error.error instanceof ErrorEvent) {
      // Client-side errors
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side errors
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      if (error.error && error.error.message) { // If server sends a message field in error response
        errorMessage += `\nServer Message: ${error.error.message}`;
      }
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
