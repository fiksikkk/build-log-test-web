import { Link } from 'react-router-dom'
import { Page } from 'shared/ui/page/page'
import { EmptyState } from 'shared/ui/empty-state/empty-state'

export function NotFoundPage() {
  return (
    <Page title="Страница не найдена">
      <EmptyState
        title="Похоже, адрес неверный"
        description="Запрошенная страница отсутствует."
        action={<Link to="/work-log">Вернуться к журналу работ</Link>}
      />
    </Page>
  )
}
