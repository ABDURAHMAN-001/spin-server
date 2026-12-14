const express = require('express')
const app = express()
const port = 3000
const host = 'localhost' || '127.0.0.1'

app.listen(port, host, () => {
    console.log(`this server is running on  http://${host}:${port}`)
})

app.get('/greetings', (req, res) => {
    res.status(200).send({

        status: true,
        message: 'Welcome to our api'


    })
})



let studentData = [{
    id: '001',
    fname: 'Ade',
    surname: 'ishola',
    class: 'jss1',
    gender: 'MALE',
    age: 16
},
{
    id: '002',
    fname: 'Malik',
    surname: 'Ayomide',
    class: 'jss2',
    gender: 'MALE',
    age: 13
},
{
    id: '003',
    fname: 'Aliyah',
    surname: 'Adebayo',
    class: 'ss1',
    gender: 'FEMALE',
    age: 14
},
{
    id: '004',
    fname: 'Maryam',
    surname: 'Fakorede',
    class: 'ss3',
    gender: 'FEMALE',
    age: 17
},
{
    id: '005',
    fname: 'shAde',
    surname: 'Ola',
    class: 'jss1',
    gender: 'MALE',
    age: 16
},
{
    id: '006',
    fname: 'isreal',
    surname: 'Akimbode',
    class: 'jss1',
    gender: 'MALE',
    age: 13
}]


app.get('/get-students', (req, res) => {
    res.status(200).send({
        status: true,
        message: "student Data fetched sucessfully",
        studentData
    })
})





//  PARAMS  :

app.get('/get-student-with-id/:id',(req, res)=>{

    const {id} = req.params; 

    let findStudent = studentData.find((el, i)=>{
        return el.id == studentId
    });
    if(findStudent == undefined){
        res.status(400).send({
            status: false,
            message: "Student Doesn't Exit"
        })
        
    }

    res.status(200).send({
        status : true,
        message: "Student Profile Fetch Successfully.",
        data: findStudent
    })


})


app.get('/get-student-gender/:gender',(req,res)=>{
  const {gender} = req.params
  console.log("This is " + gender)

  let FindGender = studentData.filter((el,i)=>{
    return el.gender == gender
  })
  console.log(FindGender)
  if(FindGender.length < 1){
    res.status(400).send({
        status : false,
        message : "gender does not exist"
    })
    return;
  }
  res.status(200).send({
    status : true,
    message : "gender found successfully",
    data : FindGender
  })
})





