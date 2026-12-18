'use client';

import { useState } from 'react';
import Button from '@/components/ui/buttons/Button';
import ButtonDropDown from '@/components/ui/buttons/ButtonDropDown';
import ButtonRadioGroup from '@/components/ui/buttons/ButtonRadioGroup';
import { FabAdd, FabCustom } from '@/components/ui/buttons/FloatActionButton';
import Clipboard from '@/components/ui/display/Clipboard';
import Iframe from '@/components/ui/display/Iframe';
import NewBadge from '@/components/ui/display/NewBadge';
import CustomDropdown from '@/components/ui/inputs/CustomDropdown';
import DataHora from '@/components/ui/inputs/DataHora';
import DatePicker from '@/components/ui/inputs/DatePicker';
import Fieldset from '@/components/ui/inputs/Fieldset';
import InputDate from '@/components/ui/inputs/InputDate';
import InputEmail from '@/components/ui/inputs/InputEmail';
import InputFile from '@/components/ui/inputs/InputFile';
import InputMonth from '@/components/ui/inputs/InputMonth';
import InputNumber from '@/components/ui/inputs/InputNumber';
import InputPassword from '@/components/ui/inputs/InputPassword';
import InputTextArea from '@/components/ui/inputs/InputTextArea';
import LanguageRangeSlider from '@/components/ui/inputs/LanguageRangeSlider';
import RadioGroup from '@/components/ui/inputs/RadioGroup';
import RangeSlider from '@/components/ui/inputs/RangeSlider';
import RichText from '@/components/ui/inputs/RichText';
import TimePicker from '@/components/ui/inputs/TimePicker';
import PageTabs from '@/components/ui/navigation/PageTabs';
import Dialog from '@/components/ui/overlays/Dialog';
import DialogFields from '@/components/ui/overlays/DialogFields';
import ModalGrid from '@/components/ui/overlays/ModalGrid';
import TimelineModal from '@/components/ui/overlays/TimelineModal';
import { Drawer, DrawerHeader, DrawerContent, DrawerFooter, useDrawerContext } from '@/components/ui/drawer';
import { toaster } from '@/components/ui/toaster';

function Example({ name, code, children }) {
  return (
    <article id={'example-' + name.toLowerCase()} data-example={name} className='scroll-mt-24 rounded-xl border border-border bg-surface p-5'>
      <h3 className='mb-5 text-lg font-semibold text-content'>{name}</h3>
      {children}
      <details className='mt-5'>
        <summary className='cursor-pointer text-sm text-primary-text'>Ver código de {name}</summary>
        <pre className='mt-3 overflow-x-auto rounded-lg bg-surface-secondary p-4 text-xs text-content'><code>{code}</code></pre>
      </details>
    </article>
  );
}

function DrawerExampleContent() {
  const { setOpen } = useDrawerContext();
  return <Button onClick={() => setOpen(false)}>Fechar Drawer base</Button>;
}

const history = [{ title: 'Exemplo criado', time: '15/12/2026', description: '<p>Evento fictício do catálogo.</p>' }];
const options = [{ value: 'geral', label: 'Geral', count: 12 }, { value: 'historico', label: 'Histórico', count: 3 }];

