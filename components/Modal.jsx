'use client';

import { cloneElement, createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import { HiXMark } from 'react-icons/hi2';
import '@/styles/components/Modal.scss';
import { useOutsideClick } from '../hooks/useOutsideClick';

export const ModalContext = createContext();

function Modal({ children }) {
  const [openName, setOpenName] = useState('');

  const close = () => {
    setOpenName('');
  };
  const open = setOpenName;

  return (
    <ModalContext.Provider value={{ openName, close, open }}>
      {children}
    </ModalContext.Provider>
  );
}

function Open({ children, opens: opensWindowName }) {
  const { open } = useContext(ModalContext);

  return cloneElement(children, { onClick: () => open(opensWindowName) });
}

function Window({ children, name, outsideClick = true }) {
  const { openName, close } = useContext(ModalContext);
  const ref = useOutsideClick(close, outsideClick);

  if (name !== openName) return null;

  return createPortal(
    <div className={`overlay ${name === openName ? 'overlay--visible' : ''}`}>
      <div
        className={`overlay__modal ${
          name === openName ? 'overlay__modal--visible' : ''
        }`}
        ref={ref}
      >
        <button className="overlay__modal__button" onClick={close}>
          <HiXMark />
        </button>

        <div>{cloneElement(children, { onCloseModal: close })}</div>
      </div>
    </div>,
    document.body,
  );
}

Modal.Open = Open;
Modal.Window = Window;

export default Modal;
