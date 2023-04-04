import React, { useState, useEffect } from 'react';
import { Text } from 'react-native';

const get_text_file = async filepath => {
  const res = await fetch(filepath);
  // check for errors
  if (!res.ok) {
    throw res;
  }
  return res.text();
};

const TextFile = ({ fileName }) => {
  const [text, setText] = useState('');
  // init with an empty string
  useEffect(() => {
    get_text_file(fileName).then(setText).catch(console.error);
  }, [fileName]);
  return (
    <>
      <Text>{text}</Text>
    </>
  );
};

export default TextFile;
