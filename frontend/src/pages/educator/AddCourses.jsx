import React, { useState } from "react";
import "./AddCourse.css";

const AddCourse = () => {
  const [courseData, setCourseData] = useState({
    title: "",
    category: "",
    difficulty: "Beginner",
    description: "",
    duration: "",
    totalLessons: "",
    highlights: [""]
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourseData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle changes for dynamic highlight input fields
  const handleHighlightChange = (index, value) => {
    const updatedHighlights = [...courseData.highlights];
    updatedHighlights[index] = value;
    setCourseData((prev) => ({ ...prev, highlights: updatedHighlights }));
  };

  const addHighlightField = () => {
    setCourseData((prev) => ({ ...prev, highlights: [...prev.highlights, ""] }));
  };

  const removeHighlightField = (index) => {
    const updatedHighlights = courseData.highlights.filter((_, i) => i !== index);
    setCourseData((prev) => ({ ...prev, highlights: updatedHighlights }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Course Created successfully:", courseData);
    alert("Course saved successfully!");
  };

  return (
    <div className="add-course-container">
      <div className="add-course__header">
        <h2 className="add-course__title">Create New Scriptural Course</h2>
        <p className="add-course__subtitle">
          Design your curriculum, set structure, and add learning objectives for the ashram ecosystem.
        </p>
      </div>

      <form className="add-course__form" onSubmit={handleSubmit}>
        {/* Course Title */}
        <div className="add-course__group">
          <label htmlFor="title">Course Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="e.g., Introduction to Shrimad Bhagavad Gita"
            value={courseData.title}
            onChange={handleChange}
            required
          />
        </div>

        {/* Row for Category & Difficulty */}
        <div className="add-course__row">
          <div className="add-course__group flex-1">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={courseData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="upanishads">Upanishads</option>
              <option value="gita">Bhagavad Gita</option>
              <option value="vedas">Vedas & Samhitas</option>
              <option value="meditation">Spiritual Practices</option>
            </select>
          </div>

          <div className="add-course__group flex-1">
            <label htmlFor="difficulty">Difficulty Level</label>
            <select
              id="difficulty"
              name="difficulty"
              value={courseData.difficulty}
              onChange={handleChange}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Row for Duration & Lessons */}
        <div className="add-course__row">
          <div className="add-course__group flex-1">
            <label htmlFor="duration">Estimated Duration *</label>
            <input
              type="text"
              id="duration"
              name="duration"
              placeholder="e.g., 6 weeks, 30 hours"
              value={courseData.duration}
              onChange={handleChange}
              required
            />
          </div>

          <div className="add-course__group flex-1">
            <label htmlFor="totalLessons">Total Lessons *</label>
            <input
              type="number"
              id="totalLessons"
              name="totalLessons"
              placeholder="e.g., 18"
              value={courseData.totalLessons}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Course Description */}
        <div className="add-course__group">
          <label htmlFor="description">Course Description / Overview *</label>
          <textarea
            id="description"
            name="description"
            rows="5"
            placeholder="Provide a profound breakdown of the curriculum path, historical lineage, and spiritual significance..."
            value={courseData.description}
            onChange={handleChange}
            required
          />
        </div>

        {/* Dynamic Learning Objectives / Highlights */}
        <div className="add-course__group">
          <label>Learning Objectives & Highlights</label>
          <p className="add-course__hint">What spiritual milestones or technical knowledge will students attain?</p>
          
          {courseData.highlights.map((highlight, index) => (
            <div key={index} className="add-course__highlight-row">
              <input
                type="text"
                placeholder={`Objective #${index + 1}`}
                value={highlight}
                onChange={(e) => handleHighlightChange(index, e.target.value)}
                required
              />
              {courseData.highlights.length > 1 && (
                <button
                  type="button"
                  className="add-course__remove-btn"
                  onClick={() => removeHighlightField(index)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          
          <button
            type="button"
            className="add-course__add-btn"
            onClick={addHighlightField}
          >
            + Add Learning Objective
          </button>
        </div>

        {/* Form Action Buttons */}
        <div className="add-course__actions">
          <button type="button" className="add-course__cancel">
            Save as Draft
          </button>
          <button type="submit" className="add-course__submit">
            Publish Course
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCourse;