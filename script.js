var dob = document.querySelector('#dob')
var btncal = document.querySelector('#btn-cal')
var result = document.querySelector('#result')

result.innerHTML=''

btncal.addEventListener('click',()=>{
     var dobtxt = new Date(dob.value)
     var today = new Date()

     let year=today.getFullYear()-dobtxt.getFullYear()
     let months=today.getMonth()-dobtxt.getMonth()
     let days=today.getDate()-dobtxt.getDate()

     if(days < 0){
        months-=1
        days+=new Date(today.getFullYear(),today.getMonth(),0).getDate()
    }
    if(months < 0){
        year-=1
        months+=12
    }
    result.innerHTML=`You are ${year} Years ${months} Months ${days} Days Old`
})