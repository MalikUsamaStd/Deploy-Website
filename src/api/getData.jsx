export const getData = async () => {

    try {
        const response = await 
        fetch(`https://www.omdbapi.com/?i=tt3896198&apikey=${import.meta.env.VITE_SOME_KEY}=titanic&page=1`)
        const data = response.json();
        return data;
        
    } catch (error) {
        console.log(error)
        
    }

}