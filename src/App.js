import React, { useState, useEffect } from 'react';

// Dữ liệu mẫu về các đề tài SWP (SWP Project Topics)
const MOCK_TOPICS = [
  { id: 1, title: 'Hệ thống Quản lý Bãi xe Thông minh', major: 'Software Engineering', mentor: 'Thầy Nguyễn Văn A', slots: 3, description: 'Sử dụng IoT và AI để nhận diện biển số xe, quản lý vị trí đỗ xe trống theo thời gian thực.' },
  { id: 2, title: 'Ứng dụng Đặt Lịch Chăm sóc Thú cưng', major: 'Software Engineering', mentor: 'Cô Lê Thị B', slots: 0, description: 'Nền tảng kết nối chủ nuôi và các cửa hàng spa, thú y. Hỗ trợ đặt lịch và theo dõi sức khỏe.' },
  { id: 3, title: 'Nền tảng Học trực tuyến cho Trẻ em', major: 'Information System', mentor: 'Thầy Trần Văn C', slots: 5, description: 'Hệ thống website học tập tương tác, tích hợp các trò chơi tư duy ngắn giúp trẻ em làm quen với toán học.' },
  { id: 4, title: 'Hệ thống Phân tích Đánh giá Cổ phiếu', major: 'Information System', mentor: 'Cô Hoàng Minh D', slots: 2, description: 'Thu thập dữ liệu thị trường tài chính, trực quan hóa biểu đồ và đưa ra gợi ý phân tích cơ bản.' },
  { id: 5, title: 'Website So sánh Giá cả Sàn TMĐT', major: 'E-Commerce', mentor: 'Thầy Phạm Văn E', slots: 4, description: 'Cào dữ liệu từ các sàn thương mại điện tử lớn để người dùng so sánh giá và tìm mã giảm giá.' }
];

