import Cell from "./Cell"

const rows = 20
const cols = 10
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")

type Props = {
  cells: any
  updateCell: (id:string,value:string)=>void
}

export default function Grid({cells,updateCell}:Props){

  return(

    <table className="border-collapse">

      <thead>

        <tr>

          <th></th>

          {letters.slice(0,cols).map((l)=>(
            <th key={l} className="border w-28 h-10">
              {l}
            </th>
          ))}

        </tr>

      </thead>

      <tbody>

        {Array.from({length:rows}).map((_,r)=>(

          <tr key={r}>

            <td className="border text-center w-10">
              {r+1}
            </td>

            {Array.from({length:cols}).map((_,c)=>{

              const id = `${letters[c]}${r+1}`

              return(

                <Cell
                  key={id}
                  id={id}
                  value={cells[id] || ""}
                  updateCell={updateCell}
                />

              )

            })}

          </tr>

        ))}

      </tbody>

    </table>

  )

}