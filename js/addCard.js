let giohang = JSON.parse(localStorage.getItem("luugiohang")) || [];


function addCart(x) {
    // console.log(ten);


//khởi tạo biến
let ten = x.parentElement.children[0].innerText;
//console.log(ten);
let hinh = x.parentElement.parentElement.children[0].src;
let giaBan = x.parentElement.children[2].innerText;
let soluong = 1;

//tạo đối tượng
let item = {
    name: ten,
    image: hinh,
    count: soluong,
    price: giaBan,
}


// Nếu giỏ hàng rỗng
if (giohang.length == 0) {

    giohang.push(item);

} else {

    var foundIndex = -1;

    for (var i = 0; i < giohang.length; i++) {

        if (giohang[i].name === ten) {
            foundIndex = i;
            break;
        }
    }

    // Nếu sản phẩm đã tồn tại
    if (foundIndex > -1) {

        giohang[foundIndex].count++;

    } else {

        giohang.push(item);
    }
}

// Hiển thị lại cart
//viewcart();

// Lưu localStorage
localStorage.setItem(
    'luugiohang',
    JSON.stringify(giohang)
);

}


console.log(giohang);

function viewcart() {

    var kq =
        `
        `

    var tongtien = 0;

    for (let i = 0; i < giohang.length; i++) {

        let stt = i + 1;

        let thanhtien =
            giohang[i].giasp * giohang[i].soluong;

        tongtien += thanhtien;

        kq += `
           
       `;
    }

    kq +=
        `
       
`;

    document.getElementById('hienthigiohang').style.display = 'block';

    document.getElementById('chuachonsanpham').style.display = 'none';

    document.getElementById('hienthigiohang').innerHTML = kq;

}

function xoa(obj, i) {

    // Xóa khỏi mảng
    giohang.splice(i, 1);

    // Cập nhật giao diện
    viewcart();

    // Lưu lại localStorage
    localStorage.setItem(
        'luugiohang',
        JSON.stringify(giohang)
    );

    // Nếu cart rỗng
    if (giohang.length === 0) {

        document.getElementById('hienthigiohang').style.display = 'none';

        document.getElementById('chuachonsanpham').style.display = 'block';
    }
}