import * as Clipboard from 'expo-clipboard';

export function useClipboardActions(
  resultString: string,
  showWhatAreClicked: (char: string) => void
) {
  const copyResult = async () => {
    await Clipboard.setStringAsync(resultString);
  };

  const pasteIntoExpression = async () => {
    const text = await Clipboard.getStringAsync();
    const sanitized = text.replace(/[^0-9.+\-/*()]/g, '');
    if (!sanitized) return;
    sanitized.split('').forEach((char) => showWhatAreClicked(char));
  };

  return { copyResult, pasteIntoExpression };
}