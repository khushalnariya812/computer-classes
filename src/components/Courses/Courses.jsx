import React from 'react';
import './Courses.css';
import { FaLaptop, FaCalculator, FaPaintBrush, FaKeyboard, FaDesktop, FaFileWord, FaCoffee, FaPenNib, FaCode, FaLaptopCode, FaCertificate } from 'react-icons/fa';

const coursesData = [
  {
    id: 1,
    title: 'CCC / Computer Course',
    description: 'Govt. approved ISO certified course for competitive exams and basic knowledge.',
    icon: <FaCertificate />,
    color: '#3b82f6', // blue
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Computer Basic',
    description: 'Perfect for beginners and kids to learn the fundamentals of computers.',
    icon: <FaLaptop />,
    color: '#0ea5e9', // light blue
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Tally Account',
    description: 'Master accounting software, GST, and inventory management.',
    icon: <FaCalculator />,
    color: '#10b981', // green
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'Photoshop',
    description: 'Learn photo editing, graphic creation, and digital art.',
    icon: <FaPaintBrush />,
    color: '#f43f5e', // rose
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 5,
    title: 'Sp. Gujarati Typing',
    description: 'Specialized course for fast and accurate Gujarati typing.',
    icon: <FaKeyboard />,
    color: '#8b5cf6', // violet
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 6,
    title: 'MS Office',
    description: 'Complete training in Word, Excel, and PowerPoint.',
    icon: <FaFileWord />,
    color: '#3b82f6', // blue
    image: 'https://images.unsplash.com/photo-1593642532744-d377ab507dc8?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 7,
    title: 'Corel Draw',
    description: 'Professional vector graphics editor for logos and illustrations.',
    icon: <FaPenNib />,
    color: '#f59e0b', // amber
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 8,
    title: 'Web Designing',
    description: 'Create beautiful, responsive websites using HTML, CSS & more.',
    icon: <FaLaptopCode />,
    color: '#ec4899', // pink
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 9,
    title: 'Java',
    description: 'Object-oriented programming language for robust applications.',
    icon: <FaCoffee />,
    color: '#ef4444', // red
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 10,
    title: 'C Language',
    description: 'Build a strong foundation in programming with C.',
    icon: <FaCode />,
    color: '#6366f1', // indigo
    image: 'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 11,
    title: 'Computer Formatting',
    description: 'Learn OS installation, troubleshooting, and system formatting.',
    icon: <FaDesktop />,
    color: '#64748b', // slate
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?q=80&w=400&auto=format&fit=crop'
  }
];

const Courses = () => {
  return (
    <section id="courses" className="courses section-padding">
      <div className="container">
        <div className="section-header text-center animate-fade-in">
          <h2 className="heading-lg">Available <span className="text-gradient">Courses</span></h2>
          <p className="section-description">
            We offer a wide range of computer courses from basics to advanced programming.
          </p>
        </div>

        <div className="courses-grid">
          {coursesData.map((course) => (
            <div key={course.id} className="course-card glass">
              <div className="course-image-container">
                <img src={course.image} alt={course.title} className="course-image" />
                <div 
                  className="course-icon-floating" 
                  style={{ background: course.color }}
                >
                  {course.icon}
                </div>
              </div>
              <div className="course-content">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-desc">{course.description}</p>
                <button className="btn btn-outline course-btn">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
