import { Component } from 'react';
import StudentForm from './components/StudentForm.jsx';
import ControlsBar from './components/ControlsBar.jsx';
import StudentList from './components/StudentList.jsx';
import LifecycleLog from './components/LifecycleLog.jsx';

const SAMPLE_STUDENTS = [
  { id: 1, name: 'Ananya Verma', subject: 'React Basics', grade: 92, status: 'Passed' },
  { id: 2, name: 'Rohan Mehta', subject: 'JavaScript ES6', grade: 78, status: 'Passed' },
  { id: 3, name: 'Priya Nair', subject: 'State Management', grade: 44, status: 'Failed' },
  { id: 4, name: 'Kabir Joshi', subject: 'Web UI & CSS', grade: 86, status: 'Passed' },
  { id: 5, name: 'Diya Kulkarni', subject: 'React Basics', grade: 39, status: 'Failed' },
];

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      students: [],
      filter: 'all',
      sortBy: 'default',
      highlightedId: null,
      showTracker: true,
      lifecycleLogs: [],
    };
    this.highlightTimer = null;

    this.addLifecycleLog = this.addLifecycleLog.bind(this);
    this.handleAddStudent = this.handleAddStudent.bind(this);
    this.handleUpdateGrade = this.handleUpdateGrade.bind(this);
    this.handleToggleStatus = this.handleToggleStatus.bind(this);
    this.handleRemoveStudent = this.handleRemoveStudent.bind(this);
  }

  componentDidMount() {
    console.log('[Lifecycle] App componentDidMount — loading initial sample students');
    this.setState({
      students: SAMPLE_STUDENTS,
      lifecycleLogs: [
        {
          id: `log-${Date.now()}`,
          method: 'componentDidMount',
          message: `Loaded ${SAMPLE_STUDENTS.length} sample student records`,
          time: new Date().toLocaleTimeString(),
        },
      ],
    });
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.students.length !== this.state.students.length) {
      const diff = this.state.students.length - prevState.students.length;
      if (prevState.students.length > 0) {
        const msg =
          diff > 0
            ? `Added student — total count is now ${this.state.students.length}`
            : `Removed student — total count is now ${this.state.students.length}`;
        console.log(`[Lifecycle] App componentDidUpdate — ${msg}`);
        this.addLifecycleLog('componentDidUpdate', msg);
      }
    }
  }

  componentWillUnmount() {
    console.log('[Lifecycle] App componentWillUnmount — cleaning up timers');
    if (this.highlightTimer) {
      clearTimeout(this.highlightTimer);
    }
  }

  addLifecycleLog(method, message) {
    const entry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      method,
      message,
      time: new Date().toLocaleTimeString(),
    };
    this.setState((prev) => ({
      lifecycleLogs: [entry, ...prev.lifecycleLogs].slice(0, 8),
    }));
  }

  triggerHighlight(id) {
    if (this.highlightTimer) clearTimeout(this.highlightTimer);
    this.setState({ highlightedId: id });
    this.highlightTimer = setTimeout(() => {
      this.setState({ highlightedId: null });
    }, 2200);
  }

  handleAddStudent({ name, subject, grade }) {
    const newStudent = {
      id: Date.now(),
      name,
      subject,
      grade,
      status: grade >= 50 ? 'Passed' : 'Failed',
    };
    this.setState(
      (prev) => ({
        students: [newStudent, ...prev.students],
      }),
      () => this.triggerHighlight(newStudent.id)
    );
  }

  handleUpdateGrade(id, newGrade) {
    if (Number.isNaN(newGrade) || newGrade < 0 || newGrade > 100) return;
    this.setState(
      (prev) => ({
        students: prev.students.map((s) =>
          s.id === id
            ? { ...s, grade: newGrade, status: newGrade >= 50 ? 'Passed' : 'Failed' }
            : s
        ),
      }),
      () => {
        this.triggerHighlight(id);
        this.addLifecycleLog('componentDidUpdate', `Updated grade to ${newGrade}/100`);
      }
    );
  }

  handleToggleStatus(id) {
    this.setState(
      (prev) => ({
        students: prev.students.map((s) =>
          s.id === id
            ? { ...s, status: s.status === 'Passed' ? 'Failed' : 'Passed' }
            : s
        ),
      }),
      () => {
        this.triggerHighlight(id);
        this.addLifecycleLog('componentDidUpdate', 'Toggled student Pass/Fail status');
      }
    );
  }

  handleRemoveStudent(id) {
    this.setState((prev) => ({
      students: prev.students.filter((s) => s.id !== id),
    }));
  }

  getFilteredAndSortedStudents() {
    const { students, filter, sortBy } = this.state;
    const filtered = students.filter((s) => {
      if (filter === 'passed') return s.status === 'Passed';
      if (filter === 'failed') return s.status === 'Failed';
      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'grade-desc') sorted.sort((a, b) => b.grade - a.grade);
    else if (sortBy === 'grade-asc') sorted.sort((a, b) => a.grade - b.grade);
    else if (sortBy === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }

  render() {
    const { students, filter, sortBy, highlightedId, showTracker, lifecycleLogs } = this.state;
    const total = students.length;
    const passed = students.filter((s) => s.status === 'Passed').length;
    const failed = total - passed;
    const average =
      total === 0
        ? 0
        : Math.round(students.reduce((sum, s) => sum + s.grade, 0) / total);

    const visibleStudents = this.getFilteredAndSortedStudents();

    return (
      <div className="page">
        <main className="container">
          <header className="hero">
            <span className="eyebrow">React Class Components &amp; Lifecycle</span>
            <h1>Student Grade Tracker</h1>
            <p>
              Built entirely with ES6 class components (<code>extends Component</code>),{' '}
              <code>this.state</code>, <code>setState()</code>, and lifecycle methods.
            </p>
          </header>

          <StudentForm onAddStudent={this.handleAddStudent} />

          <ControlsBar
            total={total}
            passed={passed}
            failed={failed}
            average={average}
            filter={filter}
            sortBy={sortBy}
            showTracker={showTracker}
            onFilterChange={(f) => this.setState({ filter: f })}
            onSortChange={(s) => this.setState({ sortBy: s })}
            onToggleTracker={() =>
              this.setState((prev) => ({ showTracker: !prev.showTracker }))
            }
          />

          {showTracker ? (
            <StudentList
              students={visibleStudents}
              highlightedId={highlightedId}
              onUpdateGrade={this.handleUpdateGrade}
              onToggleStatus={this.handleToggleStatus}
              onRemove={this.handleRemoveStudent}
              onLifecycleLog={this.addLifecycleLog}
            />
          ) : (
            <div className="card empty-state">
              <h3>StudentList Unmounted</h3>
              <p>Click <strong>Mount List</strong> above to remount the class component tree.</p>
            </div>
          )}

          <LifecycleLog
            logs={lifecycleLogs}
            onClear={() => this.setState({ lifecycleLogs: [] })}
          />

          <footer className="footer">
            Tutedude React.js Assignment 4 &bull; Kumar Neelabh
          </footer>
        </main>
      </div>
    );
  }
}

export default App;
