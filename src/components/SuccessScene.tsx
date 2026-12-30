import type { ProfileData } from '../schema'

export function SuccessScene({ data }: { data: ProfileData }) {
  return (
    <section className="scene scene--success">
      <h2>Анкета успешно отправлена</h2>
      <p>Сервер принял следующие данные:</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </section>
  )
}

export default SuccessScene
