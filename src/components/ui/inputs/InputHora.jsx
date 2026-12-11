'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';
import { faClock } from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { cn } from '@/assets/utils';

const INVALID_TIME = 'Informe um horário entre 00:00 e 23:59.';
const REQUIRED_TIME = 'Informe o horário.';
const pad = (number) => String(number).padStart(2, '0');
const HOURS = Array.from({ length: 24 }, (_, index) => pad(index));
const MINUTES = Array.from({ length: 60 }, (_, index) => pad(index));

function normalizeTime(text) {
    const time = text.trim();
    if (!time) return '';

    const explicitTime = /^(\d{1,2}):(\d{1,2})$/.exec(time);
    const parts = explicitTime ?? /^(\d{1,2})(\d{0,2})$/.exec(time);
    if (!parts) return null;

    const [, hour, minute] = parts;
    const minutes = explicitTime ? pad(minute) : minute.padEnd(2, '0');
    return Number(hour) <= 23 && Number(minutes) <= 59 ? `${pad(hour)}:${minutes}` : null;
}

export default function InputHora({
    id,
    name,
    label = 'Horário',
    value,
    onChange,
    helperText,
    disabled = false,
    required = false,
    className,
}) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const dialogId = `${inputId}-picker`;
    const dialogRef = useRef(null);
    const inputRef = useRef(null);
    const optionsRef = useRef(null);
    const [savedTime, setSavedTime] = useState('');
    const [draft, setDraft] = useState(null);
    const [showError, setShowError] = useState(false);
    const [pickerTime, setPickerTime] = useState('00:00');
    const [pickerStep, setPickerStep] = useState(null);
    const [focusedOption, setFocusedOption] = useState(0);
    const currentTime = value === undefined ? savedTime : value ?? '';
    const inputText = draft ?? currentTime;
    const [hour, minute] = pickerTime.split(':');
    const choosingMinutes = pickerStep === 'minutes';
    const options = choosingMinutes ? MINUTES : HOURS;
    let error = '';
    if (showError) {
        const time = normalizeTime(inputText);
        if (time === null) error = INVALID_TIME;
        if (time === '' && required) error = REQUIRED_TIME;
    }

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        if (!pickerStep) {
            if (dialog.open) dialog.close();
            return;
        }

        if (!dialog.open) dialog.showModal();
        optionsRef.current.children[focusedOption]?.focus();
    }, [pickerStep, focusedOption]);

    function saveTime(time) {
        inputRef.current.setCustomValidity('');
        setDraft(null);
        setShowError(required && !time);
        if (time === currentTime) return;

        if (value === undefined) setSavedTime(time);
        onChange?.(inputId, time);
    }

    function confirmInput(text) {
        const time = normalizeTime(text);
        if (time === null) {
            setShowError(true);
            return;
        }

        saveTime(time);
    }

    function handleInputChange(event) {
        const text = event.currentTarget.value;
        if (!/^(?:\d{0,4}|\d{0,2}:\d{0,2})$/.test(text)) return;

        event.currentTarget.setCustomValidity(normalizeTime(text) === null ? INVALID_TIME : '');
        setDraft(text);
    }

    function handleKeyDown(event) {
        if (event.nativeEvent.isComposing) return;

        if (event.key === 'Enter') {
            event.preventDefault();
            confirmInput(event.currentTarget.value);
        }

        if (event.key === 'Escape' && draft !== null) {
            event.preventDefault();
            saveTime(currentTime);
        }
    }

    function openPicker() {
        const time = normalizeTime(inputText) || normalizeTime(currentTime) || '00:00';
        setPickerTime(time);
        setFocusedOption(Number(time.slice(0, 2)));
        setPickerStep('hours');
    }

    function showPickerStep(step) {
        setFocusedOption(Number(step === 'minutes' ? minute : hour));
        setPickerStep(step);
    }

    function applyPickerTime(time) {
        saveTime(time);
        setPickerStep(null);
    }

    function chooseOption(option, applyImmediately) {
        if (choosingMinutes) {
            const time = `${hour}:${option}`;
            if (applyImmediately) {
                applyPickerTime(time);
            } else {
                setPickerTime(time);
                setFocusedOption(Number(option));
            }
        } else {
            setPickerTime(`${option}:${minute}`);
            showPickerStep('minutes');
        }
    }

    function handleOptionsKeyDown(event) {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;

        event.preventDefault();
        const columns = getComputedStyle(event.currentTarget).gridTemplateColumns.split(' ').length;
        const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns };
        const next = focusedOption + steps[event.key];
        if (next >= 0 && next < options.length) {
            setFocusedOption(next);
        }
    }

    const pickerPartClass = 'h-14 w-18 rounded-xl text-3xl font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-focus';
    const selectedClass = 'bg-selected text-selected-content';

    return (
        <div className={cn('w-full min-w-0', className)}>
            <div className="relative">
                <label htmlFor={inputId} className={cn('absolute -top-2 left-3 z-10 max-w-[calc(100%-1.5rem)] truncate rounded-sm bg-input px-1 text-xs font-medium', error ? 'text-danger-text' : 'text-content-muted')}>
                    {label}{required && <span aria-hidden="true"> *</span>}
                </label>
                <input
                    ref={inputRef}
                    id={inputId}
                    name={name ?? inputId}
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="HH:MM"
                    value={inputText}
                    disabled={disabled}
                    required={required}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error || helperText ? descriptionId : undefined}
                    onChange={handleInputChange}
                    onBlur={(event) => { if (draft !== null) confirmInput(event.currentTarget.value); }}
                    onKeyDown={handleKeyDown}
                    onInvalid={() => setShowError(true)}
                    className={cn('h-11 w-full rounded-lg border bg-input px-3 pr-12 text-base text-content tabular-nums placeholder:text-content-muted focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-content', error ? 'border-danger focus:ring-danger' : 'border-input-border focus:border-focus focus:ring-focus')}
                />
                <button type="button" disabled={disabled} aria-label={`Escolher horário: ${label}`} aria-haspopup="dialog" aria-controls={dialogId} onClick={openPicker} className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-lg text-content-muted hover:bg-hover hover:text-content focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none">
                    <FontAwesomeIcon icon={faClock} width={18} height={18} />
                </button>
            </div>

            {(error || helperText) && (
                <p id={descriptionId} role={error ? 'alert' : undefined} className={cn('mt-1.5 text-xs', error ? 'text-danger-text' : 'text-content-muted')}>
                    {error || helperText}
                </p>
            )}

            <dialog ref={dialogRef} id={dialogId} aria-labelledby={`${dialogId}-title`} onClose={() => { if (!dialogRef.current.open) setPickerStep(null); }} className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-auto rounded-3xl border border-border bg-surface-elevated p-4 text-content shadow-2xl backdrop:bg-black/50 sm:p-6">
                <h4 id={`${dialogId}-title`} className="text-sm font-semibold">{label}</h4>
                <div className="my-4 flex items-center justify-center gap-2">
                    <button type="button" aria-label={`Alterar hora, ${hour}`} aria-pressed={!choosingMinutes} onClick={() => showPickerStep('hours')} className={cn(pickerPartClass, !choosingMinutes ? selectedClass : 'bg-surface-muted')}>
                        {hour}
                    </button>
                    <span aria-hidden="true" className="text-2xl font-bold">:</span>
                    <button type="button" aria-label={`Alterar minutos, ${minute}`} aria-pressed={choosingMinutes} onClick={() => showPickerStep('minutes')} className={cn(pickerPartClass, choosingMinutes ? selectedClass : 'bg-surface-muted')}>
                        {minute}
                    </button>
                </div>

                <p id={`${dialogId}-step`} className="mb-2 text-sm text-content-muted">{choosingMinutes ? 'Escolha os minutos' : 'Escolha a hora'}</p>
                <div ref={optionsRef} role="group" aria-labelledby={`${dialogId}-step`} onKeyDown={handleOptionsKeyDown} className={cn('grid grid-cols-6 gap-1', choosingMinutes && 'sm:grid-cols-10')}>
                    {options.map((option, index) => {
                        const selected = option === (choosingMinutes ? minute : hour);
                        return (
                            <button key={option} type="button" tabIndex={index === focusedOption ? 0 : -1} aria-pressed={selected} onClick={(event) => chooseOption(option, event.detail === 0)} className={cn('h-9 min-w-0 rounded-full text-sm font-medium tabular-nums focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus', selected ? selectedClass : 'hover:bg-hover')}>
                                {option}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-4 flex flex-wrap justify-end gap-2">
                    <button type="button" onClick={() => setPickerStep(null)} className="min-h-10 rounded-full px-4 text-sm font-semibold text-primary-text hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus">Cancelar</button>
                    <button type="button" onClick={() => applyPickerTime(pickerTime)} className="min-h-10 rounded-full bg-primary px-4 text-sm font-semibold text-primary-content hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-focus">Aplicar horário</button>
                </div>
            </dialog>
        </div>
    );
}
