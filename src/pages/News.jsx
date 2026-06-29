import React from 'react';
import { Container } from 'react-bootstrap';
import { newLists } from '../data/newsData';

function News() {
  return (
    <Container className="my-3">
      {/* Red heading matching image3 */}
      <h1 className="red-heading">News Category</h1>

      {/* Grid of news cards */}
      <div className="news-grid">
        {newLists.map((news) => (
          <div key={news.id} className="news-item-card">
            <img
              src={news.images}
              alt={news.title}
              className="news-item-img"
            />
            <div className="news-item-body">
              <h2 className="news-item-title">{news.title}</h2>
              <p className="news-item-description">{news.description}</p>
              {/* Blue underlined title link at the bottom matching image3 */}
              <a href="#" className="news-item-link" onClick={(e) => e.preventDefault()}>
                {news.title}
              </a>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

export default News;
