require('dotenv').config()
const {createClient} = require('@supabase/supabase-js')

const key = process.env.KEY
const url = process.env.URL

const supabase = createClient(url, key)

module.exports = supabase