import RequestForm from './RequestForm';
export default function EnquiryForm({
  intent = 'quotation',
  presetItems = [],
  presetService = '',
  sourcePage = '',
  initialMessage = '',
  notes = '',
  category = ''
}) {
  return <RequestForm intent={intent} items={presetItems} service={presetService} sourcePage={sourcePage} initialMessage={initialMessage} notes={notes} category={category} />;
}
