import { Component } from 'react';
import StudentItem from './StudentItem.jsx';

class StudentList extends Component {
  componentWillUnmount() {
    console.log('[Lifecycle] StudentList componentWillUnmount');
  }

  render() {
    const {
      students,
      highlightedId,
      onUpdateGrade,
      onToggleStatus,
      onRemove,
      onLifecycleLog,
    } = this.props;

    if (students.length === 0) {
      return (
        <div className="card empty-state">
          <h3>No students match this filter</h3>
          <p>Add a new student above or change the active filter.</p>
        </div>
      );
    }

    return (
      <section className="student-list" aria-label="Student Grade List">
        {students.map((student) => (
          <StudentItem
            key={student.id}
            student={student}
            isHighlighted={student.id === highlightedId}
            onUpdateGrade={onUpdateGrade}
            onToggleStatus={onToggleStatus}
            onRemove={onRemove}
            onLifecycleLog={onLifecycleLog}
          />
        ))}
      </section>
    );
  }
}

export default StudentList;
