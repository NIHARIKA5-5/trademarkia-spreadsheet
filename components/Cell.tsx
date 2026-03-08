"use client"

type Props = {
  id: string
  value: string
  updateCell: (id: string, value: string) => void
}

export default function Cell({ id, value, updateCell }: Props) {

  return (

    <td className="border w-28 h-10">

      <input
        value={value}
        onChange={(e)=>updateCell(id,e.target.value)}
        className="w-full h-full p-2 outline-none"
      />

    </td>

  )

}