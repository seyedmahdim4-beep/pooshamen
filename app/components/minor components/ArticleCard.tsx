import React from 'react'

type ArticleCardProps = {
    img: string,
    title: string,
    text: string,
    comment: number,
}

function ArticleCard({ img, title, text, comment }: ArticleCardProps) {
    return (
        <div className='flex flex-col gap-y-4 items-center justify-center bg-neutral20 p-4 rounded-2xl shadow-sm'>

            {/* Article Image */}
            <img
                src={img}
                alt="article"
                className="w-full rounded-lg"
            />

            {/* Article Title */}
            <div className='w-full font-medium text-sm leading-6 text-primary90 line-clamp-2'>
                {title}
            </div>

            {/* Article Info */}
            <div className='flex items-center justify-between gap-x-4 '>

                <p className='text-sm leading-6 text-neutral60'>
                    منتشر شده توسط پوشامن
                </p>

                <img
                    src="/icons/share.svg"
                    alt="share"
                />

                {/* Comment Icon */}
                <div className='relative'>
                    <img
                        src="/icons/comment.svg"
                        alt="comments"
                    />

                    <div className='absolute right-2.5 -top-3.25 flex items-center justify-center rounded-full w-5 h-5 bg-primary80 text-xs text-alert10'>
                        {comment}
                    </div>
                </div>

            </div>

            {/* Article Description */}
            <p className='w-full font-medium text-xs leading-5.5 line-clamp-6'>
                {text}
            </p>

        </div>
    )
}

export default ArticleCard