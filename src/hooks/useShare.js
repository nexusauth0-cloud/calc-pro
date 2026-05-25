export function useShare() {
  const share = async (text) => {
    if (navigator.share) {
      try { await navigator.share({ title: 'CalcPro', text }); return true; }
      catch { return false; }
    }
    try {
      await navigator.clipboard.writeText(text);
      return 'copied';
    } catch { return false; }
  };

  return { share };
}
