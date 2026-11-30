import language, { createLanguageService, findAttributes, type LanguageService, type Diagnostic, type RGBA } from '@bookklik/senangstart-css/language';
const service: LanguageService = createLanguageService({ theme: { colors: { brand: '#abc' } } });
const source = '<div visual="bg:brand">';
const completions = service.complete(source, 16);
if (completions?.length) {
  const text: string = service.resolve(completions[0].attr, completions[0].insertText);
  const range: number = completions[0].end;
}
const diagnostics: Diagnostic[] = language.createLanguageService().diagnose(source);
const color: RGBA | undefined = service.colors(source)[0]?.rgba;
const attribute = findAttributes(source)[0];
const css: string | undefined = service.hover(source, attribute.start)?.css;
// @ts-expect-error Only the three utility attributes are accepted.
service.resolve('class', 'p:medium');
