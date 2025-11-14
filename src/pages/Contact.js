import React from "react";
import { Form, Input, Button, Row, Col } from "antd";

const { TextArea } = Input;

const ContactUs = () => {
    const [form] = Form.useForm();

    const onFinish = (values) => {
        console.log("Form Values:", values);
    };

    return (
        <>
            <section className="inner_banner">
                <img src="images/contact-banner.png" alt="Dealer Banner" />
                <div className="banner_overlay">
                    <div className="container">
                        <h4>Contact Us</h4>
                    </div>
                </div>
            </section>
            <section className="contact-sec">
                <div className="container">
                    <Row gutter={[16, 16]} justify={"space-between"}>
                        <Col xs={24} xl={8} md={10}>
                            <div className="contact-info">
                                <h2>HuntVe Vehicles</h2>
                                <p>We look forward to hearing from you.</p>
                                <br />
                                <p>Hood County, Texas</p>
                                <p>888.554.5953</p>
                                <br />
                                <img
                                    src="images/matrex.png"
                                    alt="Martex Global Enterprises, LLC"
                                    className="company-logo"
                                />
                            </div>
                        </Col>

                        <Col xs={24} xl={14} md={14}>
                            <div className="contact-form">
                                <h3>Contact Us</h3>
                                <p>
                                    Let us know your questions, suggestions, and concerns by filling
                                    out the contact <br /> form below.
                                </p>
                                <Form
                                    form={form}
                                    layout="vertical"
                                    onFinish={onFinish}
                                    className="contact-form-body"
                                >
                                    <Row gutter={16}>
                                        <Col xs={24} md={12}>
                                            <Form.Item
                                                name="firstName"
                                                label="First Name"
                                                rules={[
                                                    { required: true, message: "First name is required" },
                                                ]}
                                            >
                                                <Input placeholder="First" />
                                            </Form.Item>
                                        </Col>
                                        <Col xs={24} md={12}>
                                            <Form.Item
                                                name="lastName"
                                                label="Last Name"
                                                rules={[
                                                    { required: true, message: "Last name is required" },
                                                ]}
                                            >
                                                <Input placeholder="Last" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Form.Item
                                        name="email"
                                        label="Email"
                                        rules={[
                                            { required: true, message: "Email is required" },
                                            { type: "email", message: "Please enter a valid email" },
                                        ]}
                                    >
                                        <Input placeholder="Your email address" />
                                    </Form.Item>
                                    <Form.Item
                                        name="phone"
                                        label="Phone"
                                        rules={[
                                            { pattern: /^\d{3}\s?\d{3}\s?\d{4}$/, message: "Enter a valid phone number" },
                                        ]}
                                    >
                                        <Input placeholder="### ### ####" />
                                    </Form.Item>
                                    <Form.Item
                                        name="message"
                                        label="Message"
                                        rules={[{ required: true, message: "Message is required" }]}
                                    >
                                        <TextArea rows={4} placeholder="Write your message here" />
                                    </Form.Item>
                                    <Form.Item>
                                        <Button type="primary" htmlType="submit" block>
                                            Send Email
                                        </Button>
                                    </Form.Item>
                                </Form>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
        </>
    );
};

export default ContactUs;
