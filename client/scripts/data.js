/**
 * Braintube - Complete VTU 2022 Scheme Academic Content
 * All Branches | All Semesters | Full Syllabus & Notes
 */

const VTUData = {
  // All VTU Branches (2022 Scheme)
  branches: [
    { id: 'cse', name: 'CSE', fullName: 'Computer Science & Engineering', icon: 'laptop', subjects: 52, documents: 520 },
    { id: 'aiml', name: 'AI & ML', fullName: 'Artificial Intelligence & Machine Learning', icon: 'brain', subjects: 48, documents: 480 },
    { id: 'ise', name: 'ISE', fullName: 'Information Science & Engineering', icon: 'database', subjects: 50, documents: 500 },
    { id: 'ece', name: 'ECE', fullName: 'Electronics & Communication Engineering', icon: 'radio', subjects: 52, documents: 520 },
    { id: 'eee', name: 'EEE', fullName: 'Electrical & Electronics Engineering', icon: 'zap', subjects: 50, documents: 500 },
    { id: 'me', name: 'ME', fullName: 'Mechanical Engineering', icon: 'cog', subjects: 52, documents: 520 },
    { id: 'cv', name: 'CV', fullName: 'Civil Engineering', icon: 'building', subjects: 50, documents: 500 },
    { id: 'ds', name: 'DS', fullName: 'Data Science', icon: 'chart', subjects: 46, documents: 460 }
  ],

  semesters: [
    { id: 1, name: 'Semester 1', type: 'Physics Cycle' },
    { id: 2, name: 'Semester 2', type: 'Chemistry Cycle' },
    { id: 3, name: 'Semester 3', type: 'Core Subjects' },
    { id: 4, name: 'Semester 4', type: 'Core Subjects' },
    { id: 5, name: 'Semester 5', type: 'Core + Electives' },
    { id: 6, name: 'Semester 6', type: 'Core + Electives' },
    { id: 7, name: 'Semester 7', type: 'Electives + Project' },
    { id: 8, name: 'Semester 8', type: 'Project + Internship' }
  ],

  // ==================== SEMESTER 1 (Stream-wise - VTU 2022 Scheme) ====================
  // CSE Stream (CSE, ISE, AIML, DS) - All subjects for both Physics & Chemistry Groups
  sem1_cse: [
    // Core Subjects
    { code: 'BMATS101', name: 'Mathematics-I for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPHYS102', name: 'Applied Physics for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCHES102', name: 'Applied Chemistry for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPOPS103', name: 'Principles of Programming Using C', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCEDK103', name: 'Computer-Aided Engineering Drawing', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    // ESC-I (Engineering Science Course - Choose 1)
    { code: 'BESCK104A', name: 'Introduction to Civil Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104B', name: 'Introduction to Electrical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104C', name: 'Introduction to Electronics Communication', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104D', name: 'Introduction to Mechanical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    // ETC-I (Emerging Technology - Choose 1) OR PLC-I
    { code: 'BETCK105A', name: 'Smart Materials and Systems', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105B', name: 'Green Buildings', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105C', name: 'Introduction to Nano Technology', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105D', name: 'Introduction to Sustainable Engineering', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105E', name: 'Renewable Energy Sources', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105F', name: 'Waste Management', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105G', name: 'Emerging Applications of Biosensors', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105H', name: 'Introduction to Internet of Things (IoT)', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105I', name: 'Introduction to Cyber Security', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105J', name: 'Introduction to Embedded System', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    // PLC-I (Programming Language Course - Choose 1)
    { code: 'BPLCK105A', name: 'Introduction to Web Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105B', name: 'Introduction to Python Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105C', name: 'Basics of JAVA Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105D', name: 'Introduction to C++ Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    // AEC (Ability Enhancement Course - Choose 1)
    { code: 'BENGK106', name: 'Communicative English', credits: 1, type: 'AEC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPWSK106', name: 'Professional Writing Skills in English', credits: 1, type: 'AEC', hasNotes: true, hasQP: true, hasFix: true },
    // HSMC (Humanities - Choose 1)
    { code: 'BKSKK107', name: 'Samskrutika Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKBKK107', name: 'Balake Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BICOK107', name: 'Indian Constitution', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    // SDC (Skill Development - Choose 1)
    { code: 'BIDTK158', name: 'Innovation and Design Thinking', credits: 2, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BSFHK158', name: 'Scientific Foundations of Health', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true }
  ],
  // CSE Stream (CSE, ISE, AIML, DS) - Chemistry Group (1st Sem Chemistry, 2nd Sem Physics)
  sem1_cse_chem: [
    // Core Subjects
    { code: 'BMATS101', name: 'Mathematics-I for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCHES102', name: 'Applied Chemistry for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCEDK103', name: 'Computer-Aided Engineering Drawing', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    // ESC-I (Engineering Science Course - Choose 1)
    { code: 'BESCK104A', name: 'Introduction to Civil Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104B', name: 'Introduction to Electrical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104C', name: 'Introduction to Electronics Communication', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104D', name: 'Introduction to Mechanical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    // ETC-I (Emerging Technology - Choose 1) OR PLC-I
    { code: 'BETCK105A', name: 'Smart Materials and Systems', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105B', name: 'Green Buildings', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105C', name: 'Introduction to Nano Technology', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105D', name: 'Introduction to Sustainable Engineering', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105E', name: 'Renewable Energy Sources', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105F', name: 'Waste Management', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105G', name: 'Emerging Applications of Biosensors', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105H', name: 'Introduction to Internet of Things (IoT)', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105I', name: 'Introduction to Cyber Security', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105J', name: 'Introduction to Embedded System', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    // PLC-I (Programming Language Course - Choose 1)
    { code: 'BPLCK105A', name: 'Introduction to Web Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105B', name: 'Introduction to Python Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105C', name: 'Basics of JAVA Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105D', name: 'Introduction to C++ Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    // AEC (Ability Enhancement Course - Choose 1)
    { code: 'BPWSK106', name: 'Professional Writing Skills in English', credits: 1, type: 'AEC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BENGK106', name: 'Communicative English', credits: 1, type: 'AEC', hasNotes: true, hasQP: true, hasFix: true },
    // HSMC (Humanities - Choose 1)
    { code: 'BICOK107', name: 'Indian Constitution', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKSKK107', name: 'Samskrutika Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKBKK107', name: 'Balake Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    // SDC (Skill Development - Choose 1)
    { code: 'BSFHK158', name: 'Scientific Foundations of Health', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BIDTK158', name: 'Innovation and Design Thinking', credits: 2, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true }
  ],
  // ECE/EEE Stream
  sem1_ece: [
    { code: 'BMATE101', name: 'Mathematics-I for EEE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPHYE102', name: 'Applied Physics for EEE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCHEE102', name: 'Applied Chemistry for EEE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BBEE103', name: 'Basic Electronics', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BEEE103', name: 'Elements of Electrical Engineering', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCEDK103', name: 'Computer-Aided Engineering Drawing', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104A', name: 'Introduction to Civil Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104B', name: 'Introduction to Electrical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104C', name: 'Introduction to Electronics Communication', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104D', name: 'Introduction to Mechanical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104E', name: 'Introduction to C Programming', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105A', name: 'Smart Materials and Systems', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105B', name: 'Green Buildings', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105C', name: 'Introduction to Nano Technology', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105D', name: 'Introduction to Sustainable Engineering', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105E', name: 'Renewable Energy Sources', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105F', name: 'Waste Management', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105G', name: 'Emerging Applications of Biosensors', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105H', name: 'Introduction to Internet of Things (IoT)', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105I', name: 'Introduction to Cyber Security', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105J', name: 'Introduction to Embedded System', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105A', name: 'Introduction to Web Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105B', name: 'Introduction to Python Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105C', name: 'Basics of JAVA Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105D', name: 'Introduction to C++ Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BENGK106', name: 'Communicative English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BPWSK106', name: 'Professional Writing Skills in English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BICOK107', name: 'Indian Constitution', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKSKK107', name: 'Samskrutika Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKBKK107', name: 'Balake Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BIDTK158', name: 'Innovation and Design Thinking', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BSFHK158', name: 'Scientific Foundations of Health', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true }
  ],
  // ME Stream (Mechanical)
  sem1_me: [
    { code: 'BMATM101', name: 'Mathematics-I for ME Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPHYM102', name: 'Applied Physics for ME Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCHEM102', name: 'Applied Chemistry for ME Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BEMEM103', name: 'Elements of Mechanical Engineering', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCEDK103', name: 'Computer-Aided Engineering Drawing', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104A', name: 'Introduction to Civil Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104B', name: 'Introduction to Electrical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104C', name: 'Introduction to Electronics Communication', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104D', name: 'Introduction to Mechanical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104E', name: 'Introduction to C Programming', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105A', name: 'Smart Materials and Systems', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105B', name: 'Green Buildings', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105C', name: 'Introduction to Nano Technology', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105D', name: 'Introduction to Sustainable Engineering', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105E', name: 'Renewable Energy Sources', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105F', name: 'Waste Management', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105G', name: 'Emerging Applications of Biosensors', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105H', name: 'Introduction to Internet of Things (IoT)', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105I', name: 'Introduction to Cyber Security', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105J', name: 'Introduction to Embedded System', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105A', name: 'Introduction to Web Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105B', name: 'Introduction to Python Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105C', name: 'Basics of JAVA Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105D', name: 'Introduction to C++ Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BENGK106', name: 'Communicative English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BPWSK106', name: 'Professional Writing Skills in English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BICOK107', name: 'Indian Constitution', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKSKK107', name: 'Samskrutika Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKBKK107', name: 'Balake Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BIDTK158', name: 'Innovation and Design Thinking', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BSFHK158', name: 'Scientific Foundations of Health', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true }
  ],
  // CV Stream (Civil)
  sem1_cv: [
    { code: 'BMATC101', name: 'Mathematics-I for Civil Engg Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPHYC102', name: 'Applied Physics for Civil Engg Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCHEC102', name: 'Applied Chemistry for Civil Engg Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCIVC103', name: 'Engineering Mechanics', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCEDK103', name: 'Computer-Aided Engineering Drawing', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104A', name: 'Introduction to Civil Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104B', name: 'Introduction to Electrical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104C', name: 'Introduction to Electronics Communication', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104D', name: 'Introduction to Mechanical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104E', name: 'Introduction to C Programming', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105A', name: 'Smart Materials and Systems', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105B', name: 'Green Buildings', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105C', name: 'Introduction to Nano Technology', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105D', name: 'Introduction to Sustainable Engineering', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105E', name: 'Renewable Energy Sources', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105F', name: 'Waste Management', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105G', name: 'Emerging Applications of Biosensors', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105H', name: 'Introduction to Internet of Things (IoT)', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105I', name: 'Introduction to Cyber Security', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105J', name: 'Introduction to Embedded System', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105A', name: 'Introduction to Web Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105B', name: 'Introduction to Python Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105C', name: 'Basics of JAVA Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK105D', name: 'Introduction to C++ Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BENGK106', name: 'Communicative English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BPWSK106', name: 'Professional Writing Skills in English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BICOK107', name: 'Indian Constitution', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKSKK107', name: 'Samskrutika Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKBKK107', name: 'Balake Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BIDTK158', name: 'Innovation and Design Thinking', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BSFHK158', name: 'Scientific Foundations of Health', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true }
  ],

  // Common Semester 1 for backwards compatibility
  sem1: [
    { code: 'BMATS101', name: 'Mathematics-I for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPHYS102', name: 'Applied Physics for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPOPS103', name: 'Principles of Programming Using C', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK104C', name: 'Introduction to Electronics & Communication', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK105B', name: 'Introduction to Python Programming', credits: 3, type: 'Emerging Tech', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BENGK106', name: 'Communicative English', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKSKK107', name: 'Samskrutika Kannada', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BICOK108', name: 'Indian Constitution', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BSFHK158', name: 'Scientific Foundations of Health', credits: 1, type: 'Theory', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BIDTK138', name: 'Innovation and Design Thinking', credits: 2, type: 'Theory', hasNotes: true, hasQP: false, hasFix: true }
  ],

  // ==================== SEMESTER 2 (Stream-wise - VTU 2022 Scheme) ====================
  // CSE Stream (CSE, ISE, AIML, DS) - All subjects for both Physics & Chemistry Groups
  sem2_cse: [
    // Core Subjects
    { code: 'BMATS201', name: 'Mathematics-II for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPHYS202', name: 'Applied Physics for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCHES202', name: 'Applied Chemistry for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPOPS203', name: 'Principles of Programming Using C', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCEDK203', name: 'Computer-Aided Engineering Drawing', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    // ESC-II (Engineering Science Course - Choose 1)
    { code: 'BESCK204A', name: 'Introduction to Civil Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204B', name: 'Introduction to Electrical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204C', name: 'Introduction to Electronics Communication', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204D', name: 'Introduction to Mechanical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204E', name: 'Introduction to C Programming', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    // PLC-II (Programming Language Course - Choose 1) OR ETC-II
    { code: 'BPLCK205A', name: 'Introduction to Web Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205B', name: 'Introduction to Python Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205C', name: 'Basics of JAVA Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205D', name: 'Introduction to C++ Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    // ETC-II (Emerging Technology - Choose 1)
    { code: 'BETCK205A', name: 'Smart Materials and Systems', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205B', name: 'Green Buildings', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205C', name: 'Introduction to Nano Technology', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205D', name: 'Introduction to Sustainable Engineering', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205E', name: 'Renewable Energy Sources', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205F', name: 'Waste Management', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205G', name: 'Emerging Applications of Biosensors', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205H', name: 'Introduction to Internet of Things (IoT)', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205I', name: 'Introduction to Cyber Security', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205J', name: 'Introduction to Embedded System', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    // AEC (Ability Enhancement Course - Choose 1)
    { code: 'BPWSK206', name: 'Professional Writing Skills in English', credits: 1, type: 'AEC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BENGK206', name: 'Communicative English', credits: 1, type: 'AEC', hasNotes: true, hasQP: true, hasFix: true },
    // HSMC (Humanities - Choose 1)
    { code: 'BICOK207', name: 'Indian Constitution', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKSKK207', name: 'Samskrutika Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKBKK207', name: 'Balake Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    // SDC (Skill Development - Choose 1)
    { code: 'BSFHK258', name: 'Scientific Foundations of Health', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BIDTK258', name: 'Innovation and Design Thinking', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true }
  ],
  // CSE Stream (CSE, ISE, AIML, DS) - For students who attended 1st sem under Chemistry Group
  sem2_cse_chem: [
    // Core Subjects
    { code: 'BMATS201', name: 'Mathematics-II for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPHYS202', name: 'Applied Physics for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPOPS203', name: 'Principles of Programming Using C', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    // ESC-II (Engineering Science Course - Choose 1)
    { code: 'BESCK204A', name: 'Introduction to Civil Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204B', name: 'Introduction to Electrical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204C', name: 'Introduction to Electronics Communication', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204D', name: 'Introduction to Mechanical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204E', name: 'Introduction to C Programming', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    // PLC-II (Programming Language Course - Choose 1) OR ETC-II
    { code: 'BPLCK205A', name: 'Introduction to Web Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205B', name: 'Introduction to Python Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205C', name: 'Basics of JAVA Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205D', name: 'Introduction to C++ Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    // ETC-II (Emerging Technology - Choose 1)
    { code: 'BETCK205A', name: 'Smart Materials and Systems', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205B', name: 'Green Buildings', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205C', name: 'Introduction to Nano Technology', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205D', name: 'Introduction to Sustainable Engineering', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205E', name: 'Renewable Energy Sources', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205F', name: 'Waste Management', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205G', name: 'Emerging Applications of Biosensors', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205H', name: 'Introduction to Internet of Things (IoT)', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205I', name: 'Introduction to Cyber Security', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205J', name: 'Introduction to Embedded System', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    // AEC (Ability Enhancement Course - Choose 1)
    { code: 'BENGK206', name: 'Communicative English', credits: 1, type: 'AEC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPWSK206', name: 'Professional Writing Skills in English', credits: 1, type: 'AEC', hasNotes: true, hasQP: true, hasFix: true },
    // HSMC (Humanities - Choose 1)
    { code: 'BKSKK207', name: 'Samskrutika Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKBKK207', name: 'Balake Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BICOK207', name: 'Indian Constitution', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    // SDC (Skill Development - Choose 1)
    { code: 'BIDTK258', name: 'Innovation and Design Thinking', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BSFHK258', name: 'Scientific Foundations of Health', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true }
  ],
  // ECE/EEE Stream
  sem2_ece: [
    { code: 'BMATE201', name: 'Mathematics-II for EEE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPHYE202', name: 'Applied Physics for EEE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCHEE202', name: 'Applied Chemistry for EEE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BBEE203', name: 'Basic Electronics', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BEEE203', name: 'Elements of Electrical Engineering', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCEDK203', name: 'Computer-Aided Engineering Drawing', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204A', name: 'Introduction to Civil Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204B', name: 'Introduction to Electrical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204C', name: 'Introduction to Electronics Communication', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204D', name: 'Introduction to Mechanical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204E', name: 'Introduction to C Programming', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205A', name: 'Smart Materials and Systems', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205B', name: 'Green Buildings', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205C', name: 'Introduction to Nano Technology', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205D', name: 'Introduction to Sustainable Engineering', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205E', name: 'Renewable Energy Sources', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205F', name: 'Waste Management', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205G', name: 'Emerging Applications of Biosensors', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205H', name: 'Introduction to Internet of Things (IoT)', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205I', name: 'Introduction to Cyber Security', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205J', name: 'Introduction to Embedded System', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205A', name: 'Introduction to Web Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205B', name: 'Introduction to Python Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205C', name: 'Basics of JAVA Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205D', name: 'Introduction to C++ Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BENGK206', name: 'Communicative English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BPWSK206', name: 'Professional Writing Skills in English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BICOK207', name: 'Indian Constitution', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKSKK207', name: 'Samskrutika Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKBKK207', name: 'Balake Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BIDTK258', name: 'Innovation and Design Thinking', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BSFHK258', name: 'Scientific Foundations of Health', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true }
  ],
  // ME Stream
  sem2_me: [
    { code: 'BMATM201', name: 'Mathematics-II for ME Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPHYM202', name: 'Applied Physics for ME Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCHEM202', name: 'Applied Chemistry for ME Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BEMEM203', name: 'Elements of Mechanical Engineering', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCEDK203', name: 'Computer-Aided Engineering Drawing', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204A', name: 'Introduction to Civil Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204B', name: 'Introduction to Electrical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204C', name: 'Introduction to Electronics Communication', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204D', name: 'Introduction to Mechanical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204E', name: 'Introduction to C Programming', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205A', name: 'Smart Materials and Systems', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205B', name: 'Green Buildings', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205C', name: 'Introduction to Nano Technology', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205D', name: 'Introduction to Sustainable Engineering', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205E', name: 'Renewable Energy Sources', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205F', name: 'Waste Management', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205G', name: 'Emerging Applications of Biosensors', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205H', name: 'Introduction to Internet of Things (IoT)', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205I', name: 'Introduction to Cyber Security', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205J', name: 'Introduction to Embedded System', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205A', name: 'Introduction to Web Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205B', name: 'Introduction to Python Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205C', name: 'Basics of JAVA Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205D', name: 'Introduction to C++ Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BENGK206', name: 'Communicative English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BPWSK206', name: 'Professional Writing Skills in English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BICOK207', name: 'Indian Constitution', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKSKK207', name: 'Samskrutika Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKBKK207', name: 'Balake Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BIDTK258', name: 'Innovation and Design Thinking', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BSFHK258', name: 'Scientific Foundations of Health', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true }
  ],
  // CV Stream
  sem2_cv: [
    { code: 'BMATC201', name: 'Mathematics-II for Civil Engg Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPHYC202', name: 'Applied Physics for Civil Engg Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCHEC202', name: 'Applied Chemistry for Civil Engg Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCIVC203', name: 'Engineering Mechanics', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCEDK203', name: 'Computer-Aided Engineering Drawing', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204A', name: 'Introduction to Civil Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204B', name: 'Introduction to Electrical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204C', name: 'Introduction to Electronics Communication', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204D', name: 'Introduction to Mechanical Engineering', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204E', name: 'Introduction to C Programming', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205A', name: 'Smart Materials and Systems', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205B', name: 'Green Buildings', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205C', name: 'Introduction to Nano Technology', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205D', name: 'Introduction to Sustainable Engineering', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205E', name: 'Renewable Energy Sources', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205F', name: 'Waste Management', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205G', name: 'Emerging Applications of Biosensors', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205H', name: 'Introduction to Internet of Things (IoT)', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205I', name: 'Introduction to Cyber Security', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205J', name: 'Introduction to Embedded System', credits: 3, type: 'ETC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205A', name: 'Introduction to Web Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205B', name: 'Introduction to Python Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205C', name: 'Basics of JAVA Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPLCK205D', name: 'Introduction to C++ Programming', credits: 3, type: 'PLC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BENGK206', name: 'Communicative English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BPWSK206', name: 'Professional Writing Skills in English', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BICOK207', name: 'Indian Constitution', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKSKK207', name: 'Samskrutika Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKBKK207', name: 'Balake Kannada', credits: 1, type: 'HSMC', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BIDTK258', name: 'Innovation and Design Thinking', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BSFHK258', name: 'Scientific Foundations of Health', credits: 1, type: 'SDC', hasNotes: true, hasQP: false, hasFix: true }
  ],

  // Common Semester 2 for backwards compatibility
  sem2: [
    { code: 'BMATS201', name: 'Mathematics-II for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BCHS202', name: 'Applied Chemistry for CSE Stream', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPOPS203', name: 'Principles of Programming Using C', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BESCK204C', name: 'Introduction to Electronics & Communication', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BETCK205B', name: 'Introduction to Python Programming', credits: 3, type: 'Emerging Tech', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BPWSK206', name: 'Professional Writing Skills in English', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BKSKK207', name: 'Samskrutika Kannada', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BICOK208', name: 'Indian Constitution', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
    { code: 'BSFHK258', name: 'Scientific Foundations of Health', credits: 1, type: 'Theory', hasNotes: true, hasQP: false, hasFix: true },
    { code: 'BIDTK258', name: 'Innovation and Design Thinking', credits: 2, type: 'Theory', hasNotes: true, hasQP: false, hasFix: true }
  ],

  // ==================== CSE SUBJECTS (Semester 3-8) ====================
  subjects: {
    'cse-3': [
      { code: 'BCS301', name: 'Mathematics for Computer Science', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS302', name: 'Digital Design & Computer Organization', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS303', name: 'Operating Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS304', name: 'Data Structures and Applications', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL305', name: 'Data Structures Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BSCK307', name: 'Social Connect and Responsibility', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS306A', name: 'Object Oriented Programming with Java', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS306B', name: 'Object Oriented Programming with C++', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL358A', name: 'Data analytics with Excel', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL358B', name: 'R Programming', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL358C', name: 'Project Management with Git', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL358D', name: 'Data Visualization with Python', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'cse-4': [
      { code: 'BCS401', name: 'Analysis & Design of Algorithms', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS402', name: 'Microcontrollers', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS403', name: 'Database Management Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL404', name: 'Analysis & Design of Algorithms Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BBOC407', name: 'Biology for Computer Engineers', credits: 2, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BUHK408', name: 'Universal human values course', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS456A', name: 'Green IT and Sustainability', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS456B', name: 'Capacity Planning for IT', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS456C', name: 'UI/UX', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL456D', name: 'Technical writing using LATEX', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS405A', name: 'Discrete Mathematical Structures', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS405B', name: 'Graph Theory', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS405C', name: 'Optimization Technique', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS405D', name: 'Linear Algebra', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'cse-5': [
      { code: 'BCS501', name: 'Software Engineering & Project Management', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS502', name: 'Computer Networks', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS503', name: 'Theory of Computation', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL504', name: 'Web Technology Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS586', name: 'Mini Project', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BRMK557', name: 'Research Methodology and IPR', credits: 3, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS508', name: 'Environmental Studies and E-waste Management', credits: 2, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515A', name: 'Computer Graphics', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515B', name: 'Artificial Intelligence', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515C', name: 'Unix System Programming', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515D', name: 'Distributed Systems', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'cse-6': [
      { code: 'BCS601', name: 'Cloud Computing (Open Stack /Google)', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS602', name: 'Machine Learning', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS685', name: 'Project Phase I', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BCSL606', name: 'Machine Learning lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS613A', name: 'Blockchain Technology', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS613B', name: 'Computer Vision', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS613C', name: 'Compiler Design', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS613D', name: 'Advanced Java', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BISL657A', name: 'Tosca - Automated Software testing', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL657B', name: 'React', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BAIL657C', name: 'Generative AI', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL657D', name: 'Devops', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'cse-7': [
      { code: 'BCS701', name: 'Internet of Things', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS702', name: 'Parallel Computing', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS703', name: 'Cryptography & Network Security', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS786', name: 'Major Project Phase-II', credits: 6, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BCS714A', name: 'Deep Learning', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS714B', name: 'Natural Language Processing', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD714D', name: 'Social Network Analysis', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS714D', name: 'Big Data Analytics', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'cse-8': [
      { code: 'BCS803', name: 'Internship (Industry/Research) (14 - 20 weeks)', credits: 10, type: 'Internship', hasNotes: false, hasQP: false, hasFix: true }
    ],
    'aiml-3': [
      { code: 'BCS301', name: 'Mathematics for Computer Science', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS302', name: 'Digital Design & Computer Organization', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS303', name: 'Operating Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS304', name: 'Data Structures and Applications', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL305', name: 'Data Structures Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BSCK307', name: 'Social Connect and Responsibility', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS306A', name: 'Object Oriented Programming with Java', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDS306B', name: 'Python Programming for Data Science', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDS306C', name: 'Data Analytics with R', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL358A', name: 'Data Analytics with Excel', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BAI358B', name: 'Ethics and Public Policy for AI', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL358C', name: 'Project Management with Git', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BALI358D', name: 'PHP Programming', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'aiml-4': [
      { code: 'BCS401', name: 'Analysis & Design of Algorithms', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD402', name: 'Artificial Intelligence', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS403', name: 'Database Management Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL404', name: 'Analysis & Design of Algorithms Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BBOK407', name: 'Biology For Engineers', credits: 2, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BUHK408', name: 'Universal human values course', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDSL456A', name: 'Scala', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BDSL456B', name: 'MongoDB', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BDSL456C', name: 'MERN', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BDSL456D', name: 'Julia', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS405A', name: 'Discrete Mathematical Structures', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI405B', name: 'Metric Spaces', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS405C', name: 'Optimization Technique', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI405D', name: 'Algorithmic Game Theory', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'aiml-5': [
      { code: 'BCS501', name: 'Software Engineering & Project Management', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS502', name: 'Computer Networks', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS503', name: 'Theory of Computation', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAIL504', name: 'Data Visualization Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BAI586', name: 'Mini Project', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BRMK557', name: 'Research Methodology and IPR', credits: 3, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS508', name: 'Environmental Studies and E-waste Management', credits: 2, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI515A', name: 'Computer Vision', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI515B', name: 'Information Retrieval', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515C', name: 'Unix System Programming', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515D', name: 'Distributed Systems', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'aiml-6': [
      { code: 'BAI601', name: 'Natural Language Processing', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI602', name: 'Machine Learning -I', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI685', name: 'Project Phase I', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BAIL606', name: 'Machine Learning lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BAI613A', name: 'Human-Centred AI', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS613A', name: 'Blockchain Technology', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BIS613D', name: 'Cloud Computing and Security', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI613D', name: 'Time Series Analysis', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCGL657A', name: 'Mobile Application Development with Flutter', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BADL657B', name: 'UI/UX', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BAIL657C', name: 'Generative AI', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL657D', name: 'Devops', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'aiml-7': [
      { code: 'BAI701', name: 'Deep Learning & Reinforcement Learning', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI702', name: 'Machine Learning -II', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD703', name: 'Data Security & Privacy', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI786', name: 'Major Project Phase-II', credits: 6, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BAD714B', name: 'Business Analytics', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD714C', name: 'Data Engineering & MLOps', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD714D', name: 'Social Network Analysis', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS714D', name: 'Big Data Analytics', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'aiml-8': [
      { code: 'BAI803', name: 'Internship (Industry/Research) (14 - 20 weeks)', credits: 10, type: 'Internship', hasNotes: false, hasQP: false, hasFix: true }
    ],
    'ise-3': [
      { code: 'BCS301', name: 'Mathematics for Computer Science', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS302', name: 'Digital Design & Computer Organization', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS303', name: 'Operating Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS304', name: 'Data Structures and Applications', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL305', name: 'Data Structures Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BSCK307', name: 'Social Connect and Responsibility', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS306A', name: 'Object Oriented Programming with Java', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS306B', name: 'Object Oriented Programming with C++', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL358A', name: 'Data analytics with Excel', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL358B', name: 'R programming', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL358C', name: 'Project Management with Git', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL358D', name: 'Data Visualization with Python', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'ise-4': [
      { code: 'BCS401', name: 'Analysis & Design of Algorithms', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BIS402', name: 'Advanced Java', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS403', name: 'Database Management Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL404', name: 'Analysis & Design of Algorithms Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BBOC407', name: 'Biology for Computer Engineers', credits: 2, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BUHK408', name: 'Universal human values course', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS456A', name: 'Green IT and Sustainability', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS456B', name: 'Capacity Planning for IT', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS456C', name: 'UI/UX', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL456D', name: 'Technical writing using LATEX', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS405A', name: 'Discrete Mathematical Structures', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS405B', name: 'Graph Theory', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS405C', name: 'Optimization Techniques', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS405D', name: 'Linear Algebra', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'ise-5': [
      { code: 'BCS501', name: 'Software Engineering & Project Management', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS502', name: 'Computer Networks', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS503', name: 'Theory of Computation', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAIL504', name: 'Data Visualization Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BIS586', name: 'Mini Project', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BRMK557', name: 'Research Methodology and IPR', credits: 3, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS508', name: 'Environmental Studies and E-waste Management', credits: 2, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI515A', name: 'Computer Vision', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515B', name: 'Artificial Intelligence', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515C', name: 'Unix System Programming', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515D', name: 'Distributed Systems', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'ise-6': [
      { code: 'BIS601', name: 'Full Stack Development', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS602', name: 'Machine Learning', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BIS685', name: 'Project Phase I', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BCSL606', name: 'Machine Learning lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS613A', name: 'Blockchain Technology', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BIS613B', name: 'Internet of Things', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS613C', name: 'Compiler Design', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BIS613D', name: 'Cloud Computing and Security', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BISL657A', name: 'Tosca - Automated Software testing', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL657B', name: 'React', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BAIL657C', name: 'Generative AI', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL657D', name: 'Devops', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'ise-7': [
      { code: 'BIS701', name: 'Big Data Analytics', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS702', name: 'Parallel Computing', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BIS703', name: 'Information & Network Security', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BIS786', name: 'Major Project Phase-II', credits: 6, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BCS714A', name: 'Deep Learning', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BIS714B', name: 'Software Quality Assurance', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BIS714C', name: 'Embedded Systems', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD714D', name: 'Social Network Analysis', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'ise-8': [
      { code: 'BIS803', name: 'Internship (Industry/Research) (14 - 20 weeks)', credits: 10, type: 'Internship', hasNotes: false, hasQP: false, hasFix: true }
    ],
    'ece-3': [
      { code: 'BMATEC301', name: 'Mathematics-III for EC Engineering', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC302', name: 'Digital System Design using Verilog', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC303', name: 'Electronic Principles and Circuits', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC304', name: 'Network Analysis', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BECL305', name: 'Analog and Digital Systems Design Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BSCK307', name: 'Social Connect and Responsibility', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC306A', name: 'Electronic Devices', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC306B', name: 'Sensors and Instrumentation', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC306C', name: 'Computer Organization and Architecture', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC306D', name: 'Applied Numerical Methods for EC Engineers', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC358A', name: 'LABVIEW programming', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC358B', name: 'MATLAB Programming', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC358C', name: 'C++ Basics', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC358D', name: 'IOT for Smart Infrastructure', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'ece-4': [
      { code: 'BEC401', name: 'Electromagnetics Theory', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC402', name: 'Principles of Communication Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC403', name: 'Control Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BECL404', name: 'Communication Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BBOK407', name: 'Biology For Engineers', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BUHK408', name: 'Universal human values course', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC405A', name: 'Microcontrollers', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC405B', name: 'Industrial Electronics', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC405C', name: 'Operating Systems', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC405D', name: 'Data Structures using C', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC456A', name: 'Microcontroller Lab', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC456B', name: 'Programmable Logic Controllers', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC456C', name: 'Octave Programming', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC456D', name: 'Data Structures Lab using C', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'ece-5': [
      { code: 'BEC501', name: 'Technological Innovation and Management Entrepreneurship', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC502', name: 'Digital Signal Processing', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC503', name: 'Digital Communication', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BECL504', name: 'Digital Communication Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC586', name: 'Mini Project', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BRMK557', name: 'Research Methodology and IPR', credits: 3, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC515A', name: 'Intelligent Systems and Machine Learning Algorithms', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC515B', name: 'Digital Switching and Finite Automata Theory', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC515C', name: 'Data Structure using C++', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC515D', name: 'Satellite and Optical Communication', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'ece-6': [
      { code: 'BEC601', name: 'Embedded System Design', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC602', name: 'VLSI Design and Testing', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC685', name: 'Major Project Phase I', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BECL606', name: 'VLSI Design and Testing Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC613A', name: 'Multimedia Communication', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC613B', name: 'Computer and Data Security', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC613C', name: 'Digital Image Processing', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC613D', name: 'FPGA System Design using Verilog', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC657A', name: 'FPGA System Design using Verilog LAB', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC657B', name: 'System Modelling using Simulink', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC657C', name: 'IOT Lab', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEC657D', name: 'Python Programming for Machine Learning Applications', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'ece-7': [
      { code: 'BEC701', name: 'Microwave Engineering and Antenna Theory', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC702', name: 'Computer Networks and Protocols', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC703', name: 'Wireless Communication Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC786', name: 'Major Project Phase-II', credits: 6, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BEC714A', name: 'Application Specific Integrated Circuit', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC714B', name: 'Cyber Security', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC714C', name: 'Automative Electronics', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEC714D', name: 'Radar Communication', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'ece-8': [
      { code: 'BEC803', name: 'Internship (Industry/Research) (14 - 20 weeks)', credits: 10, type: 'Internship', hasNotes: false, hasQP: false, hasFix: true }
    ],
    'eee-3': [
      { code: 'BEE301', name: 'Engineering Mathematics for EEE', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE302', name: 'Electric Circuit Analysis', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE303', name: 'Analog Electronic Circuits', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE304', name: 'Transformers and Generators', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEEL305', name: 'Transformers and Generators lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BSCK307', name: 'Social Connect and Responsibility', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE306A', name: 'Digital Logic Circuits', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE306B', name: 'Electrical Measurements and Instrumentation', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE306C', name: 'Electromagnetic Field Theory', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE306D', name: 'Physics of Electronic Devices', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEEL358A', name: 'SCI LAB/MATLAB for Transformers and Generators', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEEL358B', name: '555 IC Laboratory', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEEL358C', name: 'Circuit Laboratory using P Spice', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEEL358D', name: 'Electrical Hardware Laboratory', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'eee-4': [
      { code: 'BEE401', name: 'Electric Motors', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE402', name: 'Transmission and Distribution', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE403', name: 'Microcontrollers', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEEL404', name: 'Electric Motors lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BBOK407', name: 'Biology For Engineers', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BUHK408', name: 'Universal human values course', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEEL456A', name: 'Basics of VHDL Lab', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEEL456B', name: 'Sci Lab / MATLAB for Electrical and Electronic Measurements', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEEL456C', name: 'PCB Design Laboratory', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEEL456D', name: 'Aurdino & Rasberry PI Based Projects', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEE405A', name: 'Electrical Power Generation and Economics', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE405B', name: 'Op-Amp and LIC', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE405C', name: 'Engineering Materials', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE405D', name: 'Object Oriented Programming', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'eee-5': [
      { code: 'BEE501', name: 'Engineering Management and Entrepreneurship', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE502', name: 'Signals & DSP', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE503', name: 'Power Electronics', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEEL504', name: 'Power Electronics Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEE586', name: 'Mini Project', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BRMK557', name: 'Research Methodology and IPR', credits: 3, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEE515A', name: 'High Voltage Engineering', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE515B', name: 'Power Electronics for Renewable Energy Systems', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE515C', name: 'Electric Vehicle Fundamentals', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE515D', name: 'Fundamentals of VLSI Design', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'eee-6': [
      { code: 'BEE601', name: 'Power system Analysis - I', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE602', name: 'Control Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE685', name: 'Project Phase I', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BEEL606', name: 'Control System Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEE613A', name: 'Medium Voltage Substation Design', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE613B', name: 'Embedded System Design', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE613C', name: 'FACTS and HVDC Transmission', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE613D', name: 'Electric Motor and Drive Systems for Electric Vehicles', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE657A', name: 'Energy Management in Electric Vehicles', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEEL657B', name: 'Simulation of Control of Power Electronics Circuits', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEEL657C', name: 'Energy Audit Project', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BEEL657D', name: 'Project on Renewable Energy Sources', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'eee-7': [
      { code: 'BEE701', name: 'Switchgear and Protection', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE702', name: 'Industrial Drives and Applications', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE703', name: 'Power system analysis- II', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE786', name: 'Major Project Phase-II', credits: 6, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BEE714A', name: 'Power System Operation and Control', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE714B', name: 'AI Techniques for Electric and Hybrid Electric Vehicles', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE714C', name: 'Programmable Logic Controllers', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BEE714D', name: 'Big Data Analytics in Power Systems', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'eee-8': [
      { code: 'BEE803', name: 'Internship (Industry/Research) (14 - 20 weeks)', credits: 10, type: 'Internship', hasNotes: false, hasQP: false, hasFix: true }
    ],
    'me-3': [
      { code: 'BME301', name: 'Mechanics of Materials', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME302', name: 'Manufacturing Process', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME303', name: 'Material Science and Engineering', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME304', name: 'Basic Thermodynamics', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME305', name: 'Introduction to Modelling and Design for Manufacturing', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BSCK307', name: 'Social Connect and Responsibility', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME306A', name: 'Electric and Hybrid Vehicle Technology', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME306B', name: 'Smart Materials & Systems', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME306C', name: 'Internet of Things (IoT)', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME306D', name: 'Waste handling and Management', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME358A', name: 'Advanced Python Programming', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME358B', name: 'Fundamentals of Virtual Reality', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME358C', name: 'Spreadsheet for Engineers', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME358D', name: 'Tools in Scientific Computing', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'me-4': [
      { code: 'BME401', name: 'Applied Thermodynamics', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME402', name: 'Machining Science & Metrology', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME403', name: 'Fluid Mechanics', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME404', name: 'Mechanical Measurements and Metrology lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BBOK407', name: 'Biology For Engineers', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BUHK408', name: 'Universal human values course', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME405A', name: 'Non Traditional Machining', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME405B', name: 'Environmental Studies', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME405C', name: 'Micro Electro Mechanical Systems', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME405D', name: 'Robotics and Automation', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME456A', name: 'Introduction to AI & ML', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME456B', name: 'Digital Marketing', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME456C', name: 'Introduction to Data Analytics', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME456D', name: 'Programming in C++', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'me-5': [
      { code: 'BME501', name: 'Industrial Management & Entrepreneurship', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME502', name: 'Turbo machines', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME503', name: 'Theory of Machines', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME504L', name: 'CNC Programming and 3-D Printing lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME586', name: 'Mini Project', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BRMK557', name: 'Research Methodology and IPR', credits: 3, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME515A', name: 'Mechatronics', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME515B', name: 'Automation in manufacturing', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME515C', name: 'Supply chain management & Introduction to SAP', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME515D', name: 'Energy Engineering', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'me-6': [
      { code: 'BME601', name: 'Heat Transfer', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME602', name: 'Machine Design', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME685', name: 'Major Project Phase - I', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BMEL606L', name: 'Design lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME613A', name: 'Total Quality Management', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME613B', name: 'Refrigeration and Air Conditioning', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME613C', name: 'MEMS and Microsystem Technology', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME613D', name: 'Design for Manufacturing and Assembly', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME657A', name: 'Basics of Matlab', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME657B', name: 'Fundamental of Virtual Reality ARP Development', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME657C', name: 'Simulation and Analysis using Ansys workbench', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BME657D', name: 'Introduction Augmented Reality', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'me-7': [
      { code: 'BME701', name: 'Finite Element Methods', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME702', name: 'Hydraulics and Pneumatics', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME703', name: 'Control Engineering', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME786', name: 'Major Project Phase-II', credits: 6, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BME714A', name: 'Additive manufacturing', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME714B', name: 'Product Design and Management', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME714C', name: 'IC Engines', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME714D', name: 'Cryogenics', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'me-8': [
      { code: 'BME803', name: 'Internship (Industry/Research) (14 - 20 weeks)', credits: 10, type: 'Internship', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BME801A', name: 'Quality Design & Control', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME801B', name: 'Machinery Fault Diagnosis and Signal Processing', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME801C', name: 'Modelling & Analytics for Supply Chain Management', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BME801D', name: 'Strategies for Sustainable Design', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'cv-3': [
      { code: 'BCV301', name: 'Strength of Materials', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV302', name: 'Engineering Survey', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV303', name: 'Engineering Geology', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV304', name: 'Water Supply and Waste water Engineering', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV305', name: 'Computer Aided Building Planning and Drawing', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BSCK307', name: 'Social Connect and Responsibility', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV306A', name: 'Rural, Urban Planning and Architecture', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV306B', name: 'Geospatial Techniques in Practice', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV306C', name: 'Sustainable Design Concept for Building Services', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV306D', name: 'Fire Safety in Buildings', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCVL358A', name: 'Data analytics with Excel', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV358B', name: 'Smart Urban Infrastructure', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCVL358C', name: 'Problem Solving with PYTHON', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV358D', name: 'Personality Development for Civil Engineers', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'cv-4': [
      { code: 'BCV401', name: 'Analysis of Structures', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV402', name: 'Fluid Mechanics and Hydraulics', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV403', name: 'Transportation Engineering', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCVL404', name: 'Building Materials Testing Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BBOK407', name: 'Biology For Engineers', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BUHK408', name: 'Universal human values course', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCVL456A', name: 'Building Information Modelling in Civil Engineering - Basics', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV456B', name: 'GIS with Quantum GIS', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV456C', name: 'Electronic Waste Management - Issues and Challenges', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV456D', name: 'Technical Writing Skills', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV405A', name: 'Finance for Professionals', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV405B', name: 'Construction Equipment, Plants and Machinery', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV405C', name: 'Concreting Techniques & Practices', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV405D', name: 'Watershed Management', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'cv-5': [
      { code: 'BCV501', name: 'Construction Management and Entrepreneurship', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV502', name: 'Geotechnical Engineering', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV503', name: 'Concrete Technology', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV504', name: 'Environmental Engineering Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV586', name: 'Mini Project/Extensive Survey Project', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BRMK557', name: 'Research Methodology and IPR', credits: 3, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV515A', name: 'Numerical Methods in Civil Engineering', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV515B', name: 'Occupational Safety and Health Monitoring', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV515C', name: 'Solid Waste Management', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV515D', name: 'Remote Sensing and GIS', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'cv-6': [
      { code: 'BCV601', name: 'Design of RCC Structures', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV602', name: 'Irrigation Engineering and Hydraulic Structures', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV685', name: 'Major Project Phase I', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BCVL606', name: 'Software Application Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV613A', name: 'Design of Bridges', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV613B', name: 'Design of formwork and scaffolding', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV613C', name: 'Applied Geotechnical Engineering', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV613D', name: 'Design and Construction of Highway Pavements', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV657A', name: 'Building Information Modelling - Advanced', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV657B', name: 'Structural Health Monitoring Using Sensors', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV657C', name: 'Data Analytics for Civil Engineers', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCV657D', name: 'Quality Control and Quality Assurance', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'cv-7': [
      { code: 'BCV701', name: 'Design of Steel Structures', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV702', name: 'Estimation and Contract Management', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV703', name: 'Prestressed Concrete', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV786', name: 'Major Project Phase-II', credits: 6, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BCV714A', name: 'Intelligent Transportation Systems', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV714B', name: 'Earthquake Resistant Structures', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV714C', name: 'Design and Execution of Pile Foundations', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV714D', name: 'Building services-hvac,acoustics and fire safety', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'cv-8': [
      { code: 'BCV803', name: 'Internship (Industry/Research) (14 - 20 Weeks)', credits: 10, type: 'Internship', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BCV801A', name: 'Deep Excavation and Tunnels', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV801B', name: 'Advanced Design of RCC Structures', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV801C', name: 'Project management and finance', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCV801D', name: 'Metro and Seaports Engineering', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'ds-3': [
      { code: 'BDS301', name: 'Mathematics for Data Science', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS302', name: 'Digital Design & Computer Organization', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS303', name: 'Operating Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS304', name: 'Data Structures and Applications', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL305', name: 'Data Structures Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BSCK307', name: 'Social Connect and Responsibility', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS306A', name: 'Object Oriented Programming with Java', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDS306B', name: 'Python Programming for Data Science', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDS306C', name: 'Data Analytics with R', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL358A', name: 'Data Analytics with Excel', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BAI358B', name: 'Ethics and Public Policy for AI', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL358C', name: 'Project Management with Git', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL358D', name: 'Data Visualization with Python', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'ds-4': [
      { code: 'BCS401', name: 'Analysis & Design of Algorithms', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDS402', name: 'Computer Networks (NS-2/3)', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS403', name: 'Database Management Systems', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCSL404', name: 'Analysis & Design of Algorithms Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BBOC407', name: 'Biology for Computer Engineers', credits: 2, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BUHK408', name: 'Universal human values course', credits: 1, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDSL456A', name: 'Scala', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BDSL456B', name: 'MongoDB', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BDSL456C', name: 'MERN', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BDSL456D', name: 'Julia', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS405A', name: 'Discrete Mathematical Structures', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI405B', name: 'Metric Spaces', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS405C', name: 'Optimization Technique', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI405D', name: 'Algorithmic Game Theory', credits: 3, type: 'ESC', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'ds-5': [
      { code: 'BCS501', name: 'Software Engineering & Project Management', credits: 3, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDS502', name: 'NoSQL Databases', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS503', name: 'Theory of Computation', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAIL504', name: 'Data Visualization Lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BDS586', name: 'Mini Project', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BRMK557', name: 'Research Methodology and IPR', credits: 3, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS508', name: 'Environmental Studies and E-waste Management', credits: 2, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI515A', name: 'Computer Vision', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD515B', name: 'Data Warehousing', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515C', name: 'Unix System Programming', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCS515D', name: 'Distributed Systems', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'ds-6': [
      { code: 'BDS601', name: 'Big Data Analytics', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDS602', name: 'Artificial Intelligence & Machine Learning', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDS685', name: 'Project Phase I', credits: 2, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BCSL606', name: 'Machine Learning lab', credits: 1, type: 'Lab', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCS613A', name: 'Blockchain Technology', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD613B', name: 'Natural Language Processing', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDS613B', name: 'Exploratory Data Analysis', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAI613D', name: 'Time Series Analysis', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BCGL657A', name: 'Mobile Application Development with Flutter', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BADL657B', name: 'UI/UX', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BAIL657C', name: 'Generative AI', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true },
      { code: 'BCSL657D', name: 'Devops', credits: 1, type: 'AEC', hasNotes: true, hasQP: false, hasFix: true }
    ],
    'ds-7': [
      { code: 'BDS701', name: 'Parallel Programming', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD702', name: 'Statistical Machine Learning', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD703', name: 'Data Security & Privacy', credits: 4, type: 'Theory', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BDS786', name: 'Major Project Phase-II', credits: 6, type: 'Project', hasNotes: false, hasQP: false, hasFix: true },
      { code: 'BCS714A', name: 'Deep Learning', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD714B', name: 'Business Analytics', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD714C', name: 'Data Engineering & MLOps', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true },
      { code: 'BAD714D', name: 'Social Network Analysis', credits: 3, type: 'Elective', hasNotes: true, hasQP: true, hasFix: true }
    ],
    'ds-8': [
      { code: 'BDS803', name: 'Internship (Industry/Research) (14 - 20 weeks)', credits: 10, type: 'Internship', hasNotes: false, hasQP: false, hasFix: true }
    ]
  },

  // Helper functions
  getBranch(id) {
    return this.branches.find(b => b.id === id);
  },

  // scheme: '2022' (default) or '2025' (lists in data-2025.js)
  getSubjects(branchId, semId, scheme = '2022') {
    if (!branchId) return [];

    if (String(scheme) === '2025') {
      return (this.subjects2025 && this.subjects2025[`${branchId.toLowerCase()}-${semId}`]) || [];
    }

    // Normalize branchId to lowercase to prevent case-sensitivity issues
    const normalizedBranch = branchId.toLowerCase();

    // Stream mapping for 1st and 2nd semester (VTU 2022 Scheme)
    const cseStreamBranches = ['cse', 'ise', 'aiml', 'ds'];
    const eceStreamBranches = ['ece', 'eee', 'ec']; // Include variants

    if (semId === 1) {
      if (cseStreamBranches.includes(normalizedBranch)) return this.sem1_cse;
      if (eceStreamBranches.includes(normalizedBranch)) return this.sem1_ece;
      if (normalizedBranch === 'me') return this.sem1_me;
      if (normalizedBranch === 'cv') return this.sem1_cv;
      return this.sem1; // fallback
    }
    if (semId === 2) {
      if (cseStreamBranches.includes(normalizedBranch)) return this.sem2_cse;
      if (eceStreamBranches.includes(normalizedBranch)) return this.sem2_ece;
      if (normalizedBranch === 'me') return this.sem2_me;
      if (normalizedBranch === 'cv') return this.sem2_cv;
      return this.sem2; // fallback
    }

    // Check main subjects database
    if (this.subjects && this.subjects[`${normalizedBranch}-${semId}`]) {
      return this.subjects[`${normalizedBranch}-${semId}`];
    }

    return [];
  }
};

