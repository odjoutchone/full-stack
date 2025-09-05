import React from 'react';

const JobListings = () => {
  const jobs = [
    { title: 'Software Engineer', company: 'Tech Co', location: 'New York', skills: ['React', 'Node.js'] },
    { title: 'Product Manager', company: 'Startup Inc.', location: 'San Francisco', skills: ['Leadership', 'Agile'] },
    { title: 'Designer', company: 'Creative Studio', location: 'Los Angeles', skills: ['Photoshop', 'Figma'] }
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Available Jobs</h2>
      <div className="row">
        {jobs.map((job, index) => (
          <div key={index} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{job.title}</h5>
                <p className="card-text">{job.company}</p>
                <p className="text-muted">{job.location}</p>
                <p>Skills: {job.skills.join(', ')}</p>
                <button className="btn btn-outline-primary">Apply Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobListings;
