import { useI18n } from '@/i18n/context';

export default function Tag({ available }: { available: boolean }) {
  const { t } = useI18n();
  return <span className={available ? 'tag now' : 'tag next'}>{available ? t.available : t.coming}</span>;
}
