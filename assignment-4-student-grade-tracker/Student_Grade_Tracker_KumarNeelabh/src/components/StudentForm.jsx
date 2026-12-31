import { Component } from 'react';

class StudentForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      subject: 'React Basics',
      grade: '',
      errors: {},
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(e) {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      [name]: value,
      errors: {
        ...prevState.errors,
        [name]: '',
      },
    }));
  }

  validate() {
    const errors = {};
    const { name, grade } = this.state;

    if (!name.trim()) {
      errors.name = 'Student name is required.';
    } else if (name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters.';
    }

    if (grade === '') {
      errors.grade = 'Grade is required (0–100).';
    } else {
      const numeric = Number(grade);
      if (Number.isNaN(numeric) || numeric < 0 || numeric > 100) {
        errors.grade = 'Grade must be a number between 0 and 100.';
      }
    }

    return errors;
  }

  handleSubmit(e) {
    e.preventDefault();
    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    this.props.onAddStudent({
      name: this.state.name.trim(),
      subject: this.state.subject,
      grade: Number(this.state.grade),
    });

    this.setState({
      name: '',
      subject: 'React Basics',
      grade: '',
      errors: {},
    });
  }

  render() {
    const { name, subject, grade, errors } = this.state;

    return (
      <form className="card student-form" onSubmit={this.handleSubmit} noValidate>
        <h2>Add New Student</h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="student-name">Student Name</label>
            <input
              id="student-name"
              name="name"
              type="text"
              value={name}
              onChange={this.handleChange}
              placeholder="e.g., Aarav Sharma"
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="field">
            <label htmlFor="student-subject">Subject</label>
            <select
              id="student-subject"
              name="subject"
              value={subject}
              onChange={this.handleChange}
            >
              <option value="React Basics">React Basics</option>
              <option value="JavaScript ES6">JavaScript ES6</option>
              <option value="State Management">State Management</option>
              <option value="Web UI & CSS">Web UI &amp; CSS</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="student-grade">Grade (0–100)</label>
            <input
              id="student-grade"
              name="grade"
              type="number"
              min="0"
              max="100"
              value={grade}
              onChange={this.handleChange}
              placeholder="85"
            />
            {errors.grade && <span className="error-text">{errors.grade}</span>}
          </div>

          <div className="field field-btn">
            <button type="submit" className="btn btn-primary">
              + Add Student
            </button>
          </div>
        </div>
      </form>
    );
  }
}

export default StudentForm;
