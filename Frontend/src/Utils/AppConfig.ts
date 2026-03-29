class AppConfig {

    // By environment:
    public readonly environment = import.meta.env.MODE; // development / production
    public readonly isDevelopment = this.environment === "development";
    public readonly isProduction = this.environment === "production";
    private readonly host = this.isDevelopment ? "http://localhost:4000" : "https://www.northwind.com";

    // Server routes: 
	public readonly productsUrl = `${this.host}/api/products/`;
    public readonly employeesUrl = `${this.host}/api/employees/`;
    public readonly registerUrl = `${this.host}/api/register/`;
    public readonly loginUrl = `${this.host}/api/login/`;
    public readonly usersUrl = `${this.host}/api/users/`;
    public readonly mcpServerUrl = "https://pointedly-enteric-yee.ngrok-free.dev/sse";
    
    // GPT:
    public readonly chatGptUrl = "https://api.openai.com/v1/chat/completions";

    // .env:
    public readonly chatGptApiKey = import.meta.env.VITE_CHATGPT_API_KEY;
    public readonly recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
}

export const appConfig = new AppConfig();
