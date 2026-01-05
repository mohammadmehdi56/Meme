import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Text from '../components/Text'

const Edit = () => {

    const [params] = useSearchParams()
    const [count, setCount] = useState(0)

    const addtext = () => {
        setCount(count + 1)
    }


    return (
        <div>
            <div>
                <img src={params.get('url')} width="250px" alt="" />
                {
                    Array(count).fill(0).map((_, index) => (
                        <Text key={index} />
                    ))
                }
            </div>
            <button onClick={addtext}>Add Text</button>
        </div>
    )
}

export default Edit
