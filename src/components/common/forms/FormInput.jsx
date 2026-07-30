import React from 'react';
import Input from '../ui/Input';

export default function FormInput({ name, register, errors, ...props }) {
  const errorMsg = errors && errors[name] ? errors[name].message : undefined;
  const registration = register ? register(name) : {};

  return <Input error={errorMsg} {...registration} {...props} />;
}
