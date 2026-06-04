import { createBrowserRouter } from "react-router"
import MainLayout from "../layout/MainLayout"
import HomePage from "../page/homepage/HomePage"
import BookPage from "../page/bookpage/BookPage"
import ErrorPage from "../page/errorpage/ErrorPage";
import bookDetails from "../page/bookDetails/bookDetails";
export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: HomePage
      },
      {
        path:'/books',
        Component: BookPage
      },
      {
        path: '/bookDetails/:bookId',
        Component: bookDetails,
        loader: ()=> fetch('/booksData.json')
      }

    ],
    errorElement: <ErrorPage/>
  }]);