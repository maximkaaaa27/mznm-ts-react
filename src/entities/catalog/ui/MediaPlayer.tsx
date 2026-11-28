import { EmptyState } from '@/shared/ui';

export function MediaPlayer({ title, src }: { title: string; src?: string }) {
  if (!src) {
    return (
      <EmptyState
        title="Видео пока недоступно"
        description="Для этой записи ещё не добавлена ссылка на просмотр."
      />
    );
  }

  return (
    <div className="media-player">
      <iframe
        title={`Смотреть: ${title}`}
        src={src}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
