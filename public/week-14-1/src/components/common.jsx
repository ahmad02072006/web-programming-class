import React from 'react';

export const Spinner = () => <div className="spinner" role="status" aria-label="Loading" />;
export const ErrorMessage = ({ message }) => <div className="banner bad" role="alert">{message}</div>;
export const Code = ({ code }) => <pre className="code">{code.trim()}</pre>;
export const Out = ({ data }) => <pre className="console">{typeof data === 'string' ? data : JSON.stringify(data, null, 2)}</pre>;
