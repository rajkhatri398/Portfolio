import React from 'react';

const Education = () => {
    const education = [
        {
            institution: "Shri Ramdeobaba College of Engineering and Management",
            degree: "B.Tech in CSE (AI & ML)",
            duration: "2022 – 2026",
            location: "Nagpur, India",
            details: "CGPA: 7.38"
        },
        {
            institution: "Shikshan Maharshi Late Shrihari Jiwatode Junior College",
            degree: "HSC",
            duration: "2021 – 2022",
            location: "Chandrapur, Maharashtra",
            details: "Percentage: 77.33%"
        }
    ];

    // Resume file path - make sure the file name matches exactly
    const resumeUrl = `${process.env.PUBLIC_URL || ''}/assets/resume.pdf`;

    const handleDownload = () => {
        // Optional: You can add tracking or analytics here
        console.log('Resume download initiated');
    };

    return (
        <section id="education" className="section section-alt">
            <div className="container">
                <h2 className="section-title">Education</h2>
                <div className="education-timeline">
                    {education.map((edu, index) => (
                        <div key={index} className="education-item">
                            <h3>{edu.institution}</h3>
                            <div className="education-meta">
                                {edu.degree} | {edu.duration} | {edu.location}
                            </div>
                            <p>{edu.details}</p>
                        </div>
                    ))}
                </div>

                {/* Resume Download Section */}
                <div className="resume-download-container" style={{ 
                    textAlign: 'center', 
                    marginTop: '3rem',
                    padding: '2rem'
                }}>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-color)' }}>
                        Download My Resume
                    </h3>
                    <a
                        href={resumeUrl}
                        className="download-btn"
                        download="Raj_Khatri_Resume.pdf"
                        onClick={handleDownload}
                        rel="noopener noreferrer"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '12px 24px',
                            backgroundColor: 'var(--primary-color)',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '5px',
                            fontWeight: '600',
                            transition: 'all 0.3s ease',
                            border: '2px solid var(--primary-color)'
                        }}
                    >
                        <i className="fas fa-download"></i>
                        Download Resume (PDF)
                    </a>
                    <p style={{ 
                        marginTop: '0.5rem', 
                        fontSize: '0.9rem', 
                        color: 'var(--text-light)',
                        fontStyle: 'italic'
                    }}>
                        Updated: December 2024
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Education;