function App() {
  // 1. Kiến thức STATE: Quản lý danh sách đề tài, bộ lọc và đề tài đang được chọn
  const [topics, setTopics] = useState(MOCK_TOPICS);
  const [selectedMajor, setSelectedMajor] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [registeredTopics, setRegisteredTopics] = useState([]);

  // 2. Kiến thức EFFECT: Tự động thông báo khi danh sách đăng ký thay đổi
  useEffect(() => {
    if (registeredTopics.length > 0) {
      alert(`Hệ thống cập nhật: Bạn đã đăng ký thành công đề tài ID: ${registeredTopics[registeredTopics.length - 1]}`);
    }
  }, [registeredTopics]);

  // 3. Kiến thức EVENT HANDLING: Xử lý chức năng đăng ký đề tài
  const handleRegister = (topicId) => {
    // Cập nhật giảm số lượng slot còn trống của đề tài
    const updatedTopics = topics.map(topic => {
      if (topic.id === topicId && topic.slots > 0) {
        return { ...topic, slots: topic.slots - 1 };
      }
      return topic;
    });
    
    setTopics(updatedTopics);
    setRegisteredTopics([...registeredTopics, topicId]);
    
    // Cập nhật lại thông tin hiển thị ở khung chi tiết nếu đang mở
    if (selectedTopic && selectedTopic.id === topicId) {
      setSelectedTopic(prev => ({ ...prev, slots: prev.slots - 1 }));
    }
  };

  // Lọc danh sách đề tài theo chuyên ngành được chọn
  const filteredTopics = selectedMajor === 'All' 
    ? topics 
    : topics.filter(t => t.major === selectedMajor);

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <h1>SWP Project Topic Management</h1>
        <p>Hệ thống lựa chọn và đăng ký đề tài dự án dành cho sinh viên</p>
      </header>

      {/* Bộ lọc Chuyên ngành (Filter Section) */}
      <div style={styles.filterSection}>
        <label style={{ fontWeight: 'bold', marginRight: '10px' }}>Lọc theo chuyên ngành: </label>
        <select 
          value={selectedMajor} 
          onChange={(e) => setSelectedMajor(e.target.value)}
          style={styles.select}
        >
          <option value="All">Tất cả chuyên ngành</option>
          <option value="Software Engineering">Software Engineering</option>
          <option value="Information System">Information System</option>
          <option value="E-Commerce">E-Commerce</option>
        </select>
      </div>

      {/* Khung nội dung chính */}
      <div style={styles.mainContent}>
        {/* Cột trái: Danh sách đề tài (Tái sử dụng cấu trúc Component/List) */}
        <div style={styles.listContainer}>
          <h2>Danh sách Đề tài ({filteredTopics.length})</h2>
          {filteredTopics.map(topic => (
            <div key={topic.id} style={styles.topicCard}>
              <h3>{topic.title}</h3>
              <p><strong>Chuyên ngành:</strong> {topic.major}</p>
              <p><strong>Giảng viên:</strong> {topic.mentor}</p>
              <p><strong>Số vị trí còn trống:</strong> {topic.slots > 0 ? `${topic.slots} nhóm` : 'Đã hết vị trí'}</p>
              
              <div style={styles.buttonGroup}>
                <button 
                  onClick={() => setSelectedTopic(topic)}
                  style={styles.btnInfo}
                >
                  Xem chi tiết
                </button>
                <button 
                  onClick={() => handleRegister(topic.id)}
                  disabled={topic.slots === 0 || registeredTopics.includes(topic.id)}
                  style={topic.slots === 0 || registeredTopics.includes(topic.id) ? styles.btnDisabled : styles.btnSuccess}
                >
                  {registeredTopics.includes(topic.id) ? 'Đã đăng ký' : 'Đăng ký đề tài'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cột phải: Chi tiết đề tài được chọn (Conditional Rendering) */}
        <div style={styles.detailContainer}>
          <h2>Chi tiết Đề tài</h2>
          {selectedTopic ? (
            <div style={styles.detailBox}>
              <h3>{selectedTopic.title}</h3>
              <p><strong>Chuyên ngành:</strong> {selectedTopic.major}</p>
              <p><strong>Giảng viên hướng dẫn:</strong> {selectedTopic.mentor}</p>
              <p><strong>Tình trạng:</strong> {selectedTopic.slots > 0 ? `Còn trống ${selectedTopic.slots} slot` : 'Hết chỗ'}</p>
              <p style={{ marginTop: '15px', lineHeight: '1.6' }}><strong>Mô tả dự án:</strong> {selectedTopic.description}</p>
            </div>
          ) : (
            <p style={{ color: '#666', fontStyle: 'italic' }}>Vui lòng chọn một đề tài từ danh sách để xem mô tả chi tiết.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// Bảng CSS bằng Javascript object để làm đẹp giao diện trực tiếp
const styles = {
  container: { fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '1200px', margin: '0 auto', backgroundColor: '#f9f9f9', minHeight: '100vh' },
  header: { textAlign: 'center', marginBottom: '30px', borderBottom: '2px solid #ddd', paddingBottom: '10px' },
  filterSection: { marginBottom: '20px', backgroundColor: '#fff', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' },
  select: { padding: '8px 12px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px' },
  mainContent: { display: 'flex', gap: '20px', flexWrap: 'wrap' },
  listContainer: { flex: '2', minWidth: '350px' },
  detailContainer: { flex: '1', minWidth: '300px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', height: 'fit-content', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderTop: '4px solid #007bff' },
  topicCard: { backgroundColor: '#fff', padding: '15px', borderRadius: '8px', marginBottom: '15px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderLeft: '5px solid #28a745' },
  buttonGroup: { display: 'flex', gap: '10px', marginTop: '10px' },
  btnInfo: { padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  btnSuccess: { padding: '8px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  btnDisabled: { padding: '8px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'not-allowed', opacity: '0.6' },
  detailBox: { backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '6px', border: '1px solid #eee' }
};

export default App;
