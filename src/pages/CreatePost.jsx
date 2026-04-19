import { useState } from 'react'
import './CreatePost.css'
import { supabase } from '../Client'

const LLM_API_KEY = import.meta.env.VITE_LLM_API_KEY
const LLM_ENDPOINT = import.meta.env.VITE_LLM_ENDPOINT

const CreatePost = () => {

    const [post, setPost] = useState({title: "", author: "", description: ""})

    const handleChange = (event) => {
        const {name, value} = event.target
        setPost( (prev) => {
            return {
                ...prev,
                [name]:value,
            }
        })
    }
    const createPost = async (event) => {
        event.preventDefault()
//         const response = await fetch(LLM_ENDPOINT + 'api/chat/completions', {
//     method: 'POST',
//     headers: {
//         'Content-Type': 'application/json',
//         "Authorization": `Bearer ${LLM_API_KEY}`,
//     },
//     body: JSON.stringify({          
//         model: 'gemma4:26b',
//         messages: [
//             {
//                 role: 'user',
//                 content: `Analyse this gen Z challenge: "${post.description}". Provide a Spicyness score from 1 to 10, and a one word category. Respond in JSON format {"rating": number, "category": string}.`
//             }
//         ],
//     })
// })
           
//         console.log('response status:', response.status) 
//         const data = await response.json()
//         // console.log('ai response:', JSON.stringify(data))
//         const aiData = data.choices[0].message.content
//         const {rating, category} = JSON.parse(aiData)
        // Insert the new post into the database
        await supabase
            .from('Posts')
            .insert({title: post.title, author: post.author, description: post.description})
            .select()

        window.location = "/";
        
    }
    return (
        <div>
            <form >
                <label htmlFor="title">Title</label> <br />
                <input type="text" id="title" name="title" onChange={handleChange} /><br />
                <br/>

                <label htmlFor="author">Author</label><br />
                <input type="text" id="author" name="author" onChange={handleChange} /><br />
                <br/>

                <label htmlFor="description">Description</label><br />
                <textarea rows="5" cols="50" id="description" name="description" onChange={handleChange}>
                </textarea>
                <br/>
                <input type="submit" value="Submit" onClick={createPost} />
            </form>
        </div>
    )
}

export default CreatePost