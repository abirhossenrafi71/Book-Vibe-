import React from 'react'
import { Link } from 'react-router'
import bannerImg from '../../assets/banner.png'

export default function Banner() {
    return (
        <div className="hero bg-base-200 min-h-[60vh] rounded-2xl mt-4 max-w-7xl mx-auto">
            <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between p-20 ">
                <img
                    src={bannerImg}
                    className="max-w-sm rounded-lg"
                />
                <div className='space-y-10'>
                    <h1 className="text-5xl font-bold">Books to freshen up <br />your bookshelf</h1>
                    
                    <button className="btn btn-success text-white"><Link to={"/books"}>View the list</Link></button>
                </div>
            </div>
        </div>
    )
}
