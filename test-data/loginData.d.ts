declare module "test-data/loginData.json" {
    interface UserData {
        username: string;
        password: string;
    }
    interface LoginData {
        validUser: UserData;
        invalidUser: UserData;
        nullUsername: UserData;
        nullPassword: UserData;
        nullCredentials: UserData;
        lockedOutUser: UserData;
    }
    const value: LoginData;
    export default value;
}