import React from 'react';
import Markdown from 'markdown-to-jsx';

export const Body = (props) => {
  return (
    <div className="px-6 py-16 bg-gray-100 sm:px-12 sm:py-24" data-sb-object-id={props.id}>
      <div className={`max-w-6xl mx-auto flex flex-col gap-12 md:items-center`}>
        <div className="flex-1 w-full max-w-xl mx-auto">
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl" data-sb-field-path="heading">
            {props.date}
          </h1>
          {props.body && (
            <Markdown options={{ forceBlock: true }} className="mb-6 text-lg" data-sb-field-path="body">
              {props.title}
            </Markdown>
          )}
          {props.question && (
            <div className="grid max-w-3xl gap-12 mx-auto sm:grid-cols-3">
              <p>{props.question.name}</p>
              <p>{props.question}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
