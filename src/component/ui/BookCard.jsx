import React from 'react'
import { FaRegStar } from "react-icons/fa";
import { Link } from 'react-router';

export default function BookCard({book}) {
    return (
        <div>
            <Link to={`/bookDetails/${book.bookId}`} className="card bg-base-100 transition-shadow shadow duration-300 p-5 hover:shadow-xl group" >
                <figure className='p-10 bg-gray-200 rounded-xl'>
                    <img
                        src={book.image}
                        alt={book.bookName}
                        className='h-65 rounded-xl transition-transform duration-300 group-hover:scale-110'
                    />
                </figure>
                <div className="card-body">
                    <h2 className="card-title font-bold text-2xl">
                        {book.bookName}
                    </h2>
                    <div className='flex gap-2'>
                        {book.tags.map((tag,ind) => (
                            <div key={ind} className="badge badge-success badge-soft ">{tag}</div>
                        ))}
                    </div>

                    <p className='font-semibold text-lg'>By: {book.author}</p>
                    <div className="card-actions justify-between border-t border-dashed pt-5 border-gray-300">
                        <div className="font-semibold text-xl">{book.category}</div>
                        <div className="font-semibold flex gap-3 items-center text-xl">{book.rating} <FaRegStar /></div>
                    </div>
                </div>
            </Link>
        </div>
    )
}
