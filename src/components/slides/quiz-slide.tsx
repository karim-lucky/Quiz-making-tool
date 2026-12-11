"use client"
import { Quiz } from "@/types/quiz";

export type SlideOrientation = "landscape" | "portrait";

export type SlideData =
    | { type: "intro"; quiz: Quiz }
    | { type: "question"; quiz: Quiz; questionIndex: number }
    | { type: "answer"; quiz: Quiz; questionIndex: number }
    | {
        type: "explanation";
        quiz: Quiz;
        questionIndex: number;
        explanation: string;
        pageNumber: number;
        totalPages: number;
    }
    | { type: "outro"; quiz: Quiz };

export default function QuizSlide({
    slide,
    orientation = "landscape",
}: {
    slide: SlideData;
    orientation?: SlideOrientation;
}) {
    const quiz = slide.quiz;

    const isLandscape = orientation === "landscape";

    const baseStyle = `relative flex shrink-0 flex-col overflow-hidden bg-[#101C3D] text-white ${isLandscape
            ? "h-[360px] w-[640px] p-7"
            : "h-[640px] w-[360px] p-6"
        }`;

    // INTRO SLIDE
    if (slide.type === "intro") {
        return (
            <div data-slide className={baseStyle}>
                <div className="absolute -right-20 -top-36 h-96 w-96 rounded-full bg-yellow-400/10" />
                <div className="absolute -bottom-48 -left-20 h-96 w-96 rounded-full bg-blue-400/10" />

                <div className="relative flex h-full flex-col items-center justify-center text-center">
                    <div className="mb-5 rounded-full border border-yellow-400 px-6 py-2 text-sm font-black tracking-widest text-yellow-400">
                        TEST POINT PK
                    </div>

                    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-yellow-400">
                        {quiz.category}
                    </p>

                    <h1 className={`${isLandscape ? "text-4xl" : "text-3xl"} max-w-full break-words font-black leading-tight`}>
                        {quiz.title}
                    </h1>

                    <div className="my-5 h-1 w-20 rounded bg-yellow-400" />

                    <p className="text-lg text-slate-300">
                        Test Your Knowledge!
                    </p>

                    <div className="mt-5 rounded-lg bg-yellow-400 px-8 mb-5 py-3 font-black text-[#101C3D]">
                        LET'S START
                    </div>

                    <p className="absolute bottom-1  pt-3 text-xs tracking-widest text-slate-400">
                        LEARN • PRACTICE • SUCCEED
                    </p>
                </div>
            </div>
        );
    }

    // QUESTION AND ANSWER SLIDES
    if (slide.type === "question" || slide.type === "answer") {
        const question = quiz.questions[slide.questionIndex];
        const isAnswer = slide.type === "answer";

        const questionLength = question.question.length;

        const questionFont = isLandscape
            ? questionLength > 110
                ? "text-lg"
                : questionLength > 65
                    ? "text-xl"
                    : "text-2xl"
            : questionLength > 110
                ? "text-base"
                : questionLength > 65
                    ? "text-lg"
                    : "text-xl";

        return (
            <div data-slide className={baseStyle}>
                <div className="flex shrink-0 items-center justify-between border-b border-white/15 pb-3">
                    <h2 className="text-lg font-black tracking-wider">
                        TEST POINT <span className="text-yellow-400">PK</span>
                    </h2>

                    <span className="rounded-full bg-white/10 px-3 py-2 text-xs font-bold">
                        QUESTION {slide.questionIndex + 1}/{quiz.questions.length}
                    </span>
                </div>

                <div
                    className={`flex min-h-0 flex-1 ${isLandscape
                            ? "flex-row gap-6 py-4"
                            : "flex-col gap-3 py-4"
                        }`}
                >
                    {/* Question */}
                    <div
                        className={`flex min-h-0 flex-col justify-center ${isLandscape ? "w-[42%]" : "w-full"
                            }`}
                    >
                        <span className="mb-3 w-fit rounded-md bg-yellow-400 px-3 py-2 text-[10px] font-black text-[#101C3D]">
                            {isAnswer ? "CORRECT ANSWER" : "TEST YOUR KNOWLEDGE"}
                        </span>

                        <h3 className={`${questionFont} break-words font-extrabold leading-snug`}>
                            {question.question}
                        </h3>

                        {!isAnswer && (
                            <p className="mt-4 text-xs font-semibold text-yellow-400">
                                Choose the correct answer!
                            </p>
                        )}
                    </div>

                    {/* MCQ Options */}
                    <div
                        className={`flex min-h-0 flex-col justify-center gap-2 ${isLandscape ? "w-[58%]" : "w-full"
                            }`}
                    >
                        {question.options.map((option, index) => {
                            const correct = index === question.correctAnswer;

                            return (
                                <div
                                    key={index}
                                    className={`flex min-h-[42px] items-center gap-3 rounded-lg border px-3 py-2 ${isAnswer && correct
                                            ? "border-yellow-400 bg-yellow-400 text-[#101C3D]"
                                            : "border-white/20 bg-white/5 text-white"
                                        }`}
                                >
                                    <span
                                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-black ${isAnswer && correct
                                                ? "bg-[#101C3D] text-yellow-400"
                                                : "bg-white/10 text-yellow-400"
                                            }`}
                                    >
                                        {String.fromCharCode(65 + index)}
                                    </span>

                                    <span className="min-w-0 break-words text-xs font-bold leading-snug">
                                        {option}
                                    </span>

                                    {isAnswer && correct && (
                                        <span className="ml-auto shrink-0 text-lg font-black">
                                            ✓
                                        </span>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="shrink-0 border-t border-white/10 pt-2 text-center text-[9px] tracking-widest text-slate-400">
                    LEARN • PRACTICE • SUCCEED
                </div>
            </div>
        );
    }

    // EXPLANATION SLIDE
    if (slide.type === "explanation") {
        return (
            <div data-slide className={baseStyle}>
                <div className="flex shrink-0 items-center justify-between border-b border-white/15 pb-4">
                    <h2 className="text-lg font-black">
                        TEST POINT <span className="text-yellow-400">PK</span>
                    </h2>

                    <span className="rounded-full bg-white/10 px-3 py-2 text-xs font-bold">
                        EXPLANATION
                    </span>
                </div>

                <div className="flex min-h-0 flex-1 flex-col justify-center py-4">
                    <span className="mb-4 w-fit rounded-md bg-yellow-400 px-4 py-2 text-xs font-black text-[#101C3D]">
                        QUESTION {slide.questionIndex + 1} – EXPLANATION
                    </span>

                    <h2 className="mb-4 text-lg font-bold text-yellow-400">
                        Why is this the correct answer?
                    </h2>

                    <p className={`whitespace-pre-wrap break-words leading-relaxed text-slate-100 ${isLandscape ? "text-base" : "text-sm"
                        }`}>
                        {slide.explanation}
                    </p>
                </div>

                <div className="flex shrink-0 items-center justify-between border-t border-white/10 pt-3 text-[10px] text-slate-400">
                    <span>LEARN • PRACTICE • SUCCEED</span>
                    <span>
                        PAGE {slide.pageNumber}/{slide.totalPages}
                    </span>
                </div>
            </div>
        );
    }

    // OUTRO SLIDE
    return (
        <div data-slide className={baseStyle}>
            <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="mb-5 rounded-full bg-yellow-400 px-6 py-3 text-lg font-black text-[#101C3D]">
                    TEST POINT PK
                </div>

                <h1 className={`${isLandscape ? "text-5xl" : "text-4xl"} font-black`}>
                    Well Done!
                </h1>

                <p className="mt-4 text-lg text-slate-300">
                    You have completed this quiz.
                </p>

                <div className="my-6 h-1 w-24 bg-yellow-400" />

                <h2 className="text-xl font-bold text-yellow-400">
                    How many did you get right?
                </h2>

                <p className="mt-5 text-sm text-slate-300">
                    Subscribe for more educational quizzes!
                </p>

                <p className="absolute bottom-5 text-xs tracking-widest text-slate-400">
                    LEARN • PRACTICE • SUCCEED
                </p>
            </div>
        </div>
    );
}
