
type Props = {
  users: string[]
}

export default function Presence({ users }: Props) {

  return (

    <div className="mb-4">

      <h2 className="font-semibold mb-2">
        Active Users
      </h2>

      <div className="flex gap-2">

        {users.map((u) => (
          <span
            key={u}
            className="bg-green-200 px-3 py-1 rounded"
          >
            {u}
          </span>
        ))}

      </div>

    </div>

  )

}