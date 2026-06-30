import React, { useRef, useState } from "react";
import { data } from "../../assets/data";

const Quize = () => {
  // useState hooks
  let [index, setIndex] = useState(0);
  let [question, setQuestion] = useState(data[index]);
  let [lock, setLock] = useState(false);
  let [score, setScore] = useState(0);
  let [result, setResult] = useState(false);

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);

  const optionArray = [option1, option2, option3, option4];

  const checkAnswer = function (element, answer) {
    if (lock === false) {
      if (question.ans === answer) {
        element.target.classList.add("correct");
        setLock(true);
        setScore((prev) => prev + 1);
      } else {
        element.target.classList.add("wrong");
        setLock(true);
        optionArray[question.ans - 1].current.classList.add("correct");
      }
    }
  };

  const next = () => {
    if (lock === true) {
      if (index === data.length - 1) {
        setResult(true);
        return 0;
      }

      setIndex(++index);
      setQuestion(data[index]);
      setLock(false);
      optionArray.map((option) => {
        option.current.classList.remove("wrong");
        option.current.classList.remove("correct");
        return null;
      });
    }
  };

  const reset = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setResult(false);
  };

  return (
    <div className="w-full h-screen flex justify-center   items-center bg-linear-to-b from-[#d8c7ff] to-[#19006c]">
      <div className="w-96 h-auto p-6 bg-white rounded-lg">
        <div className="">
          <h2 className="text-xl font-medium text-neutral-700">Quiz App</h2>
          <hr className="mt-1 h-[2px] block bg-[#aaa] border-0" />
        </div>

        {result ? (
          <></>
        ) : (
          <>
            <div className="my-3">
              <h2 className="text-neutral-700 mb-3">
                {index + 1}. {question.question}
              </h2>
              <ul>
                <li
                  onClick={(e) => {
                    checkAnswer(e, 1);
                  }}
                  className="border-2 border-neutral-400 text-neutral-600 my-2 p-3 rounded-lg cursor-pointer text-sm"
                  ref={option1}
                >
                  {question.option1}
                </li>
                <li
                  onClick={(e) => {
                    checkAnswer(e, 2);
                  }}
                  className="border-2 border-neutral-400 text-neutral-600 my-2 p-3 rounded-lg cursor-pointer text-sm"
                  ref={option2}
                >
                  {question.option2}
                </li>
                <li
                  onClick={(e) => {
                    checkAnswer(e, 3);
                  }}
                  className="border-2 border-neutral-400 text-neutral-600 my-2 p-3 rounded-lg cursor-pointer text-sm"
                  ref={option3}
                >
                  {question.option3}
                </li>
                <li
                  onClick={(e) => {
                    checkAnswer(e, 4);
                  }}
                  className="border-2 border-neutral-400 text-neutral-600 my-2 p-3 rounded-lg cursor-pointer text-sm"
                  ref={option4}
                >
                  {question.option4}
                </li>
              </ul>

              <button
                onClick={next}
                type="button"
                className="bg-blue-900 text-white rounded-sm mx-auto block my-7 py-2 px-10 cursor-pointer hover:bg-white hover:text-blue-900 hover:border transition-all duration-500"
              >
                Next
              </button>
              <p className="text-center text-sm text-blue-500">
                {index + 1} of {data.length} questions
              </p>
            </div>
          </>
        )}

        {result ? (
          <>
            <h2 className="text-sm text-neutral-600 mt-2 font-medium">
              You scored {score} out of {data.length}
            </h2>
            <button
              onClick={reset}
              type="button"
              className="bg-blue-900 text-white rounded-sm mx-auto block my-7 py-2 px-10 cursor-pointer hover:bg-white hover:text-blue-900 hover:border transition-all duration-500"
            >
              Reset
            </button>
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};
export default Quize;
