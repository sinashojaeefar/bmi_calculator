const btn = document.getElementById("calculate");

btn.addEventListener("click", function(){

    let height = document.querySelector("#height").value;
    let weight = document.querySelector("#weight").value;

    if(height == '' || weight == '') {
        alert('مقادیر قد و وزن را وارد کنید');
        return;
    }

    height = height / 100;

    let BMI = (weight / (height * height));
    BMI = BMI.toFixed(2);

    document.querySelector("#result").innerHTML = BMI;
    let status = '';

    if(BMI < 18.5) {
        status = 'وزن پایینه';
    }

    if(BMI >= 18.5 && BMI < 25) {
        status = 'وزن سلامت';
    }

    if(BMI >= 25 && BMI < 30) {
        status = 'اضافه وزن';
    }

    if(BMI >= 30) {
        status = 'چاقی';
    }

    document.querySelector('.comment').innerHTML = `وزن شما
    <span id="comment">${status}</span>`
});