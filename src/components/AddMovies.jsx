// src/components/AddMovies.jsx
import React, { useState } from "react";
import { Input, Button, Form } from "antd";

const AddMovies = ({ allMovies, setAllMovies }) => {
  const [form] = Form.useForm();

  const handleAddMovie = (values) => {
    const newMovie = {
      id: allMovies.length + 1,
      title: values.title,
      description: values.description,
      posterURL: values.posterURL,
      rating: values.rating,
    };

    setAllMovies([newMovie, ...allMovies]);
    form.resetFields();
    alert(`🎥 "${values.title}" has been added!`);
  };

  return (
    <section
      style={{
        marginTop: "30px",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
      }}
    >
      <h2 style={{ marginBottom: "15px" }}>➕ Add a New Movie</h2>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleAddMovie}
        style={{ maxWidth: 400 }}
      >
        <Form.Item
          label="Title"
          name="title"
          rules={[{ required: true, message: "Please enter the movie title" }]}
        >
          <Input placeholder="Enter movie title" />
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[
            { required: true, message: "Please enter the movie description" },
          ]}
        >
          <Input placeholder="Enter movie description" />
        </Form.Item>

        <Form.Item
          label="Poster URL"
          name="posterURL"
          rules={[{ required: true, message: "Please enter a poster URL" }]}
        >
          <Input placeholder="Enter poster image URL" />
        </Form.Item>

        <Form.Item
          label="Rating"
          name="rating"
          rules={[{ required: true, message: "Please enter the rating" }]}
        >
          <Input placeholder="e.g. 7.5" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Add Movie
          </Button>
        </Form.Item>
      </Form>
    </section>
  );
};

export default AddMovies;
