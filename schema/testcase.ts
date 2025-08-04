import { z } from "zod";

export const Step = z.object({
    kind: z.enum(["setup", "navigate", "action", "assert", "teardown"]),
    platform: z.enum(["web", "ios", "android"]).optional(),
    screen: z.string().optional(),
    selector: z.string().optional(),
    action: z.string(),
    expected: z.string()
});

export const TestCase = z.object({
    title: z.string(),
    priority: z.enum(["P0", "P1", "P2", "P3"]).default("P2"),
    steps: z.array(Step)
});

export type Step = z.infer<typeof Step>;
export type TestCase = z.infer<typeof TestCase>;
