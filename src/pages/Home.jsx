import React, { useEffect, useState } from 'react'
import Memecard from '../components/Memecard'
import { getAllMeme } from '../api/memes'

const Home = () => {

    const [data, setData] = useState([])

    useEffect(() => {
        getAllMeme()
            .then(res => setData(res.data.memes))
            .catch(err => console.log(err))
    }, [])

    return (
        <div className="d-flex  flex-wrap">
            {
                data.map(el => (
                    <Memecard
                        key={el.id}
                        img={el.url}
                        title={el.name}
                    />
                ))
            }
        </div>
    )
}

export default Home
