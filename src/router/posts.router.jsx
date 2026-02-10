import PostsLayout from "../components/PostsLayout";
import Post from "../pages/Posts";
import PostDetail from "../pages/PostDetail";
import { fetchPostDetail } from "../api/posts";

export const postRoutes = {
  path: "posts",
  element: <PostsLayout />,
  children: [
    {
      index: true,
      element: <Post />,
    },
    {
      path: ":id",
      element: <PostDetail />,
      loader: fetchPostDetail,
      children: [
        {
          index: true,
          element: (
            <div className="text-red-400 p-5">Outlet ของ details แบบที่ 1</div>
          ),
        },
        {
          path: "details",
          element: (
            <div className="text-blue-400 p-5">Outlet ของ details แบบที่ 2</div>
          ),
        },
      ],
    },
  ],
};
