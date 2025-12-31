import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { PdfFilesResponse, PdfFile } from './my-submissions.model';

@Injectable({
  providedIn: 'root' // Or provide in MySubmissionsModule
})
export class MySubmissionsService {
  private apiUrl = 'http://192.168.1.203:8000/pdf_files';

  constructor(private http: HttpClient) { }

  getPdfFiles(): Observable<PdfFile[]> {
    return this.http.get<PdfFilesResponse>(this.apiUrl).pipe(
      map(response => response.files), // Extract the 'files' array from the response
      catchError(this.handleError)
    );
  }

  deletePdfFile(fileName: string): Observable<any> { // The response type might be unknown or just a success status
    // Ensure the fileName already includes .pdf, as per API: http://192.168.1.203:8000/pdf_files/susan.pdf
    // If fileName from card.title doesn't include .pdf, it needs to be appended here.
    // Assuming card.title (which is file.name from GET API) is already like "susan.pdf"
    const deleteUrl = `${this.apiUrl}/${fileName}`;
    return this.http.delete(deleteUrl).pipe(
      catchError(this.handleDeleteError)
    );
  }

  private handleError(error: any) {
    console.error('An error occurred while fetching PDF files:', error);
    // Could be a client-side or network error, or a backend error response
    // For a user-facing error, you might transform it or log it to a monitoring service
    return throwError(() => new Error('Something went wrong while fetching PDF files; please try again later.'));
  }

  private handleDeleteError(error: any) {
    console.error('An error occurred while deleting the PDF file:', error);
    // Consider the structure of the error response from your delete API
    // For example, if it returns a JSON error: `error.error.message` or `error.message`
    const errorMessage = error.error?.message || error.message || 'Something went wrong while deleting the file.';
    return throwError(() => new Error(errorMessage));
  }
}
