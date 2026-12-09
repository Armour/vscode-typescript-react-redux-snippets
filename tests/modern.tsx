import { configureStore, createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

// _rtks
export interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    setValue(state, action: PayloadAction<number>) {
      state.value = action.payload;
    },
  },
});

export const { setValue } = counterSlice.actions;

// _rtkt
export const fetchCount = createAsyncThunk<number, void>('counter/fetchCount', async () => 42);

// _rtkstore
export const store = configureStore({
  reducer: { counter: counterSlice.reducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// _tsrfc + _us + _ue + _uec + _ur + _um + _ucb + _tsrfci + _tsrfcrtk
interface SampleProps {
  title: string;
}

export const SampleComponent: React.FC<SampleProps> = ({ title }) => {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.counter.value);
  const [label, setLabel] = useState<string>(title);
  const divRef = useRef<HTMLDivElement>(null);

  const doubled = useMemo(() => count * 2, [count]);
  const handleReset = useCallback(() => {
    setLabel(title);
    dispatch(setValue(0));
  }, [dispatch, title]);

  useEffect(() => {
    const id = setTimeout(() => setLabel(title), 0);
    return () => {
      clearTimeout(id);
    };
  }, [title]);

  return (
    <div ref={divRef} onClick={handleReset}>
      {t('text')}: {label} ({doubled})
    </div>
  );
};
