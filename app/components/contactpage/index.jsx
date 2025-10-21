'use client'

import { useRef, useState } from "react";
import "./style.css";

export default function ContactPageLabel({ data }) {
    const form = useRef();
    const [alert, setAlert] = useState({ show: false, message: "", type: "" });

    const sendEmail = async (e) => {
        e.preventDefault();

        const formData = new FormData(form.current);
        formData.append("access_key", "9faddccf-b22b-4ec1-9606-07ae2a3fb87f");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            setAlert({ show: true, message: data.form_send_succesfully, type: "success" });
            form.current.reset();
        } else {
            setAlert({ show: true, message: data.form_send_error, type: "error" });
        }

        setTimeout(() => setAlert({ show: false, message: "", type: "" }), 3000);
    };

    return (
        <div className="ContactPageLabel">
            {alert.show && (
                <div className={`custom-alert ${alert.type}`}>
                    {alert.message}
                </div>
            )}

            <h1>{data.title}</h1>
            <form ref={form} onSubmit={sendEmail}>
                <div className="inputs">
                    <input
                        type="text"
                        name="name"
                        placeholder={data.form_input_placeholder_name}
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder={data.form_input_placeholder_email}
                        required
                    />
                </div>

                <textarea
                    name="message"
                    placeholder={data.form_input_placeholder_message}
                    required
                ></textarea>

                <input type="submit" value={data.btn_text} />
            </form>
        </div>
    );
}
