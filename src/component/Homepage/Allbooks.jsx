import React, { use } from 'react'
import BookCard from '../ui/BookCard';


const booksPromise = fetch("/booksData.json").then((res) => res.json())
export default function Allbooks() {

    const books = use(booksPromise);
    console.log(books);
    return (
        <div className='my-4 max-w-7xl mx-auto'>
            <h2 className='text-3xl font-bold text-center m-7'>All Books</h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10 p-5'>
                {
                    books.map((book, ind) => {
                        return (
                           <BookCard key={ind} book={book}></BookCard>
                        )
                    })
                }
            </div>
        </div>
    )
}
