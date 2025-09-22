import { useState, useEffect } from 'react';
import { sayHello } from '@my-project/libs'; // 从工具包导入

export function useWelcome(name: string) {
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    // 使用工具包中的函数
    const msg = sayHello(name);
    setMessage(msg);
  }, [name]);

  return message;
}