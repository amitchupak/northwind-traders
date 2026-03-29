import { ChangeEvent, useState } from "react";
import { gptService } from "../../../Services/GptService";
import { notify } from "../../../Utils/Notify";
import "./AskAI.css";
import { Spinner } from "../../SharedArea/Spinner/Spinner";

export function AskAI() {

    const [question, setQuestion] = useState<string>("");
    const [answer, setAnswer] = useState<string>("");
    const [fetching, setFetching] = useState<boolean>(false);

    function handleChange(args: ChangeEvent<HTMLInputElement>) {
        const value = args.target.value;
        setQuestion(value);
    }

    async function send() {
        try {
            setFetching(true);
            const answer = await gptService.getMcpResult(question);
            setAnswer(answer);
            setFetching(false);
        }
        catch (err: any) {
            notify.error(err);
            setFetching(false);
        }
    }

    return (
        <div className="AskAI">

            <h2>Ask AI anything about our Northwind company</h2>

            <label>Enter your question: </label>
            <br />

            <input type="text" onChange={handleChange} value={question} />
            <button onClick={send}>Send</button>
            <hr />

            <div>

                {fetching && <Spinner />}

                {!fetching && answer}
                
            </div>

        </div>
    );
}
