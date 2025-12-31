import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginPageService } from './login-page.service';
import { LoginRequest, LoginResponse, LoginErrorResponse, RegisterRequest, RegisterErrorResponse } from './login-page.model';

@Component({
  selector: 'app-login-page',
  standalone: false,
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent {
  isSignUpModeActive = false; // false = Login form visible, true = Sign Up form visible
  isFormSubmittedSuccessfully = false; // Controls the "active" state (checkmark)

  // Properties for login form
  loginUsername = '';
  loginPassword = '';
  isLoading = false;
  errorMessage: string | null = null;

  // Properties for Sign Up form
  signUpUsername = '';
  signUpPassword = '';
  signUpRetypePassword = '';
  signUpPasswordVisible = false;
  signUpRetypePasswordVisible = false;
  isSigningUp = false; // For sign up button
  signUpErrorMessage: string | null = null;
  signUpSuccessMessage: string | null = null; // For success message

  constructor(
    private loginPageService: LoginPageService,
    private router: Router
  ) { }

  switchToSignUp(): void {
    this.isSignUpModeActive = true;
    this.isFormSubmittedSuccessfully = false;
    this.errorMessage = null;
    this.isLoading = false;
    this.loginUsername = ''; // Clear form fields
    this.loginPassword = '';
    this.signUpErrorMessage = null;
    this.signUpSuccessMessage = null;
    this.isSigningUp = false;
    this.signUpUsername = '';
    this.signUpPassword = '';
    this.signUpRetypePassword = '';
    this.signUpPasswordVisible = false;
    this.signUpRetypePasswordVisible = false;
  }

  switchToLogin(): void {
    this.isSignUpModeActive = false;
    this.isFormSubmittedSuccessfully = false;
    this.errorMessage = null;
    this.isLoading = false;
    this.loginUsername = ''; // Clear form fields
    this.loginPassword = '';
    this.signUpErrorMessage = null;
    this.signUpSuccessMessage = null;
    this.isSigningUp = false;
    this.signUpUsername = '';
    this.signUpPassword = '';
    this.signUpRetypePassword = '';
    this.signUpPasswordVisible = false;
    this.signUpRetypePasswordVisible = false;
  }

  submitLoginForm(): void {
    if (this.isLoading) {
      return; // Prevent multiple submissions
    }
    if (!this.loginUsername || !this.loginPassword) {
      this.errorMessage = 'Please enter both username and password.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;
    this.isFormSubmittedSuccessfully = false; // Reset success state on new attempt

    const credentials: LoginRequest = {
      username: this.loginUsername,
      password: this.loginPassword
    };

    this.loginPageService.login(credentials).subscribe({
      next: (response: LoginResponse | LoginErrorResponse) => {
        this.isLoading = false;
        if ('access_token' in response && response.access_token) {
          this.isFormSubmittedSuccessfully = true;
          localStorage.setItem('accessToken', response.access_token);
          if (response.user_id) {
            localStorage.setItem('userId', String(response.user_id));
          }
          setTimeout(() => {
            this.router.navigate(['/agentforce-studio']);
          }, 1500); // Delay for animation
        } else if ('detail' in response) {
          this.errorMessage = (response as LoginErrorResponse).detail || 'Login failed. Please check your credentials.';
          this.isFormSubmittedSuccessfully = false;
        } else {
          this.errorMessage = 'An unexpected error occurred during login.';
          this.isFormSubmittedSuccessfully = false;
        }
      },
      error: (errorResponse: any) => {
        this.isLoading = false;
        this.isFormSubmittedSuccessfully = false;
        this.errorMessage = errorResponse.error?.detail || errorResponse.message || 'Login failed. Please try again.';
      }
    });
  }

  toggleSignUpPasswordVisibility(): void {
    this.signUpPasswordVisible = !this.signUpPasswordVisible;
  }

  toggleSignUpRetypePasswordVisibility(): void {
    this.signUpRetypePasswordVisible = !this.signUpRetypePasswordVisible;
  }

  submitSignUpForm(): void {
    if (this.isSigningUp) {
      return; // Prevent multiple submissions
    }
    this.signUpErrorMessage = null;
    this.signUpSuccessMessage = null;
    this.isFormSubmittedSuccessfully = false; // Don't use the shrink animation for sign-up text success

    if (!this.signUpUsername || !this.signUpPassword || !this.signUpRetypePassword) {
      this.signUpErrorMessage = 'Please fill in all fields.';
      return;
    }
    if (this.signUpPassword !== this.signUpRetypePassword) {
      this.signUpErrorMessage = 'Passwords do not match.';
      return;
    }

    this.isSigningUp = true;
    const registerData: RegisterRequest = {
      username: this.signUpUsername,
      password: this.signUpPassword
    };

    this.loginPageService.register(registerData).subscribe({
      next: (response: any) => { // Assuming 200 OK is success, response body might be empty or simple message
        this.isSigningUp = false;
        this.signUpSuccessMessage = 'User created successfully, please login to continue';
        // Clear form fields on success
        this.signUpUsername = '';
        this.signUpPassword = '';
        this.signUpRetypePassword = '';
        this.signUpPasswordVisible = false;
        this.signUpRetypePasswordVisible = false;
        // Do not trigger isFormSubmittedSuccessfully = true for text message success
      },
      error: (errorResponse: any) => {
        this.isSigningUp = false;
        this.signUpSuccessMessage = null; // Clear any previous success message
        this.signUpErrorMessage = errorResponse.error?.detail || errorResponse.message || 'Registration failed. Please try again.';
      }
    });
  }

  // Remove or repurpose existing methods like onSubmit if they are from the old form.
  // For example, if loginForm, isLoading, errorMessage were part of the old component:
  // loginForm: any; // Placeholder, should be properly typed or removed
  // isLoading = false;
  // errorMessage = '';
  // onSubmit() {}
}
