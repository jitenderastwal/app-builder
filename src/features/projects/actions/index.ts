"use server";
import { getCurrentUser } from "@/features/auth/actions";
import { inngest } from "@/features/inngest/client";
import { MessageRole, MessageType } from "@/generated/prisma/client";
import { generateSlug } from "random-word-slugs";
import { prisma } from "@/lib/db";


/** Longest prompt accepted from the client (matches the chat composer). */
const MAX_PROMPT_LENGTH = 1000;

export const createProject = async (input: string) => {
    const user = await getCurrentUser();

    if (!user) {
        return {
            error: "Unauthorized",
        }
    }

    const value = typeof input === "string" ? input.trim() : "";

    if (!value) {
        return { error: "Please describe what you want to build" };
    }

    if (value.length > MAX_PROMPT_LENGTH) {
        return { error: `Prompt is too long (max ${MAX_PROMPT_LENGTH} characters)` };
    }

    try {
        const project = await prisma.project.create({
            data: {
                name: generateSlug(2, { format: "kebab" }),
                userId: user.id,
                messages: {
                    create: {
                        content: value,
                        role: MessageRole.USER,
                        type: MessageType.RESULT,
                    }
                }
            }
        });

        await inngest.send({
        name:"code-agent/run",
        data:{
            value,
            projectId:project.id
        }
       }) 

        return project;

    } catch (error) {
        console.error("❌ Error creating project:", error);
        return {
            error: "Failed to create project",
        }
    }
}

export const getProjects = async () => {
    const user = await getCurrentUser();

    if (!user) {
        return {
            error: "Unauthorized",
        }
    }

    try {
        const projects = await prisma.project.findMany({
            where: {
                userId: user.id,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return projects;
    } catch (error) {
        console.error("❌ Error getting projects:", error);
        return {
            error: "Failed to get projects",
        }
    }
}

export const getProjectById = async (id: string) => {
    const user = await getCurrentUser();

    if (!user) {
        return {
            error: "Unauthorized",
        }
    }

    try {
        const project = await prisma.project.findUnique({
            where: {
                id,
                userId: user.id,
            },
            include: {
                messages: true,
            },
        });

        if (!project) {
            return {
                error: "Project not found",
            }
        }

        return project;
    } catch (error) {
        console.error("❌ Error getting project by id:", error);
        return {
            error: "Failed to get project by id",
        }
    }
}