import React, { useState } from 'react';
import { Form, Input, Button, Row, Col, message } from 'antd';
import ReCAPTCHA from 'react-google-recaptcha';

const ContactForm = () => {
  const [form] = Form.useForm();
  const [recaptchaToken, setRecaptchaToken] = useState(null);

  const handleSubmit = (values) => {
    if (!recaptchaToken) {
      message.error('Please complete the reCAPTCHA verification!');
      return;
    }

    console.log('Form Data:', values);
    console.log('reCAPTCHA Token:', recaptchaToken);

    message.success('Form submitted successfully!');

    form.resetFields();
    setRecaptchaToken(null);
  };

  const handleRecaptchaChange = (token) => {
    setRecaptchaToken(token);
  };

  return (
    <div
      style={{
        padding: '20px',
        backgroundColor: '#fff',
        boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px',
      }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        style={{ fontFamily: 'Arial, sans-serif' }}
      >
        <Form.Item
          label="Name"
          required
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="firstName"
                noStyle
                rules={[{ required: true, message: 'Please input your first name!' }]}
              >
                <Input placeholder="First" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="lastName"
                noStyle
                rules={[{ required: true, message: 'Please input your last name!' }]}
              >
                <Input placeholder="Last" />
              </Form.Item>
            </Col>
          </Row>
        </Form.Item>

        <Form.Item label="Company Name" name="companyName">
          <Input />
        </Form.Item>

        <Form.Item
          label="Address"
          required
        >
          <Form.Item
            name="address1"
            rules={[{ required: true, message: 'Please input your street address!' }]}
          >
            <Input placeholder="Street Address" />
          </Form.Item>
          <Form.Item name="address2">
            <Input placeholder="Street Address Line 2" />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="city"
                rules={[{ required: true, message: 'Please input your city!' }]}
              >
                <Input placeholder="City" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="state"
                rules={[{ required: true, message: 'Please input your state!' }]}
              >
                <Input placeholder="State" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="postalCode"
            rules={[{ required: true, message: 'Please input your postal code!' }]}
          >
            <Input placeholder="Postal / Zip Code" />
          </Form.Item>
        </Form.Item>

        <Form.Item
          label="Phone"
          name="phone"
          rules={[{ required: true, message: 'Please input your phone number!' }]}
        >
          <Input placeholder="### ### ####" />
        </Form.Item>

        <Form.Item
          label="Email Address"
          name="email"
          rules={[
            { required: true, message: 'Please input your email!' },
            { type: 'email', message: 'Please enter a valid email address!' },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Message"
          name="message"
          rules={[{ required: true, message: 'Please enter your message!' }]}
        >
          <Input.TextArea rows={3} />
        </Form.Item>

        {/* reCAPTCHA */}
        <Form.Item label="Verification" required>
          <ReCAPTCHA
            sitekey="your_site_key"
            onChange={handleRecaptchaChange}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            style={{
              backgroundColor: '#000',
              borderColor: '#000',
              color: '#fff',
              padding: '10px 20px',
              fontSize: '16px',
            }}
          >
            SUBMIT
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ContactForm;
