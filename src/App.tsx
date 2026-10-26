import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
  Navigate
} from 'react-router-dom';

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

type Comment = {
  id: number;
  name: string;
  email: string;
  body: string;
};

const API = 'https://jsonplaceholder.typicode.com';
const STORAGE_KEY = 'myPosts';
const AUTH_KEY = 'isLoggedIn';

function getLocalPosts(): Post[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

// Thanh điều hướng
function Header({
  loggedIn,
  onLogout
}: {
  loggedIn: boolean;
  onLogout: () => void;
}) {
  return (
    <header className="header">
      <Link to="/" className="logo">MiniBlog PTIT</Link>

      <nav>
        <Link to="/">Trang chủ</Link>

        {loggedIn ? (
          <>
            <Link to="/create">Viết bài</Link>
            <button onClick={onLogout}>Đăng xuất</button>
          </>
        ) : (
          <Link to="/login">Đăng nhập</Link>
        )}
      </nav>
    </header>
  );
}

// Trang chủ
function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function getPosts() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(`${API}/posts`);

        if (!response.ok) {
          throw new Error('Không thể tải danh sách bài viết');
        }

        
const data: Post[] = await response.json();

const vietnamesePosts = data.map((post, index) => ({
  ...post,
  title: [
    'Chia sẻ kinh nghiệm học lập trình cho người mới',
    'Bí quyết quản lý thời gian hiệu quả',
    'Những kỹ năng cần thiết của sinh viên IT',
    'Cách xây dựng thói quen học tập tốt',
    'Hành trình trở thành lập trình viên',
    'Phương pháp học tập và làm việc nhóm',
    'Tầm quan trọng của việc tự học',
    'Kinh nghiệm thực hiện dự án đầu tiên',
    'Làm thế nào để cải thiện kỹ năng lập trình',
    'Định hướng nghề nghiệp cho sinh viên công nghệ'
  ][index % 10],
  body: [
    'Học lập trình cần sự kiên trì, luyện tập thường xuyên và bắt đầu từ những kiến thức cơ bản.',
    'Lập kế hoạch mỗi ngày giúp bạn cân bằng giữa việc học, nghỉ ngơi và các hoạt động cá nhân.',
    'Sinh viên công nghệ thông tin cần rèn luyện tư duy logic, kỹ năng giải quyết vấn đề và làm việc nhóm.',
    'Một lịch học hợp lý sẽ giúp bạn tiếp thu kiến thức tốt hơn và duy trì động lực lâu dài.',
    'Hãy bắt đầu với những dự án nhỏ, thực hành từng bước và không ngừng cải thiện kỹ năng của mình.'
  ][index % 5]
}));

setPosts([...getLocalPosts(), ...vietnamesePosts]);

      } catch {
        setError('Đã xảy ra lỗi khi tải bài viết. Vui lòng thử lại.');
      } finally {
        setLoading(false);
      }
    }

    getPosts();
  }, []);

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <p className="message">Đang tải bài viết...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <main className="container">
      <h1>Danh sách bài viết</h1>
      <p>Khám phá các bài viết mới nhất trên MiniBlog PTIT.</p>

      <input
        className="search"
        type="text"
        placeholder="Tìm kiếm theo tiêu đề..."
        value={search}
        onChange={event => setSearch(event.target.value)}
      />

      {filteredPosts.length === 0 ? (
        <p>Không tìm thấy bài viết phù hợp.</p>
      ) : (
        <div className="post-list">
          {filteredPosts.map(post => (
            <article className="post-card" key={post.id}>
              <h2>
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
              </h2>
              <p>{post.body}</p>
              <Link to={`/posts/${post.id}`} className="read-more">
                Xem chi tiết →
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

// Chi tiết bài viết và bình luận
function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function getDetail() {
      try {
        setLoading(true);
        setError('');
        setPost(null);
        setComments([]);

        if (!id || !/^-?\d+$/.test(id)) {
  throw new Error('Bài viết không tồn tại');
}

        const postId = Number(id);

    const localPost = getLocalPosts().find(
  item => item.id === postId
);

if (localPost) {
  setPost(localPost);
  setComments([]);
  return;
}

        const response = await fetch(`${API}/posts/${postId}`);

        if (!response.ok) {
          throw new Error('Không tìm thấy bài viết');
        }

        
const originalPost: Post = await response.json();

const vietnameseTitles = [
  'Chia sẻ kinh nghiệm học lập trình',
  'Bí quyết quản lý thời gian hiệu quả',
  'Kỹ năng cần thiết của sinh viên IT',
  'Phương pháp học tập hiệu quả',
  'Hành trình trở thành lập trình viên',
  'Kinh nghiệm làm việc nhóm',
  'Tầm quan trọng của việc tự học',
  'Cách thực hiện dự án đầu tiên',
  'Rèn luyện tư duy lập trình',
  'Định hướng nghề nghiệp ngành IT'
];

const vietnameseBodies = [
  'Để học lập trình tốt, bạn nên bắt đầu từ kiến thức cơ bản, luyện tập thường xuyên và kiên trì giải quyết các bài tập.',
  'Quản lý thời gian hợp lý giúp bạn hoàn thành công việc, học tập hiệu quả và có thời gian nghỉ ngơi.',
  'Sinh viên công nghệ thông tin nên rèn luyện tư duy logic, kỹ năng giao tiếp và khả năng làm việc nhóm.',
  'Hãy lập kế hoạch học tập rõ ràng, ôn lại kiến thức mỗi ngày và thực hành bằng những ví dụ cụ thể.',
  'Bắt đầu từ những dự án nhỏ sẽ giúp bạn tích lũy kinh nghiệm và tự tin hơn khi xây dựng ứng dụng.'
];

const data: Post = {
  ...originalPost,
  title: vietnameseTitles[(originalPost.id - 1) % vietnameseTitles.length],
  body: vietnameseBodies[(originalPost.id - 1) % vietnameseBodies.length]
};


        if (!data || data.id !== postId) {
          throw new Error('Không tìm thấy bài viết');
        }

        setPost(data);

        const commentResponse = await fetch(
          `${API}/posts/${postId}/comments`
        );

        if (!commentResponse.ok) {
          throw new Error('Không thể tải bình luận');
        }

        
const commentData: Comment[] = await commentResponse.json();

const vietnameseComments = commentData.map((comment, index) => ({
  ...comment,
  name: `Độc giả ${index + 1}`,
  email: `docgia${index + 1}@miniblog.vn`,
  body: [
    'Bài viết rất hữu ích, cảm ơn tác giả đã chia sẻ!',
    'Mình đã hiểu rõ hơn về chủ đề này sau khi đọc bài viết.',
    'Nội dung dễ hiểu và có nhiều kiến thức bổ ích.',
    'Mong tác giả chia sẻ thêm những bài viết tương tự.',
    'Đây là một chủ đề thú vị, mình sẽ tìm hiểu thêm.'
  ][index % 5]
}));

setComments(vietnameseComments);

      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Đã xảy ra lỗi'
        );
      } finally {
        setLoading(false);
      }
    }

    getDetail();
  }, [id]);

  if (loading) {
    return <p className="message">Đang tải chi tiết bài viết...</p>;
  }

  if (error || !post) {
    return (
      <main className="container">
        <p className="error">
          {error || 'Không tìm thấy bài viết'}
        </p>
        <Link to="/">Quay lại trang chủ</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <article className="post-detail">
        <h1>{post.title}</h1>
        <p>{post.body}</p>
        <p className="muted">Mã bài viết: {post.id}</p>
      </article>

      <section className="comments">
        <h2>Bình luận ({comments.length})</h2>

        {comments.length === 0 ? (
          <p>Chưa có bình luận.</p>
        ) : (
          comments.map(comment => (
            <article className="comment" key={comment.id}>
              <h3>{comment.name}</h3>
              <p className="muted">{comment.email}</p>
              <p>{comment.body}</p>
            </article>
          ))
        )}
      </section>

      <Link to="/">← Quay lại danh sách bài viết</Link>
    </main>
  );
}

// Đăng nhập
function Login({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (username === 'admin' && password === '123456') {
      onLogin();
      navigate('/create');
    } else {
      setError('Tên đăng nhập hoặc mật khẩu không đúng.');
    }
  }

  return (
    <main className="form-container">
      <h1>Đăng nhập</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Tên đăng nhập</label>
        <input
          id="username"
          value={username}
          onChange={event => setUsername(event.target.value)}
          required
        />

        <label htmlFor="password">Mật khẩu</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={event => setPassword(event.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Đăng nhập</button>
      </form>

      <p className="muted">
        Tài khoản: admin | Mật khẩu: 123456
      </p>
    </main>
  );
}

// Bảo vệ trang viết bài
function ProtectedRoute({
  loggedIn,
  children
}: {
  loggedIn: boolean;
  children: React.ReactNode;
}) {
  return loggedIn
    ? <>{children}</>
    : <Navigate to="/login" replace />;
}

// Tạo bài viết
function CreatePost() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError('Vui lòng nhập đầy đủ tiêu đề và nội dung.');
      return;
    }

    const oldPosts = getLocalPosts();

    const newPost: Post = {
      id: oldPosts.length > 0
        ? Math.min(0, ...oldPosts.map(post => post.id)) - 1
        : -1,
      title: title.trim(),
      body: body.trim(),
      userId: 1
    };

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([newPost, ...oldPosts])
      );
      navigate('/');
    } catch {
      setError('Không thể lưu bài viết vào trình duyệt.');
    }
  }

  return (
    <main className="form-container">
      <h1>Viết bài mới</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Tiêu đề</label>
        <input
          id="title"
          value={title}
          onChange={event => setTitle(event.target.value)}
          placeholder="Nhập tiêu đề bài viết"
          required
        />

        <label htmlFor="body">Nội dung</label>
        <textarea
          id="body"
          value={body}
          onChange={event => setBody(event.target.value)}
          placeholder="Nhập nội dung bài viết"
          rows={7}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Đăng bài</button>
      </form>
    </main>
  );
}

// Trang 404
function NotFound() {
  return (
    <main className="container not-found">
      <h1>404</h1>
      <h2>Không tìm thấy trang</h2>
      <p>Đường dẫn bạn truy cập không tồn tại.</p>
      <Link to="/">Quay về trang chủ</Link>
    </main>
  );
}

// Ứng dụng chính
function App() {
  const [loggedIn, setLoggedIn] = useState(
    () => localStorage.getItem(AUTH_KEY) === 'true'
  );

  function handleLogin() {
    localStorage.setItem(AUTH_KEY, 'true');
    setLoggedIn(true);
  }

  function handleLogout() {
    localStorage.removeItem(AUTH_KEY);
    setLoggedIn(false);
  }

  return (
    <BrowserRouter>
      <Header loggedIn={loggedIn} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={<Login onLogin={handleLogin} />}
        />

        <Route
          path="/create"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <CreatePost />
            </ProtectedRoute>
          }
        />

        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer className="footer">
        MiniBlog PTIT - Ứng dụng blog bằng React + TypeScript
      </footer>
    </BrowserRouter>
  );
}

export default App;