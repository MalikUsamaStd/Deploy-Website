import { Form } from "react-router-dom";
import "./Contact.css";

export const contactData = async ({ request }) => {
  try {
    const res = await request.formData();
    const data = Object.fromEntries(res);
    console.log(data);
    return null;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const Contact = () => {
  return (
    <div className="contact-container">
      <h1>To Contact Us Write Details and Pass Your Message Here</h1>
      <h2>Fill All The Fields</h2>
      <Form method="POST" action="/contact">
        <div>
          <label htmlFor="username">Full Name</label>
          <input
            type="text"
            name="username"
            id="username"
            required
            autoComplete="off"
            placeholder="Enter Your Full Name"
          />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            required
            autoComplete="off"
            placeholder="Enter Your Email"
          />
        </div>

        <div>
          <label htmlFor="message">Message</label>
          <textarea
            name="message"
            id="message"
            cols="30"
            rows="10"
            placeholder="We are Always here to help you"
          ></textarea>
        </div>

        <button type="submit">Send Message</button>
      </Form>
    </div>
  );
};
