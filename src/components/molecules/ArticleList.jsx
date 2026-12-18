import { Link } from 'react-router-dom';
import { ArticleRepository } from '../../repositories/ArticleRepository';
import { formatReadTime } from '../../utils/formatReadTime';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric'
});

export function ArticleList({ articles, heading: Heading = 'h2' }) {
  return (
    <ul className="divide-y divide-neutral-200 border-t border-neutral-200">
      {articles.map((article) => {
        const cover = article.cover_image || article.image_url;
        const date = article.published_at && new Date(article.published_at);
        const hasDate = date && Number.isFinite(date.getTime());
        const prefetch = () => ArticleRepository.prefetchArticle(article.slug);

        return (
          <li key={article.id || article.slug}>
            <Link
              to={`/article/${article.slug}`}
              onMouseEnter={prefetch}
              onFocus={prefetch}
              className="group flex items-center gap-4 sm:gap-9 lg:gap-14 py-7 sm:py-10 focus-visible:outline-[#FF5500]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 text-xs sm:text-[13px] text-neutral-600">
                  {hasDate && <time dateTime={article.published_at}>{dateFormat.format(date)}</time>}
                  {hasDate && article.read_time && <span aria-hidden="true">·</span>}
                  {article.read_time && <span>{formatReadTime(article.read_time).toLowerCase()}</span>}
                </div>
                <Heading className="mt-2 text-[19px] sm:text-[26px] leading-[1.22] font-bold tracking-[-0.035em] [overflow-wrap:anywhere] group-hover:underline underline-offset-4 decoration-[#FF5500] decoration-1">
                  {article.title}
                </Heading>
                {article.description && (
                  <p className="mt-2 line-clamp-2 text-sm sm:text-base leading-relaxed text-neutral-600 [overflow-wrap:anywhere]">
                    {article.description}
                  </p>
                )}
              </div>
              {cover && (
                <img
                  src={cover}
                  alt=""
                  loading="lazy"
                  className="shrink-0 w-[26%] max-w-52 aspect-square sm:aspect-[3/2] rounded-lg sm:rounded-xl object-cover bg-neutral-100 motion-safe:transition-transform motion-safe:group-hover:scale-[1.025]"
                />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
