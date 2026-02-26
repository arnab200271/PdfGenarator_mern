import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  ProgressBar,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import "../../css/style.css"
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { createstudent, getStudentpdf } from "../../Redux/Slice/studentslice";
import StudentPdfModal from "../Studentpdfmodal/Studentpdfmodal";

const Studentform = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
 const navigate = useNavigate()
  const dispatch = useDispatch();
  const { isLoading, pdfFile } = useSelector((state) => state.student);
  const [pdfPreparing, setPdfPreparing] = useState(false);
  const [step, setStep] = useState(1);
  const [showModal, setshowModal] = useState(false);
  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const progress = (step / 3) * 100;

  const submitHnadeler = (data) => {
    const submissionData = {
      name: data.studentName,
      semister: data.className,
      univercity: data.school,
      subject: data.subject,
      address: data.address,
      post: data.post,
      police: data.ps,
      aadharnumber: data.aadhar,
      gurdianname: data.guardian,
      phone: data.contact,
      email: data.email,
    };

    dispatch(createstudent(submissionData))
      .unwrap()
      .then((res) => {
        alert("Form submitted successfully");
        const StudentId = res.data._id;
        setPdfPreparing(true);
        dispatch(getStudentpdf(StudentId))
          .unwrap()
          .then(() => {
            setPdfPreparing(false);
            setshowModal(true);
          })

        reset();
        setStep(1);
      })
      .catch((error) => {
        console.log(error);
        setPdfPreparing(false)
      });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container className="relative">
        <button  className="btn-student" onClick={()=>navigate('/allstd')} >All student</button>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body className="p-4">
                <ProgressBar now={progress} className="mb-4 "  />

                <Form onSubmit={handleSubmit(submitHnadeler)}>
                  {/* STEP 1 */}
                  {step === 1 && (
                    <>
                      <h4 className="text-center mb-4">Student Information</h4>

                      <Form.Group className="mb-3">
                        <Form.Label>Student Name</Form.Label>
                        <Form.Control
                          {...register("studentName", {
                            required: "Student name is required",
                          })}
                          placeholder="Enter student name"
                        />
                        {errors.studentName && (
                          <small className="text-danger">
                            {errors.studentName.message}
                          </small>
                        )}
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Semester</Form.Label>
                        <Form.Control
                          {...register("className", {
                            required: "Semester is required",
                          })}
                          placeholder="Enter semester"
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>University Name</Form.Label>
                        <Form.Control
                          {...register("school")}
                          placeholder="Enter university name"
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Subject</Form.Label>
                        <Form.Control
                          {...register("subject")}
                          placeholder="Enter subject"
                        />
                      </Form.Group>

                      <div className="text-end">
                        <Button onClick={nextStep}>Next</Button>
                      </div>
                    </>
                  )}

                  {/* STEP 2 */}
                  {step === 2 && (
                    <>
                      <h4 className="text-center mb-4">Address Details</h4>

                      <Form.Group className="mb-3">
                        <Form.Label>Address</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={3}
                          {...register("address")}
                          placeholder="Enter full address"
                        />
                      </Form.Group>

                      <Row>
                        <Col>
                          <Form.Group className="mb-3">
                            <Form.Label>Post</Form.Label>
                            <Form.Control {...register("post")} />
                          </Form.Group>
                        </Col>

                        <Col>
                          <Form.Group className="mb-3">
                            <Form.Label>Police Station</Form.Label>
                            <Form.Control {...register("ps")} />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Form.Group className="mb-3">
                        <Form.Label>Aadhar Number</Form.Label>
                        <Form.Control {...register("aadhar")} />
                      </Form.Group>

                      <div className="d-flex justify-content-between">
                        <Button variant="secondary" onClick={prevStep}>
                          Previous
                        </Button>
                        <Button onClick={nextStep}>Next</Button>
                      </div>
                    </>
                  )}

                  {/* STEP 3 */}
                  {step === 3 && (
                    <>
                      <h4 className="text-center mb-4">Guardian Information</h4>

                      <Form.Group className="mb-3">
                        <Form.Label>Guardian Name</Form.Label>
                        <Form.Control {...register("guardian")} />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Contact Number</Form.Label>
                        <Form.Control {...register("contact")} />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" {...register("email")} />
                      </Form.Group>

                      <div className="d-flex justify-content-between">
                        <Button variant="secondary" onClick={prevStep}>
                          Previous
                        </Button>

                        <Button
                          variant="success"
                          type="submit"
                          disabled={isLoading}
                        >
                          {isLoading ? "Submitting..." : "Submit"}
                        </Button>
                      </div>
                    </>
                  )}
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <StudentPdfModal
        show={showModal}
        handleClose={() => setshowModal(false)}
        pdfFile={pdfFile}
      />
      {pdfPreparing && (
          <div className="overlay">
            <div className="loader">Preparing PDF...</div>
          </div>
        )}
    </div>
  );
};

export default Studentform;
