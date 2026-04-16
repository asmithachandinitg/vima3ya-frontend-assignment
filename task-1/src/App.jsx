import { Formik, Form } from "formik";
import { useEffect, useRef, useState } from "react";
import FormField from "./components/FormField";

export default function App() {
  const [activeSections, setActiveSections] = useState([]);
  const [showLoader, setShowLoader] = useState(false);

  const contentRef = useRef(null);

  const refs = {
    A: useRef(null),
    B: useRef(null),
    C: useRef(null),
    D: useRef(null),
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.id;
            setActiveSections((prev) =>
              prev.includes(id) ? prev : [...prev, id],
            );
          }
        });
      },
      { root: contentRef.current, threshold: 0.5 },
    );

    Object.values(refs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  const validate = (values) => {
    const errors = {};

    const required = (k, msg = "This field is required") => {
      if (!values[k] || String(values[k]).trim() === "") errors[k] = msg;
    };

    Object.keys(values).forEach((k) => required(k));

    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) {
      errors.email = "Invalid email";
    }

    if (values.phone && !/^\d{10}$/.test(values.phone)) {
      errors.phone = "Phone must be 10 digits";
    }

    if (values.age !== "" && !/^\d+$/.test(values.age)) {
      errors.age = "Age must be a number";
    } else if (values.age !== "") {
      const n = Number(values.age);
      if (n < 1 || n > 120) errors.age = "Age must be between 1 and 120";
    }

    if (values.pincode && !/^\d{6}$/.test(values.pincode)) {
      errors.pincode = "Pincode must be 6 digits";
    }

    ["experience", "salary"].forEach((k) => {
      if (values[k] && !/^\d+$/.test(values[k])) {
        errors[k] = "Must be a number";
      }
    });

    const urlRegex =
      /^(https?:\/\/)?([\w.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/i;
    ["linkedin", "github", "portfolio"].forEach((k) => {
      if (values[k] && !urlRegex.test(values[k])) {
        errors[k] = "Enter a valid URL";
      }
    });

    return errors;
  };

  const onFormComplete = () => {
    setShowLoader(true);
    setTimeout(() => setShowLoader(false), 3000);
  };

  return (
    <div className="container">
      <div className="sidebar">
        <h2>FormFlow</h2>
        {["A", "B", "C", "D"].map((sec) => (
          <div
            key={sec}
            className={`step ${activeSections.includes(sec) ? "active" : ""}`}
          >
            <div className="dot"></div>
            Section {sec}
          </div>
        ))}
      </div>

      <div className="content" ref={contentRef}>
        <Formik
          initialValues={{
            name: "",
            email: "",
            phone: "",
            age: "",
            dob: "",
            gender: "",

            city: "",
            state: "",
            country: "",
            pincode: "",
            address: "",
            landmark: "",

            job: "",
            company: "",
            experience: "",
            salary: "",
            skills: "",
            department: "",

            hobby: "",
            linkedin: "",
            github: "",
            portfolio: "",
            bio: "",
            referral: "",
          }}
          validate={validate}
          validateOnChange={true}
          validateOnBlur={false}
          onSubmit={() => {}}
        >
          {({ values, errors }) => {
            const isValidNow = Object.keys(validate(values)).length === 0;

            useEffect(() => {
              if (isValidNow) {
                onFormComplete();
              }
            }, [values]);

            return (
              <Form noValidate>
                {showLoader && (
                  <div className="overlay">
                    <div className="loader-card">Processing...</div>
                  </div>
                )}

                <h1 className="title">Tell us about yourself</h1>

                <section ref={refs.A} data-id="A">
                  <h2>Section A — Personal Info</h2>

                  <FormField
                    name="name"
                    label="Name"
                    placeholder="Enter name"
                  />
                  <FormField
                    name="email"
                    label="Email"
                    placeholder="Enter email"
                  />
                  <FormField
                    name="phone"
                    label="Phone"
                    placeholder="10 digit phone"
                    inputMode="numeric"
                  />
                  <FormField
                    name="age"
                    label="Age"
                    placeholder="Enter age"
                    inputMode="numeric"
                  />
                  <FormField name="dob" label="Date of Birth" type="date" />
                  <FormField
                    name="gender"
                    label="Gender"
                    placeholder="Male / Female / Other"
                  />
                </section>

                <section ref={refs.B} data-id="B">
                  <h2>Section B — Address</h2>

                  <FormField
                    name="city"
                    label="City"
                    placeholder="Enter City"
                  />
                  <FormField
                    name="state"
                    label="State"
                    placeholder="Enter State"
                  />
                  <FormField
                    name="country"
                    label="Country"
                    placeholder="Enter Country"
                  />
                  <FormField
                    name="pincode"
                    label="Pincode"
                    inputMode="numeric"
                    placeholder="Enter Pincode"
                  />
                  <FormField
                    name="address"
                    label="Address"
                    placeholder="Enter Address"
                  />
                  <FormField
                    name="landmark"
                    label="Landmark"
                    placeholder="Enter Landmark"
                  />
                </section>

                <section ref={refs.C} data-id="C">
                  <h2>Section C — Work</h2>

                  <FormField
                    name="job"
                    label="Job Title"
                    placeholder="Enter Job Title"
                  />
                  <FormField
                    name="company"
                    label="Company"
                    placeholder="Enter Company"
                  />
                  <FormField
                    name="experience"
                    label="Experience (years)"
                    inputMode="numeric"
                    placeholder="Enter Experience"
                  />
                  <FormField
                    name="salary"
                    label="Salary"
                    inputMode="numeric"
                    placeholder="Enter Salary"
                  />
                  <FormField
                    name="skills"
                    label="Skills"
                    placeholder="Enter Skills"
                  />
                  <FormField
                    name="department"
                    label="Department"
                    placeholder="Enter Department"
                  />
                </section>

                <section ref={refs.D} data-id="D">
                  <h2>Section D — Extra</h2>

                  <FormField
                    name="hobby"
                    label="Hobby"
                    placeholder="Enter Hobby"
                  />
                  <FormField
                    name="linkedin"
                    label="LinkedIn URL"
                    placeholder="https://..."
                  />
                  <FormField
                    name="github"
                    label="GitHub URL"
                    placeholder="https://..."
                  />
                  <FormField
                    name="portfolio"
                    label="Portfolio URL"
                    placeholder="https://..."
                  />
                  <FormField
                    name="bio"
                    label="Short Bio"
                    placeholder="Enter Bio"
                  />
                  <FormField
                    name="referral"
                    label="Referral"
                    placeholder="Enter Referral"
                  />
                </section>

                <div style={{ marginTop: "24px", paddingBottom: "40px" }}>
                  <button type="submit" className="btn">
                    Submit
                  </button>
                </div>
                <br></br>
              </Form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
}
