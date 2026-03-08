export function parseFormula(value: string, cells: any) {

  if (!value.startsWith("=")) return value

  try {

    let formula = value.substring(1)

    formula = formula.replace(/SUM\((.*?)\)/g, (_, args) => {
      const values = args.split(",").map((cell: string) => Number(cells[cell] || 0))
      return values.reduce((a:number,b:number)=>a+b,0)
    })

    formula = formula.replace(/[A-Z][0-9]+/g, (match) => {
      return cells[match] || 0
    })

    return eval(formula)

  } catch {
    return "ERROR"
  }

}