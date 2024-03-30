export const validateUrl = async (url: string): Promise<boolean> => {
  try {
    const urlObject = new URL(url);
    return (await fetch(urlObject.href)).ok;
  } catch (error) {
    return false;
  }
};
