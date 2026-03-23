
let products = [];
let updateindex=-1;


function add() {
    let code = parseInt(document.getElementById("code").value);
    let name = document.getElementById("name").value;
    let qty = parseInt(document.getElementById("qty").value);
    let price = parseFloat(document.getElementById("price").value);

    if (updateindex === -1) {
        // create obj array
        let pro = {
            code: code,
            name: name,
            qty: qty,
            price: price
        }
        products.push(pro);
    }
    else{
        products[updateindex].code=code;
        products[updateindex].name=name;
        products[updateindex].qty=qty;
        products[updateindex].price=price;
        updateindex=-1;
    }

   
    //callling funtion
    show();
}
function show() {
    let row = "";
    for (let i = 0; i < products.length; i++) {
        row += `
            <tr>
                <td>${products[i].code}</td>
                <td>${products[i].name}</td>
                <td>${products[i].qty}</td>
                <td>${products[i].price}</td>
                <td>
                    <button class="btn btn-outline-warning" onclick="update(${i})"><i class="fa-solid fa-pencil"></i></button>
                    <button class="btn btn-outline-danger" onclick="Delete(${i})"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `;
    }
    document.getElementById("data").innerHTML=row;
}
function Delete(index){
    products.splice(index,1);
    show();
    let modal=bootstrap.Modal.getInstance(document.getElementById('products'));
    modal.hide();
}
// function update(index){
//     updateindex=index;
//     document.getElementById("code").value=products[index].code;
//     document.getElementById("name").value=products[index].name;
//     document.getElementById("qty").value=products[index].qty;
//     document.getElementById("price").value=products[index].price;

// }
function update(index){
    updateindex=index;

    document.getElementById("code").value=products[index].code;
    document.getElementById("name").value=products[index].name;
    document.getElementById("qty").value=products[index].qty;
    document.getElementById("price").value=products[index].price;

    let modal = new bootstrap.Modal(document.getElementById('products'));
    modal.show();
}