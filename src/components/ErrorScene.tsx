export function ErrorScene({ message }: { message: string }) {
  return (
    <section className="scene scene--error">
      <h2>Не удалось отправить анкету</h2>
      <p role="alert" className="field-error">
        {message}
      </p>
    </section>
  )
}

export default ErrorScene
