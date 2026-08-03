import { useState } from "react";

export default function Assi({ addnewinfo }) {

    let [formdata, setformdata] = useState({
        username: "",
        email: "",
        mob: "",
        tech: "",
        text: ""
    });

    let handel = (event) => {
        setformdata((data) => {
            return {
                ...data,
                [event.target.name]: event.target.value
            };
        });
    };

    // validation state
    let [isvalid, setvalid] = useState(true);

    let def = (event) => {
        event.preventDefault();

        setvalid(false);

        if (formdata.username.trim() === "") {
            return;
        }

        if (!formdata.email.includes("@") || !formdata.email.includes(".")) {
            return;
        }

        if (formdata.mob.length !== 10 || isNaN(formdata.mob)) {
            return;
        }

        if (formdata.text.trim() === "") {
            return;
        }

        addnewinfo(formdata);
        setvalid(true);

        console.log(formdata);

        setformdata({
            username: "",
            email: "",
            mob: "",
            tech: "",
            text: ""
        });
    };

    return (
        <>
            <form onSubmit={def}>

                <input
                    type="text"
                    name="username"
                    placeholder="Enter your name"
                    value={formdata.username}
                    onChange={handel}
                />
                {!isvalid && formdata.username.trim() === "" &&
                    <p style={{ color: "red" }}>Name is required</p>
                }

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formdata.email}
                    onChange={handel}
                />
                {!isvalid &&
                    (!formdata.email.includes("@") ||
                        !formdata.email.includes(".")) &&
                    <p style={{ color: "red" }}>Enter valid email</p>
                }

                <br /><br />

                <input
                    type="tel"
                    name="mob"
                    placeholder="Enter your mobile number"
                    value={formdata.mob}
                    onChange={handel}
                    maxLength="10"
                />
                {!isvalid &&
                    (formdata.mob.length !== 10 ||
                        isNaN(formdata.mob)) &&
                    <p style={{ color: "red" }}>Enter valid 10 digit mobile number</p>
                }

                <br /><br />

                <input
                    id="mern"
                    type="radio"
                    name="tech"
                    value="MERN Stack"
                    checked={formdata.tech === "MERN Stack"}
                    onChange={handel}
                />
                <label htmlFor="mern">MERN Stack</label>

                <input
                    id="data"
                    type="radio"
                    name="tech"
                    value="Data Analyst"
                    checked={formdata.tech === "Data Analyst"}
                    onChange={handel}
                />
                <label htmlFor="data">Data Analyst</label>

                <input
                    id="aiml"
                    type="radio"
                    name="tech"
                    value="AI/ML"
                    checked={formdata.tech === "AI/ML"}
                    onChange={handel}
                />
                <label htmlFor="aiml">AI/ML</label>

                <br /><br />

                <textarea
                    name="text"
                    placeholder="Enter your message"
                    value={formdata.text}
                    onChange={handel}
                ></textarea>

                {!isvalid && formdata.text.trim() === "" &&
                    <p style={{ color: "red" }}>Message is required</p>
                }

                <br /><br />

                <button>Register</button>

            </form>
        </>
    );
}