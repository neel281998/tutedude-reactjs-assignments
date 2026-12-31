import { Component } from 'react';

class StudentItem extends Component {
  constructor(props) {
    super(props);
    this.state = {
      editingGrade: false,
      draftGrade: String(props.student.grade),
      gradeError: '',
    };
    this.handleSaveGrade = this.handleSaveGrade.bind(this);
  }

  componentWillUnmount() {
    console.log(`[Lifecycle] StudentItem unmounted: ${this.props.student.name}`);
    if (this.props.onLifecycleLog) {
      this.props.onLifecycleLog('componentWillUnmount', `Removed/unmounted ${this.props.student.name}`);
    }
  }

  handleSaveGrade(e) {
    e.preventDefault();
    const numeric = Number(this.state.draftGrade);
    if (
      this.state.draftGrade === '' ||
      Number.isNaN(numeric) ||
      numeric < 0 ||
      numeric > 100
    ) {
      this.setState({ gradeError: 'Enter 0–100' });
      return;
    }

    this.props.onUpdateGrade(this.props.student.id, numeric);
    this.setState({ editingGrade: false, gradeError: '' });
  }

  render() {
    const { student, isHighlighted, onToggleStatus, onRemove } = this.props;
    const { editingGrade, draftGrade, gradeError } = this.state;
    const isPassed = student.status === 'Passed';

    return (
      <article
        className={`student-row ${isPassed ? 'row-passed' : 'row-failed'} ${
          isHighlighted ? 'row-highlight' : ''
        }`}
      >
        <div className="student-info">
          <div className="student-name-line">
            <strong>{student.name}</strong>
            <span className={`status-badge ${isPassed ? 'badge-pass' : 'badge-fail'}`}>
              {student.status}
            </span>
          </div>
          <span className="student-subject">{student.subject}</span>
        </div>

        <div className="grade-area">
          {editingGrade ? (
            <form className="inline-grade-form" onSubmit={this.handleSaveGrade}>
              <input
                type="number"
                min="0"
                max="100"
                value={draftGrade}
                onChange={(e) =>
                  this.setState({ draftGrade: e.target.value, gradeError: '' })
                }
                aria-label={`Edit grade for ${student.name}`}
                className="grade-input"
              />
              <button type="submit" className="btn btn-sm btn-primary">
                Save
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() =>
                  this.setState({
                    editingGrade: false,
                    draftGrade: String(student.grade),
                    gradeError: '',
                  })
                }
              >
                Cancel
              </button>
              {gradeError && <span className="error-inline">{gradeError}</span>}
            </form>
          ) : (
            <div className="grade-display">
              <span className="grade-score">{student.grade}</span>
              <span className="grade-max">/ 100</span>
            </div>
          )}
        </div>

        <div className="row-actions">
          {!editingGrade && (
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() =>
                this.setState({
                  editingGrade: true,
                  draftGrade: String(student.grade),
                })
              }
            >
              Update Grade
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm btn-status"
            onClick={() => onToggleStatus(student.id)}
          >
            Mark {isPassed ? 'Failed' : 'Passed'}
          </button>
          <button
            type="button"
            className="btn btn-sm btn-remove"
            onClick={() => onRemove(student.id)}
          >
            Remove
          </button>
        </div>
      </article>
    );
  }
}

export default StudentItem;
