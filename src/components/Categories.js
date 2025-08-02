import React from 'react'
import { useState, useEffect } from 'react'
import './ToDo.css'
import axios from 'axios'
import { useNavigate, } from 'react-router-dom'


function Categories() {

    const url = "  http://localhost:3000/categories"
    const [inputText, setInputText] = useState([])
    const [getData, setgetData] = useState()
    const [updateId, setUpdateId] = useState(0)
    useEffect(() => { gettingData() }, [])
    // const { id } = useParams();
    const Navigate = useNavigate()

    const addHandler = (e) => {
        let newObj = {
            "title": getData
        }
        axios.post(url, newObj)
            .then(res => console.log(res))
            .catch(err => console.log(err));
    }

    function editHandler(id) {
        axios.get(url + '/' + id).then(res => setgetData(res.data.title))
        setUpdateId(id)

    }

    function updateHandler() {
        let putUrl = url + '/' + updateId

        let updateObj = {
            title: getData
        }
        axios.put(putUrl, updateObj).then(res => console.log(res.data)).catch(err => console.log(err))
        setgetData('')
        setUpdateId(0)
    }


    function deleteHandler(id) {
        const conf = window.confirm("Do you want to delete ?")
        if (conf) {
            axios.delete(url + '/' + id)
                .then(res => {
                    alert('Record has been deleted');
                    Navigate('/')
                }).catch(err => console.log(err))
        }

    }


    const inputHandler = (e) => {
        setgetData(e.target.value)

    }

    const gettingData = () => {

        axios.get(url).then(res => {

            setInputText(res.data)

        })

            .catch(err => {
                console.log(err)
            })

    }





    return (


        <div className='outerdiv'>

            <br />
            <div style={{ color: 'white' }}>
                <span style={{ fontSize: '30px' }}> Add Category :</span>
                <br />
                <br />
                <input type='text' className='inputBar' value={getData} onChange={inputHandler} style={{ fontSize: '20px' }}></input>
                {!updateId ?
                    <button type="button" onClick={addHandler} className="btn btn-secondary ms-2" style={{ padding: '20px 20px 15px 20px' }}>Add</button>
                    :
                    <button type="button" onClick={updateHandler} className="btn btn-secondary ms-2" style={{ padding: '20px 20px 15px 20px' }} >Update</button>
                }



                <br>
                </br>
                <br />
                <ul class="list-group dataList">
                    <a href='#' style={{ textDecoration: 'none' }}>{inputText && inputText.map(item =>
                        <div>
                            <li className="list-group-item liData" key={item.key} >{item.title}</li>
                            <button type='button' className="btn btn-secondary ms-2" style={{ padding: '1px 73px 1px 73px', margin: 'none' }} onClick={() => editHandler(item.id)} >EDIT</button>
                            <button type='button' className="btn btn-secondary ms-2" style={{ padding: '1px 65px 1px 65px', margin: 'none' }} onClick={() => deleteHandler(item.id)}>DELETE</button>
                        </div>)}
                    </a>
                </ul>
            </div>
        </div >


    )
}

export default Categories
