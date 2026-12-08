
import React, { useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./redux/store";
import {
  updateProfile,
  updateEducation,
  addEducation,
  deleteEducation,
  updateSkill,
  addSkill,
  deleteSkill,
  updateProject,
  addProject,
  deleteProject,
  updateSocial,
  addSocial,
  deleteSocial,
  loadResume
} from "./redux/store";
import "./styles/App.css";

const Builder = () => {
  const dispatch = useDispatch();
  const resume = useSelector(state => state.resume);

  const [page, setPage] = useState(0);

  const titles = [
    "Profile",
    "Education",
    "Skills",
    "Projects",
    "Social Media",
    "Your Resume"
  ];

  const saveResume = () => {
    localStorage.setItem("resumeData", JSON.stringify(resume));
    alert("Resume saved successfully!");
  };

  const loadSavedResume = () => {
    const saved = localStorage.getItem("resumeData");

    if (saved) {
      dispatch(loadResume(JSON.parse(saved)));
      alert("Resume loaded successfully!");
    } else {
      alert("No saved resume found!");
    }
  };

  const nextPage = () => {
    if (page < 4) setPage(page + 1);
  };

  const backPage = () => {
    if (page > 0) setPage(page - 1);
  };

  const handleSaveContinue = () => {
    saveResume();
    nextPage();
  };

  return (
    <div className="app">
      <h1>Resume Builder</h1>

      <div className="progress">
        {titles.slice(0, 5).map((title, index) => (
          <span
            key={title}
            className={page === index ? "active" : ""}
          >
            {index + 1}. {title}
          </span>
        ))}
      </div>

      <div className="container">
        <h2>{titles[page]}</h2>

        {/* PROFILE */}
        {page === 0 && (
          <div className="form">
            <input
              name="fname"
              placeholder="First Name"
              value={resume.profile.fname}
              onChange={e => dispatch(updateProfile({
                name: "fname",
                value: e.target.value
              }))}
            />

            <input
              name="lname"
              placeholder="Last Name"
              value={resume.profile.lname}
              onChange={e => dispatch(updateProfile({
                name: "lname",
                value: e.target.value
              }))}
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={resume.profile.phone}
              onChange={e => dispatch(updateProfile({
                name: "phone",
                value: e.target.value
              }))}
            />

            <input
              name="address"
              placeholder="Address"
              value={resume.profile.address}
              onChange={e => dispatch(updateProfile({
                name: "address",
                value: e.target.value
              }))}
            />

            <input
              name="url"
              placeholder="Profile Image URL"
              value={resume.profile.url}
              onChange={e => dispatch(updateProfile({
                name: "url",
                value: e.target.value
              }))}
            />
          </div>
        )}

        {/* EDUCATION */}
        {page === 1 && (
          <div>
            {resume.education.map((edu, index) => (
              <div className="form entry" key={index}>
                <input
                  name="courseName"
                  placeholder="Course Name"
                  value={edu.courseName}
                  onChange={e => dispatch(updateEducation({
                    index,
                    name: "courseName",
                    value: e.target.value
                  }))}
                />

                <input
                  name="completionYear"
                  placeholder="Completion Year"
                  value={edu.completionYear}
                  onChange={e => dispatch(updateEducation({
                    index,
                    name: "completionYear",
                    value: e.target.value
                  }))}
                />

                <input
                  name="college"
                  placeholder="College Name"
                  value={edu.college}
                  onChange={e => dispatch(updateEducation({
                    index,
                    name: "college",
                    value: e.target.value
                  }))}
                />

                <input
                  name="percentage"
                  placeholder="Percentage / CGPA"
                  value={edu.percentage}
                  onChange={e => dispatch(updateEducation({
                    index,
                    name: "percentage",
                    value: e.target.value
                  }))}
                />

                <button
                  id="delete"
                  type="button"
                  onClick={() => dispatch(deleteEducation(index))}
                >
                  Delete
                </button>
              </div>
            ))}

            <button
              id="add_education"
              type="button"
              onClick={() => dispatch(addEducation())}
            >
              Add Education
            </button>
          </div>
        )}

        {/* SKILLS */}
        {page === 2 && (
          <div>
            {resume.skills.map((skill, index) => (
              <div className="form entry" key={index}>
                <input
                  name="skill"
                  placeholder="Enter Skill"
                  value={skill}
                  onChange={e => dispatch(updateSkill({
                    index,
                    value: e.target.value
                  }))}
                />

                <button
                  id="delete_skill"
                  type="button"
                  onClick={() => dispatch(deleteSkill(index))}
                >
                  Delete
                </button>
              </div>
            ))}

            <button
              id="add_skill"
              type="button"
              onClick={() => dispatch(addSkill())}
            >
              Add Skill
            </button>
          </div>
        )}

        {/* PROJECTS */}
        {page === 3 && (
          <div>
            {resume.projects.map((project, index) => (
              <div className="form entry" key={index}>
                <input
                  name="projectName"
                  placeholder="Project Name"
                  value={project.projectName}
                  onChange={e => dispatch(updateProject({
                    index,
                    name: "projectName",
                    value: e.target.value
                  }))}
                />

                <input
                  name="techStack"
                  placeholder="Technologies Used"
                  value={project.techStack}
                  onChange={e => dispatch(updateProject({
                    index,
                    name: "techStack",
                    value: e.target.value
                  }))}
                />

                <textarea
                  name="description"
                  placeholder="Project Description"
                  value={project.description}
                  onChange={e => dispatch(updateProject({
                    index,
                    name: "description",
                    value: e.target.value
                  }))}
                />

                <button
                  id="delete"
                  type="button"
                  onClick={() => dispatch(deleteProject(index))}
                >
                  Delete
                </button>
              </div>
            ))}

            <button
              id="add_project"
              type="button"
              onClick={() => dispatch(addProject())}
            >
              Add Project
            </button>
          </div>
        )}

        {/* SOCIAL MEDIA */}
        {page === 4 && (
          <div>
            {resume.social.map((social, index) => (
              <div className="form entry" key={index}>
                <input
                  name="Social"
                  placeholder="Social Media URL"
                  value={social}
                  onChange={e => dispatch(updateSocial({
                    index,
                    value: e.target.value
                  }))}
                />

                <button
                  type="button"
                  onClick={() => dispatch(deleteSocial(index))}
                >
                  Delete
                </button>
              </div>
            ))}

            <button
              id="add_social"
              type="button"
              onClick={() => dispatch(addSocial())}
            >
              Add Social Media
            </button>
          </div>
        )}

        {/* FINAL RESUME */}
        {page === 5 && (
          <div className="resume-output">
            {resume.profile.url && (
              <img
                src={resume.profile.url}
                alt="Profile"
                className="profile-image"
              />
            )}

            <h1>
              {resume.profile.fname} {resume.profile.lname}
            </h1>

            <p>{resume.profile.phone}</p>
            <p>{resume.profile.address}</p>

            <h3>Education</h3>
            {resume.education.map((edu, i) => (
              <div key={i}>
                <h4>{edu.courseName}</h4>
                <p>{edu.college} - {edu.completionYear}</p>
                <p>{edu.percentage}</p>
              </div>
            ))}

            <h3>Skills</h3>
            <ul>
              {resume.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>

            <h3>Projects</h3>
            {resume.projects.map((project, i) => (
              <div key={i}>
                <h4>{project.projectName}</h4>
                <p>{project.techStack}</p>
                <p>{project.description}</p>
              </div>
            ))}

            <h3>Social Media</h3>
            {resume.social.map((social, i) => (
              <p key={i}>{social}</p>
            ))}

            <button onClick={saveResume}>Save Resume</button>
            <button onClick={loadSavedResume}>Load Resume</button>
          </div>
        )}

        {/* NAVIGATION */}
        <div className="navigation">
          {page > 0 && (
            <button id="back" onClick={backPage}>
              Back
            </button>
          )}

          {page < 4 && (
            <>
              <button id="save_continue" onClick={handleSaveContinue}>
                Save & Continue
              </button>

              <button id="next" onClick={nextPage}>
                Next
              </button>
            </>
          )}

          {page === 4 && (
            <button id="next" onClick={() => {
              saveResume();
              setPage(5);
            }}>
              Generate Resume
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <Builder />
    </Provider>
  );
};

export default App;
