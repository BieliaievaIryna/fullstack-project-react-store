import { MdErrorOutline } from "react-icons/md"

type ErrorMessageProps = {
  message: string | null
}

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  if (!message) return null

  return (
    <div className="error-message">
      <MdErrorOutline size={20} />
      <span>{message}</span>
    </div>
  )
}

export default ErrorMessage