"use client";

import { useState } from "react";

const questions = [
  {
    prompt: "O que é daltonismo?",
    options: [
      "Uma doença que impede ver formas",
      "Uma alteração na percepção de cores",
      "Uma condição de baixa visão noturna",
      "Uma alergia ao brilho do monitor",
    ],
    answer: 1,
    explanation: "Daltonismo é uma alteração na percepção de cores, não na acuidade visual ou na forma dos objetos.",
  },
  {
    prompt: "Qual par de cores é mais comum em quem tem daltonismo?",
    options: ["Azul e amarelo", "Vermelho e verde", "Preto e branco", "Rosa e marrom"],
    answer: 1,
    explanation: "A distinção entre vermelho e verde é a mais afetada nos tipos mais comuns de daltonismo.",
  },
  {
    prompt: "Por que é importante não confiar só em cores?",
    options: [
      "Porque cores podem demorar a carregar",
      "Porque usuários com daltonismo podem não distinguir sinais apenas por cor",
      "Porque cores não aparecem em impressão",
      "Porque cores sempre são iguais para todos",
    ],
    answer: 1,
    explanation: "Usar apenas cor para transmitir informação dificulta a compreensão para quem não distingue corretamente algumas cores.",
  },
  {
    prompt: "Qual alternativa melhora a acessibilidade em interfaces coloridas?",
    options: [
      "Aumentar o tamanho das fontes e usar ícones", "Deixar o site mais claro", "Usar menos imagens", "Omitir textos pequenos",
    ],
    answer: 0,
    explanation: "Aumentar fonte e usar ícones ou rótulos evita depender apenas da cor como forma de comunicação.",
  },
];

export default function QuizDaltonismo() {
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState(false);

  const isComplete = selectedAnswers.every((value) => value >= 0);
  const score = selectedAnswers.reduce((total, value, index) => {
    if (value === questions[index].answer) {
      return total + 1;
    }
    return total;
  }, 0);

  const handleSelect = (questionIndex: number, optionIndex: number) => {
    const nextAnswers = [...selectedAnswers];
    nextAnswers[questionIndex] = optionIndex;
    setSelectedAnswers(nextAnswers);
  };

  const handleSubmit = () => {
    if (isComplete) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSelectedAnswers(Array(questions.length).fill(-1));
    setSubmitted(false);
  };

  return (
    <main className="max-w-6xl mx-auto p-8 lg:p-10">
      <section className="rounded-3xl border border-slate-800/80 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/40">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Quiz Interativo</p>
          <h1 className="text-4xl font-bold text-white">Quiz sobre Daltonismo</h1>
          <p className="mt-3 text-slate-300 leading-8">
            Teste seus conhecimentos e aprenda como tornar a web mais acessível para pessoas com daltonismo.
          </p>
        </div>

        <div className="space-y-8">
          {questions.map((question, questionIndex) => (
            <fieldset
              key={questionIndex}
              className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6"
            >
              <legend className="text-xl font-semibold text-slate-100">
                Pergunta {questionIndex + 1}
              </legend>
              <p className="mt-3 text-slate-300 leading-7">{question.prompt}</p>

              <div className="mt-5 grid gap-3">
                {question.options.map((option, optionIndex) => {
                  const checked = selectedAnswers[questionIndex] === optionIndex;
                  return (
                    <label
                      key={optionIndex}
                      className={`flex cursor-pointer flex-row items-center gap-3 rounded-2xl border px-4 py-3 transition focus-within:border-blue-400 ${
                        checked
                          ? "border-blue-500 bg-slate-800 text-white"
                          : "border-slate-800 bg-slate-950/90 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${questionIndex}`}
                        className="h-5 w-5 accent-cyan-400"
                        checked={checked}
                        onChange={() => handleSelect(questionIndex, optionIndex)}
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-4 rounded-2xl bg-slate-900/95 p-4 text-slate-300 ring-1 ring-slate-700">
                  <p className="font-medium text-slate-100">
                    Resposta correta: {question.options[question.answer]}
                  </p>
                  <p className="mt-2 text-slate-300">{question.explanation}</p>
                </div>
              )}
            </fieldset>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-slate-300">
            <p>
              Você respondeu {selectedAnswers.filter((value) => value >= 0).length} de {questions.length} perguntas.
            </p>
            {submitted && (
              <p className="mt-1 text-slate-200">
                Sua pontuação: <span className="font-semibold text-cyan-300">{score}/{questions.length}</span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleSubmit}
              disabled={!isComplete}
              className="rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-700"
            >
              Conferir respostas
            </button>
            <button
              onClick={handleReset}
              className="rounded-2xl border border-slate-700 bg-slate-950/90 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Reiniciar quiz
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
