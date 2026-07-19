import { NextResponse, NextRequest } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request:Request) {

    await prisma.todo.deleteMany();
    
    const todo= await prisma.todo.create({
        data:{description: 'Piedra de la vida', complete:true}
    });

   return NextResponse.json({ message: 'Seed Executed' });
}