export default function AdditionalExamples() {
  const [values, setValues] = useState({ date: '2026-12-15', picker: '', month: '2026-12', time: '08:30', datetime: '2026-12-15 08:30', email: '', password: '', number: '5', text: '', range: '20', language: '3', choice: 'geral', rich: '<p>Edite este texto.</p>' });
  const [modal, setModal] = useState(null);
  const [file, setFile] = useState('');
  const [editor, setEditor] = useState(false);
  const [frame, setFrame] = useState(false);
  const [activeTab, setActiveTab] = useState('geral');
  const change = (key) => (_, value) => setValues((previous) => ({ ...previous, [key]: value }));
  const tabs = options.map(({ value, label }) => ({ id: value, name: label, visible: true, active: activeTab === value }));
  const done = () => { setModal(null); toaster.success('Ação do exemplo concluída.'); };

  return (
    <>
      <section id='dates' className='mb-16 scroll-mt-20 space-y-5'>
        <h2 className='text-2xl font-bold text-content'>Datas e horários</h2>
        <p className='text-sm text-content-secondary'>DatePicker retorna dd/MM/yyyy; InputDate usa yyyy-MM-dd; DataHora combina data e hora. Os valores abaixo acompanham suas alterações.</p>
        <div className='grid gap-5 xl:grid-cols-2'>
          <Example name='DatePicker' code={"<DatePicker id='demo-picker' label='Calendário' defaultDate={new Date(2026, 11, 15)} onChange={setDate} />"}>
            <DatePicker id='demo-picker' label='Calendário' defaultDate={new Date(2026, 11, 15)} onChange={(value) => setValues((previous) => ({ ...previous, picker: value }))} />
            <output className='mt-3 block text-sm text-content-secondary'>Selecionado: {values.picker || 'Escolha uma data'}</output>
          </Example>
          <Example name='InputDate' code={"const [date, setDate] = useState('2026-12-15');\n<InputDate id='demo-date' label='Data nativa' value={date} minDate='2026-01-01' maxDate='2027-12-31' onChange={(_, value) => setDate(value)} />"}>
            <InputDate id='demo-date' label='Data nativa' value={values.date} minDate='2026-01-01' maxDate='2027-12-31' onChange={change('date')} />
            <output className='mt-3 block text-sm text-content-secondary'>ISO: {values.date}</output>
            <div className='mt-5'><InputDate id='demo-date-disabled' label='Data desabilitada' value='2026-12-15' disabled /></div>
          </Example>
          <Example name='DataHora' code={"<DataHora id='demo-datetime' label='Agendamento' value='2026-12-15 08:30' onChangeFunction={(data, hora) => setValue(data + ' ' + hora)} />"}>
            <DataHora id='demo-datetime' label='Agendamento' value='2026-12-15 08:30' onChangeFunction={(date, time) => setValues((previous) => ({ ...previous, datetime: date + ' ' + time }))} />
            <output className='mt-3 block text-sm text-content-secondary'>{values.datetime}</output>
          </Example>
          <Example name='InputMonth' code={"<InputMonth id='demo-month' label='Competência' value={month} onChange={(_, value) => setMonth(value)} />"}>
            <InputMonth id='demo-month' label='Competência' value={values.month} onChange={change('month')} />
            <output className='mt-3 block text-sm text-content-secondary'>{values.month}</output>
          </Example>
          <Example name='TimePicker' code={"<TimePicker id='demo-time' label='Horário nativo' value={time} onChange={(_, value) => setTime(value)} />"}>
            <TimePicker id='demo-time' label='Horário nativo' value={values.time} onChange={change('time')} />
            <output className='mt-3 block text-sm text-content-secondary'>{values.time}</output>
          </Example>
        </div>
      </section>

      <section id='more-inputs' className='mb-16 scroll-mt-20 space-y-5'>
        <h2 className='text-2xl font-bold text-content'>Mais campos e controles</h2>
        <div className='grid gap-5 xl:grid-cols-2'>
          <Example name='InputEmail' code={"<InputEmail id='demo-email' label='E-mail' value={email} onChange={(event) => setEmail(event.target.value)} />"}>
            <InputEmail id='demo-email' label='E-mail' value={values.email} onChange={(event) => change('email')(null, event.target.value)} placeholder='nome@exemplo.com' />
          </Example>
          <Example name='InputPassword' code={"<InputPassword id='demo-password' label='Senha' value={password} onChange={(_, value) => setPassword(value)} />"}>
            <InputPassword id='demo-password' label='Senha' value={values.password} onChange={change('password')} />
          </Example>
          <Example name='InputNumber' code={"<InputNumber id='demo-number' label='Quantidade' value={number} min={0} max={100} onChange={(_, value) => setNumber(value)} />"}>
            <InputNumber id='demo-number' label='Quantidade' value={values.number} min={0} max={100} onChange={change('number')} />
          </Example>
          <Example name='InputTextArea' code={"<InputTextArea id='demo-textarea' label='Observações' value={text} maxLength={200} onChange={(_, value) => setText(value)} />"}>
            <InputTextArea id='demo-textarea' label='Observações' value={values.text} maxLength={200} onChange={change('text')} />
          </Example>
          <Example name='InputFile' code={"<InputFile id='demo-file' label='Anexo local' onChange={(_, file) => setFileName(file.name)} />"}>
            <InputFile id='demo-file' label='Anexo local (sem envio)' onChange={(_, selected) => setFile(selected.name)} />
            <output className='mt-3 block text-sm text-content-secondary'>{file || 'Nenhum arquivo selecionado'}</output>
          </Example>
          <Example name='Fieldset' code={"<Fieldset label='Dados agrupados'><p>Conteúdo do grupo</p></Fieldset>"}>
            <Fieldset label='Dados agrupados'><p className='text-sm'>Conteúdo do grupo</p></Fieldset>
          </Example>
          <Example name='RangeSlider' code={"<RangeSlider id='demo-range' label='Percentual' min={0} max={100} step={5} value={range} onChange={(_, value) => setRange(value)} />"}>
            <RangeSlider id='demo-range' label='Percentual' min={0} max={100} step={5} value={values.range} onChange={change('range')} />
            <output>{values.range}%</output>
          </Example>
          <Example name='LanguageRangeSlider' code={"<LanguageRangeSlider id='demo-language' label='Nível de idioma' value={language} onChange={(_, value) => setLanguage(value)} />"}>
            <div className='pb-8'><LanguageRangeSlider id='demo-language' label='Nível de idioma' value={values.language} onChange={change('language')} /></div>
          </Example>
          <Example name='RadioGroup' code={"<RadioGroup active name='demo-radios' items={options.map(option => ({...option, id: option.value, checked: choice === option.value, action: setChoice}))} />"}>
            <RadioGroup active name='demo-radios' items={options.map((option) => ({ ...option, id: 'radio-' + option.value, checked: values.choice === option.value, action: (value) => change('choice')(null, value) }))}
              onChange={(event) => { const item = options.find((option) => 'radio-' + option.value === event.target.id); if (item) change('choice')(null, item.value); }} />
          </Example>
          <Example name='CustomDropdown' code={"<CustomDropdown id='demo-dropdown' label='Filtro' options={options} onSelect={setChoice} placeholder='Selecione um grupo' />"}>
            <CustomDropdown id='demo-dropdown' label='Filtro' options={options} onSelect={(value) => change('choice')(null, value)} placeholder={options.find((item) => item.value === values.choice)?.label} />
          </Example>
        </div>
        <Example name='RichText' code={"<RichText id='demo-rich' label='Texto formatado' value={html} onChange={(_, value) => setHtml(value)} />"}>
          <Button onClick={() => setEditor((value) => !value)}>{editor ? 'Ocultar editor' : 'Carregar editor'}</Button>
          {editor && <RichText id='demo-rich' label='Texto formatado' value={values.rich} onChange={change('rich')} height={200} />}
        </Example>
      </section>

      <section id='more-ui' className='mb-16 scroll-mt-20 space-y-5'>
        <h2 className='text-2xl font-bold text-content'>Mais botões, apresentação e navegação</h2>
        <Example name='ButtonDropDown' code={"<ButtonDropDown label='Ações' items={[{label:'Notificar',action:()=>toaster.info('Ação executada.')}]} />"}>
          <ButtonDropDown id='demo-button-dropdown' label='Ações' items={[{ label: 'Notificar', action: () => toaster.info('Ação executada.') }]} />
        </Example>
        <Example name='ButtonRadioGroup' code={"<ButtonRadioGroup id='demo-button-radio' options={options} value={choice} onChange={setChoice} />"}>
          <ButtonRadioGroup id='demo-button-radio' options={options} value={values.choice} onChange={(value) => change('choice')(null, value)} />
        </Example>
        <Example name='FabAdd' code={"<FabAdd absolute disableZIndex small label='Adicionar' onClick={handleAdd} />"}>
          <div className='relative h-16'><FabAdd absolute disableZIndex small label='Adicionar' onClick={() => toaster.success('Item de exemplo adicionado.')} /></div>
        </Example>
        <Example name='FabCustom' code={"<FabCustom absolute disableZIndex small aria-label='Ação personalizada' onClick={handleAction} />"}>
          <div className='relative h-16'><FabCustom absolute disableZIndex small aria-label='Ação personalizada' onClick={() => toaster.info('Ação personalizada.')} /></div>
        </Example>
        <Example name='Clipboard' code={"<Clipboard textToStore='Texto do catálogo'>Copiar texto</Clipboard>"}>
          <Clipboard textToStore='Texto do catálogo'>Copiar texto do catálogo</Clipboard>
        </Example>
        <Example name='NewBadge' code={"<NewBadge referenceDate='15/12/2026' days={30} />"}>
          <NewBadge referenceDate='15/12/2026' days={36500} size='0.75rem' />
          <p className='mt-2 text-sm text-content-secondary'>Validade ampliada no exemplo para manter o selo visível.</p>
        </Example>
        <Example name='Iframe' code={"<Iframe src='catalog-frame.html' title='Conteúdo local' visible active />"}>
          <Button onClick={() => setFrame((value) => !value)}>{frame ? 'Ocultar iframe' : 'Carregar iframe local'}</Button>
          {frame && <Iframe src='catalog-frame.html' title='Conteúdo local do catálogo' visible active />}
        </Example>
        <Example name='PageTabs' code={"<PageTabs pageTabs={tabs} onClick={setActiveTab} />"}>
          <PageTabs pageTabs={tabs} onClick={setActiveTab} />
          <p className='mt-3 text-sm text-content-secondary'>Aba selecionada: {activeTab}</p>
        </Example>
      </section>

      <section id='more-overlays' className='mb-16 scroll-mt-20 space-y-5'>
        <h2 className='text-2xl font-bold text-content'>Diálogos e Drawer base</h2>
        <Example name='Dialog' code={"<Dialog showDialog={open} setDialogControl={setOpen} title='Confirmar ação' hideTextArea confirmActionCallback={handleConfirm} />"}>
          <Button onClick={() => setModal('dialog')}>Abrir Dialog</Button>
          {modal === 'dialog' && <Dialog showDialog setDialogControl={() => setModal(null)} title='Confirmar ação' hideTextArea confirmActionCallback={done} />}
        </Example>
        <Example name='DialogFields' code={"<DialogFields visible={open} title='Editar dados' onCancel={()=>setOpen(false)} onSave={handleSave}>Campos do formulário</DialogFields>"}>
          <Button onClick={() => setModal('fields')}>Abrir DialogFields</Button>
          {modal === 'fields' && <DialogFields visible title='Editar dados' onCancel={() => setModal(null)} onSave={done}><p>Campos de demonstração.</p></DialogFields>}
        </Example>
        <Example name='ModalGrid' code={"<ModalGrid modalControl={open} setModalControl={setOpen} title='Grade' btnCancel='Fechar'><p>Conteúdo</p></ModalGrid>"}>
          <Button onClick={() => setModal('grid')}>Abrir ModalGrid</Button>
          {modal === 'grid' && <ModalGrid id='demo-grid' modalControl setModalControl={() => setModal(null)} title='Grade' btnCancel='Fechar'><p>Conteúdo da grade.</p></ModalGrid>}
        </Example>
        <Example name='TimelineModal' code={"<TimelineModal modalControl={open} setModalControl={setOpen} timelineData={history} title='Histórico' />"}>
          <Button onClick={() => setModal('timeline')}>Abrir TimelineModal</Button>
          {modal === 'timeline' && <TimelineModal id='demo-timeline' modalControl setModalControl={() => setModal(null)} timelineData={history} title='Histórico' />}
        </Example>
        <Example name='Drawer' code={"<Drawer variant='temporary' open={open} onOpenChange={setOpen} ariaLabel='Drawer base'><DrawerHeader>Exemplo</DrawerHeader><DrawerContent>Conteúdo</DrawerContent><DrawerFooter>Rodapé</DrawerFooter></Drawer>"}>
          <Button onClick={() => setModal('drawer')}>Abrir Drawer base</Button>
          {modal === 'drawer' && <Drawer variant='temporary' open onOpenChange={(open) => { if (!open) setModal(null); }} ariaLabel='Drawer base'>
            <DrawerHeader>Exemplo de composição</DrawerHeader>
            <DrawerContent><DrawerExampleContent /></DrawerContent>
            <DrawerFooter>Rodapé compartilhado</DrawerFooter>
          </Drawer>}
        </Example>
      </section>
    </>
  );
}
