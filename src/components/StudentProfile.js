function StudentProfile({ student }) {
  return (
    <div role="group" aria-labelledby="student-name">
      <header style={{ display: 'flex', alignItems: 'center', gap: 16, minHeight: 82 }}>
        <div style={{ position: 'relative', flex: '0 0 74px', width: 74, height: 74 }}>
          <img
            src={student.avatar}
            alt={`Avatar of ${student.fullName}`}
            style={{display: 'block', width: 74, height: 74, borderRadius: '50%'}}
          />
        </div>
        <div>
          <h1 id="student-name" style={{ margin: 0, fontSize: 22, fontWeight: 600, lineHeight: 1.2 }}>
            {student.fullName.trim()}
          </h1>
          <p style={{ margin: '2px 0 5px', fontSize: 12 }}>Student Profile Card</p>
          <p style={{ margin: 0, fontSize: 12 }}><strong>Student ID:</strong> {student.studentId}</p>
        </div>
      </header>

      <div role="group" aria-labelledby="information-title">
        <h2 id="information-title" style={{ margin: '23px 0 10px', fontSize: 15, fontWeight: 500 }}>
          Information
        </h2>
        <p style={{ margin: '0 0 12px', fontSize: 11 }}>
          {student.fullName.trim()} - {student.studentId} - Class {student.className} - Subject {student.subject}
        </p>
        <p style={{ margin: '7px 0', fontSize: 12 }}><strong>Class:</strong> {student.className}</p>
        <p style={{ margin: '7px 0', fontSize: 12 }}><strong>Subject:</strong> {student.subject}</p>
      </div>

      <div role="group" aria-labelledby="hobbies-title">
        <h2 id="hobbies-title" style={{ margin: '23px 0 10px', fontSize: 15, fontWeight: 500 }}>
          Hobbies
        </h2>
        <div role="list" style={{ display: 'flex', flexWrap: 'wrap', gap: 22, margin: 0, padding: 0, fontSize: 12 }}>
          {student.hobbies.map((hobby) => <div role="listitem" key={hobby}>{hobby}</div>)}
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;
