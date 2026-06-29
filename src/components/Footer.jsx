import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaFacebook, FaTwitter, FaGithub, FaEnvelope } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="custom-footer py-5 mt-auto">
      <Container>
        <Row className="gy-4">
          <Col lg={4} md={6}>
            <div className="d-flex align-items-center gap-2 mb-3 text-white">
              <FaGraduationCap size={28} className="text-primary" />
              <span className="fs-5 fw-bold">QuizMaster</span>
            </div>
            <p className="text-muted small">
              Nền tảng thi trắc nghiệm trực tuyến hàng đầu, giúp nâng cao kỹ năng và củng cố kiến thức mỗi ngày.
            </p>
          </Col>
          <Col lg={4} md={6}>
            <h6 className="text-white fw-bold mb-3">Liên Kết Nhanh</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/">Trang Chủ</Link></li>
              <li><Link to="/news">Tin Tức</Link></li>
              <li><Link to="/quiz">Trắc Nghiệm</Link></li>
              <li><Link to="/contact">Liên Hệ</Link></li>
              <li><Link to="/about">Giới Thiệu</Link></li>
            </ul>
          </Col>
          <Col lg={4} md={12}>
            <h6 className="text-white fw-bold mb-3">Kết Nối Với Chúng Tôi</h6>
            <div className="d-flex gap-3 mb-3">
              <a href="#" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook size={20} /></a>
              <a href="#" target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter size={20} /></a>
              <a href="#" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={20} /></a>
              <a href="mailto:contact@quizmaster.com" aria-label="Email"><FaEnvelope size={20} /></a>
            </div>
            <p className="text-muted small mb-0">DE200176 - Lab 5 - FER202</p>
          </Col>
        </Row>
        <hr className="my-4 border-secondary" />
        <div className="text-center text-muted small">
          &copy; {new Date().getFullYear()} QuizMaster. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
