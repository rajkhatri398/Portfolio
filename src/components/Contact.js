import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <p>
            I'm always open to discussing new opportunities, innovative projects, 
            or potential collaborations. Feel free to reach out!
          </p>
          <div className="contact-links">
            <a href="mailto:rajkhatri398@gmail.com" className="contact-link">
              <i className="fas fa-envelope"></i>
              rajkhatri398@gmail.com
            </a>
            <a href="tel:+919325032382" className="contact-link">
              <i className="fas fa-phone"></i>
              +91-9325032382
            </a>
            <a href="https://linkedin.com/in/raj-khatri-583a02333" className="contact-link">
              <i className="fab fa-linkedin"></i>
              LinkedIn
            </a>
            <a href="https://github.com/rajkhatri398" className="contact-link">
              <i className="fab fa-github"></i>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;