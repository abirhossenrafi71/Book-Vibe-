import React, { use } from 'react'
import { useLoaderData, useParams } from 'react-router'


//const booksPromise = fetch("/booksData.json").then((res) => res.json());

export default function bookDetails() {
    const { bookId } = useParams();

    //const books = use(booksPromise);
    const books = useLoaderData();
    console.log(books);
    const expectedbook = books.find((book) => book.bookId == Number(bookId));
    return (
        <div className='max-w-7xl mx-auto mt-10'>
            <div className="card md:card-side bg-base-100 shadow-sm min-h-175">
                <div className='md:w-1/2 bg-gray-200 m-2 rounded-xl flex items-center justify-center'>
                    <figure>
                        <img
                            src={expectedbook.image}
                            alt={expectedbook.bookName}
                            className='h-150 max-w-100 p-5' />
                    </figure>
                </div>
                <div className="card-body md:w-1/2 space-y-3">
                    <h2 className="card-title text-3xl font-bold">{expectedbook.bookName}</h2>
                    <h6 className='font-semibold textarea-xl'>By: {expectedbook.author}</h6>
                    <hr className='text-gray-200' />
                    <h5 className='font-semibold text-xl'>{expectedbook.category}</h5>
                    <hr className='text-gray-200' />

                    <div className='mb-0'> <span className='font-semibold'>Review:</span> {expectedbook.review}<br /> <br />
                        <span className='font-semibold'>Tags:</span>
                        {expectedbook.tags.map((tag, ind) => (
                            <div key={ind} className='badge badge-success badge-soft mr-2 ml-2'>{tag}</div>
                        ))}</div>
                    <hr className='text-gray-200' />
                    <div>

                        <div className='flex gap-3'>
                            <span>Number Of Pages  :</span> <span className='font-semibold'> {expectedbook.totalPages}</span>
                        </div>
                        <div className='flex gap-3'>
                            <span>Publisher  : </span>  <span className='font-semibold'> {expectedbook.publisher}</span>
                        </div>
                        <div className='flex gap-3'>
                            <span>Year of Publishing:  :</span> <span className='font-semibold'> {expectedbook.yearOfPublishing}</span>
                        </div>
                        <div className='flex gap-3'>
                            <span>Rating  :</span> <span className='font-semibold'>{expectedbook.rating}</span>
                        </div>
                    </div>

                    <div className='flex items-center gap-2'>
                        <button className='btn'>Read</button>
                        <button className='btn btn-accent text-white'>Wislist</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
