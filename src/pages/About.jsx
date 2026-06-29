import React from 'react';
import { Container } from 'react-bootstrap';

function About() {
  return (
    <Container className="my-3">
      <h1 className="red-heading">About Us</h1>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
        Chào mừng bạn đến với ứng dụng tin tức ẩm thực và trắc nghiệm kiến thức. 
        Ứng dụng được xây dựng nhằm cung cấp cho người dùng những tin tức ẩm thực phong phú nhất, 
        cũng như các câu hỏi trắc nghiệm trực quan để củng cố kiến thức.
      </p>
    </Container>
  );
}

export default About;
