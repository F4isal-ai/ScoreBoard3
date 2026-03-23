function hitungBabak(id) {
  let table = document.getElementById(id);
  let rows = table.querySelectorAll('tbody tr');

  rows.forEach(row => {
    let inputs = row.querySelectorAll('input');
    let total = 0;
    inputs.forEach(input => total += parseInt(input.value) || 0);
    row.querySelector('.subtotal').innerText = total;
  });
}

function hitungTotalAkhir() {
  let totals = [0,0,0,0,0,0,0,0];
  let tables = document.querySelectorAll('.babak');

  tables.forEach(table => {
    let rows = table.querySelectorAll('tbody tr');
    rows.forEach((row,i) => {
      let val = parseInt(row.querySelector('.subtotal').innerText) || 0;
      totals[i] += val;
    });
  });

  let totalCells = document.querySelectorAll('#totalTable .total');
  totalCells.forEach((cell,i)=>{
    cell.innerText = totals[i];
    cell.classList.remove('top','low');
  });

  let max = Math.max(...totals);
  let min = Math.min(...totals);

  totalCells.forEach(cell=>{
    let val = parseInt(cell.innerText);
    if(val===max) cell.classList.add('top');
    if(val===min) cell.classList.add('low');
  });
}
