import { useState, useEffect, useRef, useCallback } from 'react';

const BATCH_SIZE = 8;

export function useInfiniteScroll<T>(allItems: T[]) {
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const hasMore = visibleCount < allItems.length;
  const visibleItems = allItems.slice(0, visibleCount);

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, allItems.length));
  }, [allItems.length]);

  useEffect(() => {
    setVisibleCount(BATCH_SIZE);
  }, [allItems]);

  useEffect(() => {
    const el = loaderRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) loadMore();
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  return { visibleItems, hasMore, loaderRef };
}
