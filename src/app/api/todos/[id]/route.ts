import { Todo } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server";
import { boolean, object, string } from "yup";

interface Segments {
    params: Promise<{
        id: string;
    }>
}

const getTodo = async(id: string): Promise<Todo | null> => {
    const todo = await prisma.todo.findFirst({ where: {id}});
    return todo;
}

export async function GET(request: Request, { params }: Segments ) {
    const { id } = await params;
    const todos = await getTodo(id)

    if ( !todos ){
        return NextResponse.json({ message: 'No existe'}, {status: 404})
    }

    return NextResponse.json(todos)
}

const putSchema = object({
    complete: boolean().optional(),
    description: string().optional(),
})

export async function PUT(request: Request, { params }: Segments ) {
    const { id } = await params;
    const todos = await getTodo(id)

    if ( !todos ){
        return NextResponse.json({ message: 'No existe'}, {status: 404})
    }

    try {
        const {complete, description } = await putSchema.validate(await request.json());

        const updatedTodo = await prisma.todo.update({
            where: {id},
            data:{ complete, description}
        })

        return NextResponse.json(updatedTodo)
    } catch (error) {
        return NextResponse.json(error)
    }
}