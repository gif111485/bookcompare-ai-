import { supabaseAdmin } from '../lib/supabase';import { books, ideas, edges } from '../lib/mock-data';
async function main(){console.log(`Seed demo: ${books.length} books, ${ideas.length} ideas, ${edges.length} connections.`);console.log('For production, map string ids to UUIDs before inserting into Supabase.');}
main().catch(e=>{console.error(e);process.exit(1)});
