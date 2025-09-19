import React from "react";
import { FaEye, FaRegBookmark, FaShareAlt, FaStar } from "react-icons/fa";
import { MdStarRate } from "react-icons/md";

const NewsCard = ({ news }) => {
    const { title, author, thumbnail_url, details, rating, total_view} = news;

    const formattedDate = new Date(news.author.published_date).toLocaleDateString(
        "en-US",
        { year: "numeric", month: "long", day: "numeric" }
    );

    return (
        <div className="card bg-base-100  shadow-md overflow-hidden">
            {/* Header - Author Info */}
            <div className="flex bg-base-200 items-center justify-between px-4 pt-4">
                <div className="flex items-center gap-3">
                    <img
                        src={author.img}
                        alt={author.name}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                        <h2 className="text-sm font-semibold">{author.name}</h2>
                        <p className="text-xs text-gray-500">{formattedDate}</p>
                    </div>
                </div>

                {/* Bookmark & Share Icons */}
                <div className="flex gap-2 text-gray-400">
                    <FaRegBookmark />
                    <FaShareAlt />
                </div>
            </div>

            {/* Title */}
            <div className="px-4 pt-3">
                <h1 className="text-lg font-bold leading-snug">{title}</h1>
            </div>

            {/* Image */}
            <figure className="mt-3 px-4">
                <img
                    src={thumbnail_url}
                    alt={title}
                    className="w-full h-56 object-cover rounded-lg"
                />
            </figure>

            {/* Description */}
            <div className="px-4 pt-4">
                <p className="text-sm text-gray-700">
                    {details.length > 200 ? details.slice(0, 200) + "..." : details}
                </p>
                <p className="text-primary mt-2 cursor-pointer hover:underline text-sm font-medium">
                    Read More
                </p>
            </div>

            {/* Tags */}
            {/* <div className="px-4 pt-2 flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                    <span key={i} className="badge badge-outline badge-sm">
                        #{tag}
                    </span>
                ))}
            </div> */}

            {/* Footer - Rating & Views */}
            <div className="flex justify-between items-center px-4 py-4 border-t mt-4 text-sm text-gray-600">
                <div className="flex items-center gap-1 text-yellow-500">
                    
                    
                    {
                        Array.from({length: rating.number}).map((_, i) => (<FaStar key={i}/>))
                    }
                    <span>{rating.number}</span>
                    <span className="text-gray-500 ml-1">({rating.badge})</span>
                </div>

                <div className="flex items-center gap-1">
                    <FaEye size={16} />
                    <span>{total_view}</span>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
