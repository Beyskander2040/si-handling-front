import { UserModel } from "./user.model";

export class AuthModel {
  authToken: string;
  refreshToken: string;
  expiresIn: Date;
  user: UserModel; // Add this line


  setAuth(auth: AuthModel) {
    this.authToken = auth.authToken;
    this.refreshToken = auth.refreshToken;
    this.expiresIn = auth.expiresIn;
    this.user = auth.user; // Add this line

  }
}
