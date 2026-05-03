const supabase = require('../database/database')

const home = (req, res) => {
    res.send(`<h1>Bem-vinde ao sistema de biblioteque</h1> 📖`)
}

const getBooks = async (req, res)=> {
    try {
        const {data, error} = await supabase
                                    .from('livros')
                                    .select('*')
                                    .order('titulo', {ascending: true})
        
        if(error) {
            return res.status(400).json({error: error.message})
        }         
        
        return res.status(200).json({data})
    } catch (error) {
        return res.status(500).json({error: error.message})
    }

}

const getBookById = async (req, res) => {
    const {id} = req.params

    try {
        const {data, error} = await supabase
                                    .from('livros')
                                    .select('*')
                                    .eq('id', id)
                                    .single()

        if (error) {
            return res.status(404).json({error: error.message})
        }

        return res.status(200).json({data})
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}

const postBook = async (req, res) => {
    try {
        const {titulo, autor, isbn, ano_publicacao, disponivel, resumo} = req.body

        if(!titulo || !autor) {
            return res.status(400).json({
                error: "Os campos título e autor são obrigatórios"
            })
        }

        const {data, error} = await supabase
                                    .from('livros')
                                    .insert([
                                        {titulo, autor, isbn, ano_publicacao, disponivel, resumo}
                                    ])
                                    .select()

        if (error) {
            return res.status(400).json({error: error.message})
        }

        return res.status(201).json({data})

    } catch (error) {
        return res.status(500).json({error: error.message})
    }
}

const deleteBook = async (req, res) => {
    const {id} = req.params

    try {
        const {data, error} = await supabase
                                    .from('livros')
                                    .delete()
                                    .eq('id', id)
                                    .select()

        if(error) {
            return res.status(400).json({error: error.message})
        }

        return res.status(200).json({data, message: "Livro removido com sucesso!"})
    } catch (error) {
        return res.status(500).json({error: error.message})
    }
}

const putBook = async (req, res) => {
    const {id} = req.params
    const {titulo, autor, isbn, ano_publicacao, disponivel, resumo} = req.body

    try {
        if(!titulo || !autor) {
            return res.status(400).json({
                error: "Os campos titulos e autor são obrigatórios para substituição!"
            })
        }

        const {data, error} = await supabase
                                    .from('livros')
                                    .update({titulo, autor, isbn, ano_publicacao, disponivel, resumo})
                                    .eq('id', id)
                                    .select()
                                    .single()

        if(error) {
            return res.status(400).json({error: error.message})
        }

        if(!data) {
            return res.status(400).json({error: "Livro não encontrado para atualização"})
        }

        return res.status(200).json({data})
    } catch (error) {
        return res.status(500).json({error: error.message})
    }
}

const patchBook = async (req, res) => {
    const {id} = req.params
    const {disponivel} = req.body

    try {
        if (typeof disponivel !== 'boolean') {
            return res.status(400).json({error: "O campo precisa ser booleano"})
        }

        const {data, error} = await supabase
                                    .from('livros')
                                    .update({disponivel})
                                    .eq('id', id)
                                    .select()
                                    .single()

        if (error) {
            return res.status(400).json({error: error.message})
        }

        if (!data) {
            return res.status(404).json({error: "Livro não encontrado"})
        }

        return res.status(200).json({
            data,
            message: "Status atualizado com sucesso"
        })
        
    } catch (error) {
        return res.status(500).json({error: error.message})
    }
}

module.exports = {
    home,
    getBooks,
    getBookById,
    postBook,
    deleteBook,
    putBook,
    patchBook
}