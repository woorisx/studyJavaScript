// console.log(document.querySelector('#colorPicker').value);
const text = document.querySelector('#colorText');
const color = document.querySelector('#colorPicker');


const colorBg = () =>{
    document.body.style.backgroundColor=color.value;

    //컬러 코드 표시
    if (color.value==='#ffffff'){

        text.textContent = `컬러코드:${color.value} (white)`;
    }else if(color.value==='#000000'){
        text.textContent = `컬러코드:${color.value} (black)`;
    }else{
        text.textContent = `컬러코드:${color.value}`;
    }
}

// 컬러 피커가 변경되며 colorBg를 실행시킨다.
color.addEventListener('input', colorBg);
