import OpenAI from "openai";
import { ChatCompletionCreateParamsNonStreaming } from "openai/resources";
import { Prompt } from "../Models/Prompt";
import { appConfig } from "../Utils/AppConfig";

class GptService {

    // OpenAI configuration:
    private openai = new OpenAI({ 
        apiKey: appConfig.chatGptApiKey,
        dangerouslyAllowBrowser: true // Only if we really want to do it in the frontend.
    });

    // Get GPT completion: 
    public async getCompletion(prompt: Prompt): Promise<string> {

        // Data to send: 
        const body: ChatCompletionCreateParamsNonStreaming = {
            model: "gpt-5",
            messages: [
                { role: "system", content: prompt.systemContent },
                { role: "user", content: prompt.userContent }
            ]
        };

        // Send request: 
        const response = await this.openai.chat.completions.create(body)

        // Return completion: 
        const completion = response.choices[0].message.content!;
        return completion;
    }

    // Get MCP result: 
    public async getMcpResult(input: string): Promise<string> {

        // Data to send: 
        const body: OpenAI.Responses.ResponseCreateParams = {
            model: "gpt-5",
            tools: [{
                type: "mcp",
                server_label: "NorthwindMCP",
                server_description: "Northwind traders company MCP server exposing Northwind data.",
                server_url: appConfig.mcpServerUrl,
                require_approval: "never"
            }],
            input
        };

        // Ask AI: 
        const response = await this.openai.responses.create(body);

        // Return output: 
        return response.output_text;
    }

}

export const gptService = new GptService();
