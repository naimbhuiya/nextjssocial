// import db from "@/app/lib/db"

export async function GET(req , res) {
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Mark Johnson', email: 'mark@example.com' },
  ];
  console.log(req.body);
  
  return Response.json(users);
}

// console.log(process.env);
